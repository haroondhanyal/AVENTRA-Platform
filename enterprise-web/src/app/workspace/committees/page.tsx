"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Committee } from "@/lib/types";

const filters = ["all", "draft", "pending_review", "published", "changes_requested", "rejected"];

export default function CommitteesPage() {
  const [items, setItems] = useState<Committee[]>([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    api<Committee[]>("committees").then((result) => { if (active) setItems(result); }).catch((reason) => { if (active) setError(reason.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const visible = items.filter((item) => filter === "all" || item.status === filter);
  return <>
    <div className="page-head"><div><p className="eyebrow">YOUR LISTINGS</p><h1>My committees</h1><p>Create, edit and track the review status of your committee listings.</p></div><Link className="button" href="/workspace/committees/new">＋ Create committee</Link></div>
    {error ? <div className="alert" role="alert">{error}</div> : null}
    <div role="tablist" aria-label="Filter committees" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>{filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} onClick={() => setFilter(item)} style={{ alignItems: "center", background: filter === item ? "#101d32" : "white", border: "1px solid #e7e9e4", borderRadius: 22, color: filter === item ? "white" : "#788392", display: "inline-flex", fontSize: 10, fontWeight: 700, minHeight: 38, padding: "0 13px" }}>{item === "all" ? "All" : item.replaceAll("_", " ")}</button>)}</div>
    <section className="panel">
      {loading ? <div className="loading">Loading committees…</div> : visible.length ? <div className="list">{visible.map((item) => <Link className="list-row" href={`/workspace/committees/${item.id}`} key={item.id}><span><strong>{item.name}</strong><small>{item.location} · {item.duration} cycles · starts {item.start_date}</small></span><span><strong>{item.currency} {Number(item.contribution_amount).toLocaleString()}</strong><small>{item.frequency} · due day {item.contribution_due_day ?? 1}</small></span><span><strong>{item.available_seats} / {item.member_capacity}</strong><small>Places available</small></span><span className={`status status-${item.status}`}>{item.status.replaceAll("_", " ")}</span><span>Manage →</span></Link>)}</div> : <div className="empty"><strong>{items.length ? `No ${filter.replaceAll("_", " ")} committees` : "No committees created"}</strong><p>Create a draft to define contribution dates, payout order, capacity and terms.</p>{!items.length ? <Link className="button" href="/workspace/committees/new">Create committee</Link> : null}</div>}
    </section>
  </>;
}
