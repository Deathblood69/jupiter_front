"use client";

import { Fragment } from "react";
import EntityPage from "@/ui/EntityPage";
import { UserDTO } from "@/dto/UserDTO";
import { HeadCell } from "@/components/Table/utils";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";

export default function Page() {
  const headCells: readonly HeadCell<UserDTO>[] = [
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      label: "Name",
    },
    {
      id: "email",
      numeric: false,
      disablePadding: true,
      label: "Email",
    },
    {
      id: "phone",
      numeric: false,
      disablePadding: true,
      label: "Phone",
    },
    {
      id: "officeId",
      numeric: false,
      disablePadding: true,
      label: "Office",
      children: (_, id: string | number | boolean) => (
        <HierarchyBreadcrumb type={"office"} id={id as string} />
      ),
    },
  ];

  return (
    <Fragment>
      <EntityPage<UserDTO>
        title={"Users"}
        entity={"users"}
        headCells={headCells}
      />
    </Fragment>
  );
}
