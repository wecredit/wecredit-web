import { LNT_LENDER_NAME, POONAWALLA_LENDER_NAME } from '@/lib/constants/api-keys';
import { isLnt } from '@/lib/utils/common-helper';
import { normalizeLenderNameForMatch } from '@/lib/utils/lenders';

export function isPoonawalla(nameOrId?: string | null): boolean {
  if (!nameOrId) return false;
  const normalized = normalizeLenderNameForMatch(nameOrId);
  if (!normalized) return false;
  return (
    normalized === 'poonawalla'
  );
}

/**
 * API `lenderName` header value for lenders that use `lender-redirection` without a lead form.
 */
export function resolveDirectRedirectLenderApiName(
  nameOrId?: string | null,
): string | null {
  if (isLnt(nameOrId)) {
    return LNT_LENDER_NAME;
  }
  if (isPoonawalla(nameOrId)) {
    return POONAWALLA_LENDER_NAME;
  }
  return null;
}

export function usesDirectLenderRedirect(nameOrId?: string | null): boolean {
  return resolveDirectRedirectLenderApiName(nameOrId) !== null;
}