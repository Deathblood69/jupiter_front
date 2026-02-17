import HierarchyBreadcrumb from "@/ui/HierarchyBreadcrumb";
import { EndpointAPI } from "@/types/EndpointAPI";
import { EntityConfig } from "@/types/EntityConfig";
import UserFilter from "@/ui/filter/UserFilter";
import { Fragment } from "react";

export enum EntityType {
  enterprise = "enterprise",
  service = "service",
  sector = "sector",
  office = "office",
  user = "user",
}

export const ENTITY_CONFIG: Record<EntityType, EntityConfig<never>> = {
  [EntityType.enterprise]: {
    name: "Enterprise",
    pluralName: "Enterprises",
    api: EndpointAPI.enterprises,
    headCells: [
      {
        id: "name",
        numeric: false,
        disablePadding: true,
        label: "Name",
      },
    ],
    defaultSort: "name",
    filter: <Fragment />,
  },
  [EntityType.service]: {
    name: "Service",
    pluralName: "Services",
    api: EndpointAPI.services,
    headCells: [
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
    ],
    defaultSort: "name",
    filter: <Fragment />,
  },
  [EntityType.sector]: {
    name: "Sector",
    pluralName: "Sectors",
    api: EndpointAPI.sectors,
    headCells: [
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
    ],
    defaultSort: "name",
    filter: <Fragment />,
  },
  [EntityType.office]: {
    name: "Office",
    pluralName: "Offices",
    api: EndpointAPI.offices,
    headCells: [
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
    ],
    defaultSort: "name",
    filter: <Fragment />,
  },
  [EntityType.user]: {
    name: "User",
    pluralName: "Users",
    api: EndpointAPI.users,
    headCells: [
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
    ],
    defaultSort: "name",
    filter: <UserFilter />,
  },
};
