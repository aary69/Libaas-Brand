import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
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
    
    // Fetch all non-deleted products
    const products = await Product.find({ isDeleted: false }).lean();

    const inventoryItems = products.map((product) => {
      let totalStock = 0;
      const lowStockSizes: { name: string; stock: number }[] = [];
      const isOutOfStock = product.sizes.every((size: any) => size.stock === 0) || product.sizes.length === 0;

      product.sizes.forEach((size: any) => {
        totalStock += size.stock;
        if (size.stock < 5) {
          lowStockSizes.push(size);
        }
      });

      // Simple velocity heuristic for nearing out of stock
      // In a real app this would be driven by recent order counts
      const highVelocity = product.isNewLaunch && totalStock > 0 && totalStock <= 10;

      return {
        _id: product._id,
        sku: product.sku,
        title: product.title,
        sizes: product.sizes,
        totalStock,
        lowStockSizes,
        isOutOfStock,
        highVelocity,
        isNewLaunch: product.isNewLaunch
      };
    });

    // Sort to prioritize items needing attention
    // High velocity + low stock first, then general low stock, then by total stock desc
    inventoryItems.sort((a, b) => {
      if (a.highVelocity && !b.highVelocity) return -1;
      if (!a.highVelocity && b.highVelocity) return 1;
      
      if (a.lowStockSizes.length > 0 && b.lowStockSizes.length === 0) return -1;
      if (a.lowStockSizes.length === 0 && b.lowStockSizes.length > 0) return 1;
      
      return a.totalStock - b.totalStock;
    });

    return NextResponse.json({ success: true, data: inventoryItems });
  } catch (err) {
    console.error('[GET /api/products/inventory]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
