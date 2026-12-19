"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User } from "@/lib/types";

export default function OrganizerSettings() {
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    api<User>("me").then((account) => {
      if (!active) return;
      setUser(account);
      setDisplayName(account.display_name ?? "");
      setOrganizationName(account.organization_name ?? "");
      setContactPhone(account.contact_phone ?? "");
    }).catch((reason) => { if (active) setError(reason.message); });
    return () => { active = false; };
  }, []);

  async function save() {
    setSaving(true); setError(""); setNotice("");
    try {
      const updated = await api<User>("me", { method: "PATCH", body: JSON.stringify({ display_name: displayName, organization_name: organizationName, contact_phone: contactPhone }) });
      setUser(updated); setNotice("Your organizer profile has been saved.");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save your profile."); }
    finally { setSaving(false); }
  }

  return <>
    <div className="page-head"><div><p className="eyebrow">ORGANIZER ACCOUNT</p><h1>Profile & verification</h1><p>Keep your contact and organization details current.</p></div></div>
    {error ? <div className="alert" role="alert">{error}</div> : null}
    {notice ? <div className="alert success" role="status">{notice}</div> : null}
    <section className="panel">
      <div className="panel-head"><div><h2>Organizer details</h2><p>{user?.email}</p></div><span className={`status status-${user?.verified ? "published" : "pending_review"}`}>{user?.verified ? "verified" : "verification required"}</span></div>
      <div className="form-grid">
        <div className="field"><label htmlFor="display-name">CONTACT NAME</label><input id="display-name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} minLength={2} maxLength={160} required /></div>
        <div className="field"><label htmlFor="organization-name">ORGANIZATION NAME</label><input id="organization-name" value={organizationName} onChange={(event) => setOrganizationName(event.target.value)} maxLength={160} /></div>
        <div className="field"><label htmlFor="contact-phone">CONTACT PHONE</label><input id="contact-phone" value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} maxLength={32} autoComplete="tel" /></div>
      </div>
      <p className="muted">Verification documents and staff accounts are not enabled in this local phase.</p>
      <div className="form-actions"><button className="button" disabled={saving || displayName.trim().length < 2} onClick={() => void save()}>{saving ? "Saving…" : "Save profile"}</button></div>
    </section>
    <section className="panel"><div className="panel-head"><div><h2>Workspace tools</h2><p>Available organizer workflows</p></div></div><p className="muted">Create and edit drafts, submit listings for review, track their status, review requests on published committees, and manage your profile. Collection, payout and financial reports need approved provider workflows.</p></section>
  </>;
}
