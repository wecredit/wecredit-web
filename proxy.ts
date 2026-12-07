import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getProxyRewriteDestination } from '@/lib/sitemap/resolve-sheet-destination';
import { buildBlogUpstreamHeaders } from '@/lib/utils/build-blog-upstream-headers';
import { isBlogDestination } from '@/lib/utils/is-blog-destination';

export const proxy = async (request: NextRequest): Promise<NextResponse> => {
  const destination = await getProxyRewriteDestination(request.nextUrl.pathname);
  if (!destination) {
    return NextResponse.next();
  }
  if (isBlogDestination(destination)) {
    // WordPress.com challenges datacenter requests that forward a browser identity (see BLOG_PROXY).
    return NextResponse.rewrite(new URL(destination), {
      request: { headers: buildBlogUpstreamHeaders(request.headers) },
    });
  }
  return NextResponse.rewrite(new URL(destination));
};

/**
 * Lookup-first matcher: run on app routes, skip static assets and API.
 * Rewrites only when the path exists in the sheet map (or is an unknown /blog path).
 */
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|xml|txt|woff2?)$).*)',
  ],
};
