'use client';

/**
 * Direct lender-redirection on campaign/single-lender landing pages (L&T, Poonawalla).
 * Bypasses lead forms and calls forwardLenderRedirectByPhone once mobile is available.
 */

import { useEffect, useRef, useState } from 'react';
import { getCookie } from 'cookies-next';
import { toast } from 'sonner';
import { forwardLenderRedirectByPhone } from '@/lib/api/wecredit';
import { STORAGE_AUTH_TOKEN, STORAGE_MOBILE } from '@/lib/constants/api-keys';
import { resolveDirectRedirectLenderApiName } from '@/lib/utils/direct-lender-redirect';
import type {
  UseDirectLenderCampaignRedirectParams,
  UseDirectLenderCampaignRedirectReturn,
} from '@/hooks/use-direct-lender-campaign-redirect.types';

export function useDirectLenderCampaignRedirect({
  lenderName,
  isLoading,
  error,
  canonicalLenderName,
  mobile,
  isAuthenticated,
  userPhone,
}: UseDirectLenderCampaignRedirectParams): UseDirectLenderCampaignRedirectReturn {
  const directRedirectApiLenderName = resolveDirectRedirectLenderApiName(lenderName);
  const isDirectLenderRedirect = directRedirectApiLenderName !== null;
  const [directRedirectError, setDirectRedirectError] = useState<string | null>(null);
  const hasFiredRedirectRef = useRef(false);

  useEffect(() => {
    if (!isDirectLenderRedirect || !directRedirectApiLenderName) return;
    if (isLoading || error || !canonicalLenderName) return;

    const cookieMobile = getCookie(STORAGE_MOBILE) as string | undefined;
    const cleanedUserPhone = userPhone ? userPhone.replace(/\D/g, '') : undefined;
    const effectiveMobile = mobile || cookieMobile || cleanedUserPhone;

    if (!effectiveMobile || (!isAuthenticated && !mobile)) {
      return;
    }

    if (hasFiredRedirectRef.current) return;
    hasFiredRedirectRef.current = true;

    setDirectRedirectError(null);

    const runRedirect = async () => {
      try {
        const token = getCookie(STORAGE_AUTH_TOKEN) as string | undefined;
        const result = await forwardLenderRedirectByPhone(
          effectiveMobile,
          directRedirectApiLenderName,
          token,
        );
        if (!result.success) {
          const message =
            result.error || 'Unable to start your journey. Please try again.';
          setDirectRedirectError(message);
          toast.error(message);
        }
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Something went wrong while processing your request.';
        setDirectRedirectError(message);
        toast.error(message);
      }
    };

    void runRedirect();
  }, [
    isDirectLenderRedirect,
    directRedirectApiLenderName,
    isLoading,
    error,
    canonicalLenderName,
    mobile,
    isAuthenticated,
    userPhone,
  ]);

  return { isDirectLenderRedirect, directRedirectError };
}