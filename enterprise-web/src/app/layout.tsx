import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = { title: { default: "AVENTRA Enterprise", template: "%s | AVENTRA" }, description: "Dedicated organizer, admin and regional partner workspaces for AVENTRA.", icons: { icon: "/icon.svg?v=aventra-brand-2", shortcut: "/icon.svg?v=aventra-brand-2", apple: "/icon.svg?v=aventra-brand-2" } };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
