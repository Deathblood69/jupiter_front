import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  title: string;
  search: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({ title, search, onSearch }: Props) {
  return (
    <Autocomplete
      fullWidth={true}
      freeSolo
      value={search}
      onInputChange={(_, newValue) => onSearch(newValue)}
      disableClearable
      options={[]}
      renderInput={(params) => (
        <TextField {...params} label={title} type="search" />
      )}
    />
  );
}
