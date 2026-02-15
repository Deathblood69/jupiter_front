"use client";

import EnhancedTable from "@/components/Table/EnhancedTable";
import { EndpointAPI } from "@/types/EndpointAPI";
import Box from "@mui/material/Box";
import { useGetEntities } from "@/hooks/useGetEntities";
import { HeadCell } from "@/components/Table/utils";

interface Props<T> {
  title: string;
  entity: EndpointAPI;
  headCells: readonly HeadCell<T>[];
}

export default function EntityPage<T>({ title, entity, headCells }: Props<T>) {
  const { data, isLoading } = useGetEntities<T>(entity);

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <EnhancedTable<T> title={title} headCells={headCells} rows={data} />
    </Box>
  );
}
