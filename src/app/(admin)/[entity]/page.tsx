"use client";

import { Fragment } from "react";
import EntitiesPage from "@/ui/EntitiesPage";
import { notFound, useParams } from "next/navigation";
import { ENTITY_CONFIG } from "@/config/entity.config";

export default function Page() {
  const params = useParams();

  const { entity } = params as { entity: string };

  const entityConfig = Object.values(ENTITY_CONFIG).find(
    (conf) => conf.api === entity,
  );

  console.log(entityConfig, entity);

  if (!entityConfig) {
    return notFound();
  }

  return (
    <Fragment>
      <EntitiesPage
        title={entityConfig.pluralName}
        api={entityConfig.api}
        headCells={entityConfig.headCells}
        defaultSort={entityConfig.defaultSort}
      />
    </Fragment>
  );
}
