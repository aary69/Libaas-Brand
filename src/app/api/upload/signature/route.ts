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

    if (!process.env.CLOUDINARY_API_SECRET || !process.env.CLOUDINARY_API_KEY) {
      throw new Error('Cloudinary API credentials are missing from the server environment. Please restart your Next.js dev server.');
    }

    const sig = generateSignature(folder);

    return NextResponse.json({ success: true, data: sig });
  } catch (err) {
    console.error('[POST /api/upload/signature]', err);
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : 'Unknown error' }, { status: 500 });
  }
}
