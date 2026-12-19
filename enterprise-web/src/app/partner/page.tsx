"use client";

import { useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { country_code: string; region: string; users: number; committees: number; published_committees: number; pending_review: number; membership_requests: number; financial_data_available: boolean };

export default function PartnerPage() {
  const [user, setUser] = useState<User | null>(null); const [summary, setSummary] = useState<Summary | null>(null); const [error, setError] = useState("");
  useEffect(() => { currentUser().then(setUser).catch(() => setUser(null)); fetch("/api/admin/partner/summary", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not load the partner summary."); setSummary(data); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load the partner summary.")); }, []);
  if (!user?.roles.includes("partner")) return <main className="content"><p className="alert">A region-scoped partner account is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">REGIONAL PARTNER</p><h1>{summary?.region ?? "Your region"}</h1><p>Read-only overview for {summary?.country_code ?? "your assigned country"}.</p></div><a href="/ops" className="button secondary">Admin desk →</a></div>{error && <div className="alert">{error}</div>}
    <div className="grid"><Metric label="CUSTOMER ACCOUNTS" value={summary?.users} /><Metric label="COMMITTEES" value={summary?.committees} /><Metric label="PUBLISHED" value={summary?.published_committees} /><Metric label="AWAITING REVIEW" value={summary?.pending_review} /><Metric label="MEMBERSHIP REQUESTS" value={summary?.membership_requests} /></div>
    <section className="panel"><h2>Regional access</h2><p>This view is limited to the country and region assigned to this account. Customer details, payments and payouts are not included.</p></section>
  </main>;
}

function Metric({ label, value }: { label: string; value?: number }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong></div>; }
