"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CalendarDays, ShieldCheck, UsersRound } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { api } from "@/lib/api";
import type { MembershipApplication } from "@/lib/types";

export default function MyCommitteesPage() {
  const query = useQuery({ queryKey: ["memberships"], queryFn: () => api<MembershipApplication[]>("me/memberships") });
  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">YOUR MEMBERSHIPS</p><h1>My committees</h1><p>Follow requests and membership status in one place.</p></div><Link className="button button-dark" href="/committees">Discover committees <ArrowRight size={16} /></Link></div><div className="verification-banner"><span className="verification-icon"><ShieldCheck size={18} /></span><div><strong>Status is shown as recorded</strong><span>A request is not an accepted membership. The organizer must review and respond.</span></div></div>{query.isLoading ? <div className="page-loading"><span className="loading-orb" />Loading memberships…</div> : query.isError ? <EmptyState icon={<UsersRound size={24} />} title="Memberships are unavailable" message="Try again when the AVENTRA API is connected." action={<button className="button button-outline" onClick={() => query.refetch()}>Try again</button>} /> : !query.data?.length ? <EmptyState icon={<UsersRound size={24} />} title="Your committee list is ready when you are" message="Explore current listings, compare the details and send a request when you find a good fit." action={<Link className="button button-dark" href="/committees">Explore committees <ArrowRight size={16} /></Link>} /> : <div className="membership-list">{query.data.map((item) => <article className="membership-card" key={item.id}><span className="activity-icon"><UsersRound size={18} /></span><div className="membership-main"><h2>{item.committee_name}</h2><p><CalendarDays size={14} /> Request sent {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(item.created_at * 1000))}{item.demo_record ? " · Local sample" : ""}</p>{item.message && <small>“{item.message}”</small>}</div><span className={`status-pill status-${item.status}`}>{item.status}</span></article>)}</div>}</div>;
}
