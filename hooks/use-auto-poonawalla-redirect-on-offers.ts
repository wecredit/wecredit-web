'use client';

/**
 * When `/offers?lenderName=poonawalla` (or slug variants), call `lender-redirection` once
 * after offers loading settles — same outcome as tapping the card, without requiring a tap.
 */

import { getCookie } from 'cookies-next';
import { useEffect, useRef } from 'react';
import { forwardLenderRedirectByPhone } from '@/lib/api/wecredit';
import { POONAWALLA_LENDER_NAME, STORAGE_AUTH_TOKEN, STORAGE_MOBILE } from '@/lib/constants/api-keys';
import { isPoonawalla } from '@/lib/utils/direct-lender-redirect';
import type { LenderOfferStatus } from '@/types/wecredit';

export type UseAutoPoonawallaRedirectOnOffersParams = {
  rawLenderFromUrl: string;
  isLoading: boolean;
  isReHitting: boolean;
  isPolling: boolean;
  error: string | null;
  singleLenderHasNonInitiatedOffer: boolean;
  filteredExploreOffers: LenderOfferStatus[];
};

export const useAutoPoonawallaRedirectOnOffers = (
  params: UseAutoPoonawallaRedirectOnOffersParams,
): void => {
  const {
    rawLenderFromUrl,
    isLoading,
    isReHitting,
    isPolling,
    error,
    singleLenderHasNonInitiatedOffer,
    filteredExploreOffers,
  } = params;

  const isPoonawallaUrlLender = isPoonawalla(rawLenderFromUrl);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    if (!isPoonawallaUrlLender) return;
    if (isLoading || isReHitting || isPolling) return;
    if (error) return;
    if (singleLenderHasNonInitiatedOffer) return;
    if (hasFiredRef.current) return;

    const mobile = getCookie(STORAGE_MOBILE) as string | undefined;
    if (!mobile) return;

    const offer = filteredExploreOffers.find(
      (o) => o.wcStatus === 'INITIATED' && isPoonawalla(o.lenderName),
    );
    if (!offer) return;

    hasFiredRef.current = true;
    const token = getCookie(STORAGE_AUTH_TOKEN) as string | undefined;
    void forwardLenderRedirectByPhone(mobile, POONAWALLA_LENDER_NAME, token);
  }, [
    isPoonawallaUrlLender,
    isLoading,
    isReHitting,
    isPolling,
    error,
    singleLenderHasNonInitiatedOffer,
    filteredExploreOffers,
  ]);
};