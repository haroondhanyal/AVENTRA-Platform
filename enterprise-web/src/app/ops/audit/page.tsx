"use client";

import { useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type AuditEvent = { id: string; actor_id: string; action: string; target_id: string; created_at: number };

export default function AuditPage() {
  const [user, setUser] = useState<User | null>(null); const [authReady, setAuthReady] = useState(false); const [events, setEvents] = useState<AuditEvent[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null)).finally(() => setAuthReady(true));
    fetch("/api/admin/audit", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not load audit history."); return data as AuditEvent[]; }).then(setEvents).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load audit history.")).finally(() => setLoading(false));
  }, []);
  if (!authReady) return <main className="content"><div className="loading">Checking admin access…</div></main>;
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">SECURITY &amp; ACCOUNTABILITY</p><h1>Audit history</h1><p>Recorded administrative actions from the local development store.</p></div><button className="button secondary" onClick={() => { setLoading(true); fetch("/api/admin/audit", { cache: "no-store" }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not refresh audit history."); setEvents(data); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not refresh audit history.")).finally(() => setLoading(false)); }}>Refresh</button></div>{error && <div className="alert" role="alert">{error}</div>}<section className="panel"><div className="panel-head"><div><h2>Administrative activity</h2><p>Actor and target are internal IDs; customer payment details are excluded.</p></div><span className="status">{events.length} events</span></div>{loading ? <div className="loading">Loading audit history…</div> : events.length ? <div className="list">{events.map((event) => <article className="list-row audit-row" key={event.id}><span><strong>{event.action.replaceAll(".", " · ").replaceAll("_", " ")}</strong><small>{new Date(event.created_at * 1000).toLocaleString()}</small></span><span><strong>Actor</strong><small>{event.actor_id}</small></span><span><strong>Target</strong><small>{event.target_id}</small></span></article>)}</div> : <div className="empty"><strong>No admin actions recorded</strong><p>Review decisions, account changes and support case updates will appear here.</p></div>}</section></main>;
}
