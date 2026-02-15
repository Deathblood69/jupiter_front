import { Fragment, ReactNode } from "react";
import MiniDrawer from "@/components/AppBar/MiniDrawer";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <Fragment>
      <MiniDrawer>{children}</MiniDrawer>
    </Fragment>
  );
}
