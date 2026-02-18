"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllEntities } from "@/queries/getAllEntities";
import { ENTITY_CONFIG, EntityDTOMap, EntityType } from "@/entities/entity.config";
import { Edge, Node } from "@xyflow/react";

interface GraphRelation<T = any> {
  parent?: EntityType;
  parentKey?: keyof T;
  nodeType?: "input" | "output" | "default";
}

// Configuration du graph, sans 'user'
const GRAPH_CONFIG: { [K in EntityType]?: GraphRelation<any> } = {
  enterprise: { nodeType: "input" },
  service: { parent: EntityType.enterprise, parentKey: "enterpriseId" },
  sector: { parent: EntityType.service, parentKey: "serviceId" },
  office: {
    parent: EntityType.sector,
    parentKey: "sectorId",
    nodeType: "output",
  },
};

interface UseOrganizationGraphProps {
  enterpriseCode?: string; // code de l'entreprise à filtrer
}

export function useOrganizationGraph({
  enterpriseCode,
}: UseOrganizationGraphProps = {}) {
  const { data, isLoading } = useQuery({
    queryKey: ["entities", enterpriseCode],
    queryFn: () => {
      const entities = Object.keys(GRAPH_CONFIG) as EntityType[];
      const results = entities.map((key) =>
        getAllEntities<EntityDTOMap[typeof key]>(ENTITY_CONFIG[key].api),
      );
      return Promise.all(results);
    },
  });

  const { nodes, edges } = useMemo(() => {
    if (!data) return { nodes: [], edges: [] };

    const entityMap: Record<EntityType, any[]> = {
      [EntityType.enterprise]: [],
      [EntityType.service]: [],
      [EntityType.sector]: [],
      [EntityType.office]: [],
      [EntityType.user]: [],
    };
    Object.keys(GRAPH_CONFIG).forEach((key, index) => {
      entityMap[key as EntityType] = data[index].rows;
    });

    // Filtrer l'entreprise si enterpriseCode fourni
    if (enterpriseCode) {
      const filteredEnterprise = entityMap.enterprise?.filter(
        (e) => e.code === enterpriseCode,
      );
      entityMap.enterprise = filteredEnterprise || [];

      // Filtrer les services, secteurs et offices liés à cette entreprise
      entityMap.service = entityMap.service?.filter((s) =>
        filteredEnterprise?.some((e) => e.id === s.enterpriseId),
      );
      entityMap.sector = entityMap.sector?.filter((s) =>
        entityMap.service?.some((srv) => srv.id === s.serviceId),
      );
      entityMap.office = entityMap.office?.filter((o) =>
        entityMap.sector?.some((sec) => sec.id === o.sectorId),
      );
    }

    const generatedNodes: Node[] = [];
    const generatedEdges: Edge[] = [];

    Object.entries(GRAPH_CONFIG).forEach(([entityKey, config]) => {
      const items = entityMap[entityKey as EntityType] || [];

      items.forEach((item) => {
        const nodeId = `${entityKey}-${item.id}`;
        generatedNodes.push({
          id: nodeId,
          type: config?.nodeType || "default",
          data: { label: item.name || nodeId },
          position: { x: Math.random() * 800, y: Math.random() * 600 },
        });

        if (config?.parent && config.parentKey) {
          const parentItems = entityMap[config.parent] || [];
          const parent = parentItems.find(
            (p) => p.id === item[config.parentKey as string],
          );
          if (parent) {
            generatedEdges.push({
              id: `e-${parent.id}-${item.id}`,
              source: `${config.parent}-${parent.id}`,
              target: nodeId,
            });
          }
        }
      });
    });

    return { nodes: generatedNodes, edges: generatedEdges };
  }, [data, enterpriseCode]);

  return { nodes, edges, isLoading };
}
