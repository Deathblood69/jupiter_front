import { Fragment } from "react";
import EntityPage from "@/ui/EntityPage";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";
import { HeadCell } from "@/components/Table/utils";

export default function Page() {
  const headCells: readonly HeadCell<EnterpriseDTO>[] = [
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      label: "Name",
    },
  ];

  return (
    <Fragment>
      <EntityPage<EnterpriseDTO>
        title={"Enterprises"}
        entity={"enterprises"}
        headCells={headCells}
      />
    </Fragment>
  );
}
