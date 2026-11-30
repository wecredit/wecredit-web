'use client';

import { cn } from '@/lib/utils';
import type { CheckboxProps } from './checkbox.types';

const CHECKBOX_INPUT_CLASS =
  'mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-wc-blue-500 focus:ring-2 focus:ring-wc-blue-500 disabled:cursor-not-allowed';

const CHECKBOX_LABEL_CLASS = 'text-xs leading-5 text-gray-500';

/**
 * Labeled checkbox with consistent auth/form styling.
 * Pass label content as children; links inside should stopPropagation on click.
 */
const Checkbox = ({
  id,
  checked,
  onChange,
  children,
  descriptionId,
  className,
  labelClassName,
  inputClassName,
  disabled = false,
}: CheckboxProps): React.ReactNode => {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        aria-describedby={descriptionId}
        className={cn(CHECKBOX_INPUT_CLASS, inputClassName)}
      />
      <label
        htmlFor={id}
        id={descriptionId}
        className={cn(CHECKBOX_LABEL_CLASS, labelClassName)}
      >
        {children}
      </label>
    </div>
  );
};

export default Checkbox;
