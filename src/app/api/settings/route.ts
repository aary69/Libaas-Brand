import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import StoreSettings from '@/models/StoreSettings';
import { verifyToken } from '@/lib/jwt';

// GET /api/settings — public (checkout page reads this)
export async function GET() {
  try {
    await dbConnect();
    // Always return the single settings document (upsert if none exists)
    let settings = await StoreSettings.findOne().lean();
    if (!settings) {
      settings = await StoreSettings.create({});
    }
    return NextResponse.json({ success: true, data: settings });
  } catch (err) {
    console.error('[GET /api/settings]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/settings — admin only
export async function PUT(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();

    // Upsert the single settings document
    const settings = await StoreSettings.findOneAndUpdate(
      {},
      { $set: body },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({ success: true, data: settings });
  } catch (err) {
    console.error('[PUT /api/settings]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
