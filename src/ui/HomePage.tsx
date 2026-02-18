"use client";

import Box from "@mui/material/Box";
import AppFlow from "@/components/Flow/AppFlow";
import { useOrganizationGraph } from "@/hooks/useOrganizationGraph";

export default function HomePage() {
  const { nodes, edges, isLoading } = useOrganizationGraph({
    enterpriseCode: "AU",
  });

  if (isLoading) return <div>Chargement...</div>;

  return (
    <Box sx={{ width: "100%", height: "100vh" }}>
      <AppFlow initialNodes={nodes} initialEdges={edges} darkMode />
    </Box>
  );
}
