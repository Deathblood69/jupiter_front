import { useState } from "react";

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
  const [search, setSearch] = useState<SearchOptions<T>>(initial);

  function handleSearch(
    key: keyof typeof search,
    value: string | number | symbol | Record<string, string>,
  ) {
    setSearch((prevState) => ({ ...prevState, [key]: value }));
  }

  return [search, handleSearch] as const;
}
