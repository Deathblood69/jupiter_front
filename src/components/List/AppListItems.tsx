import { List } from "@mui/material";
import * as React from "react";
import { Fragment, ReactNode } from "react";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";

export interface AppListItem {
  id: string;
  children: string | ReactNode;
  icon?: ReactNode;
}

interface Props {
  open: boolean;
  items: AppListItem[] | AppListItem[][];
  onClickItem: (id: string) => void;
}

export default function AppListItems({ open, items, onClickItem }: Props) {
  return (
    <Fragment>
      <List>
        {items.map((item, index) => (
          <Fragment key={index}>
            {Array.isArray(item) ? (
              <Fragment>
                {index !== 0 && <Divider />}
                <AppListItems
                  open={open}
                  items={item}
                  onClickItem={onClickItem}
                />
              </Fragment>
            ) : (
              <ListItem disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  onClick={() => onClickItem(item.id)}
                  sx={[
                    {
                      minHeight: 48,
                      px: 2.5,
                    },
                    open
                      ? {
                          justifyContent: "initial",
                        }
                      : {
                          justifyContent: "center",
                        },
                  ]}
                >
                  <ListItemIcon
                    sx={[
                      {
                        minWidth: 0,
                        justifyContent: "center",
                      },
                      open
                        ? {
                            mr: 3,
                          }
                        : {
                            mr: "auto",
                          },
                    ]}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {typeof item.children === "string" ? (
                    <ListItemText
                      primary={item.children}
                      sx={[
                        open
                          ? {
                              opacity: 1,
                            }
                          : {
                              opacity: 0,
                            },
                      ]}
                    />
                  ) : (
                    item.children
                  )}
                </ListItemButton>
              </ListItem>
            )}
          </Fragment>
        ))}
      </List>
    </Fragment>
  );
}
