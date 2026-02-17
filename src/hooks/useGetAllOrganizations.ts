"use client";

import { useQueries } from "@tanstack/react-query";
import { getEntities } from "@/queries/getEntities";
import { ServiceDTO } from "@/entities/service";
import { SectorDTO } from "@/entities/sector";
import { OfficeDTO } from "@/entities/office";
import { UserDTO } from "@/entities/user";
import { EndpointAPI } from "@/types/EndpointAPI";
import { EnterpriseDTO } from "@/entities/enterprise";

export function useGetAllOrganizations() {
  const results = useQueries({
    queries: [
      {
        queryKey: ["enterprises"],
        queryFn: () => getEntities<EnterpriseDTO>(EndpointAPI.enterprises),
      },
      {
        queryKey: ["services"],
        queryFn: () => getEntities<ServiceDTO>(EndpointAPI.services),
      },
      {
        queryKey: ["sectors"],
        queryFn: () => getEntities<SectorDTO>(EndpointAPI.sectors),
      },
      {
        queryKey: ["offices"],
        queryFn: () => getEntities<OfficeDTO>(EndpointAPI.offices),
      },
      {
        queryKey: ["users"],
        queryFn: () => getEntities<UserDTO>(EndpointAPI.users),
      },
    ],
  });

  const isLoading = results.some((q) => q.isLoading);

  return {
    enterprises: results[0].data?.rows ?? [],
    services: results[1].data?.rows ?? [],
    sectors: results[2].data?.rows ?? [],
    offices: results[3].data?.rows ?? [],
    users: results[4].data?.rows ?? [],
    isLoading,
  };
}
