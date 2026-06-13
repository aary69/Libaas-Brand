import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/jwt';

// GET /api/products — public, filter/paginate
export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = req.nextUrl;

    const fabric    = searchParams.get('fabric');
    const collection = searchParams.get('collection');
    const size      = searchParams.get('size');
    const minPrice  = searchParams.get('minPrice');
    const maxPrice  = searchParams.get('maxPrice');
    const sort      = searchParams.get('sort') || 'newest';
    const page      = parseInt(searchParams.get('page') || '1', 10);
    const limit     = parseInt(searchParams.get('limit') || '12', 10);
    const newLaunch = searchParams.get('newLaunch');

    const filter: Record<string, unknown> = { isDeleted: false };

    if (fabric)     filter.fabric = fabric;
    if (collection) filter.productCollection = collection;
    if (newLaunch === 'true') filter.isNewLaunch = true;
    if (size)       filter['sizes.name'] = size;
    if (minPrice || maxPrice) {
      filter.price = {
        ...(minPrice ? { $gte: Number(minPrice) } : {}),
        ...(maxPrice ? { $lte: Number(maxPrice) } : {}),
      };
    }

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      newest:    { createdAt: -1 },
      oldest:    { createdAt: 1 },
      price_asc: { price: 1 },
      price_desc:{ price: -1 },
    };

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortMap[sort] || { createdAt: -1 }).skip(skip).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: products,
      meta: { total, page, limit, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error('[GET /api/products]', err);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/products — admin only
export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    const payload = token ? await verifyToken(token) : null;
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();
    if (!body.slug && body.title) {
      body.slug = body.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();
    }
    const product = await Product.create(body);

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/products]', err);
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : 'Unknown error' }, { status: 500 });
  }
}
