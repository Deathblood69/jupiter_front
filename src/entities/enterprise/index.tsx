import HeadCell from "@/types/HeadCell";
import { EnterpriseDTO, EnterpriseDTOFilter } from "@/entities/enterprise/dto";
import { EnterpriseFilterSchema } from "@/entities/enterprise/schema";

const ENTERPRISE_HEAD_CELLS: readonly HeadCell<EnterpriseDTO>[] = [
  {
    id: "name",
    numeric: false,
    disablePadding: true,
    label: "Name",
  },
];

const defaultEnterpriseDTOFilter: EnterpriseDTOFilter = {
  name: "",
};

export {
  ENTERPRISE_HEAD_CELLS,
  defaultEnterpriseDTOFilter,
  EnterpriseFilterSchema,
};
export type { EnterpriseDTO, EnterpriseDTOFilter };
