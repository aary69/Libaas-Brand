import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/jwt';

// GET /api/orders — admin: all orders
export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { searchParams } = req.nextUrl;
    const status = searchParams.get('status');
    const page   = parseInt(searchParams.get('page') || '1', 10);
    const limit  = parseInt(searchParams.get('limit') || '20', 10);

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit)
        .populate('user', 'name email').lean(),
      Order.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: orders,
      meta: { total, page, limit, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error('[GET /api/orders]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/orders — authenticated (customer or guest)
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { items, shippingAddress, totalAmount, guestEmail, paymentId, razorpayOrderId, utrNumber, paymentMethod } = body;

    if (!items?.length || !shippingAddress || !totalAmount) {
      return NextResponse.json({ success: false, error: 'Missing required order fields' }, { status: 400 });
    }

    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;

    // Decrement stock for each item
    for (const item of items) {
      await Product.updateOne(
        { _id: item.product, 'sizes.name': item.size },
        { $inc: { 'sizes.$.stock': -item.quantity } }
      );
    }

    const orderData: Record<string, unknown> = {
      items, shippingAddress, totalAmount, paymentId, razorpayOrderId,
      paymentMethod: paymentMethod || 'upi',
      utrNumber: utrNumber || '',
    };

    if (payload) {
      orderData.user = payload.id;
    } else if (guestEmail) {
      orderData.guestEmail = guestEmail;
    }

    const order = await Order.create(orderData);

    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/orders]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
