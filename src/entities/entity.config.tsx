import { ReactNode } from "react";
import { EndpointAPI } from "@/types/EndpointAPI";
import {
  defaultUserDTOFilter,
  USER_HEAD_CELLS,
  UserDTO,
  UserDTOFilter,
  UserDTOFilterSchema,
} from "@/entities/user";
import {
  defaultServiceDTOFilter,
  SERVICE_HEAD_CELLS,
  ServiceDTO,
  ServiceDTOFilter,
  ServiceDTOFilterSchema,
} from "@/entities/service";
import HeadCell from "@/types/HeadCell";
import {
  defaultSectorDTOFilter,
  SECTOR_HEAD_CELLS,
  SectorDTO,
  SectorDTOFilter,
  SectorDTOFilterSchema,
} from "@/entities/sector";
import {
  defaultOfficeDTOFilter,
  OFFICE_HEAD_CELLS,
  OfficeDTO,
  OfficeDTOFilter,
  OfficeDTOFilterSchema,
} from "@/entities/office";
import {
  defaultEnterpriseDTOFilter,
  ENTERPRISE_HEAD_CELLS,
  EnterpriseDTO,
  EnterpriseDTOFilter,
  EnterpriseFilterSchema,
} from "@/entities/enterprise";
import { GenericFilter } from "@/components/Filter/GenericFilter";
import AppNameField from "@/components/Fields/AppNameField";
import AppPhoneField from "@/components/Fields/AppPhoneField";
import AppEmailField from "@/components/Fields/AppEmailField";

export enum EntityType {
  enterprise = "enterprise",
  service = "service",
  sector = "sector",
  office = "office",
  user = "user",
}

export interface EntityDTOMap {
  [EntityType.enterprise]: EnterpriseDTO;
  [EntityType.office]: OfficeDTO;
  [EntityType.sector]: SectorDTO;
  [EntityType.service]: ServiceDTO;
  [EntityType.user]: UserDTO;
}

export const ENTITY_CONFIG: Record<EntityType, EntityConfig<never>> = {
  [EntityType.enterprise]: {
    name: "Enterprise",
    pluralName: "Enterprises",
    defaultSort: "name",
    api: EndpointAPI.enterprises,
    headCells: ENTERPRISE_HEAD_CELLS,
    filter: (
      <GenericFilter<EnterpriseDTOFilter>
        defaultValue={defaultEnterpriseDTOFilter}
        schema={EnterpriseFilterSchema}
        fields={[{ id: "name", label: "Name", component: AppNameField }]}
      />
    ),
  },
  [EntityType.office]: {
    name: "Office",
    pluralName: "Offices",
    defaultSort: "name",
    api: EndpointAPI.offices,
    headCells: OFFICE_HEAD_CELLS,
    filter: (
      <GenericFilter<OfficeDTOFilter>
        defaultValue={defaultOfficeDTOFilter}
        schema={OfficeDTOFilterSchema}
        fields={[{ id: "name", label: "Name", component: AppNameField }]}
      />
    ),
  },
  [EntityType.sector]: {
    name: "Sector",
    pluralName: "Sectors",
    defaultSort: "name",
    api: EndpointAPI.sectors,
    headCells: SECTOR_HEAD_CELLS,
    filter: (
      <GenericFilter<SectorDTOFilter>
        defaultValue={defaultSectorDTOFilter}
        schema={SectorDTOFilterSchema}
        fields={[{ id: "name", label: "Name", component: AppNameField }]}
      />
    ),
  },
  [EntityType.service]: {
    name: "Service",
    pluralName: "Services",
    defaultSort: "name",
    api: EndpointAPI.services,
    headCells: SERVICE_HEAD_CELLS,
    filter: (
      <GenericFilter<ServiceDTOFilter>
        defaultValue={defaultServiceDTOFilter}
        schema={ServiceDTOFilterSchema}
        fields={[{ id: "name", label: "Name", component: AppNameField }]}
      />
    ),
  },
  [EntityType.user]: {
    name: "User",
    pluralName: "Users",
    defaultSort: "name",
    api: EndpointAPI.users,
    headCells: USER_HEAD_CELLS,
    filter: (
      <GenericFilter<UserDTOFilter>
        defaultValue={defaultUserDTOFilter}
        schema={UserDTOFilterSchema}
        fields={[
          { id: "name", label: "Name", component: AppNameField },
          { id: "email", label: "Email", component: AppEmailField },
          { id: "phone", label: "Phone", component: AppPhoneField },
        ]}
      />
    ),
  },
};

export interface EntityConfig<T> {
  name: string;
  pluralName: string;
  defaultSort: keyof T;
  api: EndpointAPI;
  headCells: readonly HeadCell<T>[];
  filter: ReactNode;
}
