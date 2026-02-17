import { useState } from "react";
import TextField from "@mui/material/TextField";

interface PhoneFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
  maxLength?: number; // nombre max de chiffres
}

export default function AppPhoneField({
  id,
  label,
  value,
  onChange,
  error = false,
  helperText = "",
  maxLength = 11,
}: PhoneFieldProps) {
  const [internalValue, setInternalValue] = useState(value);

  function formatPhone(input: string) {
    const digits = input.replace(/\D/g, "");

    if (input.startsWith("+")) {
      const maxDigits = 11;
      const d = digits.slice(0, maxDigits);
      let formatted = "+";
      d.split("").forEach((digit, idx) => {
        if (idx === 0 || idx === 1) formatted += digit;
        else if (idx === 2) formatted += " " + digit;
        else if (idx >= 3 && idx <= 10) {
          if ((idx - 3) % 2 === 0) formatted += " ";
          formatted += digit;
        }
      });
      return formatted;
    } else if (/^\d{2}/.test(input)) {
      const maxDigits = 8;
      const d = digits.slice(0, maxDigits);
      let formatted = "";
      d.split("").forEach((digit, idx) => {
        if (idx % 2 === 0 && idx > 0) formatted += " ";
        formatted += digit;
      });
      return formatted;
    } else {
      return digits.replace(/(\d{2})(?=\d)/g, "$1 ");
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const formatted = formatPhone(e.target.value);
    setInternalValue(formatted);
    onChange(formatted);
  }

  return (
    <TextField
      fullWidth
      id={id}
      name={id}
      label={label}
      value={internalValue}
      onChange={handleChange}
      type="tel"
      error={error}
      helperText={helperText}
      placeholder="+33 6 12 34 56 78"
    />
  );
}
