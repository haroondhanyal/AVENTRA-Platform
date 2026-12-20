"use client";

import Link from "next/link";
import { Activity, KeyRound, ShieldCheck, UsersRound } from "lucide-react";
import { AppearancePreferences } from "@/components/appearance-preferences";

const shortcuts = [
  { href: "/ops/users", icon: UsersRound, title: "Accounts & roles", text: "Manage account access, roles and status." },
  { href: "/ops/partners", icon: ShieldCheck, title: "Partner access", text: "Review partner scope and regional access." },
  { href: "/ops/audit", icon: Activity, title: "Audit history", text: "Review recorded administrative changes." },
];

export default function AdminSettingsPage() {
  return <div className="content"><header className="page-head"><div><p className="eyebrow">ADMIN WORKSPACE</p><h1>Settings</h1><p>Personalize your workspace and jump to access controls.</p></div></header><div className="admin-settings-grid"><AppearancePreferences /><section className="panel admin-security-panel"><div className="panel-heading"><div><p className="eyebrow">ACCESS &amp; SECURITY</p><h2>Workspace controls</h2></div><span className="nav-icon"><KeyRound size={17} /></span></div><p className="muted">Use the dedicated screens below for account and audit actions. Changes are checked by the API and sensitive updates are recorded.</p><div className="settings-shortcuts">{shortcuts.map(({ href, icon: Icon, title, text }) => <Link href={href} key={href}><span className="settings-shortcut-icon"><Icon size={18} /></span><span><strong>{title}</strong><small>{text}</small></span><span className="settings-shortcut-arrow">↗</span></Link>)}</div></section></div></div>;
}
