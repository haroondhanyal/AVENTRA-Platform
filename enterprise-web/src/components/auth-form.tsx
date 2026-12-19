"use client";
import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter(); const isSignup = mode === "signup";
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [terms, setTerms] = useState(false); const [error, setError] = useState(""); const [pending, setPending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    try {
      const response = await fetch(`/api/session/${isSignup ? "register-organizer" : "login"}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, ...(isSignup ? { display_name: name, terms_accepted: terms } : {}) }) });
      const result = await response.json() as { error?: { message?: string }; detail?: string; user?: { roles?: string[] } };
      if (!response.ok) throw new Error(result.detail ?? result.error?.message ?? "Could not sign in.");
      const roles = result.user?.roles ?? [];
      router.push(roles.includes("admin") ? "/ops" : roles.includes("partner") ? "/partner" : "/workspace"); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not connect to AVENTRA API."); }
    finally { setPending(false); }
  }
  return <main className="auth-wrap"><section className="auth-card"><div className="auth-logo"><Image src="/aventra-mark.svg" alt="" width={42} height={42} priority /> AVENTRA <span style={{ color: "#788392", fontSize: 9, fontWeight: 500, letterSpacing: 0 }}>ORGANIZER</span></div><p className="eyebrow">ORGANIZER WORKSPACE</p><h1>{isSignup ? "Bring your circle online." : "Welcome back."}</h1><p>{isSignup ? "Create an organizer account to prepare committee listings and manage member requests." : "Sign in to manage your committees and member requests."}</p>{error ? <div className="alert" role="alert">{error}</div> : null}<form className="auth-form" onSubmit={submit}>{isSignup ? <div className="field"><label htmlFor="name">FULL NAME</label><input id="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} minLength={2} required /></div> : null}<div className="field"><label htmlFor="email">EMAIL ADDRESS</label><input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div><div className="field"><label htmlFor="password">PASSWORD</label><input id="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isSignup ? 12 : 1} maxLength={128} required /></div>{isSignup ? <label className="check"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} required /><span>I agree to the organizer terms. New listings remain private until reviewed.</span></label> : null}<button disabled={pending || (isSignup && !terms)} className="button">{pending ? "Please wait…" : isSignup ? "Create organizer account" : "Sign in"}</button></form><p className="auth-foot">{isSignup ? "Already have an organizer account?" : "New organizer?"} <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create account"}</Link></p><p className="auth-foot"><Link href="/">Return to AVENTRA</Link></p></section></main>;
}
