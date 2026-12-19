"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Committee } from "@/lib/types";
export default function CommitteesPage() {
  const [items, setItems] = useState<Committee[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { api<Committee[]>("committees").then(setItems).catch((reason) => setError(reason.message)).finally(() => setLoading(false)); }, []);
  return <><div className="page-head"><div><p className="eyebrow">YOUR LISTINGS</p><h1>My committees</h1><p>Create, edit and submit your committee details for review.</p></div><Link className="button" href="/workspace/committees/new">＋ Create committee</Link></div>{error ? <div className="alert">{error}</div> : null}<section className="panel">{loading ? <div className="loading">Loading committees…</div> : items.length ? <div className="list">{items.map((item) => <Link className="list-row" href={`/workspace/committees/${item.id}`} key={item.id}><span><strong>{item.name}</strong><small>{item.location} · {item.duration} cycles · starts {item.start_date}</small></span><span><strong>{item.currency} {Number(item.contribution_amount).toLocaleString()}</strong><small>{item.frequency}</small></span><span className={`status status-${item.status}`}>{item.status.replaceAll("_", " ")}</span><span>Manage →</span></Link>)}</div> : <div className="empty"><strong>No committees created</strong><p>Create a draft to define its schedule, contribution, member capacity and terms.</p><Link className="button" href="/workspace/committees/new">Create committee</Link></div>}</section></>;
}
