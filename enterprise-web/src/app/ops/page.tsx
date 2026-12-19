"use client";

import { useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { users: number; active_users: number; committees_pending_review: number; open_support_tickets: number; audit_events: number };
type Listing = { id: string; name: string; location: string; contribution_amount: string; currency: string; organizer_email: string; description: string; status: string };

async function adminApi<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/admin/${path}`, { ...init, headers: { ...(init?.body ? { "Content-Type": "application/json" } : {}), ...init?.headers }, cache: "no-store" });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.detail ?? data?.error?.message ?? "Admin request failed.");
  return data as T;
}

export default function OperationsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [queue, setQueue] = useState<Listing[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function load() {
    setError("");
    try {
      const [totals, listings] = await Promise.all([adminApi<Summary>("dashboard"), adminApi<Listing[]>("review-queue")]);
      setSummary(totals); setQueue(listings);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load admin operations."); }
  }
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null));
    Promise.all([adminApi<Summary>("dashboard"), adminApi<Listing[]>("review-queue")])
      .then(([totals, listings]) => { setSummary(totals); setQueue(listings); })
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load admin operations."));
  }, []);
  async function decide(item: Listing, status: "published" | "changes_requested" | "rejected") {
    setBusy(true);
    try { await adminApi(`committees/${item.id}/decision`, { method: "POST", body: JSON.stringify({ status, note: "" }) }); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the review decision."); }
    finally { setBusy(false); }
  }
  if (!user) return <main className="content"><p className="alert">Sign in with an admin account to open operations.</p></main>;
  if (!user.roles.includes("admin")) return <main className="content"><p className="alert">This account is not assigned to internal administration.</p></main>;
  return <main className="content">
    <div className="page-head"><div><p className="eyebrow">AVENTRA OPERATIONS</p><h1>Admin review desk</h1><p>Review listings and keep account changes auditable.</p></div><a className="button secondary" href="/partner">Partner summary →</a></div>
    {error && <div className="alert" role="alert">{error}</div>}
    <div className="grid"><Metric label="ACCOUNTS" value={summary?.users} detail={`${summary?.active_users ?? 0} active`} /><Metric label="LISTINGS TO REVIEW" value={summary?.committees_pending_review} detail="Only submitted listings" /><Metric label="OPEN SUPPORT" value={summary?.open_support_tickets} detail="Customer requests" /><Metric label="AUDIT EVENTS" value={summary?.audit_events} detail="Recorded admin actions" /></div>
    <section className="panel"><div className="panel-head"><div><h2>Committee review queue</h2><p>Publishing makes a listing visible to customers.</p></div><button className="button secondary" onClick={() => void load()}>Refresh</button></div>
      {queue.length ? <div className="list">{queue.map((item) => <article className="list-row" key={item.id} style={{ alignItems: "flex-start" }}><span><strong>{item.name}</strong><small>{item.location} · {item.currency} {Number(item.contribution_amount).toLocaleString()} · {item.organizer_email}</small><small>{item.description}</small></span><span className="actions"><button className="button" disabled={busy} onClick={() => void decide(item, "published")}>Publish</button><button className="button secondary" disabled={busy} onClick={() => void decide(item, "changes_requested")}>Request changes</button><button className="button secondary" disabled={busy} onClick={() => void decide(item, "rejected")}>Reject</button></span></article>)}</div> : <div className="empty"><strong>Queue is clear</strong><p>New organizer submissions will appear here for review.</p></div>}
    </section>
    <section className="panel"><h2>Support requests</h2><p>Review customer requests, set case status and add internal notes.</p><a className="text-link" href="/ops/support">Open support queue →</a></section>
    <section className="panel"><h2>Account access</h2><p>Find accounts and suspend or restore access. Suspending an account revokes its active sessions.</p><a className="text-link" href="/ops/users">Manage accounts →</a></section>
    <section className="panel"><h2>Financial activity</h2><p>Read only. Totals include recorded entries whose backend status is successful. Live collections and payouts are disabled until a provider and operating policy are approved.</p><a className="text-link" href="/ops/finance">Open financial summary →</a></section>
  </main>;
}

function Metric({ label, value, detail }: { label: string; value?: number; detail: string }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong><small>{detail}</small></div>; }
