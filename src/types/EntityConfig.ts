import { EndpointAPI } from "@/types/EndpointAPI";
import { HeadCell } from "@/components/Table/utils";
import { ReactNode } from "react";

export interface EntityConfig<T> {
  name: string;
  pluralName: string;
  api: EndpointAPI;
  headCells: readonly HeadCell<T>[];
  defaultSort: keyof T;
  filter: ReactNode;
}
