import TextField from "@mui/material/TextField";

interface PhoneFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}

export default function PhoneField({
  id,
  label,
  value,
  onChange,
  error = false,
  helperText = "",
}: PhoneFieldProps) {
  return (
    <TextField
      fullWidth
      id={id}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      type="tel"
      error={error}
      helperText={helperText}
      placeholder="+33 6 12 34 56 78"
    />
  );
}
