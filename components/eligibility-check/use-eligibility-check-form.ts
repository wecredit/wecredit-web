'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { queueEligibilityCheck } from '@/lib/api/eligibility-check-service';
import {
  ACCEPTED_CONSENT_DEFAULT,
  WHATSAPP_CONSENT_DEFAULT,
} from '@/lib/whatsapp-consent';
import {
  DEFAULT_ELIGIBILITY_CHECK_FORM_VALUES,
  buildEligibilityCheckPayload,
  validateEligibilityCheckForm,
  type EligibilityCheckFormValues,
} from './eligibility-check-form.config';

interface UseEligibilityCheckFormReturn {
  formValues: EligibilityCheckFormValues;
  formErrors: Record<string, string>;
  handleFieldChange: (key: keyof EligibilityCheckFormValues, value: string) => void;
  handleSubmit: () => Promise<void>;
  isSubmitting: boolean;
  canSubmit: boolean;
  hasBureauConsent: boolean;
  setHasBureauConsent: (value: boolean) => void;
  hasWhatsAppConsent: boolean;
  setHasWhatsAppConsent: (value: boolean) => void;
}

interface UseEligibilityCheckFormOptions {
  /** Opens the credit-score processing screen after local validation. */
  onProcessing?: () => void;
  initialValues?: EligibilityCheckFormValues | null;
}

export const useEligibilityCheckForm = (
  options: UseEligibilityCheckFormOptions = {}
): UseEligibilityCheckFormReturn => {
  const { initialValues, onProcessing } = options;
  const { isAuthenticated, user } = useAuth();
  const [formValues, setFormValues] = useState<EligibilityCheckFormValues>(
    initialValues ?? DEFAULT_ELIGIBILITY_CHECK_FORM_VALUES
  );
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [hasBureauConsent, setHasBureauConsent] = useState(ACCEPTED_CONSENT_DEFAULT);
  const [hasWhatsAppConsent, setHasWhatsAppConsent] = useState(WHATSAPP_CONSENT_DEFAULT);
  const isSubmitting = false;
  const hasPrefilledRef = useRef(Boolean(initialValues));
  const hasUserEditedRef = useRef(false);

  useEffect(() => {
    if (!isAuthenticated || !user || hasPrefilledRef.current) return;
    hasPrefilledRef.current = true;
    let isActive = true;

    void Promise.resolve().then(() => {
      if (!isActive || hasUserEditedRef.current) return;
      setFormValues((prev) => ({
        ...prev,
        ...(user.phoneNumber && !prev.phoneNumber ? { phoneNumber: user.phoneNumber } : {}),
        ...(user.email && !prev.email ? { email: user.email } : {}),
      }));
    });

    return () => {
      isActive = false;
    };
  }, [isAuthenticated, user]);


  const handleFieldChange = useCallback(
    (key: keyof EligibilityCheckFormValues, value: string): void => {
      hasUserEditedRef.current = true;
      setFormValues((prev) => ({ ...prev, [key]: value }));
      setFormErrors((prev) => {
        if (!(key in prev)) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    },
    []
  );

  const validateForm = useCallback((): boolean => {
    const errors = validateEligibilityCheckForm(formValues);
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formValues]);

  const handleSubmit = useCallback(async (): Promise<void> => {
    if (!hasBureauConsent) {
      setFormErrors((prev) => ({
        ...prev,
        bureauConsent: 'Please accept the authorization to fetch your credit report',
      }));
      return;
    }
    if (!validateForm()) return;

    const payload = buildEligibilityCheckPayload(
      formValues,
      hasBureauConsent,
      hasWhatsAppConsent
    );
    queueEligibilityCheck(payload);
    if (onProcessing) {
      onProcessing();
    }
  }, [formValues, hasBureauConsent, hasWhatsAppConsent, onProcessing, validateForm]);

  const canSubmit = useMemo((): boolean => {
    const requiredFilled =
      formValues.firstName.trim() &&
      formValues.lastName.trim() &&
      formValues.gender.trim() &&
      formValues.phoneNumber.replace(/\D/g, '').length === 10 &&
      formValues.dob.trim() &&
      formValues.pan.trim() &&
      formValues.pincode.replace(/\D/g, '').length === 6;
    return Boolean(requiredFilled && hasBureauConsent);
  }, [formValues, hasBureauConsent]);

  const handleBureauConsentChange = useCallback((value: boolean): void => {
    setHasBureauConsent(value);
    if (value) {
      setFormErrors((prev) => {
        if (!prev.bureauConsent) return prev;
        const next = { ...prev };
        delete next.bureauConsent;
        return next;
      });
    }
  }, []);

  return {
    formValues,
    formErrors,
    handleFieldChange,
    handleSubmit,
    isSubmitting,
    canSubmit,
    hasBureauConsent,
    setHasBureauConsent: handleBureauConsentChange,
    hasWhatsAppConsent,
    setHasWhatsAppConsent,
  };
};
