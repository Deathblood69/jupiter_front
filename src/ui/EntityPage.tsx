import { Fragment } from "react";

interface Props {
  id: string;
}

export default function EntityPage({ id }: Props) {
  return <Fragment>{id}</Fragment>;
}
