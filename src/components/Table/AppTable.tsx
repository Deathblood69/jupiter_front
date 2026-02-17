"use client";

import * as React from "react";
import { ReactNode } from "react";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import Skeleton from "@mui/material/Skeleton";
import { AppTableToolbar } from "@/components/Table/AppTableToolbar";
import { AppTableHead } from "@/components/Table/AppTableHead";

interface HeadCell<T> {
  id: keyof T;
  label: string;
  numeric?: boolean;
  disablePadding?: boolean;
  children?: (
    keyof: string | number | symbol,
    id: string | number | boolean,
  ) => ReactNode;
}

interface Props<T> {
  title: string;
  headCells: readonly HeadCell<T>[];
  rows: (T & { id: string })[];
  order: "asc" | "desc";
  orderBy?: keyof T;
  page: number;
  rowsPerPage: number;
  total?: number;
  loading?: boolean; // nouveau prop
  onRequestSort: (property: keyof T) => void;
  onChangePage: (newPage: number) => void;
  onChangeRowsPerPage: (newRowsPerPage: number) => void;
}

export default function AppTable<T>({
  title,
  headCells,
  rows,
  order,
  orderBy,
  page,
  rowsPerPage,
  total,
  loading = false,
  onRequestSort,
  onChangePage,
  onChangeRowsPerPage,
}: Props<T>) {
  const [selected, setSelected] = React.useState<readonly string[]>([]);

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.id);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (_: React.MouseEvent<unknown>, id: string) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected: readonly string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1),
      );
    }
    setSelected(newSelected);
  };

  const emptyRows = Math.max(0, rowsPerPage - rows.length);

  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2 }}>
        <AppTableToolbar title={title} numSelected={selected.length} />
        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size="medium"
          >
            <AppTableHead<T>
              headCells={headCells}
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={(_, property) => onRequestSort(property)}
              rowCount={rows.length}
            />
            <TableBody>
              {loading
                ? Array.from({ length: rowsPerPage }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton
                          variant="rectangular"
                          width={18}
                          height={18}
                        />
                      </TableCell>
                      {headCells.map((_, i) => (
                        <TableCell key={i}>
                          <Skeleton variant="text" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : rows.map((row, index) => {
                    const isItemSelected = selected.includes(row.id);
                    const labelId = `enhanced-table-checkbox-${index}`;

                    return (
                      <TableRow
                        hover
                        onClick={(event) => handleClick(event, row.id)}
                        role="checkbox"
                        aria-checked={isItemSelected}
                        tabIndex={-1}
                        key={row.id}
                        selected={isItemSelected}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox color="primary" checked={isItemSelected} />
                        </TableCell>
                        {headCells.map((headCell, idx) => (
                          <TableCell
                            key={headCell.id as string}
                            id={labelId}
                            component={idx === 0 ? "th" : undefined}
                            scope="row"
                            padding="none"
                          >
                            {headCell.children
                              ? headCell.children(
                                  headCell.id,
                                  row[headCell.id] as string | number | boolean,
                                )
                              : (row[headCell.id] as string | number | boolean)}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
              {!loading && emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total ?? rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(_, newPage) => onChangePage(newPage)}
          onRowsPerPageChange={(event) => {
            return onChangeRowsPerPage(parseInt(event.target.value, 10));
          }}
        />
      </Paper>
    </Box>
  );
}
