import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

export default async function proxy(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    if (!token) {
      return NextResponse.redirect(new URL('/login?redirect=/admin/dashboard', req.url));
    }

    const payload: any = await verifyToken(token);

    if (!payload) {
      const response = NextResponse.redirect(new URL('/login?redirect=/admin/dashboard', req.url));
      response.cookies.delete('token');
      return response;
    }

    if (payload.role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
