import HeadCell from "@/types/HeadCell";
import { OfficeDTO, OfficeDTOFilter } from "@/entities/office/dto";
import { OfficeDTOFilterSchema } from "@/entities/office/schema";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";
import { EntityType } from "@/entities/entity.config";

const OFFICE_HEAD_CELLS: readonly HeadCell<OfficeDTO>[] = [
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
      <HierarchyBreadcrumb type={EntityType.sector} id={id as string} />
    ),
  },
];

const defaultOfficeDTOFilter: OfficeDTOFilter = {
  name: "",
};

export { OFFICE_HEAD_CELLS, defaultOfficeDTOFilter, OfficeDTOFilterSchema };
export type { OfficeDTO, OfficeDTOFilter };
