"use client";

import AppTable from "@/components/Table/AppTable";
import { EndpointAPI } from "@/types/EndpointAPI";
import Box from "@mui/material/Box";
import { useGetEntities } from "@/hooks/useGetEntities";
import { HeadCell } from "@/components/Table/utils";
import SearchBar from "@/components/Search/SearchBar";
import useSearch from "@/hooks/useSearch";
import AppLoading from "@/app/AppLoading";

interface Props<T> {
  title: string;
  api: EndpointAPI;
  headCells: readonly HeadCell<T>[];
  defaultSort: keyof T;
}

export default function EntitiesPage<T>({
  title,
  api,
  headCells,
  defaultSort,
}: Props<T>) {
  const [{ input, order, orderBy, page, perPage }, onSearch] = useSearch<T>();

  const { data, total, isLoading } = useGetEntities<T>(api, {
    page,
    pageSize: perPage,
    sort: order,
    sortBy: orderBy ?? defaultSort,
  });

  function handleSearchInput(value: string) {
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

  return isLoading ? (
    <AppLoading />
  ) : (
    <Box sx={{ p: 3 }}>
      <SearchBar search={input} onSearch={handleSearchInput} />
      <AppTable<T>
        title={title}
        headCells={headCells}
        rows={data}
        order={order}
        orderBy={orderBy}
        page={page}
        rowsPerPage={perPage}
        total={total}
        onRequestSort={handleRequestSort}
        onChangePage={handleChangePage}
        onChangeRowsPerPage={handleChangeRowsPerPage}
      />
    </Box>
  );
}
