import HeadCell from "@/types/HeadCell";
import { SectorDTO, SectorDTOFilter } from "@/entities/sector/dto";
import { SectorDTOFilterSchema } from "@/entities/sector/schema";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";
import { EntityType } from "@/entities/entity.config";

const SECTOR_HEAD_CELLS: readonly HeadCell<SectorDTO>[] = [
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
      <HierarchyBreadcrumb type={EntityType.service} id={id as string} />
    ),
  },
];

const defaultSectorDTOFilter: SectorDTOFilter = {
  name: "",
};

export { SECTOR_HEAD_CELLS, defaultSectorDTOFilter, SectorDTOFilterSchema };
export type { SectorDTO, SectorDTOFilter };
