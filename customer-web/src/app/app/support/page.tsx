"use client";

import { FormEvent, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, CircleHelp, LifeBuoy, MessageSquareText } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { api } from "@/lib/api";
import type { SupportTicket } from "@/lib/types";

export default function SupportPage() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["support-tickets"], queryFn: () => api<SupportTicket[]>("me/support/tickets") });
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setNotice("");
    const form = new FormData(event.currentTarget);
    try {
      await api("support/tickets", { method: "POST", body: JSON.stringify({ category: form.get("category"), subject: form.get("subject"), message: form.get("message") }) });
      event.currentTarget.reset();
      setNotice("Your support request has been submitted.");
      await queryClient.invalidateQueries({ queryKey: ["support-tickets"] });
    } catch (error) { setNotice(error instanceof Error ? error.message : "Unable to submit your request."); }
    finally { setPending(false); }
  }

  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">WE’RE HERE TO HELP</p><h1>Help &amp; support</h1><p>Tell us what you need help with and follow your request here.</p></div></div><div className="support-layout"><section className="panel support-form-panel"><div className="panel-heading"><div><p className="eyebrow">NEW REQUEST</p><h2>How can we help?</h2></div><span className="subtle-icon"><LifeBuoy size={19} /></span></div><form className="support-form" onSubmit={submit}><label className="field-label">Issue category<select name="category" required defaultValue="account"><option value="account">Account and profile</option><option value="committee">Committee membership</option><option value="payment">Payment question</option><option value="payout">Payout information</option><option value="safety">Safety concern</option><option value="other">Something else</option></select></label><label className="field-label">Subject<input name="subject" required minLength={3} maxLength={160} placeholder="A short description" /></label><label className="field-label">Tell us more<textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Include relevant details. Do not include passwords or one-time codes." /></label>{notice && <p className={notice.startsWith("Your support") ? "form-success" : "form-error"} role="status">{notice}</p>}<button className="button button-dark" disabled={pending}>{pending ? "Sending…" : "Submit request"} {!pending && <ArrowRight size={16} />}</button></form></section><aside className="panel support-side-panel"><span className="support-icon"><CircleHelp size={18} /></span><p className="eyebrow">A QUICK NOTE</p><h2>Help us help you.</h2><p>Never share your password, payment PIN or verification code in a support message.</p><div className="support-safe"><MessageSquareText size={16} /><span>Your message is linked to your AVENTRA account.</span></div></aside></div><section className="panel tickets-panel"><div className="panel-heading"><div><p className="eyebrow">YOUR HISTORY</p><h2>Support requests</h2></div></div>{query.isLoading ? <div className="panel-loading">Loading support requests…</div> : query.isError ? <EmptyState icon={<MessageSquareText size={22} />} title="Support history is unavailable" message="Your request history could not be loaded. Try again in a moment." action={<button className="button button-outline" onClick={() => void query.refetch()}>Try again</button>} /> : !query.data?.length ? <EmptyState icon={<MessageSquareText size={22} />} title="No support requests yet" message="Submitted requests will appear here." /> : <div className="ticket-list">{query.data.map((ticket) => <article className="ticket-item" key={ticket.id}><div><strong>{ticket.subject}</strong><small>{ticket.category} · {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(ticket.created_at * 1000))}{ticket.demo_record ? " · Local sample" : ""}</small></div><span className={`status-pill status-${ticket.status}`}>{ticket.status}</span></article>)}</div>}</section></div>;
}
