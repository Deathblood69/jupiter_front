"use client";

import AppTable from "@/components/Table/AppTable";
import { EndpointAPI } from "@/types/EndpointAPI";
import Box from "@mui/material/Box";
import { useGetEntities } from "@/hooks/useGetEntities";
import { HeadCell } from "@/types/utils";
import useSearch from "@/hooks/useSearch";
import FiltersForm from "@/ui/FiltersForm";
import { ReactNode } from "react";

interface Props<T> {
  title: string;
  api: EndpointAPI;
  headCells: readonly HeadCell<T>[];
  defaultSort: keyof T;
  filter: ReactNode;
}

export default function EntitiesPage<T>({
  title,
  api,
  headCells,
  defaultSort,
  filter,
}: Props<T>) {
  const [{ input, order, orderBy, page, perPage }, onSearch] = useSearch<T>();

  const { data, total, isLoading } = useGetEntities<T>(api, {
    input,
    page,
    pageSize: perPage,
    sort: order,
    sortBy: orderBy ?? defaultSort,
  });

  function handleSearchInput(value: Record<string, string | string[]>) {
    onSearch("input", value);
  }

  const handleRequestSort = (property: keyof T) => {
    const isAsc = orderBy === property && order === "asc";
    onSearch("order", isAsc ? "desc" : "asc");
    onSearch("orderBy", property);
  };

  const handleChangePage = (newPage: number) => {
    onSearch("page", newPage);
  };

  const handleChangeRowsPerPage = (newRowsPerPage: number) => {
    onSearch("perPage", newRowsPerPage);
    onSearch("page", 1);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 3 }}>
      <FiltersForm filter={input} onFilter={handleSearchInput}>
        {filter}
      </FiltersForm>
      <AppTable<T>
        title={title}
        headCells={headCells}
        rows={data}
        order={order}
        orderBy={orderBy}
        page={page}
        rowsPerPage={perPage}
        total={total}
        loading={isLoading}
        onRequestSort={handleRequestSort}
        onChangePage={handleChangePage}
        onChangeRowsPerPage={handleChangeRowsPerPage}
      />
    </Box>
  );
}
