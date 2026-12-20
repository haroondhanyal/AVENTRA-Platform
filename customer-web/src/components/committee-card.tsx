import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarDays, MapPin, UsersRound } from "lucide-react";
import type { Committee } from "@/lib/types";

export function CommitteeCard({ committee }: { committee: Committee }) {
  const flag = committee.country_code ? String.fromCodePoint(...committee.country_code.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0))) : "🌐";
  return (
    <article className="committee-card">
      <div className="committee-card-top"><span className="frequency-chip">{committee.frequency}</span>{committee.demo_record && <span className="demo-label">LOCAL SAMPLE</span>}<span className="location-label"><MapPin size={14} />{flag} {committee.location}</span></div>
      <h3><Link href={`/committees/${committee.id}`}>{committee.name}</Link></h3>
      <p className="committee-description">{committee.description}</p>
      <div className="committee-price"><strong>{committee.currency} {Number(committee.contribution_amount).toLocaleString()}</strong><span>/ {committee.frequency.toLowerCase()}</span></div>
      <div className="committee-meta-row"><span><CalendarDays size={15} />{committee.duration} cycles</span><span><UsersRound size={15} />{committee.available_seats} seats left</span></div>
      <div className="committee-card-footer"><span className="organizer-label">{committee.organizer_name}{committee.organizer_verified && <BadgeCheck size={15} />}</span><Link href={`/committees/${committee.id}`} aria-label={`View ${committee.name}`}><ArrowUpRight size={18} /></Link></div>
    </article>
  );
}
