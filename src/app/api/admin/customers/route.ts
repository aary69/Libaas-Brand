import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import User from '@/models/User';
import Order from '@/models/Order';
import { verifyToken } from '@/lib/jwt';

const TIER_THRESHOLDS = { gold: 30000, silver: 10000 };

function tierOf(spent: number): 'Gold' | 'Silver' | 'New' {
  if (spent >= TIER_THRESHOLDS.gold) return 'Gold';
  if (spent >= TIER_THRESHOLDS.silver) return 'Silver';
  return 'New';
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    const { searchParams } = req.nextUrl;
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(100, parseInt(searchParams.get('limit') || '20', 10));
    const q = (searchParams.get('q') || '').trim();
    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = { role: 'customer' };
    if (q) {
      const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: re }, { email: re }];
    }

    const stats = await Order.aggregate([
      { $match: { user: { $ne: null } } },
      { $group: { _id: '$user', orderCount: { $sum: 1 }, totalSpent: { $sum: '$totalAmount' } } },
    ]);
    const statsMap = new Map<string, { orderCount: number; totalSpent: number }>(
      stats.map((s) => [s._id.toString(), { orderCount: s.orderCount, totalSpent: s.totalSpent }])
    );

    const [users, total] = await Promise.all([
      User.find(filter, { name: 1, email: 1, createdAt: 1 })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    const data = users.map((u) => {
      const s = statsMap.get(u._id.toString()) ?? { orderCount: 0, totalSpent: 0 };
      return {
        id: u._id.toString(),
        name: u.name,
        email: u.email,
        joined: u.createdAt ?? u._id.getTimestamp(),
        orderCount: s.orderCount,
        totalSpent: s.totalSpent,
        tier: tierOf(s.totalSpent),
        avatar: u.name?.charAt(0).toUpperCase() ?? '?',
      };
    });

    return NextResponse.json({
      success: true,
      data,
      meta: { total, page, limit, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error('[GET /api/admin/customers]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
