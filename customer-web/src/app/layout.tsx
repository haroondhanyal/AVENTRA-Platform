import type { Metadata } from "next";
import { ReactNode } from "react";
import { QueryProvider } from "@/components/query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AVENTRA — One Network. Shared Prosperity.", template: "%s | AVENTRA" },
  description: "Discover community savings committees and follow every step with clarity.",
  applicationName: "AVENTRA",
  icons: { icon: "/icon.svg?v=aventra-brand-2", shortcut: "/icon.svg?v=aventra-brand-2", apple: "/icon.svg?v=aventra-brand-2" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><QueryProvider>{children}</QueryProvider></body></html>;
}
