"use client";

import * as React from "react";
import { useEffect } from "react";
import MuiAvatar from "@mui/material/Avatar";
import MuiListItemAvatar from "@mui/material/ListItemAvatar";
import MenuItem from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Select, { SelectChangeEvent, selectClasses } from "@mui/material/Select";
import { styled } from "@mui/material/styles";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import { useGetEntities } from "@/hooks/useGetEntities";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";
import { EndpointAPI } from "@/types/EndpointAPI";

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  color: (theme.vars || theme).palette.text.secondary,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
  minWidth: 0,
  marginRight: 12,
});

export default function SelectContent() {
  const { data, isLoading } = useGetEntities<EnterpriseDTO>(
    EndpointAPI.enterprises,
  );
  const [company, setCompany] = React.useState("");

  useEffect(() => {
    if (!company && data?.length) {
      setCompany(data[0].id);
    }
  }, [company, data]);

  const handleChange = (event: SelectChangeEvent) => {
    setCompany(event.target.value as string);
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <Select
      labelId="company-select"
      id="company-simple-select"
      value={company}
      onChange={handleChange}
      displayEmpty
      inputProps={{ "aria-label": "Select company" }}
      fullWidth
      MenuProps={{
        PaperProps: {
          sx: { maxHeight: 300 },
        },
      }}
      sx={{
        width: 215,
        [`& .${selectClasses.select}`]: {
          display: "flex",
          alignItems: "center",
          gap: "4px",
          pl: 1,
        },
      }}
    >
      <ListSubheader>Enterprises</ListSubheader>
      {data?.map((item) => (
        <MenuItem key={item.id} value={item.id}>
          <ListItemAvatar>
            <Avatar alt={item.name}>
              <DevicesRoundedIcon sx={{ fontSize: "1rem" }} />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary={item.name} secondary={item.founded} />
        </MenuItem>
      ))}
    </Select>
  );
}
