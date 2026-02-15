"use client";

import { useQuery } from "@tanstack/react-query";
import { EndpointAPI } from "@/types/EndpointAPI";
import { getEntities } from "@/queries/getEntities";

export function useGetEntities<T>(entity: EndpointAPI) {
  const { isLoading, data: data } = useQuery({
    queryKey: [entity],
    queryFn: () => getEntities<T & { id: string }>(entity),
  });

  console.log("useGetEntities", entity, data?.data);

  return {
    data: data?.data ?? [],
    isLoading,
  };
}
