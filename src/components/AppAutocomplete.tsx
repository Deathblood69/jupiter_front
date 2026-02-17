import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  id: string;
  title: string;
  value: string;
  onInputChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}

export default function AppAutocomplete({
  id,
  title,
  value,
  onInputChange,
  helperText = "",
}: Props) {
  return (
    <Autocomplete
      fullWidth
      freeSolo
      value={value}
      onInputChange={(_, newValue: string) => onInputChange(newValue)}
      disableClearable
      options={[]}
      renderInput={(params) => (
        <TextField
          {...params}
          name={id}
          label={title}
          type="search"
          error={!!helperText}
          helperText={helperText}
        />
      )}
    />
  );
}
