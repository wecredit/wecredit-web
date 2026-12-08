'use client';

import Link from 'next/link';
import InputField from '@/components/forms/input-field';
import ButtonGroup from '@/components/forms/button-group';
import DateOfBirthField from '@/components/forms/date-of-birth-field';
import { Checkbox } from '@/components/shared';
import { useAuth } from '@/hooks/use-auth';
import {
  WHATSAPP_CONSENT_COPY_AFTER,
  WHATSAPP_CONSENT_COPY_BEFORE,
} from '@/lib/whatsapp-consent';
import { sanitizeNumericInput } from '@/lib/utils/form-helpers';
import {
  GENDER_OPTIONS,
  type EligibilityCheckFormValues,
} from './eligibility-check-form.config';
import { WhatsAppLogo } from '../auth/screens/phone-step-screen';

interface EligibilityCheckFieldsProps {
  formValues: EligibilityCheckFormValues;
  formErrors: Record<string, string>;
  handleFieldChange: (key: keyof EligibilityCheckFormValues, value: string) => void;
  hasBureauConsent: boolean;
  onBureauConsentChange: (value: boolean) => void;
  hasWhatsAppConsent: boolean;
  onWhatsAppConsentChange: (value: boolean) => void;
}

const EligibilityCheckFields = ({
  formValues,
  formErrors,
  handleFieldChange,
  hasBureauConsent,
  onBureauConsentChange,
  hasWhatsAppConsent,
  onWhatsAppConsentChange,
}: EligibilityCheckFieldsProps): React.ReactNode => {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="lead-form-label">
            First Name <span className="text-red-500">*</span>
          </label>
          <InputField
            label="First Name"
            value={formValues.firstName}
            onChange={(value) => handleFieldChange('firstName', value)}
            placeholder="First Name"
            error={formErrors.firstName}
            required
            autoComplete="given-name"
          />
        </div>
        <div>
          <label className="lead-form-label">
            Last Name <span className="text-red-500">*</span>
          </label>
          <InputField
            label="Last Name"
            value={formValues.lastName}
            onChange={(value) => handleFieldChange('lastName', value)}
            placeholder="Enter Last Name"
            error={formErrors.lastName}
            required
            autoComplete="family-name"
          />
        </div>
      </div>

      <div>
        <label className="lead-form-label">
          Gender <span className="text-red-500">*</span>
        </label>
        <ButtonGroup
          options={GENDER_OPTIONS}
          value={formValues.gender}
          onChange={(value) => handleFieldChange('gender', value)}
          error={formErrors.gender}
        />
      </div>

      <div>
        <label className="lead-form-label">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <InputField
          label="Phone Number"
          value={formValues.phoneNumber}
          onChange={(value) =>
            handleFieldChange('phoneNumber', sanitizeNumericInput(value, 10))
          }
          placeholder="Enter Phone Number"
          error={formErrors.phoneNumber}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          required
          disabled={isAuthenticated}
          autoComplete="tel"
        />
      </div>

      <div>
        <DateOfBirthField
          id="eligibility-check-dob"
          value={formValues.dob}
          onChange={(value) => handleFieldChange('dob', value)}
          error={formErrors.dob}
        />
      </div>

      <div>
        <label className="lead-form-label">
          PAN Card <span className="text-red-500">*</span>
        </label>
        <InputField
          label="PAN Card"
          value={formValues.pan}
          onChange={(value) =>
            handleFieldChange(
              'pan',
              value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 10)
            )
          }
          placeholder="Enter 10- digit PAN"
          error={formErrors.pan}
          type="text"
          maxLength={10}
          required
          autoComplete="off"
        />
      </div>

      <div>
        <label className="lead-form-label">
          Pin Code <span className="text-red-500">*</span>
        </label>
        <InputField
          label="Pin Code"
          value={formValues.pincode}
          onChange={(value) =>
            handleFieldChange('pincode', sanitizeNumericInput(value, 6))
          }
          placeholder="Enter Pin Code"
          error={formErrors.pincode}
          type="text"
          inputMode="numeric"
          maxLength={6}
          required
          autoComplete="postal-code"
        />
      </div>

      <div>
        <label className="lead-form-label">Personal Email Id (optional)</label>
        <InputField
          label="Personal Email Id"
          value={formValues.email}
          onChange={(value) => handleFieldChange('email', value)}
          placeholder="Enter Personal Email Id"
          error={formErrors.email}
          type="email"
          autoComplete="email"
        />
      </div>

      <div className="space-y-3">
        <Checkbox
          id="eligibility-check-bureau-consent"
          checked={hasBureauConsent}
          onChange={onBureauConsentChange}
          descriptionId="eligibility-check-bureau-consent-description"
          inputClassName="accent-brand-primary"
        >
          I authorize WeCredit to fetch my credit report from credit bureaus and agree to the{' '}
          <Link
            href="/partner-terms-and-conditions/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-primary underline"
            onClick={(event) => event.stopPropagation()}
          >
            Terms
          </Link>{' '}
          &amp;{' '}
          <Link
            href="/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-primary underline"
            onClick={(event) => event.stopPropagation()}
          >
            Privacy Policy
          </Link>
        </Checkbox>
        {formErrors.bureauConsent ? (
          <p className="text-xs text-red-600">{formErrors.bureauConsent}</p>
        ) : null}

        <Checkbox
          id="eligibility-check-whatsapp-consent"
          checked={hasWhatsAppConsent}
          onChange={onWhatsAppConsentChange}
          descriptionId="eligibility-check-whatsapp-consent-description"
          inputClassName="accent-brand-primary"
        >
          {WHATSAPP_CONSENT_COPY_BEFORE}
          <WhatsAppLogo />
          {WHATSAPP_CONSENT_COPY_AFTER}
        </Checkbox>
      </div>
    </>
  );
};

export default EligibilityCheckFields;
