"use client";

import { styled } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";

export const AppDrawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  // width: `${STYLE_CONFIG.drawerWidth}px`,
  // flexShrink: 0,
  // whiteSpace: "nowrap",
  // boxSizing: "border-box",
}));
