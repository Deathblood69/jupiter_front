import EntityPage from "@/ui/EntityPage";
import { useParams } from "next/navigation";

export default function page() {
  const params = useParams();

  const { id } = params as { id: string };

  return <EntityPage id={id} />;
}
