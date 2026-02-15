import { Fragment, ReactNode } from "react";
import MenuAppBar from "@/components/AppBar/MenuAppBar";

interface Props {
  children: ReactNode;
}

export default function AppLayout({ children }: Props) {
  return (
    <Fragment>
      <MenuAppBar />
      {children}
    </Fragment>
  );
}
