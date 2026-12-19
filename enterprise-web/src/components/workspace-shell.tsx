"use client";
import Link from "next/link";
import Image from "next/image";
import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

const links = [{ href: "/workspace", label: "Overview", icon: "⌂" }, { href: "/workspace/committees", label: "My committees", icon: "◉" }, { href: "/workspace/applications", label: "Member requests", icon: "♧" }, { href: "/workspace/settings", label: "Organizer profile", icon: "◎" }];

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [ready, setReady] = useState(false); const path = usePathname(); const router = useRouter();
  useEffect(() => { currentUser().then((account) => { if (!account || !account.roles.includes("organizer")) router.replace("/login"); else setUser(account); }).catch(() => router.replace("/login")).finally(() => setReady(true)); }, [router]);
  async function signOut() { await fetch("/api/session/logout", { method: "POST" }); router.replace("/login"); router.refresh(); }
  const initials = user?.display_name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "A";
  return <div className="shell"><aside className="sidebar"><Link className="brand" href="/workspace"><Image src="/aventra-mark.svg" alt="" width={41} height={41} priority /><span><strong>AVENTRA</strong><small>ORGANIZER SPACE</small></span></Link><div className="nav-heading">WORKSPACE</div><nav className="side-nav">{links.map((item) => <Link className={path === item.href || (item.href !== "/workspace" && path.startsWith(item.href)) ? "active" : ""} href={item.href} key={item.href}><span className="nav-icon">{item.icon}</span><span>{item.label}</span></Link>)}</nav><div className="sidebar-bottom"><div className="verify-card"><strong>{user?.organizer_verified ? "Organizer verified" : "Verification pending"}</strong><span>{user?.organizer_verified ? "Your organizer profile passed review." : "You can draft listings. Submitted committees stay private until approved."}</span><Link href="/workspace/settings">View profile →</Link></div><div className="account-row"><span className="avatar">{initials}</span><span><strong>{user?.display_name || "Organizer"}</strong><small>{user?.email}</small></span></div></div></aside><section className="main"><header className="topbar"><div className="crumb">Organizer space <strong> / {links.find((item) => item.href === path)?.label ?? "Committee details"}</strong></div><div className="top-actions"><span className="pill">{user?.organizer_verified ? "Verified" : "Review required"}</span><button onClick={() => void signOut()}>Sign out</button></div></header><main className="content">{!ready ? <div className="loading">Loading your organizer workspace…</div> : user ? children : <div className="loading">Taking you to sign in…</div>}</main></section></div>;
}
