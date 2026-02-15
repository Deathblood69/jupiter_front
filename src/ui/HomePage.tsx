"use client";

import { useMemo } from "react";
import Box from "@mui/material/Box";
import BasicFlow from "@/components/Flow/BasicFlow";
import { useGetAllOrganizations } from "@/hooks/useGetAllOrganizations";
import { generateUUID } from "../../scripts/utils";

export default function HomePage() {
  const { enterprises, services, sectors, offices, isLoading } =
    useGetAllOrganizations();

  const { nodes, edges } = useMemo(() => {
    if (!enterprises.length && !services.length) {
      return { nodes: [], edges: [] };
    }

    const position = { x: 0, y: 0 };
    const edgeType = "step";

    const nodes: any[] = [];
    const edges: any[] = [];

    enterprises.forEach((enterprise) => {
      nodes.push({
        id: String(enterprise.id),
        type: "input",
        position,
        data: { label: enterprise.name },
      });
    });

    services.forEach((service) => {
      nodes.push({
        id: String(service.id),
        position,
        data: { label: service.name },
      });

      edges.push({
        id: generateUUID(),
        source: String(service.enterpriseId),
        target: String(service.id),
        type: edgeType,
        animated: true,
      });
    });

    sectors.forEach((sector) => {
      nodes.push({
        id: String(sector.id),
        position,
        data: { label: sector.name },
      });

      edges.push({
        id: generateUUID(),
        source: String(sector.serviceId),
        target: String(sector.id),
        type: edgeType,
        animated: true,
      });
    });

    offices.forEach((office) => {
      nodes.push({
        id: String(office.id),
        position,
        type: "output",
        data: { label: office.name },
      });

      edges.push({
        id: generateUUID(),
        source: String(office.sectorId),
        target: String(office.id),
        type: edgeType,
        animated: true,
      });
    });

    return { nodes, edges };
  }, [enterprises, offices, sectors, services]);

  if (isLoading) {
    return <div>Chargement...</div>;
  }

  return (
    <Box sx={{ width: "100%", height: "calc(100vh - 64px)" }}>
      <BasicFlow initialNodes={nodes} initialEdges={edges} darkMode={true} />
    </Box>
  );
}
