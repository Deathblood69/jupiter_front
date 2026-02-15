import { Fetch } from "@/types/Fetch";

type Entity = "enterprises" | "services" | "sectors" | "offices" | "users";

interface Options {
  page: number;
  pageSize: number;
}

export async function getEntities<T>(
  entity: Entity,
  { page, pageSize }: Options = { page: 1, pageSize: 25 },
): Promise<Fetch<T>> {
  return fetch(
    `http://localhost:8080/${entity}?_page=${page}&_per_page=${pageSize}`,
  )
    .then((res) => res.json())
    .then((users) => users);
}
