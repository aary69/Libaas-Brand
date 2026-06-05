import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import razorpay from '@/lib/razorpay';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    // Allow guest checkout — no auth required

    const { amount, currency = 'INR', receipt } = await req.json();

    if (!amount) {
      return NextResponse.json({ success: false, error: 'Amount is required' }, { status: 400 });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // Razorpay uses paise
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
    });

    return NextResponse.json({
      success: true,
      data: {
        orderId: order.id,
        amount:  order.amount,
        currency: order.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (err) {
    console.error('[POST /api/payment/create-order]', err);
    return NextResponse.json({ success: false, error: 'Payment gateway error' }, { status: 500 });
  }
}
