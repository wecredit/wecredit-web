import { BLOG_PROXY } from '@/lib/constants/blog-proxy';

/**
 * Builds the headers the proxy sends to the blog host: a neutral user agent and no
 * browser client-hint (`sec-ch-ua*`) or fetch-metadata (`sec-fetch-*`) headers.
 */
export function buildBlogUpstreamHeaders(requestHeaders: Headers): Headers {
  const upstreamHeaders = new Headers(requestHeaders);
  const browserHeaderNames = Array.from(upstreamHeaders.keys()).filter((headerName) =>
    BLOG_PROXY.BROWSER_HEADER_PREFIXES.some((prefix) => headerName.startsWith(prefix)),
  );
  browserHeaderNames.forEach((headerName) => upstreamHeaders.delete(headerName));
  upstreamHeaders.set('user-agent', BLOG_PROXY.UPSTREAM_USER_AGENT);
  return upstreamHeaders;
}
