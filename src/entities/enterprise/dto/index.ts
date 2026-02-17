export interface EnterpriseDTO {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  country: string;
  founded: string;
}

export interface EnterpriseDTOFilter {
  name: string;
}
