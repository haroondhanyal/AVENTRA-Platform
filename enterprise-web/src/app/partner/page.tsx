"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, MapPinned, ShieldCheck } from "lucide-react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Summary = { country_code: string; region: string; users: number; committees: number; published_committees: number; pending_review: number; membership_requests: number; financial_data_available: boolean; demo_data_included?: boolean };
type PartnerAccount = { id: string; email: string; display_name: string | null; status: string; roles: string[]; partner_country_code?: string; partner_region?: string };

export default function PartnerPage() {
  const [user, setUser] = useState<User | null>(null);
  const [partners, setPartners] = useState<PartnerAccount[]>([]);
  const [selectedPartnerId, setSelectedPartnerId] = useState("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");
  const [loadingPartners, setLoadingPartners] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(true);

  useEffect(() => {
    let active = true;
    async function initialize() {
      try {
        const account = await currentUser();
        if (!active || !account) return;
        setUser(account);
        const adminPreview = account.roles.includes("admin") && !account.roles.includes("partner");
        if (!adminPreview) return;
        setLoadingPartners(true);
        const response = await fetch("/api/admin/users", { cache: "no-store" });
        const data = await response.json() as PartnerAccount[] & { detail?: string };
        if (!response.ok) throw new Error(data.detail ?? "Could not load partner accounts.");
        const activePartners = data.filter((item) => item.status === "active" && item.roles.includes("partner"));
        if (active) {
          setPartners(activePartners);
          setSelectedPartnerId(activePartners[0]?.id ?? "");
        }
      } catch (reason) {
        if (active) setError(reason instanceof Error ? reason.message : "Could not load the partner workspace.");
      } finally {
        if (active) setLoadingPartners(false);
      }
    }
    void initialize();
    return () => { active = false; };
  }, []);

  const isAdminPreview = Boolean(user?.roles.includes("admin") && !user.roles.includes("partner"));
  useEffect(() => {
    if (!user || (isAdminPreview && !selectedPartnerId)) return;
    let active = true;
    const query = isAdminPreview ? `?partner_user_id=${encodeURIComponent(selectedPartnerId)}` : "";
    fetch(`/api/admin/partner/summary${query}`, { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json() as Summary & { detail?: string };
        if (!response.ok) throw new Error(data.detail ?? "Could not load the partner summary.");
        return data;
      })
      .then((data) => { if (active) setSummary(data); })
      .catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load the partner summary."); })
      .finally(() => { if (active) setLoadingSummary(false); });
    return () => { active = false; };
  }, [isAdminPreview, selectedPartnerId, user]);

  if (!user) return <main className="content"><div className="loading">Loading your regional view…</div></main>;
  if (!user.roles.includes("partner") && !user.roles.includes("admin")) return <main className="content"><div className="empty"><MapPinned size={23}/><strong>Partner access is required</strong><p>Sign in with a regional partner account or return to your assigned workspace.</p><Link className="button secondary" href="/workspace"><ArrowLeft size={15}/> Organizer workspace</Link></div></main>;
  const selectedPartner = partners.find((item) => item.id === selectedPartnerId);

  return <main className="content">
    <div className="page-head"><div><p className="eyebrow">{isAdminPreview ? "ADMIN PARTNER PREVIEW" : "REGIONAL PARTNER"}</p><h1>{summary?.region ?? "Regional view"}</h1><p>{summary ? `Read-only overview for ${summary.region}, ${summary.country_code}.` : "Read-only overview of the assigned partner region."}</p></div>{isAdminPreview && <Link href="/ops" className="button secondary"><ArrowLeft size={15}/> Admin desk</Link>}</div>
    {isAdminPreview && <div className="partner-preview-note"><ShieldCheck size={18}/><span><strong>Admin preview</strong>Choose an active partner account to see its assigned regional scope. This view is read-only.</span></div>}
    {isAdminPreview && <section className="panel partner-select-panel"><label className="field">Partner account<select value={selectedPartnerId} disabled={loadingPartners || !partners.length} onChange={(event) => { setSelectedPartnerId(event.target.value); setSummary(null); setError(""); setLoadingSummary(true); }}><option value="">{loadingPartners ? "Loading partner accounts…" : partners.length ? "Choose a partner account" : "No active partners yet"}</option>{partners.map((partner) => <option key={partner.id} value={partner.id}>{partner.display_name || partner.email} · {partner.partner_region || "No region"}, {partner.partner_country_code || "No country"}</option>)}</select></label>{!loadingPartners && !partners.length && <p className="muted">Assign a Regional partner role and country/region in <Link href="/ops/partners">Partners</Link> first.</p>}{selectedPartner && <p className="muted">Previewing {selectedPartner.email} · {selectedPartner.partner_region}, {selectedPartner.partner_country_code}</p>}</section>}
    {error && <div className="alert" role="alert">{error}</div>}
    {isAdminPreview && !selectedPartnerId ? <section className="panel empty"><strong>No active partner account to preview</strong><p>Create or activate a partner account, then assign its country and region.</p><Link className="button secondary" href="/ops/partners">Manage partners</Link></section> : <>{summary?.demo_data_included && <div className="partner-preview-note"><ShieldCheck size={17}/><span><strong>Local sample data</strong>Counts include demo accounts and committee examples for interface review.</span></div>}<div className="grid"><Metric label="CUSTOMER ACCOUNTS" value={summary?.users}/><Metric label="COMMITTEES" value={summary?.committees}/><Metric label="PUBLISHED" value={summary?.published_committees}/><Metric label="AWAITING REVIEW" value={summary?.pending_review}/><Metric label="MEMBERSHIP REQUESTS" value={summary?.membership_requests}/></div><section className="panel"><div className="panel-head"><div><h2>Regional access</h2><p>{loadingSummary ? "Loading selected region…" : summary ? `${summary.region}, ${summary.country_code}` : "No regional summary available"}</p></div><span className="status status-published">Read only</span></div><p>This view is limited to the selected partner account’s country and region. Customer details, payments and payouts are not included.</p></section></>}
  </main>;
}

function Metric({ label, value }: { label: string; value?: number }) { return <div className="metric"><span>{label}</span><strong>{value ?? "—"}</strong></div>; }
