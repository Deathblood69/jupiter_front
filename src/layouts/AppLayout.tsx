import { ReactNode } from "react";
import MiniDrawer from "@/components/MiniDrawer";

interface Props {
  children: ReactNode;
}

export default function AppLayout({ children }: Props) {
  return <MiniDrawer>{children}</MiniDrawer>;
}
