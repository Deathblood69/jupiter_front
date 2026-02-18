import { FetchArray } from "@/types/FetchArray";
import { EndpointAPI } from "@/types/EndpointAPI";

export async function getEntitiesPaginated<T>(
  entity: EndpointAPI,
  searchParams?: URLSearchParams,
) {
  const url = `http://localhost:8080/${entity}${searchParams ? `?${searchParams.toString()}` : ""}`;

  const res = await fetch(url);

  if (!res.ok) throw new Error(res.statusText);

  const parsedJson = (await res.json()) as FetchArray<T>;

  console.log(parsedJson);

  return { rows: parsedJson.data ?? parsedJson, total: parsedJson.items };
}
