import AppBreadcrumbs from "@/components/Breadcrumbs/AppBreadcrumbs";
import { useHierarchyBreadcrumb } from "@/hooks/useHierarchyBreadcrumb";
import { EntityType } from "@/entities/entity.config";

interface Props {
  id: string;
  type: EntityType;
}

export default function HierarchyBreadcrumb({ id, type }: Props) {
  const items = useHierarchyBreadcrumb(type, id);

  return <AppBreadcrumbs items={items} />;
}
