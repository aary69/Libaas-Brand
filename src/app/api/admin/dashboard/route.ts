import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    // 1. Fetch KPIs
    const [orders, activeProducts, allProducts] = await Promise.all([
      Order.find().lean(),
      Product.countDocuments({ isDeleted: false }),
      Product.find({ isDeleted: false }).lean(),
    ]);

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    const lowStockAlerts = allProducts.reduce((count, product) => {
      const hasLowStock = product.sizes?.some((s: any) => s.stock < 5);
      return hasLowStock ? count + 1 : count;
    }, 0);

    const kpis = {
      totalRevenue,
      totalOrders,
      activeProducts,
      lowStockAlerts,
    };

    // 2. Recent Orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email')
      .populate('items.product', 'title sku')
      .lean();

    // 3. Sales Data (Last 30 Days)
    const salesMap: Record<string, { revenue: number; orders: number }> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Initialize last 30 days with 0 to ensure continuous chart
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      salesMap[dateStr] = { revenue: 0, orders: 0 };
    }

    orders.forEach((order) => {
      const orderDate = new Date(order.createdAt);
      if (orderDate >= new Date(today.getTime() - 29 * 24 * 60 * 60 * 1000)) {
        const dateStr = orderDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
        if (salesMap[dateStr]) {
          salesMap[dateStr].revenue += order.totalAmount;
          salesMap[dateStr].orders += 1;
        }
      }
    });

    const salesData = Object.entries(salesMap).map(([day, data]) => ({
      day,
      revenue: data.revenue,
      orders: data.orders,
    }));

    // 4. Top Products (Aggregate from orders)
    const productStats: Record<string, { revenue: number; units: number }> = {};
    orders.forEach((order) => {
      order.items.forEach((item: any) => {
        const productId = item.product.toString();
        if (!productStats[productId]) {
          productStats[productId] = { revenue: 0, units: 0 };
        }
        productStats[productId].revenue += item.price * item.quantity;
        productStats[productId].units += item.quantity;
      });
    });

    const topProductIds = Object.keys(productStats)
      .sort((a, b) => productStats[b].revenue - productStats[a].revenue)
      .slice(0, 4);

    const populatedTopProducts = await Product.find({ _id: { $in: topProductIds } }).lean();
    
    // Map max revenue for percentage bars
    const maxRevenue = Math.max(...topProductIds.map(id => productStats[id].revenue), 1);

    const topProducts = topProductIds.map(id => {
      const p = populatedTopProducts.find((prod: any) => prod._id.toString() === id);
      return {
        id,
        name: p ? p.title : 'Unknown Product',
        revenue: productStats[id].revenue,
        units: productStats[id].units,
        pct: (productStats[id].revenue / maxRevenue) * 100,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        kpis,
        recentOrders,
        salesData,
        topProducts,
      },
    });
  } catch (err) {
    console.error('[GET /api/admin/dashboard]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
