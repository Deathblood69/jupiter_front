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
import * as React from "react";
import { PATHS_CONFIG } from "@/config/paths.config";

const items = {
  apps: { id: "9", icon: <Apps />, children: "Apps", path: PATHS_CONFIG.apps },
  enterprises: {
    id: "6",
    icon: <Business />,
    children: "Enterprises",
    path: PATHS_CONFIG.enterprises,
  },
  groups: {
    id: "7",
    icon: <Group />,
    children: "Groups",
    path: PATHS_CONFIG.groups,
  },
  home: { id: "1", icon: <Home />, children: "Home", path: PATHS_CONFIG.home },
  offices: {
    id: "3",
    icon: <WorkOutline />,
    children: "Offices",
    path: PATHS_CONFIG.offices,
  },
  rights: {
    id: "8",
    icon: <Gavel />,
    children: "Rights",
    path: PATHS_CONFIG.rights,
  },
  sectors: {
    id: "4",
    icon: <Category />,
    children: "Sectors",
    path: PATHS_CONFIG.sectors,
  },
  services: {
    id: "5",
    icon: <Hub />,
    children: "Services",
    path: PATHS_CONFIG.services,
  },
  users: {
    id: "2",
    icon: <Person />,
    children: "Users",
    path: PATHS_CONFIG.users,
  },
};

export const MENU_ITEMS = [
  [items.home],
  [
    items.users,
    items.offices,
    items.sectors,
    items.services,
    items.enterprises,
  ],
  [items.groups, items.rights, items.apps],
];
