"use client";

import { Fragment } from "react";
import EntityPage from "@/ui/EntityPage";
import { SectorDTO } from "@/dto/SectorDTO";
import { HeadCell } from "@/components/Table/utils";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";

export default function Page() {
  const headCells: readonly HeadCell<SectorDTO>[] = [
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      label: "Name",
    },
    {
      id: "serviceId",
      numeric: false,
      disablePadding: true,
      label: "Service",
      children: (_, id: string | number | boolean) => (
        <HierarchyBreadcrumb type={"service"} id={id as string} />
      ),
    },
  ];

  return (
    <Fragment>
      <EntityPage<SectorDTO>
        title={"Sectors"}
        entity={"sectors"}
        headCells={headCells}
      />
    </Fragment>
  );
}
