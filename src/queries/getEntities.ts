import { Fetch } from "@/types/Fetch";
import { EndpointAPI } from "@/types/EndpointAPI";

export async function getEntities<T>(
  entity: EndpointAPI,
  searchParams: URLSearchParams,
) {
  const url = `http://localhost:8080/${entity}?${searchParams.toString()}`;
  const res = await fetch(url);

  if (!res.ok) throw new Error(res.statusText);

  const parsedJson = (await res.json()) as Fetch<T>;

  console.log("parsedJson", parsedJson);

  return { rows: parsedJson.data, total: parsedJson.items };
}
