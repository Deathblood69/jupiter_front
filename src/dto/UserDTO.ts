export interface UserDTO {
  id: string;
  name: string;
  email: string;
  phone: string;
  officeId: string;
}

export interface UserDTOFilter {
  name: string;
  email: string;
  phone: string;
  officeId: string;
}

export const defaultUserDTOFilter: UserDTOFilter = {
  name: "",
  email: "",
  phone: "",
  officeId: "",
};
