import { CalendarClock, CircleHelp, ShieldCheck } from "lucide-react";
import { EmptyState } from "@/components/empty-state";

export default function PayoutsPage() {
  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">COMMITTEE ACTIVITY</p><h1>Payout information</h1><p>Review payout dates and status from your active committees.</p></div></div><div className="verification-banner"><span className="verification-icon"><ShieldCheck size={18} /></span><div><strong>A scheduled payout is not a completed payout</strong><span>AVENTRA will show each payout’s recorded status as it changes.</span></div></div><EmptyState icon={<CalendarClock size={23} />} title="No payout schedule yet" message="Payout details will appear when you are a member of an active committee and the organizer has published its schedule." action={<a className="button button-outline" href="/app/support"><CircleHelp size={15} /> Ask support</a>} /></div>;
}
