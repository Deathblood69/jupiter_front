import TextField from "@mui/material/TextField";

interface NameFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}

export default function AppNameField({
  id,
  label,
  value,
  onChange,
  error = false,
  helperText = "",
}: NameFieldProps) {
  return (
    <TextField
      fullWidth
      id={id}
      name={id}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      type="text"
      error={error}
      helperText={helperText}
      placeholder="Nom complet"
    />
  );
}
