import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { generateSignature } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    const { folder = 'libaas/products' } = await req.json();
    // Use crypto.randomUUID() — no extra package needed
    const publicId = `${folder}/${crypto.randomUUID()}`;
    const sig = generateSignature(publicId, folder);

    return NextResponse.json({ success: true, data: { ...sig, publicId } });
  } catch (err) {
    console.error('[POST /api/upload/signature]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
