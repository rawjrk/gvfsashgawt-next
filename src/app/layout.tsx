import "./globals.css";

import type { Metadata } from "next";

import { SHARED_METADATA } from "@/constants/metadata";

export const metadata: Metadata = {
  ...SHARED_METADATA,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">{children}</html>;
}
