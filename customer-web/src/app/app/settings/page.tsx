"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Fingerprint, Globe2, KeyRound, LockKeyhole, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { api, currentUser } from "@/lib/api";
import type { NotificationPreferences, User } from "@/lib/types";
import { AppearancePreferences } from "@/components/appearance-preferences";
import { ProfileSettingsForm } from "@/components/profile-settings-form";
import { ProfileAvatar } from "@/components/profile-avatar";

const roleLabels: Record<string, string> = { customer: "Customer", organizer: "Organizer", admin: "Admin", regional_partner: "Regional partner" };

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["current-user"], queryFn: () => currentUser<User>() });
  const preferences = useQuery({ queryKey: ["notification-preferences"], queryFn: () => api<NotificationPreferences>("me/notification-preferences") });
  const updatePreferences = useMutation({
    mutationFn: (in_app_enabled: boolean) => api<NotificationPreferences>("me/notification-preferences", { method: "PATCH", body: JSON.stringify({ in_app_enabled }) }),
    onSuccess: (value) => queryClient.setQueryData(["notification-preferences"], value),
  });
  const user = query.data;
  const initials = user?.display_name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() ?? "A";
  return <div className="dashboard-page"><div className="welcome-row"><div><p className="eyebrow">YOUR ACCOUNT</p><h1>Profile &amp; settings</h1><p>Manage your identity, location, security and workspace appearance.</p></div></div>
    {query.isLoading ? <section className="panel"><div className="page-loading">Loading profile…</div></section> : query.isError || !user ? <section className="panel"><p className="inline-error">Profile details are unavailable. Please reload and try again.</p></section> : <>
      <section className="panel account-summary"><div className="account-summary-main"><ProfileAvatar style={user.avatar_style} initials={initials} size="large"/><div><p className="eyebrow">AVENTRA CUSTOMER ACCOUNT</p><h2>{user.display_name || "AVENTRA member"}</h2><p>{user.email}</p></div></div><div className="account-roles"><span>Account access</span>{user.roles.map((role) => <span className="role-chip" key={role}><ShieldCheck size={14}/>{roleLabels[role] ?? role.replaceAll("_", " ")}</span>)}</div><div className="account-summary-status"><span className={`status-pill ${user.status === "active" ? "status-active" : "status-pending"}`}>{user.status}</span><span className={`status-pill ${user.email_verified ? "status-active" : "status-pending"}`}>{user.email_verified ? "Email verified" : "Email not verified"}</span></div></section>
      <ProfileSettingsForm user={user}/>
    </>}
    <section className="panel settings-panel security-panel"><div className="panel-heading"><div><p className="eyebrow">ACCOUNT SECURITY</p><h2>Change password</h2></div><span className="subtle-icon"><KeyRound size={19}/></span></div><PasswordChangeForm/>
    </section>
    <section className="panel settings-panel"><div className="panel-heading"><div><p className="eyebrow">NOTIFICATIONS</p><h2>Account alerts</h2></div><span className="subtle-icon"><Bell size={19}/></span></div><div className="settings-rows"><div><span className="settings-icon"><Bell size={17}/></span><span><small>IN-APP NOTIFICATIONS</small><strong>{preferences.data?.in_app_enabled ? "Alerts are visible in your account" : "In-app alerts are paused"}</strong></span><label className="settings-toggle"><span className="sr-only">Enable in-app notifications</span><input type="checkbox" checked={preferences.data?.in_app_enabled ?? true} disabled={preferences.isLoading || updatePreferences.isPending || preferences.isError} onChange={(event) => updatePreferences.mutate(event.target.checked)}/></label></div><div><span className="settings-icon"><Bell size={17}/></span><span><small>EMAIL AND PUSH ALERTS</small><strong>In-app alerts work now; email and push need delivery providers.</strong></span><Link href="/app/notifications">View alerts</Link></div></div>{updatePreferences.isError || preferences.isError ? <p className="inline-error" role="alert">Could not save notification preference. Try again.</p> : null}</section>
    <AppearancePreferences/>
    <section className="settings-info-row"><span><Fingerprint size={17}/><strong>Profile and account details</strong><small>Your email, contact number, roles and location are shown above.</small></span><span><Globe2 size={17}/><strong>Global location options</strong><small>Country, region and searchable city lists are available across the supported world dataset.</small></span><span><LockKeyhole size={17}/><strong>Secure password changes</strong><small>Your current password is checked and other active sessions are signed out.</small></span></section>
  </div>;
}

function PasswordChangeForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice("");
    if (newPassword !== confirmPassword) { setError("The new password and confirmation do not match."); return; }
    setPending(true);
    try {
      const result = await api<{ message: string }>("me/password", { method: "POST", body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }) });
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword(""); setNotice(result.message);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not update your password."); }
    finally { setPending(false); }
  }
  return <form className="password-change-form" onSubmit={submit}><p className="security-explainer">Use at least 12 characters. You will stay signed in on this device; other active sessions will be signed out.</p><label className="field-label">Current password<span className="input-wrap"><LockKeyhole size={16}/><input type={visible ? "text" : "password"} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" minLength={1} maxLength={128} required/><button className="icon-button password-toggle" type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label><label className="field-label">New password<span className="input-wrap"><KeyRound size={16}/><input type={visible ? "text" : "password"} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" minLength={12} maxLength={128} required/><button className="icon-button password-toggle" type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label><label className="field-label">Confirm new password<span className="input-wrap"><KeyRound size={16}/><input type={visible ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" minLength={12} maxLength={128} required/></span></label>{error && <p className="form-error" role="alert">{error}</p>}{notice && <p className="form-success" role="status">{notice}</p>}<button className="button button-dark" type="submit" disabled={pending}><LockKeyhole size={16}/>{pending ? "Updating password…" : "Update password"}</button></form>;
}
