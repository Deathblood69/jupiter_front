import { useMemo, useState } from "react";
import { Order } from "@/components/Table/utils";

export function useTable<T>(
  rows: (T & { id: string })[],
  initialRowsPerPage = 5,
) {
  const [order, setOrder] = useState<Order>("asc");
  const [orderBy, setOrderBy] = useState<keyof T | undefined>();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const handleRequestSort = (property: keyof T) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (newRowsPerPage: number) => {
    setRowsPerPage(newRowsPerPage);
    setPage(0); // reset page when rows per page change
  };

  const sortedRows = useMemo(() => {
    if (!orderBy) return rows;

    return [...rows].sort((a, b) => {
      const valA = a[orderBy];
      const valB = b[orderBy];

      if (valA == null) return 1;
      if (valB == null) return -1;

      if (valA < valB) return order === "asc" ? -1 : 1;
      if (valA > valB) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [rows, order, orderBy]);

  const paginatedRows = useMemo(() => {
    return sortedRows.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage,
    );
  }, [sortedRows, page, rowsPerPage]);

  return {
    order,
    orderBy,
    page,
    rowsPerPage,
    sortedRows,
    paginatedRows,
    handleRequestSort,
    handleChangePage,
    handleChangeRowsPerPage,
  };
}
