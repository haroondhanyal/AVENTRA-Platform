"use client";

import { useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Listing = { id: string; name: string; location: string; contribution_amount: string; currency: string; organizer_email: string; description: string; terms: string; status: string };

async function getQueue(): Promise<Listing[]> {
  const response = await fetch("/api/admin/review-queue", { cache: "no-store" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.detail ?? "Could not load committee reviews.");
  return data as Listing[];
}

export default function CommitteeReviewPage() {
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Listing[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null));
    getQueue().then(setItems).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load committee reviews."));
  }, []);
  async function decide(item: Listing, status: "published" | "changes_requested" | "rejected") {
    setBusy(item.id); setError("");
    try {
      const response = await fetch(`/api/admin/committees/${item.id}/decision`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, note: "" }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail ?? "Could not save the review decision.");
      setItems((current) => current.filter((listing) => listing.id !== item.id));
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save the review decision."); }
    finally { setBusy(""); }
  }
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">COMMITTEE OPERATIONS</p><h1>Review queue</h1><p>Review organizer submissions before they appear in customer discovery.</p></div><button className="button secondary" onClick={() => getQueue().then(setItems).catch((reason) => setError(reason instanceof Error ? reason.message : "Refresh failed."))}>Refresh queue</button></div>{error && <div className="alert" role="alert">{error}</div>}
    {!items.length ? <section className="panel empty"><strong>Queue is clear</strong><p>Submitted organizer listings will appear here.</p></section> : items.map((item) => <section className="panel" key={item.id}><div className="panel-head"><div><p className="eyebrow">SUBMITTED LISTING</p><h2>{item.name}</h2><p>{item.location} · {item.currency} {Number(item.contribution_amount).toLocaleString()} · {item.organizer_email}</p></div><span className="status status-pending_review">Awaiting review</span></div><p>{item.description}</p><div className="review-terms"><strong>Organizer terms</strong><p>{item.terms}</p></div><div className="form-actions"><button className="button secondary" disabled={busy === item.id} onClick={() => void decide(item, "rejected")}>Reject</button><button className="button secondary" disabled={busy === item.id} onClick={() => void decide(item, "changes_requested")}>Request changes</button><button className="button" disabled={busy === item.id} onClick={() => void decide(item, "published")}>{busy === item.id ? "Saving…" : "Approve & publish"}</button></div></section>)}
  </main>;
}
