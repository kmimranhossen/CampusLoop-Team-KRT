
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./register/global.css";

export const metadata: Metadata = {
  title: "CampusLoop — Give good things another go",
  description:
    "A student-powered marketplace for books, study essentials and creative finds.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
