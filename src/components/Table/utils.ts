import { ReactNode } from "react";

export interface Data {
  id: number;
  calories: number;
  carbs: number;
  fat: number;
  name: string;
  protein: number;
}

export type Order = "asc" | "desc";

export interface HeadCell<T> {
  id: keyof T;
  label: string;
  numeric?: boolean;
  disablePadding?: boolean;
  children?: (
    keyof: string | number | symbol,
    id: string | number | boolean,
  ) => ReactNode;
}
