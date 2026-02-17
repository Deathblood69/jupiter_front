import HeadCell from "@/types/HeadCell";
import { ServiceDTO, ServiceDTOFilter } from "@/entities/service/dto";
import { ServiceDTOFilterSchema } from "@/entities/service/schema";
import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";
import { EntityType } from "@/entities/entity.config";

const SERVICE_HEAD_CELLS: readonly HeadCell<ServiceDTO>[] = [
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
      <HierarchyBreadcrumb type={EntityType.enterprise} id={id as string} />
    ),
  },
];

const defaultServiceDTOFilter: ServiceDTOFilter = {
  name: "",
};

export { SERVICE_HEAD_CELLS, defaultServiceDTOFilter, ServiceDTOFilterSchema };
export type { ServiceDTO, ServiceDTOFilter };
