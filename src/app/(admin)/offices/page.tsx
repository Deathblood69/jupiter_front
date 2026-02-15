"use client";

import { Fragment } from "react";
import EntityPage from "@/ui/EntityPage";
import { OfficeDTO } from "@/dto/OfficeDTO";
import { HeadCell } from "@/components/Table/utils";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";

export default function Page() {
  const headCells: readonly HeadCell<OfficeDTO>[] = [
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      label: "Name",
    },
    {
      id: "sectorId",
      numeric: false,
      disablePadding: true,
      label: "Sector",
      children: (_, id: string | number | boolean) => (
        <HierarchyBreadcrumb type={"sector"} id={id as string} />
      ),
    },
  ];

  return (
    <Fragment>
      <EntityPage<OfficeDTO>
        title={"Offices"}
        entity={"offices"}
        headCells={headCells}
      />
    </Fragment>
  );
}
