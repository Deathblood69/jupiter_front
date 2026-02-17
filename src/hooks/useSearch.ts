"use client";

import { useEffect, useState } from "react";
import { ReadonlyURLSearchParams, usePathname, useRouter, useSearchParams } from "next/navigation";

interface SearchOptions<T> {
  input: Record<string, string | string[]>; // support des tableaux pour filtres multiples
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
    if (!searchParams) {
      return initial;
    }
    return getParamsFromUrl<T>(initial, searchParams);
  });

  useEffect(() => {
    const params = getParamsToUrl<T>(search);
    router.replace(`${pathname}?${params.toString()}`);
  }, [search, pathname, router]);

  function handleSearch<K extends keyof SearchOptions<T>>(
    key: K,
    value: SearchOptions<T>[K],
  ) {
    setSearch((prev) => ({ ...prev, [key]: value }));
  }

  return [search, handleSearch] as const;
}

function getParamsFromUrl<T>(
  initial: SearchOptions<T>,
  searchParams: ReadonlyURLSearchParams,
) {
  const query = Object.fromEntries(searchParams.entries());

  const input: Record<string, string | string[]> = { ...initial.input };
  searchParams.forEach((value, key) => {
    if (["order", "orderBy", "page", "perPage"].includes(key)) return;

    if (input[key]) {
      input[key] = Array.isArray(input[key])
        ? [...(input[key] as string[]), value]
        : [input[key] as string, value];
    } else {
      input[key] = value;
    }
  });

  return {
    ...initial,
    input,
    order: (query.order as "asc" | "desc") || initial.order,
    orderBy: (query.orderBy as keyof T) || initial.orderBy,
    page: query.page ? parseInt(query.page, 10) : initial.page,
    perPage: query.perPage ? parseInt(query.perPage, 10) : initial.perPage,
  };
}

function getParamsToUrl<T>(search: SearchOptions<T>) {
  const params = new URLSearchParams();

  Object.entries(search.input).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.filter((v) => v !== "").forEach((v) => params.append(key, v));
    } else if (value !== "") {
      params.set(key, value);
    }
  });

  if (search.orderBy) params.set("orderBy", search.orderBy as string);
  params.set("order", search.order);
  params.set("page", search.page.toString());
  params.set("perPage", search.perPage.toString());

  return params;
}
