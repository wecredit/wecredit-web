/**
 * Reusable consent checkbox component shared across loan forms.
 * Keeps the consent wording, styling, and error display consistent.
 */
'use client';

import Link from 'next/link';
import { Checkbox } from '@/components/shared';
import { cn } from '@/lib/utils';

interface ConsentCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  className?: string;
}

const ConsentCheckbox = ({
  id,
  checked,
  onChange,
  error,
  className,
}: ConsentCheckboxProps): React.ReactNode => {
  let errorMessage: React.ReactNode = null;
  if (error) {
    errorMessage = <p className="ml-8 text-xs text-red-600">{error}</p>;
  }

  return (
    <div className={cn('space-y-2', className)}>
      <Checkbox
        id={id}
        checked={checked}
        onChange={onChange}
        labelClassName="text-sm text-gray-700"
        inputClassName="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500"
      >
        I agree to the{' '}
        <Link
          target="_blank"
          href="/terms-of-service"
          className="text-blue-600 underline"
          onClick={(event) => event.stopPropagation()}
        >
          Terms of Service{' '}
        </Link>
        of WeCredit.{' '}
      </Checkbox>
      {errorMessage}
    </div>
  );
};

export default ConsentCheckbox;
