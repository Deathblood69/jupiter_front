"use client";

import AppTable from "@/components/Table/AppTable";
import { EndpointAPI } from "@/types/EndpointAPI";
import Box from "@mui/material/Box";
import { useGetEntities } from "@/hooks/useGetEntities";
import { HeadCell } from "@/components/Table/utils";
import { useTable } from "@/hooks/useTable";

interface Props<T> {
  title: string;
  api: EndpointAPI;
  headCells: readonly HeadCell<T>[];
}

export default function EntitiesPage<T>({ title, api, headCells }: Props<T>) {
  const { data, total, isLoading } = useGetEntities<T>(api);

  const {
    order,
    orderBy,
    page,
    rowsPerPage,
    paginatedRows,
    handleRequestSort,
    handleChangePage,
    handleChangeRowsPerPage,
  } = useTable(data, 10);

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  console.log(total);

  return (
    <Box sx={{ p: 3 }}>
      <AppTable<T>
        title={title}
        headCells={headCells}
        rows={paginatedRows}
        order={order}
        orderBy={orderBy}
        page={page}
        rowsPerPage={rowsPerPage}
        total={total}
        onRequestSort={handleRequestSort}
        onChangePage={handleChangePage}
        onChangeRowsPerPage={handleChangeRowsPerPage}
      />
    </Box>
  );
}
