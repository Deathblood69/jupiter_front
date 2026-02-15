"use client";

import { useMemo } from "react";
import useGetEntityById from "@/hooks/useGetEntityById";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { SectorDTO } from "@/dto/SectorDTO";
import { OfficeDTO } from "@/dto/OfficeDTO";
import { PATHS_CONFIG } from "@/config/paths.config";
import { EntityType } from "@/types/EntityType";

export function useHierarchyBreadcrumb(type: EntityType, id: string) {
  // Niveau le plus bas
  const { data: office } = useGetEntityById<OfficeDTO>(
    "offices",
    type === "office" ? id : undefined,
  );

  const { data: sector } = useGetEntityById<SectorDTO>(
    "sectors",
    type === "sector" ? id : office?.sectorId,
  );

  const { data: service } = useGetEntityById<ServiceDTO>(
    "services",
    type === "service" ? id : sector?.serviceId,
  );

  const { data: enterprise } = useGetEntityById<EnterpriseDTO>(
    "enterprises",
    type === "enterprise" ? id : service?.enterpriseId,
  );

  return useMemo(() => {
    const items = [];

    if (enterprise) {
      items.push({
        label: enterprise.name,
        path: `${PATHS_CONFIG.enterprises}/${enterprise.id}`,
      });
    }

    if (service) {
      items.push({
        label: service.name,
        path: `${PATHS_CONFIG.services}/${service.id}`,
      });
    }

    if (sector) {
      items.push({
        label: sector.name,
        path: `${PATHS_CONFIG.sectors}/${sector.id}`,
      });
    }

    if (office) {
      items.push({
        label: office.name,
        path: `${PATHS_CONFIG.offices}/${office.id}`,
      });
    }

    return items;
  }, [enterprise, service, sector, office]);
}
