"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { record_count: number; successful_count: number; pending_count: number; failed_count: number; successful_totals: Record<string, string>; live_provider_enabled: boolean };
type Payment = { id: string; reference?: string; currency: string; amount: string; status: string; created_at: number };

export default function FinancialOperationsPage() {
  const [user, setUser] = useState<User | null>(null); const [summary, setSummary] = useState<Summary | null>(null); const [payments, setPayments] = useState<Payment[]>([]); const [error, setError] = useState("");
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null));
    Promise.all([fetch("/api/admin/finance/summary", { cache: "no-store" }), fetch("/api/admin/finance/payments", { cache: "no-store" })]).then(async ([a, b]) => {
      const first = await a.json(); const second = await b.json();
      if (!a.ok || !b.ok) throw new Error(first.detail ?? second.detail ?? "Could not load financial records.");
      setSummary(first); setPayments(second);
    }).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load financial records."));
  }, []);
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">PHASE 7 · READ ONLY</p><h1>Financial records</h1><p>Backend-recorded activity only; no provider transactions are initiated here.</p></div><a href="/ops" className="button secondary">← Operations</a></div>{error && <div className="alert">{error}</div>}
    <div className="grid"><Metric label="RECORDS" value={summary?.record_count} /><Metric label="SUCCESSFUL" value={summary?.successful_count} /><Metric label="PENDING" value={summary?.pending_count} /><Metric label="FAILED" value={summary?.failed_count} /></div>
    <section className="panel"><div className="panel-head"><div><h2>Recorded successful totals</h2><p>Grouped by currency. This is not a bank balance or settlement report.</p></div><Link className="button secondary" href="/api/admin/finance/export" prefetch={false} download>Download CSV</Link></div>{Object.entries(summary?.successful_totals ?? {}).map(([currency, amount]) => <p key={currency}><strong>{currency} {Number(amount).toLocaleString()}</strong></p>)}{!Object.keys(summary?.successful_totals ?? {}).length && <p>No successful records have been recorded.</p>}</section>
    <section className="panel"><h2>Payment activity</h2>{payments.length ? <div className="list">{payments.map((payment) => <div className="list-row" key={payment.id}><span><strong>{payment.reference || payment.id}</strong><small>{new Date(payment.created_at * 1000).toLocaleString()}</small></span><span>{payment.currency} {Number(payment.amount).toLocaleString()}</span><span className={`status status-${payment.status}`}>{payment.status}</span></div>)}</div> : <p>No payment records are available.</p>}<p className="muted">Live provider is {summary?.live_provider_enabled ? "enabled" : "disabled"}. Provider onboarding, webhook verification, reconciliation and payout controls remain gated.</p></section>
  </main>;
}

function Metric({ label, value }: { label: string; value?: number }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong></div>; }
