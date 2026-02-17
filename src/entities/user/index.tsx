import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";
import { EntityType } from "@/entities/entity.config";
import HeadCell from "@/types/HeadCell";
import { UserDTO, UserDTOFilter } from "@/entities/user/dto";
import { UserDTOFilterSchema } from "@/entities/user/schema";

const USER_HEAD_CELLS: readonly HeadCell<UserDTO>[] = [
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
      <HierarchyBreadcrumb type={EntityType.office} id={id as string} />
    ),
  },
];

const defaultUserDTOFilter: UserDTOFilter = {
  name: "",
  email: "",
  phone: "",
};

export { USER_HEAD_CELLS, defaultUserDTOFilter, UserDTOFilterSchema };
export type { UserDTO, UserDTOFilter };
