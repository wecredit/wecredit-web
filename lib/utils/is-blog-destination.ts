import { BLOG_PROXY } from '@/lib/constants/blog-proxy';

/** Returns true when the destination URL points at the blog origin. */
export function isBlogDestination(destination: string): boolean {
  try {
    return new URL(destination).origin === BLOG_PROXY.ORIGIN;
  } catch {
    return false;
  }
}
