import { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard-shell";

export default function MemberLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
