import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";

interface Props {
  search: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({ search, onSearch }: Props) {
  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <Autocomplete
        freeSolo
        value={search}
        onInputChange={(_, newValue) => onSearch(newValue)}
        disableClearable
        options={[]}
        renderInput={(params) => (
          <TextField {...params} label="Search input" type="search" />
        )}
      />
    </Stack>
  );
}
