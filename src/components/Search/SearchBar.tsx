import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  id: string;
  title: string;
  value: string;
  onInputChange: (value: string) => void;
}

export default function SearchBar({ id, title, value, onInputChange }: Props) {
  return (
    <Autocomplete
      fullWidth
      freeSolo
      value={value}
      onInputChange={(_, newValue) => onInputChange(newValue)}
      disableClearable
      options={[]}
      renderInput={(params) => (
        <TextField {...params} name={id} label={title} type="search" />
      )}
    />
  );
}
