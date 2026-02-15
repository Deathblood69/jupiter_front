"use client";

import { Fragment } from "react";
import EntityPage from "@/ui/EntityPage";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { HeadCell } from "@/components/Table/utils";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";

export default function Page() {
  const headCells: readonly HeadCell<ServiceDTO>[] = [
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      label: "Name",
    },
    {
      id: "enterpriseId",
      numeric: false,
      disablePadding: true,
      label: "Enterprise",
      children: (_, id: string | number | boolean) => (
        <HierarchyBreadcrumb type={"enterprise"} id={id as string} />
      ),
    },
  ];

  return (
    <Fragment>
      <EntityPage<ServiceDTO>
        title={"Services"}
        entity={"services"}
        headCells={headCells}
      />
    </Fragment>
  );
}
