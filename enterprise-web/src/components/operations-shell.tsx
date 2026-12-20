"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { ClipboardCheck, CreditCard, LayoutDashboard, LifeBuoy, LogOut, MapPin, ScrollText, Settings2, UsersRound, UserRoundCog } from "lucide-react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

const adminLinks = [
  { href: "/ops", label: "Overview", icon: LayoutDashboard },
  { href: "/ops/review", label: "Committee review", icon: ClipboardCheck },
  { href: "/ops/users", label: "Accounts & roles", icon: UsersRound },
  { href: "/ops/partners", label: "Partners", icon: UserRoundCog },
  { href: "/ops/support", label: "Support cases", icon: LifeBuoy },
  { href: "/ops/finance", label: "Finance records", icon: CreditCard },
  { href: "/ops/audit", label: "Audit history", icon: ScrollText },
  { href: "/ops/settings", label: "Settings", icon: Settings2 },
  { href: "/partner", label: "Regional overview", icon: MapPin },
];

export function OperationsShell({ children, audience }: { children: ReactNode; audience: "admin" | "partner" }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const hasAccess = audience === "admin" ? user?.roles.includes("admin") : Boolean(user?.roles.includes("partner") || user?.roles.includes("admin"));
  const links = audience === "admin" ? adminLinks : [{ href: "/partner", label: "Regional overview", icon: MapPin }];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aventra-admin-appearance");
      if (saved) {
        const prefs = JSON.parse(saved) as Record<string, unknown>;
        const root = document.documentElement;
        if (["teal", "blue", "violet"].includes(String(prefs.accent))) root.dataset.aventraAccent = String(prefs.accent);
        if (["comfortable", "compact"].includes(String(prefs.density))) root.dataset.aventraDensity = String(prefs.density);
        if (["standard", "large"].includes(String(prefs.text))) root.dataset.aventraText = String(prefs.text);
        if (typeof prefs.reduceMotion === "boolean") root.dataset.aventraReduceMotion = String(prefs.reduceMotion);
      }
    } catch { /* Appearance preferences are optional. */ }
    currentUser().then((account) => {
      if (!account) router.replace("/login");
      else if (audience === "admin" && !account.roles.includes("admin")) router.replace(account.roles.includes("partner") ? "/partner" : "/workspace");
      else if (audience === "partner" && !account.roles.includes("partner") && !account.roles.includes("admin")) router.replace("/workspace");
      else setUser(account);
    }).catch(() => router.replace("/login")).finally(() => setReady(true));
  }, [audience, router]);

  async function signOut() {
    await fetch("/api/session/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  if (!ready || !hasAccess) return <main className="content"><div className="loading">{ready ? "Opening the correct workspace…" : "Loading your secure workspace…"}</div></main>;

  const activeLabel = links.find((item) => pathname === item.href || (item.href !== "/ops" && pathname.startsWith(`${item.href}/`)))?.label ?? (audience === "admin" ? "Admin operations" : "Regional partner");
  const initials = user?.display_name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "A";

  return <div className="shell"><aside className="sidebar"><Link className="brand" href={audience === "admin" ? "/ops" : "/partner"}><Image src="/aventra-mark.svg" alt="" width={41} height={41} priority /><span><strong>AVENTRA</strong><small>{audience === "admin" ? "ADMIN OPERATIONS" : "REGIONAL PARTNER"}</small></span></Link><div className="nav-heading">{audience === "admin" ? "OPERATIONS" : "PARTNER WORKSPACE"}</div><nav className="side-nav" aria-label={audience === "admin" ? "Admin navigation" : "Partner navigation"}>{links.map((item) => { const Icon = item.icon; const active = pathname === item.href || (item.href !== "/ops" && pathname.startsWith(`${item.href}/`)); return <Link className={active ? "active" : ""} href={item.href} key={item.href} aria-label={item.label} title={item.label} aria-current={active ? "page" : undefined}><span className="nav-icon" aria-hidden="true"><Icon size={17} /></span><span>{item.label}</span></Link>; })}</nav><div className="sidebar-bottom"><div className="verify-card"><strong>{audience === "admin" ? "Admin access" : `${user?.partner_region ?? "Regional"} scope`}</strong><span>{audience === "admin" ? "Sensitive actions are checked by the central API and recorded." : `Read-only data for ${user?.partner_country_code ?? "your assigned country"}.`}</span></div><div className="account-row"><span className="avatar">{initials}</span><span><strong>{user?.display_name || "AVENTRA user"}</strong><small>{user?.email}</small></span></div></div></aside><section className="main"><header className="topbar"><div className="crumb">{audience === "admin" ? "Admin operations" : "Partner workspace"}<strong> / {activeLabel}</strong></div><div className="top-actions"><span className="pill">{audience === "admin" ? "Admin" : user?.roles.includes("admin") ? "Admin preview" : "Scoped access"}</span><button className="sign-out-button" onClick={() => void signOut()}><LogOut size={16} aria-hidden="true"/><span>Sign out</span></button></div></header>{children}</section></div>;
}
