"use client";

import * as React from "react";
import { Fragment, ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import AppListItems from "@/components/List/AppListItems";
import { AppDrawerHeader } from "@/components/Drawer/AppDrawerHeader";
import { AppDrawer } from "@/components/Drawer/AppDrawer";
import { MENU_ITEMS } from "@/config/menu.config";
import { useRouter } from "next/navigation";
import SelectContent from "@/components/SelectContent";

interface Props {
  children: ReactNode;
}

export default function MiniDrawer({ children }: Props) {
  const router = useRouter();

  async function handleClickItem(id: string) {
    const items = MENU_ITEMS.flatMap((e) => e);
    const found = items.find((item) => item.id === id);
    if (found) {
      router.push(found?.path);
    }
  }

  return (
    <Fragment>
      <AppDrawer component={"nav"} variant="permanent" open={true}>
        <AppDrawerHeader>
          <Typography variant="h6" noWrap align={"center"}>
            {"Application"}
          </Typography>
        </AppDrawerHeader>
        <Divider />
        <Box padding={2}>
          <SelectContent />
        </Box>
        <Divider />
        <AppListItems
          open={true}
          items={MENU_ITEMS}
          onClickItem={handleClickItem}
        />
      </AppDrawer>
      <Box component="main" sx={{ ml: "248px" }}>
        {children}
      </Box>
    </Fragment>
  );
}
