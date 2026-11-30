'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Checkbox, GradientHeader } from '@/components/shared';
import { BottomSheet, PhoneInput } from '@/components/auth';
import { useAppHeight } from '@/hooks/use-app-height';
import { cn } from '@/lib/utils';
import {
  ACCEPTED_CONSENT_DEFAULT,
  WHATSAPP_CONSENT_COPY_AFTER,
  WHATSAPP_CONSENT_COPY_BEFORE,
  WHATSAPP_CONSENT_DEFAULT,
} from '@/lib/whatsapp-consent';
import type { HeaderHeightPreset, PhoneStepScreenProps } from '../types';

export function WhatsAppLogo() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="mx-1 mb-0.5 inline-block align-text-bottom"
    >
      <path
        fill="#25D366"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
      />
    </svg>
  );
}

/**
 * Phone step screen component
 * Full screen with gradient header and bottom sheet (50-50 layout)
 * Handles phone number input and OTP request
 */
export const PhoneStepScreen = ({
  phoneNumber,
  isPhoneValid,
  isLoading,
  error,
  onPhoneChange,
  onContinue,
  onClose,
  headerHeight = 'sixtyFive',
  headerHeightPercent = 65,
  headerClassName,
  bottomSheetClassName,
  isDesktopModal = false,
}: PhoneStepScreenProps): React.ReactNode => {
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(ACCEPTED_CONSENT_DEFAULT);
  const [hasWhatsAppConsent, setHasWhatsAppConsent] = useState(WHATSAPP_CONSENT_DEFAULT);
  const bottomSheetClasses: string =
    bottomSheetClassName
    ?? 'flex-1 flex flex-col md:mt-0 md:rounded-none md:shadow-none md:[&>div:first-child]:hidden md:[&>div:last-child]:p-0';
  const containerStyle: React.CSSProperties = useAppHeight();
  const usesResponsiveModalHeight = isDesktopModal && headerHeightPercent === 65;
  const headerHeightStyle: React.CSSProperties | undefined = headerHeightPercent && !usesResponsiveModalHeight
    ? {
      height: `calc(var(--app-height, 1vh) * ${headerHeightPercent})`,
    }
    : undefined;
  const resolvedHeaderClassName = cn(
    usesResponsiveModalHeight && 'h-[calc(var(--app-height,1vh)*65)] md:h-0 md:min-h-0 md:overflow-hidden',
    headerClassName
  );
  const resolvedHeaderHeight: HeaderHeightPreset | undefined =
    headerHeightPercent ? undefined : headerHeight;

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!isPhoneValid || !hasAcceptedTerms || isLoading) return;
    onContinue({
      isConsentAccepted: hasAcceptedTerms,
      isWhatsAppConsentAccepted: hasWhatsAppConsent,
    });
  };

  const canContinue = isPhoneValid && hasAcceptedTerms && !isLoading;

  return (
    <motion.div
      className={cn(
        'relative flex flex-col',
        isDesktopModal && 'min-h-[calc(var(--app-height,1vh)*100)] md:h-auto md:min-h-0'
      )}
      style={isDesktopModal ? undefined : containerStyle}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'tween', duration: 0.25, ease: 'easeInOut' }}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-20 rounded-full p-2 transition-colors md:top-5 md:right-5 md:bg-gray-100 md:hover:bg-gray-200"
        aria-label="Close"
      >
        <X className="w-6 h-6 text-white md:text-gray-700" />
      </button>

      {/* Gradient Header with Illustration - 75% height */}
      <GradientHeader
        variant="logo-only"
        height={resolvedHeaderHeight}
        style={headerHeightStyle}
        className={resolvedHeaderClassName}
        isPhoneNumberHeader
      />


      {/* Bottom Sheet - fills remaining 50% */}
      <BottomSheet className={bottomSheetClasses}>
        <motion.form
          className="flex-1 flex flex-col md:mx-auto md:w-full md:max-w-none md:flex-none md:px-10 md:pt-14 md:pb-9"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleFormSubmit}
          noValidate
        >
          {/* Title Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-medium mb-1">
              Account
            </h1>
            <p className="text-gray-500 text-sm">
              Login/Create your account
            </p>
          </div>

          {/* Phone Input Section */}
          <div>
            <label className="block text-xs font-semibold tracking-wider mb-2">
              PHONE NUMBER
            </label>
            <PhoneInput
              value={phoneNumber}
              onChange={onPhoneChange}
              placeholder=""
              error={error || undefined}
            />
          </div>

          <Checkbox
            id="login-consent"
            checked={hasAcceptedTerms}
            onChange={setHasAcceptedTerms}
            descriptionId="login-consent-description"
            className="my-3"
          >
            By clicking, I accept the{' '}
            <Link
              href="/terms-of-service"
              className="font-semibold text-gray-900 hover:underline"
              onClick={(event) => event.stopPropagation()}
            >
              Terms & Conditions
            </Link>{' '}
            &{' '}
            <Link
              href="/privacy-policy"
              className="font-semibold text-gray-900 hover:underline"
              onClick={(event) => event.stopPropagation()}
            >
              Privacy Policy
            </Link>
          </Checkbox>

          <Checkbox
            id="login-whatsapp-consent"
            checked={hasWhatsAppConsent}
            onChange={setHasWhatsAppConsent}
            descriptionId="login-whatsapp-consent-description"
            className="mb-6"
          >
            {WHATSAPP_CONSENT_COPY_BEFORE}
            <WhatsAppLogo />
            {WHATSAPP_CONSENT_COPY_AFTER}
          </Checkbox>

          {/* Spacer to push button to bottom */}
          <div className="flex-1 md:hidden" />

          {/* Continue Button */}
          <motion.button
            type="submit"
            disabled={!canContinue}
            className={cn(
              'w-full cursor-pointer rounded-full py-4 font-semibold text-base transition-all duration-300 md:py-3.5',
              canContinue
                ? 'bg-wc-blue-500 text-white shadow-lg shadow-wc-blue-500/30 hover:bg-wc-blue-600 active:scale-[0.98]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            )}
            whileTap={canContinue ? { scale: 0.98 } : {}}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending OTP...
              </span>
            ) : (
              'Continue'
            )}
          </motion.button>
        </motion.form>
      </BottomSheet>
    </motion.div>
  );
};
