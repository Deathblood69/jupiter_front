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
}
