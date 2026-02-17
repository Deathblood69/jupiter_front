import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  id: string;
  title: string;
  defaultValue: string;
  onInputChange: (value: string) => void;
}

export default function SearchBar({
  id,
  title,
  defaultValue,
  onInputChange,
}: Props) {
  return (
    <Autocomplete
      fullWidth={true}
      freeSolo
      defaultValue={defaultValue}
      onInputChange={(_, newValue) => onInputChange(newValue)}
      disableClearable
      options={[]}
      renderInput={(params) => (
        <TextField {...params} name={id} label={title} type="search" />
      )}
    />
  );
}
