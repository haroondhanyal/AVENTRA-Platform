"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, MapPinned, ShieldCheck } from "lucide-react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { country_code: string; region: string; users: number; committees: number; published_committees: number; pending_review: number; membership_requests: number; financial_data_available: boolean };

export default function PartnerPage() {
  const [user, setUser] = useState<User | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const account = await currentUser();
        if (!active || !account) return;
        setUser(account);
        if (!account.roles.includes("partner") && !account.roles.includes("admin")) return;
        const adminPreview = account.roles.includes("admin") && !account.roles.includes("partner");
        const query = adminPreview ? "?country_code=PK&region=Punjab" : "";
        const response = await fetch(`/api/admin/partner/summary${query}`, { cache: "no-store" });
        const data = await response.json() as Summary & { detail?: string };
        if (!response.ok) throw new Error(data.detail ?? "Could not load the partner summary.");
        if (active) setSummary(data);
      } catch (reason) {
        if (active) setError(reason instanceof Error ? reason.message : "Could not load the partner summary.");
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  if (!user) return <main className="content"><div className="loading">Loading your regional view…</div></main>;
  const isAdminPreview = user.roles.includes("admin") && !user.roles.includes("partner");
  if (!user.roles.includes("partner") && !user.roles.includes("admin")) return <main className="content"><div className="empty"><MapPinned size={23}/><strong>Partner access is required</strong><p>Sign in with a regional partner account or return to your assigned workspace.</p><Link className="button secondary" href="/workspace"><ArrowLeft size={15}/> Organizer workspace</Link></div></main>;

  return <main className="content">
    <div className="page-head"><div><p className="eyebrow">{isAdminPreview ? "ADMIN PARTNER PREVIEW" : "REGIONAL PARTNER"}</p><h1>{summary?.region ?? "Regional view"}</h1><p>Read-only regional overview for {summary?.country_code ?? "your assigned country"}.</p></div>{isAdminPreview && <Link href="/ops" className="button secondary"><ArrowLeft size={15}/> Admin desk</Link>}</div>
    {isAdminPreview && <div className="partner-preview-note"><ShieldCheck size={18}/><span><strong>Admin preview</strong>Showing the Pakistan · Punjab partner scope. This view is read-only.</span></div>}
    {error && <div className="alert" role="alert">{error}</div>}
    <div className="grid"><Metric label="CUSTOMER ACCOUNTS" value={summary?.users}/><Metric label="COMMITTEES" value={summary?.committees}/><Metric label="PUBLISHED" value={summary?.published_committees}/><Metric label="AWAITING REVIEW" value={summary?.pending_review}/><Metric label="MEMBERSHIP REQUESTS" value={summary?.membership_requests}/></div>
    <section className="panel"><div className="panel-head"><div><h2>Regional access</h2><p>{summary?.region ? `${summary.region}, ${summary.country_code}` : "Loading assigned scope…"}</p></div><span className="status status-published">Read only</span></div><p>This view is limited to the selected country and region. Customer details, payments and payouts are not included.</p></section>
  </main>;
}

function Metric({ label, value }: { label: string; value?: number }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong></div>; }
