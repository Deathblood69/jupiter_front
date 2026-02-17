"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface SearchOptions<T> {
  input: Record<string, string>;
  order: "asc" | "desc";
  orderBy?: keyof T;
  page: number;
  perPage: number;
}

export default function useSearch<T>(
  initial: SearchOptions<T> = {
    input: {},
    order: "asc",
    page: 1,
    perPage: 10,
  },
) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState<SearchOptions<T>>(() => {
    if (!searchParams) return initial;

    const query = Object.fromEntries(searchParams.entries());

    return {
      ...initial,
      input: query.input ? JSON.parse(query.input) : initial.input,
      order: (query.order as "asc" | "desc") || initial.order,
      orderBy: (query.orderBy as keyof T) || initial.orderBy,
      page: query.page ? parseInt(query.page, 10) : initial.page,
      perPage: query.perPage ? parseInt(query.perPage, 10) : initial.perPage,
    };
  });

  useEffect(() => {
    const params = new URLSearchParams();

    if (search.orderBy) {
      params.set("orderBy", search.orderBy as string);
    }

    params.set("order", search.order);
    params.set("page", search.page.toString());
    params.set("perPage", search.perPage.toString());

    router.replace(`${pathname}?${params.toString()}`);
  }, [search, pathname, router]);

  function handleSearch(
    key: keyof SearchOptions<T>,
    value: string | number | symbol | Record<string, string> | undefined,
  ) {
    setSearch((prev) => ({ ...prev, [key]: value }));
  }

  return [search, handleSearch] as const;
}
