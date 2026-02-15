import "./globals.css";
import { Fragment, ReactNode } from "react";
import RootLayout from "@/layouts/RootLayout";
import ThemeLayout from "@/layouts/ThemeLayout";

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <Fragment>
      <RootLayout>
        <ThemeLayout>{children}</ThemeLayout>
      </RootLayout>
    </Fragment>
  );
}
