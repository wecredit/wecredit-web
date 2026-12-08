import type { LenderType } from '@/types/wecredit';

export const DEFAULT_TRENDING_OFFER_BADGE = 'Fast Disbursal';

/**
 * Prefix for the max-amount line on lender cards.
 * Extend when new `LenderType` values need distinct copy (e.g. personal_loan).
 */
export const getAmountUptoLabel = (
  lenderType: LenderType | null | undefined
): string => {
  if (lenderType === 'business_loan') {
    return 'Business Loan Amount upto';
  }
  return 'Amount upto';
};

/** Ribbon text from active-lenders `additionalInfo`, or default when missing/blank. */
export const resolveTrendingOfferBadge = (
  additionalInfo: string | null | undefined
): string => {
  if (typeof additionalInfo !== 'string') {
    return DEFAULT_TRENDING_OFFER_BADGE;
  }
  const trimmed = additionalInfo.trim();
  if (!trimmed) {
    return DEFAULT_TRENDING_OFFER_BADGE;
  }
  return trimmed;
};

export const formatTrendingOfferTenure = (
  tenure: number | null,
  isPayday: number | null | undefined
): string => {
  if (!tenure) {
    return 'N/A';
  }

  const unit = Number(isPayday) === 1 ? 'd' : 'm';
  return `${tenure}${unit}`;
};
