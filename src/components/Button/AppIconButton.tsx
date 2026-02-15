import * as React from "react";
import { ReactNode } from "react";
import IconButton from "@mui/material/IconButton";
import { SxProps } from "@mui/system";
import { Theme } from "@mui/material/styles";

interface Props {
  icon: ReactNode;
  edge?: false | "end" | "start" | undefined;
  onClick?: () => void;
  sx?: SxProps<Theme>;
}

export default function AppIconButton({ icon, onClick }: Props) {
  return (
    <IconButton color="inherit" edge="start" onClick={onClick}>
      {icon}
    </IconButton>
  );
}
