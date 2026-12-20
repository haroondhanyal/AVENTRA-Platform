"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { CalendarClock, CircleHelp, ShieldCheck } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { api } from "@/lib/api";

type Payout = {
  id: string;
  committee_id: string;
  committee_name?: string;
  reference?: string;
  currency: string;
  amount: string;
  status: string;
  scheduled_for?: string;
  created_at: number;
  demo_record?: boolean;
};

function payoutDate(value?: string) {
  if (!value) return "Date to be confirmed";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "Date to be confirmed" : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export default function PayoutsPage() {
  const query = useQuery({ queryKey: ["payouts"], queryFn: () => api<Payout[]>("me/payouts") });
  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">COMMITTEE ACTIVITY</p><h1>Payout information</h1><p>Review payout dates and their latest recorded status.</p></div></div><div className="verification-banner"><span className="verification-icon"><ShieldCheck size={18} /></span><div><strong>A scheduled payout is not a completed payout</strong><span>Only a confirmed record is shown as completed. A schedule alone does not confirm a transfer.</span></div></div>
    {query.isLoading ? <section className="panel payout-panel" aria-live="polite"><div className="panel-loading">Loading payout information…</div></section> : query.isError ? <EmptyState icon={<CalendarClock size={23} />} title="Payout information is unavailable" message="Your payout records could not be loaded. Try again, or contact support if the issue continues." action={<button type="button" className="button button-outline" onClick={() => void query.refetch()}>Try again</button>} /> : !query.data?.length ? <EmptyState icon={<CalendarClock size={23} />} title="No payout schedule yet" message="Payout details will appear when you are a member of an active committee and its organizer has published a schedule." action={<Link className="button button-outline" href="/app/support"><CircleHelp size={15} /> Ask support</Link>} /> : <section className="panel payout-panel"><div className="panel-heading"><div><p className="eyebrow">YOUR RECORDS</p><h2>Scheduled and completed</h2></div><div className="payout-heading-meta">{query.data.some((item) => item.demo_record) && <span className="demo-label">LOCAL SAMPLE</span>}<span className="country-pill">{query.data.length} records</span></div></div><div className="payout-list">{query.data.map((payout) => <article className="payout-item" key={payout.id}><span className="payout-icon"><CalendarClock size={18} /></span><div className="payout-main"><strong>{payout.committee_name || "Committee payout"}</strong><small>{payout.reference || `Record ${payout.id.slice(0, 8)}`} · {payoutDate(payout.scheduled_for)}</small></div><strong className="payout-amount">{payout.currency} {Number(payout.amount).toLocaleString()}</strong><span className={`status-pill status-${payout.status}`}>{payout.status.replaceAll("_", " ")}</span></article>)}</div><p className="payout-disclaimer">Sample and scheduled records are informational. A payout is only complete when its status is confirmed in the applicable payment process.</p></section>}
  </div>;
}
