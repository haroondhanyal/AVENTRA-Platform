import { ReactNode } from "react";
import { OperationsShell } from "@/components/operations-shell";
import "../portal-modules.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <OperationsShell audience="admin">{children}</OperationsShell>;
}
