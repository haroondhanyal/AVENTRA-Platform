"use client";

import { FormEvent, useEffect, useState } from "react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

type Account = { id: string; email: string; display_name: string | null; status: string; roles: string[]; country_code?: string; city?: string; partner_country_code?: string; partner_region?: string };

export default function AccountsPage() {
  const [user, setUser] = useState<User | null>(null); const [accounts, setAccounts] = useState<Account[]>([]); const [query, setQuery] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState("");
  const [roles, setRoles] = useState<Record<string, string>>({}); const [partnerScopes, setPartnerScopes] = useState<Record<string, { country: string; region: string }>>({});
  async function load(search = "") {
    const response = await fetch(`/api/admin/users${search ? `?query=${encodeURIComponent(search)}` : ""}`, { cache: "no-store" }); const data = await response.json();
    if (!response.ok) throw new Error(data.detail ?? "Could not load accounts."); setAccounts(data);
  }
  useEffect(() => {
    currentUser().then(setUser).catch(() => setUser(null));
    fetch("/api/admin/users", { cache: "no-store" }).then(async (response) => {
      const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not load accounts."); return data as Account[];
    }).then(setAccounts).catch((reason) => setError(reason instanceof Error ? reason.message : "Could not load accounts."));
  }, []);
  async function search(event: FormEvent) { event.preventDefault(); setError(""); try { await load(query.trim()); } catch (reason) { setError(reason instanceof Error ? reason.message : "Search failed."); } }
  async function setStatus(account: Account) {
    const status = account.status === "active" ? "suspended" : "active"; setBusy(account.id); setError("");
    try { const response = await fetch(`/api/admin/users/${account.id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not update account status."); await load(query.trim()); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update account status."); } finally { setBusy(""); }
  }
  async function setRole(account: Account) {
    const role = roles[account.id] ?? account.roles[0] ?? "customer";
    const scope = partnerScopes[account.id] ?? { country: account.partner_country_code ?? "PK", region: account.partner_region ?? "" };
    setBusy(account.id); setError("");
    try {
      const response = await fetch(`/api/admin/users/${account.id}/roles`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roles: [role], ...(role === "partner" ? { partner_country_code: scope.country, partner_region: scope.region } : {}) }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.detail ?? "Could not update account roles."); await load(query.trim());
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update account roles."); }
    finally { setBusy(""); }
  }
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  return <main className="content"><div className="page-head"><div><p className="eyebrow">ACCESS OPERATIONS</p><h1>Accounts</h1><p>Manage local roles and partner regions. Role changes are recorded in the audit history.</p></div><a className="button secondary" href="/ops">← Admin desk</a></div>{error && <div className="alert" role="alert">{error}</div>}
    <section className="panel"><form onSubmit={search} className="form-row"><label className="field" htmlFor="account-search">Search by name or email<input id="account-search" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={100} /></label><button className="button">Search</button></form>
      <div className="list">{accounts.map((account) => { const selectedRole = roles[account.id] ?? account.roles[0] ?? "customer"; const scope = partnerScopes[account.id] ?? { country: account.partner_country_code ?? "PK", region: account.partner_region ?? "" }; return <article className="panel" key={account.id}><div className="panel-head"><div><h2>{account.display_name || "AVENTRA member"}</h2><p>{account.email} · {account.country_code || "—"} · {account.city || "—"}</p></div><span className={`status status-${account.status}`}>{account.status}</span></div><p className="muted">Current roles: {account.roles.join(", ")}</p><div className="form-grid"><label className="field">Local role<select value={selectedRole} onChange={(event) => setRoles((old) => ({ ...old, [account.id]: event.target.value }))}><option value="customer">Customer</option><option value="organizer">Organizer</option><option value="admin">Admin</option><option value="partner">Regional partner</option></select></label>{selectedRole === "partner" ? <><label className="field">Country code<input value={scope.country} onChange={(event) => setPartnerScopes((old) => ({ ...old, [account.id]: { ...scope, country: event.target.value.toUpperCase() } }))} maxLength={2} /></label><label className="field">Region / province<input value={scope.region} onChange={(event) => setPartnerScopes((old) => ({ ...old, [account.id]: { ...scope, region: event.target.value } }))} maxLength={100} /></label></> : null}</div><div className="form-actions"><button className="button secondary" disabled={busy === account.id || account.id === user.id} onClick={() => void setStatus(account)}>{account.status === "active" ? "Suspend account" : "Restore account"}</button><button className="button" disabled={busy === account.id || account.id === user.id} onClick={() => void setRole(account)}>Save role</button></div></article>; })}</div>
      {!accounts.length && <div className="empty"><strong>No matching accounts</strong><p>Try another email or name.</p></div>}
    </section>
  </main>;
}
