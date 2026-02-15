"use client";

import { useQueries } from "@tanstack/react-query";
import { getEntities } from "@/queries/getEntities";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { SectorDTO } from "@/dto/SectorDTO";
import { OfficeDTO } from "@/dto/OfficeDTO";
import { UserDTO } from "@/dto/UserDTO";

export function useGetAllOrganizations() {
  const results = useQueries({
    queries: [
      {
        queryKey: ["enterprises"],
        queryFn: () => getEntities<EnterpriseDTO>("enterprises"),
      },
      {
        queryKey: ["services"],
        queryFn: () => getEntities<ServiceDTO>("services"),
      },
      {
        queryKey: ["sectors"],
        queryFn: () => getEntities<SectorDTO>("sectors"),
      },
      {
        queryKey: ["offices"],
        queryFn: () => getEntities<OfficeDTO>("offices"),
      },
      { queryKey: ["users"], queryFn: () => getEntities<UserDTO>("users") },
    ],
  });

  const isLoading = results.some((q) => q.isLoading);

  return {
    enterprises: results[0].data?.data ?? [],
    services: results[1].data?.data ?? [],
    sectors: results[2].data?.data ?? [],
    offices: results[3].data?.data ?? [],
    users: results[4].data?.data ?? [],
    isLoading,
  };
}
