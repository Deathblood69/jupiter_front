import "./globals.css";
import { Fragment, ReactNode } from "react";
import RootLayout from "@/layouts/RootLayout";
import ThemeLayout from "@/layouts/ThemeLayout";
import QueryLayout from "@/layouts/QueryLayout";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <Fragment>
      <QueryLayout>
        <RootLayout>
          <ThemeLayout>{children}</ThemeLayout>
        </RootLayout>
      </QueryLayout>
    </Fragment>
  );
}
