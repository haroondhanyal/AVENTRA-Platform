"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Committee } from "@/lib/types";

const empty = { name: "", description: "", location: "", contribution_amount: "", currency: "PKR", frequency: "Monthly", duration: "12", member_capacity: "12", start_date: "", terms: "" };
type Values = typeof empty;

export function CommitteeForm({ editing = false }: { editing?: boolean }) {
  const params = useParams<{ id?: string }>(); const id = params.id; const router = useRouter();
  const [values, setValues] = useState<Values>(empty); const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [loading, setLoading] = useState(editing); const [pending, setPending] = useState(false); const [status, setStatus] = useState("draft");
  useEffect(() => { if (!editing || !id) return; let active = true; api<Committee[]>("committees").then((items) => { const item = items.find((candidate) => candidate.id === id); if (!item) throw new Error("Committee was not found."); if (active) { setStatus(item.status); setValues({ name: item.name, description: item.description, location: item.location, contribution_amount: item.contribution_amount, currency: item.currency, frequency: item.frequency, duration: String(item.duration), member_capacity: String(item.member_capacity), start_date: item.start_date, terms: item.terms }); } }).catch((reason) => { if (active) setError(reason.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [editing, id]);
  function update(key: keyof Values, value: string) { setValues((current) => ({ ...current, [key]: value })); }
  function payload() { return { ...values, duration: Number(values.duration), member_capacity: Number(values.member_capacity) }; }
  async function save(submitForReview: boolean) {
    setPending(true); setError(""); setNotice("");
    try {
      let result: Committee;
      if (editing && id) result = await api<Committee>(`committees/${id}`, { method: "PUT", body: JSON.stringify(payload()) });
      else result = await api<Committee>("committees", { method: "POST", body: JSON.stringify(payload()) });
      if (submitForReview) await api(`committees/${result.id}/submit`, { method: "POST" });
      setNotice(submitForReview ? "Committee submitted for review." : "Draft saved.");
      router.push("/workspace/committees"); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save this committee."); }
    finally { setPending(false); }
  }
  const canEdit = !editing || status === "draft" || status === "changes_requested";
  if (loading) return <div className="panel loading">Loading committee…</div>;
  return <><div className="page-head"><div><p className="eyebrow">COMMITTEE SETUP</p><h1>{editing ? "Committee details" : "Create a committee"}</h1><p>Enter clear, accurate details. New listings stay private until review is complete.</p></div><Link className="button secondary" href="/workspace/committees">Back to committees</Link></div>{error ? <div className="alert" role="alert">{error}</div> : null}{notice ? <div className="alert success" role="status">{notice}</div> : null}{editing && !canEdit ? <div className="alert">This listing is {status.replaceAll("_", " ")} and cannot be edited right now.</div> : null}<section className="panel"><div className="form-grid"><Field label="COMMITTEE NAME" value={values.name} onChange={(value) => update("name", value)} disabled={!canEdit} /><Field label="CITY / LOCATION" value={values.location} onChange={(value) => update("location", value)} disabled={!canEdit} /><Field label="DESCRIPTION" value={values.description} onChange={(value) => update("description", value)} multiline disabled={!canEdit} /><Field label="CONTRIBUTION AMOUNT" value={values.contribution_amount} onChange={(value) => update("contribution_amount", value)} inputMode="decimal" disabled={!canEdit} /><Field label="CURRENCY CODE" value={values.currency} onChange={(value) => update("currency", value.toUpperCase())} disabled={!canEdit} /><div className="field"><label htmlFor="frequency">CONTRIBUTION FREQUENCY</label><select id="frequency" disabled={!canEdit} value={values.frequency} onChange={(event) => update("frequency", event.target.value)}><option>Weekly</option><option>Bi-weekly</option><option>Monthly</option></select></div><Field label="NUMBER OF CYCLES" value={values.duration} onChange={(value) => update("duration", value)} inputMode="numeric" disabled={!canEdit} /><Field label="MEMBER CAPACITY" value={values.member_capacity} onChange={(value) => update("member_capacity", value)} inputMode="numeric" disabled={!canEdit} /><Field label="START DATE" type="date" value={values.start_date} onChange={(value) => update("start_date", value)} disabled={!canEdit} /><Field label="COMMITTEE TERMS" value={values.terms} onChange={(value) => update("terms", value)} multiline disabled={!canEdit} /></div><p className="muted">Use a valid calendar date. Amounts are stored as decimal strings; no payment is collected from this screen.</p>{canEdit ? <div className="form-actions"><button className="button secondary" disabled={pending} onClick={() => void save(false)}>Save draft</button><button className="button" disabled={pending} onClick={() => void save(true)}>{pending ? "Saving…" : "Submit for review"}</button></div> : null}</section></>;
}

function Field({ label, value, onChange, multiline = false, inputMode, disabled = false, type = "text" }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean; inputMode?: "decimal" | "numeric"; disabled?: boolean; type?: string }) {
  return <div className={`field ${multiline ? "full" : ""}`}><label>{label}</label>{multiline ? <textarea disabled={disabled} value={value} onChange={(event) => onChange(event.target.value)} required minLength={multiline ? 20 : 3} maxLength={multiline ? 4000 : 3000} /> : <input disabled={disabled} type={type} inputMode={inputMode} value={value} onChange={(event) => onChange(event.target.value)} required min={inputMode === "numeric" || inputMode === "decimal" ? "1" : undefined} />}</div>;
}
