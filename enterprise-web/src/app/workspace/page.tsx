"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Application, Committee, Dashboard } from "@/lib/types";

export default function WorkspaceHome() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      api<Committee[]>("committees"),
      api<Application[]>("applications"),
      api<Dashboard>("dashboard"),
    ]).then(([committeeItems, requestItems, totals]) => {
      if (!active) return;
      setCommittees(committeeItems);
      setApplications(requestItems);
      setDashboard(totals);
    }).catch((reason) => {
      if (active) setError(reason instanceof Error ? reason.message : "Could not load workspace.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const pendingReview = dashboard?.pending_review ?? committees.filter((item) => item.status === "pending_review").length;

  return <>
    <div className="page-head">
      <div><p className="eyebrow">ORGANIZER OVERVIEW</p><h1>Welcome to your workspace.</h1><p>Review your committee activity and member requests.</p></div>
      <Link className="button" href="/workspace/committees/new">＋ Create committee</Link>
    </div>
    {error ? <div className="alert" role="alert">{error}</div> : null}
    <div className="grid">
      <Metric label="YOUR COMMITTEES" value={loading ? "—" : String(dashboard?.total_committees ?? committees.length)} detail={`${dashboard?.active_committees ?? 0} published · ${dashboard?.completed_committees ?? 0} completed`} />
      <Metric label="LISTINGS TO FOLLOW UP" value={loading ? "—" : String(dashboard?.draft_committees ?? 0)} detail={`${pendingReview} awaiting review`} />
      <Metric label="MEMBERS & REQUESTS" value={loading ? "—" : String(dashboard?.total_members ?? 0)} detail={`${dashboard?.pending_applications ?? applications.filter((item) => item.status === "pending").length} pending requests`} />
    </div>
    <section className="panel">
      <div className="panel-head"><div><h2>Committee listings</h2><p>{pendingReview ? `${pendingReview} listing${pendingReview === 1 ? "" : "s"} awaiting review` : "Your drafts and review status"}</p></div><Link className="button secondary" href="/workspace/committees">View all</Link></div>
      {loading ? <div className="loading">Loading organizer data…</div> : committees.length ? <div className="list">{committees.slice(0, 5).map((item) => <Link className="list-row" href={`/workspace/committees/${item.id}`} key={item.id}><span><strong>{item.name}</strong><small>{item.location} · {item.currency} {Number(item.contribution_amount).toLocaleString()} / {item.frequency.toLowerCase()}</small></span><span><strong>{item.available_seats} / {item.member_capacity}</strong><small>Places available</small></span><span className={`status status-${item.status}`}>{item.status.replaceAll("_", " ")}</span><span>Open →</span></Link>)}</div> : <div className="empty"><strong>Your organizer workspace is ready</strong><p>Create a draft, add its schedule and terms, then submit it for review.</p><Link className="button" href="/workspace/committees/new">Create your first committee</Link></div>}
    </section>
    <section className="panel">
      <div className="panel-head"><div><h2>Recent member requests</h2><p>Requests for committees you own</p></div><Link className="button secondary" href="/workspace/applications">Review requests</Link></div>
      {!loading && applications.length ? <div className="list">{applications.slice(0, 5).map((item) => <div className="list-row" key={item.id}><span><strong>{item.applicant_name || "AVENTRA member"}</strong><small>{item.committee_name}</small></span><span className={`status status-${item.status}`}>{item.status}</span><span>{new Date(item.created_at * 1000).toLocaleDateString()}</span></div>)}</div> : null}
      {!loading && !applications.length ? <div className="empty"><strong>No member requests yet</strong><p>Requests appear here when a published committee receives applications.</p></div> : null}
    </section>
    <section className="panel"><div className="panel-head"><div><h2>Recent activity</h2><p>Latest committee changes and member requests</p></div></div>{dashboard?.recent_activity.length ? <div className="list">{dashboard.recent_activity.slice(0, 6).map((item) => <div className="list-row" key={`${item.kind}-${item.id}`}><span><strong>{item.kind === "application" ? "Member request" : "Committee update"}</strong><small>{item.label}</small></span><span className={`status status-${item.status}`}>{item.status.replaceAll("_", " ")}</span><span>{new Date(item.created_at * 1000).toLocaleDateString()}</span></div>)}</div> : <div className="empty"><strong>No activity yet</strong><p>Recent updates will appear as your committees receive changes and requests.</p></div>}</section>
    <p className="muted">Collection and payout totals appear after approved payment integrations are connected.</p>
  </>;
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>;
}
