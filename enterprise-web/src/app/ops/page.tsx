"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ClipboardCheck, CreditCard, LifeBuoy, MapPin, ScrollText, ShieldCheck, UsersRound } from "lucide-react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { users: number; active_users: number; active_partners: number; committees_pending_review: number; open_support_tickets: number; audit_events: number; demo_data_included?: boolean };

export default function OperationsPage() {
  const [user, setUser] = useState<User | null>(null); const [authReady, setAuthReady] = useState(false); const [summary, setSummary] = useState<Summary | null>(null); const [error, setError] = useState("");
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null)).finally(() => setAuthReady(true));
    fetch("/api/admin/dashboard", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not load the operations summary."); setSummary(data); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load the operations summary."));
  }, []);
  if (!authReady) return <main className="content"><div className="loading">Checking admin access…</div></main>;
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  const modules = [
    { href: "/ops/review", title: "Committee review", detail: "Approve, return or reject organizer submissions.", count: summary?.committees_pending_review, countLabel: "awaiting review", icon: ClipboardCheck },
    { href: "/ops/users", title: "Accounts & roles", detail: "Search users, manage account access and set partner scope.", count: summary?.active_users, countLabel: "active accounts", icon: UsersRound },
    { href: "/ops/partners", title: "Regional partners", detail: "View partner accounts and manage their assigned coverage.", count: summary?.active_partners, countLabel: "active partners", icon: MapPin },
    { href: "/ops/support", title: "Support cases", detail: "Update case status and keep private internal notes.", count: summary?.open_support_tickets, countLabel: "open cases", icon: LifeBuoy },
    { href: "/ops/finance", title: "Finance records", detail: "Review recorded activity and export a CSV.", count: undefined, countLabel: "provider disabled", icon: CreditCard },
    { href: "/ops/audit", title: "Audit history", detail: "Review recorded admin decisions and account changes.", count: summary?.audit_events, countLabel: "recorded events", icon: ScrollText },
    { href: "/partner", title: "Regional overview", detail: "Review activity within a partner country and region scope.", count: undefined, countLabel: "partner view", icon: MapPin },
  ];
  return <main className="content"><div className="page-head"><div><p className="eyebrow">AVENTRA OPERATIONS</p><h1>Operations overview</h1><p>Each operational area has its own workspace and screen.</p></div></div>{summary?.demo_data_included && <div className="partner-preview-note" role="note"><ShieldCheck size={17}/><span><strong>Local sample data</strong>Counts and activity include demo accounts and sample workflow records.</span></div>}{error && <div className="alert" role="alert">{error}</div>}<div className="grid"><Metric label="ACCOUNTS" value={summary?.users} detail={`${summary?.active_users ?? 0} active`} /><Metric label="LISTINGS TO REVIEW" value={summary?.committees_pending_review} detail="Submitted by organizers" /><Metric label="OPEN SUPPORT" value={summary?.open_support_tickets} detail="Customer cases" /><Metric label="ADMIN ACTIVITY" value={summary?.audit_events} detail="Recorded changes" /></div><section className="module-grid">{modules.map((module) => { const Icon = module.icon; return <Link className="module-card" href={module.href} key={module.href}><span className="module-icon"><Icon size={20} /></span><span className="module-copy"><strong>{module.title}</strong><small>{module.detail}</small><em>{module.count ?? "—"} {module.countLabel}</em></span><span className="module-arrow">↗</span></Link>; })}</section></main>;
}

function Metric({ label, value, detail }: { label: string; value?: number; detail: string }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong><small>{detail}</small></div>; }
