import { EndpointAPI } from "@/types/EndpointAPI";

export async function getEntityById<T>(
  entity: EndpointAPI,
  id: string,
): Promise<T> {
  return fetch(`http://localhost:8080/${entity}/${id}`)
    .then((res) => res.json())
    .then((users) => users);
}
