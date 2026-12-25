'use client';

import type { ClipboardEvent } from 'react';
import PhoneInputLib, { isValidPhoneNumber } from 'react-phone-number-input';
import { phoneTypingRules } from '../lib/phoneRules';
import 'react-phone-number-input/style.css';

export { isValidPhoneNumber };

/** People type or paste 0300… after the +92; that 0 is not part of the number. */
const dropLocalZero = (v: string) => v.replace(/^\+920+/, '+92').replace(/^\+92$/, '');

type LandingPhoneInputProps = {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
};

export function LandingPhoneInput({
  id,
  name,
  value,
  onChange,
  onFocus,
  placeholder,
  required,
  className = '',
}: LandingPhoneInputProps) {
  return (
    <div dir="ltr" onFocus={onFocus}>
      <PhoneInputLib
        id={id}
        name={name}
        defaultCountry="PK"
        international
        countryCallingCodeEditable={false}
        limitMaxLength
        metadata={phoneTypingRules}
        autoComplete="tel"
        placeholder={placeholder}
        required={required}
        value={value || undefined}
        onChange={(val) => onChange(dropLocalZero(val ?? ''))}
        onPaste={(e: ClipboardEvent<HTMLInputElement>) => {
          const raw = e.clipboardData.getData('text').replace(/[^\d+]/g, '').replace(/^00/, '+');
          const pasted = dropLocalZero(raw.startsWith('0') ? `+92${raw.slice(1)}` : raw);
          if (isValidPhoneNumber(pasted)) { e.preventDefault(); onChange(pasted); }
        }}
        className={`${className} flex items-center gap-2 [&_.PhoneInputCountry]:mr-1 [&_.PhoneInputCountrySelect]:bg-inherit [&_.PhoneInputInput]:w-full [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:outline-none`}
      />
    </div>
  );
}
