"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Check, Clock3, MapPin, ShieldCheck, UsersRound } from "lucide-react";
import { useState } from "react";
import { PublicLayout } from "@/components/public-layout";
import { EmptyState } from "@/components/empty-state";
import { api, ApiError } from "@/lib/api";
import type { Committee } from "@/lib/types";

export default function CommitteeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const query = useQuery({ queryKey: ["committee", id], queryFn: () => api<Committee>(`committees/${encodeURIComponent(id)}`), enabled: Boolean(id) });
  const countryFlag = query.data?.country_code ? String.fromCodePoint(...query.data.country_code.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0))) : "🌐";

  async function apply() {
    setPending(true);
    setNotice("");
    try {
      await api(`committees/${encodeURIComponent(id)}/applications`, { method: "POST", body: JSON.stringify({ message: message.trim() || null }) });
      setNotice("Your request has been sent. You can follow its status in My committees.");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) router.push(`/login?next=${encodeURIComponent(`/committees/${id}`)}`);
      else setNotice(error instanceof Error ? error.message : "We could not send your request.");
    } finally { setPending(false); }
  }

  return <PublicLayout><section className="detail-hero"><div className="container"><Link className="back-link" href="/committees"><ArrowLeft size={16} /> Back to committees</Link>{query.isLoading ? <div className="page-loading"><span className="loading-orb" />Loading committee…</div> : query.isError || !query.data ? <EmptyState icon={<UsersRound size={24} />} title="Committee details unavailable" message="This committee may no longer be published. Return to discovery to see current listings." action={<Link className="button button-dark" href="/committees">Explore committees</Link>} /> : <div className="detail-layout"><div className="detail-main"><div className="detail-kicker"><span className="frequency-chip">{query.data.frequency}</span>{query.data.demo_record && <span className="demo-label">LOCAL SAMPLE</span>}<span className="location-label"><MapPin size={14} />{countryFlag} {query.data.location}</span></div><h1>{query.data.name}</h1><p className="detail-description">{query.data.description}</p><div className="detail-stat-grid"><div><span>CONTRIBUTION</span><strong>{query.data.currency} {Number(query.data.contribution_amount).toLocaleString()}</strong><small>Every {query.data.frequency.toLowerCase()}</small></div><div><span>DURATION</span><strong>{query.data.duration} cycles</strong><small>Scheduled contributions</small></div><div><span>PLACES LEFT</span><strong>{query.data.available_seats} of {query.data.member_capacity}</strong><small>Member capacity</small></div></div><section className="detail-section"><p className="eyebrow">COMMITTEE OVERVIEW</p><h2>How this circle works</h2><p>{query.data.description}</p><div className="detail-facts"><span><CalendarDays size={17} /> Starts {query.data.start_date}</span><span><Clock3 size={17} /> {query.data.frequency} contributions</span><span><UsersRound size={17} /> {query.data.member_capacity} members</span></div></section><section className="detail-section"><p className="eyebrow">ORGANIZER</p><div className="organizer-profile"><span className="organizer-avatar">{query.data.organizer_name.slice(0, 1)}</span><div><strong>{query.data.organizer_name} {query.data.organizer_verified && <BadgeCheck size={16} />}</strong><span>{query.data.organizer_verified ? "Verification review completed" : "Verification status not confirmed"}</span></div></div></section><section className="detail-section"><p className="eyebrow">TERMS &amp; CONSIDERATIONS</p><h2>Read before you request to join</h2><p>{query.data.terms}</p><div className="risk-note"><ShieldCheck size={18} /><p>Committee participation has financial risk. AVENTRA does not guarantee contributions, payouts or recovery.</p></div></section></div><aside className="apply-panel"><p className="eyebrow">MEMBERSHIP REQUEST</p><h2>Interested in joining?</h2><p>Send a request to the organizer. Review all terms before you apply.</p><label className="field-label">Message to organizer <textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1000} placeholder="Introduce yourself (optional)" /></label>{notice && <p className={notice.startsWith("Your request") ? "form-success" : "form-error"} role="status">{notice}</p>}{notice.startsWith("Your request") && <Link className="text-link" href="/app/committees">Track this request <ArrowRight size={15} /></Link>}<button className="button button-dark button-full" disabled={pending || Boolean(notice.startsWith("Your request"))} onClick={apply}>{pending ? "Sending…" : "Request to join"} {!pending && <ArrowRight size={16} />}</button><div className="apply-points"><span><Check size={15} /> Organizer reviews your request</span><span><Check size={15} /> You can track the status</span></div><small className="apply-disclaimer">Requesting a place does not guarantee acceptance.</small></aside></div>}</div></section></PublicLayout>;
}
