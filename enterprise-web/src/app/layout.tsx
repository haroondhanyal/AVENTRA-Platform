import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = { title: { default: "AVENTRA Organizer", template: "%s | AVENTRA" }, description: "Manage AVENTRA committee listings and membership requests." };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
