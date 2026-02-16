"use client";

import { useMemo } from "react";
import useGetEntityById from "@/hooks/useGetEntityById";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { SectorDTO } from "@/dto/SectorDTO";
import { OfficeDTO } from "@/dto/OfficeDTO";
import { PATHS_CONFIG } from "@/config/paths.config";

import { EndpointAPI } from "@/types/EndpointAPI";
import { EntityType } from "@/config/entity.config";

export function useHierarchyBreadcrumb(type: EntityType, id: string) {
  // Niveau le plus bas
  const { data: office } = useGetEntityById<OfficeDTO>(
    EndpointAPI.offices,
    type === "office" ? id : undefined,
  );

  const { data: sector } = useGetEntityById<SectorDTO>(
    EndpointAPI.sectors,
    type === "sector" ? id : office?.sectorId,
  );

  const { data: service } = useGetEntityById<ServiceDTO>(
    EndpointAPI.services,
    type === "service" ? id : sector?.serviceId,
  );

  const { data: enterprise } = useGetEntityById<EnterpriseDTO>(
    EndpointAPI.enterprises,
    type === "enterprise" ? id : service?.enterpriseId,
  );

  return useMemo(() => {
    const items = [];

    if (enterprise) {
      items.push({
        label: enterprise.code,
        path: `${PATHS_CONFIG.enterprises}/${enterprise.id}`,
      });
    }

    if (service) {
      items.push({
        label: service.code,
        path: `${PATHS_CONFIG.services}/${service.id}`,
      });
    }

    if (sector) {
      items.push({
        label: sector.code,
        path: `${PATHS_CONFIG.sectors}/${sector.id}`,
      });
    }

    if (office) {
      items.push({
        label: office.code,
        path: `${PATHS_CONFIG.offices}/${office.id}`,
      });
    }

    return items;
  }, [enterprise, service, sector, office]);
}
