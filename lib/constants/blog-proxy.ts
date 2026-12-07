/**
 * Upstream settings for requests the proxy forwards to the WordPress.com blog host.
 * WordPress.com challenges datacenter requests that claim a browser identity, so the proxy
 * sends a neutral user agent and drops the browser client-hint headers.
 */
export const BLOG_PROXY = {
  ORIGIN: 'https://blog.wecredit.co.in',
  UPSTREAM_USER_AGENT: 'WeCreditProxy/1.0',
  BROWSER_HEADER_PREFIXES: ['sec-ch-ua', 'sec-fetch-'],
} as const;
