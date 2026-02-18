"use client";

import { styled } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";

// Largeur du drawer
export const drawerWidth = 240;

export const AppDrawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    width: drawerWidth,
    boxSizing: "border-box",
  },
}));
