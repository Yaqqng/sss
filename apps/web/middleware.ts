import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function isAuthed(request: NextRequest) {
  return Boolean(request.cookies.get('access_token')?.value);
}

function isAdmin(request: NextRequest) {
  return request.cookies.get('role')?.value === 'superadmin' || request.cookies.get('role')?.value === 'support';
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/cabinet') && !isAuthed(request)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (pathname.startsWith('/admin')) {
    if (!isAuthed(request) || !isAdmin(request)) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/cabinet/:path*', '/admin/:path*'],
};
