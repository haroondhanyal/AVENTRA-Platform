import { ReactNode } from "react";
import { OperationsShell } from "@/components/operations-shell";

export default function PartnerLayout({ children }: { children: ReactNode }) {
  return <OperationsShell audience="partner">{children}</OperationsShell>;
}
