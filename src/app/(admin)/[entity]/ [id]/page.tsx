"use client";

import EntityPage from "@/ui/EntityPage";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();

  const { id } = params as { id: string };

  return <EntityPage id={id} />;
}
