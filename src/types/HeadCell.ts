import { ReactNode } from "react";

export default interface HeadCell<T> {
  id: keyof T;
  label: string;
  numeric?: boolean;
  disablePadding?: boolean;
  children?: (
    keyof: string | number | symbol,
    id: string | number | boolean,
  ) => ReactNode;
}
