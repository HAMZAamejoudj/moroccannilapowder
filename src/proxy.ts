import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Canonical host: redirect www.* to the apex domain so canonical and hreflang URLs match the visited URL
  const host = request.headers.get('host') ?? '';
  if (host.startsWith('www.')) {
    const apexUrl = request.nextUrl.clone();
    apexUrl.host = host.slice(4);
    apexUrl.port = '';
    return NextResponse.redirect(apexUrl, 308);
  }

  // Permanently redirect "/" to the canonical English homepage so canonical and hreflang are self-referential
  if (pathname === '/') {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/en';
    return NextResponse.redirect(redirectUrl, 308);
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
