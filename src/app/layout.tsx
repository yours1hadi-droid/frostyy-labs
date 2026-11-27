import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FROSTYY LABS — Temporary Cloud Environments",
  description: "Launch temporary development environments with FROSTYY LABS."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
