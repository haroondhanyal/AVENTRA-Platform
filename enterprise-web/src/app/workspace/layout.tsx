import { ReactNode } from "react";
import { WorkspaceShell } from "@/components/workspace-shell";
export default function OrganizerLayout({ children }: { children: ReactNode }) { return <WorkspaceShell>{children}</WorkspaceShell>; }
