"use client";

import { useQuery } from "@tanstack/react-query";
import { EndpointAPI } from "@/types/EndpointAPI";
import { getEntitiesPaginated } from "@/queries/getEntitiesPaginated";

interface Options {
  input: Record<string, string | string[]>;
  page: number;
  pageSize: number;
  sort: "asc" | "desc";
  sortBy: string | number | symbol;
}

export function useGetEntities<T>(entity: EndpointAPI, options: Options) {
  const { isLoading, data: data } = useQuery({
    queryKey: [entity, options],
    queryFn: () => {
      const params = new URLSearchParams();

      console.log(options.input);

      params.append("_page", String(options.page));
      params.append("_per_page", String(options.pageSize));
      params.append(
        "_sort",
        (options.sort === "asc" ? "" : "-") + String(options.sortBy),
      );

      return getEntitiesPaginated<T & { id: string }>(entity, params);
    },
  });

  return {
    data: data?.rows ?? [],
    total: data?.total ?? 0,
    isLoading,
  };
}
