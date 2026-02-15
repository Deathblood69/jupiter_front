"use client";

import * as React from "react";
import { Fragment, ReactNode } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import MenuIcon from "@mui/icons-material/Menu";
import AppListItems, { AppListItem } from "@/components/AppListItems";
import {
  Apps,
  Business,
  Category,
  Gavel,
  Group,
  Home,
  Hub,
  Person,
  WorkOutline,
} from "@mui/icons-material";
import { DrawerHeader } from "@/components/Drawer/DrawerHeader";
import { STYLE_CONFIG } from "@/config/style.config";
import { AppBar } from "@/components/AppBar/AppBar";
import { Drawer } from "@/components/Drawer/Drawer";
import AppIconButton from "@/components/Button/AppIconButton";

interface Props {
  children: ReactNode;
}

const MENU_ITEMS: AppListItem[][] = [
  [{ icon: <Home />, children: "Home" }],
  [
    { icon: <Person />, children: "Users" },
    { icon: <WorkOutline />, children: "Offices" },
    { icon: <Category />, children: "Sectors" },
    { icon: <Hub />, children: "Services" },
    { icon: <Business />, children: "Enterprises" },
  ],
  [
    { icon: <Group />, children: "Groups" },
    { icon: <Gavel />, children: "Rights" },
    { icon: <Apps />, children: "Apps" },
  ],
];

export default function MiniDrawer({ children }: Props) {
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen((prevState) => !prevState);
  };

  return (
    <Fragment>
      <AppBar position="fixed">
        <Toolbar>
          <AppIconButton
            edge={"start"}
            icon={<MenuIcon />}
            onClick={handleDrawerOpen}
            sx={[
              {
                marginRight: 5,
              },
              open && { display: "none" },
            ]}
          />
          <Typography variant="h6" noWrap component="div">
            {"Application"}
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer component={"nav"} variant="permanent" open={open}>
        <DrawerHeader />
        <Divider />
        <AppListItems open={open} items={MENU_ITEMS} />
      </Drawer>
      <Box
        component="main"
        sx={{
          mt: STYLE_CONFIG.appBarHeight,
          ml: open ? "240px" : STYLE_CONFIG.appBarHeight,
          minHeight: `calc(100vh - ${STYLE_CONFIG.appBarHeight})`,
        }}
      >
        {children}
      </Box>
    </Fragment>
  );
}
