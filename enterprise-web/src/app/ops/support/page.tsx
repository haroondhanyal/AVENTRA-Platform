"use client";

import { useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Ticket = { id: string; user_id: string; category: string; subject: string; message: string; status: "open" | "in_review" | "resolved"; created_at: number; internal_notes?: { note: string; author_id: string; created_at: number }[]; demo_record?: boolean };

export default function SupportQueuePage() {
  const [user, setUser] = useState<User | null>(null); const [authReady, setAuthReady] = useState(false); const [tickets, setTickets] = useState<Ticket[]>([]); const [notes, setNotes] = useState<Record<string, string>>({}); const [error, setError] = useState(""); const [busy, setBusy] = useState(""); const [loading, setLoading] = useState(true);
  async function load() { setLoading(true); setError(""); try { const response = await fetch("/api/admin/support", { cache: "no-store" }); const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not load the support queue."); setTickets(data); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load the support queue."); } finally { setLoading(false); } }
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null)).finally(() => setAuthReady(true));
    void Promise.resolve().then(() => load());
  }, []);
  async function update(ticket: Ticket, status: Ticket["status"]) {
    setBusy(ticket.id); setError("");
    try { const response = await fetch(`/api/admin/support/${ticket.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, internal_note: notes[ticket.id] || null }) }); const result = await response.json(); if (!response.ok) throw new Error(result.detail ?? "Could not update this request."); setNotes((existing) => ({ ...existing, [ticket.id]: "" })); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update this request."); }
    finally { setBusy(""); }
  }
  if (!authReady) return <main className="content"><div className="loading">Checking admin access…</div></main>;
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">CUSTOMER SUPPORT</p><h1>Support queue</h1><p>Staff notes are private and are not included in customer ticket history.</p></div><div className="page-actions"><button className="button secondary" disabled={loading} onClick={() => void load()}>{loading ? "Refreshing…" : "Refresh"}</button><a className="button secondary" href="/ops">← Admin desk</a></div></div>{error && <div className="alert" role="alert">{error}</div>}
    {loading ? <section className="panel" aria-live="polite">Loading support requests…</section> : error ? <section className="panel empty"><strong>Support requests could not be loaded</strong><p>Retry the request to reconnect to the AVENTRA API.</p><button className="button secondary" onClick={() => void load()}>Try again</button></section> : !tickets.length ? <section className="panel empty"><strong>No support requests</strong><p>Customer requests will appear here.</p></section> : tickets.map((ticket) => <section className="panel" key={ticket.id}><div className="panel-head"><div><h2>{ticket.subject}</h2><p>{ticket.category} · {new Date(ticket.created_at * 1000).toLocaleString()} · Account {ticket.user_id}{ticket.demo_record ? " · Local sample" : ""}</p></div><span className={`status status-${ticket.status}`}>{ticket.status.replaceAll("_", " ")}</span></div><p>{ticket.message}</p>{ticket.internal_notes?.map((note, index) => <p className="muted" key={`${note.created_at}-${index}`}>Staff note · {new Date(note.created_at * 1000).toLocaleString()}: {note.note}</p>)}<label className="field">Internal note<textarea value={notes[ticket.id] ?? ""} onChange={(event) => setNotes((existing) => ({ ...existing, [ticket.id]: event.target.value }))} maxLength={2000} placeholder="Visible only to authorized staff" /></label><div className="form-actions"><button className="button secondary" disabled={busy === ticket.id} onClick={() => void update(ticket, "in_review")}>Mark in review</button><button className="button" disabled={busy === ticket.id} onClick={() => void update(ticket, "resolved")}>Resolve</button><button className="button secondary" disabled={busy === ticket.id} onClick={() => void update(ticket, "open")}>Reopen</button></div></section>)}
  </main>;
}
