import type { Metadata } from "next";
import { DashShell } from "@/components/dash/shell";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashShell admin>{children}</DashShell>;
}
