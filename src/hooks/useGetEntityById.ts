"use client";

import { useQuery } from "@tanstack/react-query";
import { EndpointAPI } from "@/types/EndpointAPI";
import { getEntityById } from "@/queries/getEntityById";

export default function useGetEntityById<T>(entity: EndpointAPI, id?: string) {
  const { isLoading, data } = useQuery({
    queryKey: [entity, id],
    queryFn: () => getEntityById<T & { id: string }>(entity, id ?? ""),
    enabled: Boolean(id),
  });

  return {
    data: data,
    isLoading,
  };
}
