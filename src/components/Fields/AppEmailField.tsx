import TextField from "@mui/material/TextField";

interface EmailFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}

export default function AppEmailField({
  id,
  label,
  value,
  onChange,
  error = false,
  helperText = "",
}: EmailFieldProps) {
  return (
    <TextField
      fullWidth
      id={id}
      name={id}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      type="email"
      error={error}
      helperText={helperText}
      placeholder="exemple@domaine.com"
    />
  );
}
