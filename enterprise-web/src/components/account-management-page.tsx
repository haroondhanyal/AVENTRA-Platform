"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, BriefcaseBusiness, ChevronDown, List, MapPin, Pencil, Phone, Plus, RotateCcw, Save, Search, ShieldCheck, UserMinus, UserRound, X } from "lucide-react";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";
import { AccountLocationFields } from "@/components/account-location-fields";

type Account = { id: string; email: string; display_name: string | null; phone_number?: string; status: "active" | "suspended" | "removed"; roles: string[]; country_code?: string; province?: string; city?: string; partner_country_code?: string; partner_region?: string };
type ProfileDraft = { phone: string; country: string; province: string; city: string };

export function AccountManagementPage({ partnersOnly = false }: { partnersOnly?: boolean }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [editing, setEditing] = useState<Record<string, boolean>>({});
  const [roles, setRoles] = useState<Record<string, string>>({});
  const [openRoleMenu, setOpenRoleMenu] = useState<string | null>(null);
  const [displayNames, setDisplayNames] = useState<Record<string, string>>({});
  const [profiles, setProfiles] = useState<Record<string, ProfileDraft>>({});
  const [partnerScopes, setPartnerScopes] = useState<Record<string, { country: string; region: string }>>({});

  async function load(search = "") {
    const response = await fetch(`/api/admin/users${search ? `?query=${encodeURIComponent(search)}` : ""}`, { cache: "no-store" });
    const data = await response.json() as Account[] & { detail?: string };
    if (!response.ok) throw new Error(data.detail ?? "Could not load accounts.");
    setAccounts(data);
    return data;
  }

  useEffect(() => {
    let active = true;
    currentUser().then((account) => { if (active) setUser(account); }).catch(() => { if (active) setUser(null); }).finally(() => { if (active) setAuthReady(true); });
    fetch("/api/admin/users", { cache: "no-store" }).then(async (response) => {
      const data = await response.json() as Account[] & { detail?: string };
      if (!response.ok) throw new Error(data.detail ?? "Could not load accounts.");
      if (active) setAccounts(data);
    }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load accounts."); });
    return () => { active = false; };
  }, []);

  async function search(event: FormEvent) {
    event.preventDefault(); setError("");
    try { await load(query.trim()); setVisibleCount(10); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Search failed."); }
  }

  async function viewAll() {
    setError(""); setQuery("");
    try { const data = await load(""); setVisibleCount(data.length); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load accounts."); }
  }

  async function setStatus(account: Account, status: Account["status"]) {
    setBusy(account.id); setError("");
    try {
      const response = await fetch(`/api/admin/users/${account.id}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await response.json() as { detail?: string };
      if (!response.ok) throw new Error(data.detail ?? "Could not update account status.");
      await load(query.trim());
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update account status."); }
    finally { setBusy(""); }
  }

  async function removeAccount(account: Account) {
    const confirmed = window.confirm(`Remove access for ${account.email}? This disables sign-in but keeps the record for audit history. You can restore access later.`);
    if (confirmed) await setStatus(account, "removed");
  }

  async function setRole(account: Account) {
    const role = roles[account.id] ?? account.roles[0] ?? "customer";
    const scope = partnerScopes[account.id] ?? { country: account.partner_country_code ?? "PK", region: account.partner_region ?? "" };
    const profile = profiles[account.id] ?? { phone: account.phone_number ?? "", country: account.country_code ?? "", province: account.province ?? "", city: account.city ?? "" };
    setBusy(account.id); setError("");
    try {
    const response = await fetch(`/api/admin/users/${account.id}/roles`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ roles: [role], display_name: displayNames[account.id] ?? account.display_name ?? "", phone_number: profile.phone || null, country_code: profile.country || null, province: profile.province || null, city: profile.city || null, ...(role === "partner" ? { partner_country_code: scope.country, partner_region: scope.region } : {}) }) });
      const data = await response.json() as { detail?: string };
      if (!response.ok) throw new Error(data.detail ?? "Could not update account roles.");
      setEditing((old) => ({ ...old, [account.id]: false }));
      await load(query.trim());
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update account roles."); }
    finally { setBusy(""); }
  }

  if (!authReady) return <main className="content"><div className="loading">Checking admin access…</div></main>;
  if (!user?.roles.includes("admin")) return <main className="content"><p className="alert">Admin access is required.</p></main>;
  const filteredAccounts = partnersOnly ? accounts.filter((account) => account.roles.includes("partner")) : accounts;
  const shownAccounts = filteredAccounts.slice(0, visibleCount);
  const roleChoices = [
    { value: "customer", label: "Customer", Icon: UserRound },
    { value: "organizer", label: "Organizer", Icon: BriefcaseBusiness },
    { value: "admin", label: "Admin", Icon: ShieldCheck },
    { value: "partner", label: "Regional partner", Icon: MapPin },
  ];

  return <main className="content">
    <div className="page-head"><div><p className="eyebrow">ACCESS OPERATIONS</p><h1>{partnersOnly ? "Regional partners" : "Accounts"}</h1><p>{partnersOnly ? "Manage partner accounts and their assigned country and region. Changes appear in audit history." : "Search accounts, edit roles, and manage access. Role and access changes are recorded in audit history."}</p></div><a className="button secondary" href="/ops"><ArrowLeft size={15}/> Admin desk</a></div>
    {error && <div className="alert" role="alert">{error}</div>}
    <section className="panel accounts-panel">
      <form onSubmit={search} className="accounts-toolbar">
        <label className="accounts-search-label" htmlFor="account-search">{partnersOnly ? "Search partner accounts" : "Search accounts"}</label>
        <div className="accounts-search-row"><span className="accounts-search-input"><Search size={18}/><input id="account-search" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={100} placeholder={partnersOnly ? "Search partner name or email" : "Search by name or email"}/></span><button className="button" type="submit"><Search size={16}/> Search</button><button className="button secondary" type="button" onClick={() => void viewAll()}><List size={16}/> View all</button></div>
      </form>
      <div className="accounts-list">{shownAccounts.map((account) => {
        const selectedRole = roles[account.id] ?? account.roles[0] ?? "customer";
        const scope = partnerScopes[account.id] ?? { country: account.partner_country_code ?? "PK", region: account.partner_region ?? "" };
        const profile = profiles[account.id] ?? { phone: account.phone_number ?? "", country: account.country_code ?? "", province: account.province ?? "", city: account.city ?? "" };
        const isEditing = Boolean(editing[account.id]);
        const isOwnAccount = account.id === user.id;
        const RoleIcon = account.roles.includes("admin") ? ShieldCheck : account.roles.includes("partner") ? MapPin : account.roles.includes("organizer") ? BriefcaseBusiness : UserRound;
        return <article className="account-card" key={account.id}>
          <div className="account-card-head"><div><h2>{account.display_name || "AVENTRA member"}</h2><p>{account.email} <span>·</span> {account.country_code || "No country"} · {account.province || "No province"} · {account.city || "No city"}</p><p style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5 }}><Phone size={13}/>{account.phone_number || "No phone number"}</p></div><span className={`status status-${account.status}`}>{account.status}</span></div>
          <div className="account-role-summary"><span><RoleIcon size={16}/> Account role</span><strong>{account.roles.map((role) => role === "partner" ? "Regional partner" : role[0].toUpperCase() + role.slice(1)).join(", ")}</strong>{account.roles.includes("partner") && <small>{account.partner_region ?? "No region"} · {account.partner_country_code ?? "No country"}</small>}</div>
          {isEditing && <div className="account-edit-grid"><label className="field">Full name<input value={displayNames[account.id] ?? account.display_name ?? ""} onChange={(event) => setDisplayNames((old) => ({ ...old, [account.id]: event.target.value }))} minLength={2} maxLength={160}/></label><label className="field">Phone number with country code<input type="tel" value={(profiles[account.id] ?? { phone: account.phone_number ?? "", country: account.country_code ?? "", province: account.province ?? "", city: account.city ?? "" }).phone} onChange={(event) => setProfiles((old) => ({ ...old, [account.id]: { ...(old[account.id] ?? { phone: account.phone_number ?? "", country: account.country_code ?? "", province: account.province ?? "", city: account.city ?? "" }), phone: event.target.value } }))} placeholder="+923001234567"/></label><AccountLocationFields value={{ country: profile.country, province: profile.province, city: profile.city }} onChange={(location) => setProfiles((old) => ({ ...old, [account.id]: { ...(old[account.id] ?? { phone: account.phone_number ?? "", country: "", province: "", city: "" }), ...location } }))}/><div className="field"><span>Account role</span><div style={{ position: "relative", marginTop: 7 }}><button type="button" className="input" aria-haspopup="listbox" aria-expanded={openRoleMenu === account.id} disabled={isOwnAccount} onClick={() => setOpenRoleMenu((id) => id === account.id ? null : account.id)} style={{ width: "100%", minHeight: 42, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "0 12px", background: "white", color: "#1b293b", textAlign: "left" }}><span style={{ display: "flex", alignItems: "center", gap: 9 }}><RoleIcon size={17} color="#167c78"/>{roleChoices.find((choice) => choice.value === selectedRole)?.label ?? selectedRole}</span><ChevronDown size={16}/></button>{openRoleMenu === account.id && <div role="listbox" aria-label="Account role" style={{ position: "absolute", zIndex: 20, top: "calc(100% + 5px)", left: 0, right: 0, display: "grid", gap: 3, padding: 6, border: "1px solid #e1e6e1", borderRadius: 10, background: "#fff", boxShadow: "0 12px 30px rgba(16,29,50,.16)" }}>{roleChoices.map(({ value, label, Icon }) => <button key={value} type="button" role="option" aria-selected={selectedRole === value} onClick={() => { setRoles((old) => ({ ...old, [account.id]: value })); setOpenRoleMenu(null); }} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 38, padding: "0 10px", border: 0, borderRadius: 7, background: selectedRole === value ? "#edf5f3" : "transparent", color: "#1b293b", textAlign: "left", fontWeight: selectedRole === value ? 700 : 550 }}><Icon size={17} color="#167c78"/>{label}</button>)}</div>}</div>{isOwnAccount && <small style={{ display: "block", marginTop: 6, color: "#788392", fontSize: 10 }}>Your admin role is protected. You can update your name here.</small>}</div>{selectedRole === "partner" && <><label className="field">Country code<input value={scope.country} onChange={(event) => setPartnerScopes((old) => ({ ...old, [account.id]: { ...scope, country: event.target.value.toUpperCase() } }))} maxLength={2}/></label><label className="field">Region / province<input value={scope.region} onChange={(event) => setPartnerScopes((old) => ({ ...old, [account.id]: { ...scope, region: event.target.value } }))} maxLength={100}/></label></>}</div>}
          <div className="account-actions">{isEditing ? <><button className="button secondary" disabled={busy === account.id} onClick={() => setEditing((old) => ({ ...old, [account.id]: false }))}><X size={15}/> Cancel</button><button className="button" disabled={busy === account.id} onClick={() => void setRole(account)}>{busy === account.id ? "Updating…" : <><Save size={15}/> Update account</>}</button></> : <><button className="button secondary" disabled={account.status === "removed"} onClick={() => { setDisplayNames((old) => ({ ...old, [account.id]: account.display_name ?? "" })); setProfiles((old) => ({ ...old, [account.id]: { phone: account.phone_number ?? "", country: account.country_code ?? "", province: account.province ?? "", city: account.city ?? "" } })); setEditing((old) => ({ ...old, [account.id]: true })); }}><Pencil size={15}/> Edit account</button>{account.status === "removed" ? <button className="button secondary" disabled={busy === account.id || isOwnAccount} onClick={() => void setStatus(account, "active")}><RotateCcw size={15}/> Restore account</button> : <><button className="button secondary" disabled={busy === account.id || isOwnAccount} onClick={() => void setStatus(account, account.status === "active" ? "suspended" : "active")}>{account.status === "active" ? "Suspend" : "Restore"}</button><button className="button remove-account" disabled={busy === account.id || isOwnAccount} onClick={() => void removeAccount(account)}><UserMinus size={15}/> Remove access</button></>}</>}</div>
        </article>;
      })}</div>
      {!filteredAccounts.length && <div className="empty"><strong>{partnersOnly ? "No partner accounts found" : "No matching accounts"}</strong><p>{partnersOnly ? "Assign the Regional partner role to an account to add it here." : "Try another email or name."}</p></div>}
      {filteredAccounts.length > 0 && <div className="accounts-pagination"><span>Showing <strong>{shownAccounts.length}</strong> of <strong>{filteredAccounts.length}</strong> accounts</span>{visibleCount < filteredAccounts.length && <button className="button secondary" onClick={() => setVisibleCount((count) => Math.min(count + 10, filteredAccounts.length))}><Plus size={15}/> Show 10 more</button>}</div>}
    </section>
  </main>;
}
