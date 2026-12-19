"use client";

import { useQuery } from "@tanstack/react-query";
import { Bell, CalendarClock } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { api } from "@/lib/api";
import type { Notification } from "@/lib/types";

export default function NotificationsPage() {
  const query = useQuery({ queryKey: ["notifications"], queryFn: () => api<Notification[]>("me/notifications") });
  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">ACCOUNT UPDATES</p><h1>Notifications</h1><p>Important updates about your account and committee activity.</p></div></div>{query.isLoading ? <div className="page-loading"><span className="loading-orb" />Loading updates…</div> : query.isError ? <EmptyState icon={<Bell size={23} />} title="Notifications are unavailable" message="Please try again in a moment." action={<button className="button button-outline" onClick={() => query.refetch()}>Try again</button>} /> : !query.data?.length ? <EmptyState icon={<Bell size={23} />} title="You’re all caught up" message="When there’s a verified update about your account, it will appear here." /> : <div className="notification-list">{query.data.map((item) => <article className="notification-item" key={item.id}><span className="activity-icon"><Bell size={17} /></span><div><strong>{item.title}</strong><p>{item.message}</p><small><CalendarClock size={13} /> {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.created_at * 1000))}</small></div>{!item.read && <span className="notification-new">NEW</span>}</article>)}</div>}</div>;
}
