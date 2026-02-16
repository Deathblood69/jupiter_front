"use client";

import * as React from "react";
import { Fragment, ReactNode } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import MenuIcon from "@mui/icons-material/Menu";
import AppListItems from "@/components/List/AppListItems";
import { AppDrawerHeader } from "@/components/Drawer/AppDrawerHeader";
import { STYLE_CONFIG } from "@/config/style.config";
import { AppBar } from "@/components/AppBar/AppBar";
import { AppDrawer } from "@/components/Drawer/AppDrawer";
import AppIconButton from "@/components/Button/AppIconButton";
import { MENU_ITEMS } from "@/config/menu.config";
import { useRouter } from "next/navigation";

interface Props {
  children: ReactNode;
}

export default function MiniDrawer({ children }: Props) {
  const router = useRouter();

  const [open, setOpen] = React.useState(false);

  function handleDrawerOpen() {
    setOpen((prevState) => !prevState);
  }

  async function handleClickItem(id: string) {
    const items = MENU_ITEMS.flatMap((e) => e);
    const found = items.find((item) => item.id === id);
    if (found) {
      router.push(found?.path);
    }
  }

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
      <AppDrawer component={"nav"} variant="permanent" open={open}>
        <AppDrawerHeader />
        <Divider />
        <AppListItems
          open={open}
          items={MENU_ITEMS}
          onClickItem={handleClickItem}
        />
      </AppDrawer>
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
