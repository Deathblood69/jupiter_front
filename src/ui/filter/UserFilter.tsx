import { Fragment, useState } from "react";
import SearchBar from "@/components/Search/SearchBar";
import { Grid } from "@mui/material";
import { defaultUserDTOFilter, UserDTOFilter } from "@/dto/UserDTO";

interface Props {
  value: UserDTOFilter;
}

export default function UserFilter({ value }: Props) {
  const [state, setState] = useState<UserDTOFilter>({
    ...defaultUserDTOFilter,
    ...value,
  });

  function handleChange(key: string, value: string) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <Fragment>
      <Grid size={6}>
        <SearchBar
          id={"name"}
          title="Name"
          defaultValue={state.name}
          onInputChange={(value) => handleChange("name", value)}
        />
      </Grid>
      <Grid size={6}>
        <SearchBar
          id={"email"}
          title="Email"
          defaultValue={state.email}
          onInputChange={(value) => handleChange("email", value)}
        />
      </Grid>
      <Grid size={6}>
        <SearchBar
          id={"phone"}
          title="Phone"
          defaultValue={state.phone}
          onInputChange={(value) => handleChange("phone", value)}
        />
      </Grid>
      <Grid size={6}>
        <SearchBar
          id={"officeId"}
          title="Office"
          defaultValue={state.officeId}
          onInputChange={(value) => handleChange("office", value)}
        />
      </Grid>
    </Fragment>
  );
}
