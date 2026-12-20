"use client";
import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { PhoneCountryPicker } from "@/components/phone-country-picker";
import { Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from "lucide-react";

const CUSTOMER_WEB_URL = process.env.NEXT_PUBLIC_CUSTOMER_WEB_URL ?? "http://localhost:3000";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter(); const isSignup = mode === "signup";
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [phone, setPhone] = useState(""); const [showPassword, setShowPassword] = useState(false); const [remember, setRemember] = useState(true); const [terms, setTerms] = useState(false); const [error, setError] = useState(""); const [pending, setPending] = useState(false);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>("PK");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    try {
      const parsedPhone = isSignup ? parsePhoneNumberFromString(phone, phoneCountry) : undefined;
      if (isSignup && !parsedPhone?.isValid()) throw new Error("Enter a valid phone number for the selected country.");
      const response = await fetch(`/api/session/${isSignup ? "register-organizer" : "login"}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password, remember_me: remember, ...(isSignup ? { display_name: name, phone_number: parsedPhone!.number, terms_accepted: terms } : {}) }) });
      const result = await response.json() as { error?: { message?: string }; detail?: string; user?: { roles?: string[] } };
      if (!response.ok) throw new Error(result.detail ?? result.error?.message ?? "Could not sign in.");
      const roles = result.user?.roles ?? [];
      router.push(roles.includes("admin") ? "/ops" : roles.includes("partner") ? "/partner" : "/workspace"); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not connect to AVENTRA API."); }
    finally { setPending(false); }
  }
  return <main className="auth-wrap"><section className="auth-card"><div className="auth-logo"><Image src="/aventra-mark.svg" alt="AVENTRA" width={48} height={48} priority /> AVENTRA <span>ORGANIZER</span></div><p className="eyebrow">ORGANIZER WORKSPACE</p><h1>{isSignup ? "Bring your circle online." : "Welcome back."}</h1><p>{isSignup ? "Create an organizer account to prepare committee listings and manage member requests." : "Sign in to manage your committees and member requests."}</p>{error ? <div className="alert" role="alert">{error}</div> : null}<form className="auth-form" onSubmit={submit}>{isSignup ? <div className="field"><label htmlFor="name">FULL NAME</label><div className="auth-input"><UserRound size={17}/><input id="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} minLength={2} required /></div></div> : null}<div className="field"><label htmlFor="email">{isSignup ? "EMAIL ADDRESS" : "EMAIL OR PHONE NUMBER"}</label><div className="auth-input"><Mail size={17}/><input id="email" type={isSignup ? "email" : "text"} autoComplete="username" placeholder={isSignup ? "you@example.com" : "you@example.com or +923001234567"} value={email} onChange={(event) => setEmail(event.target.value)} required /></div></div>{isSignup ? <div className="field"><label htmlFor="phone">PHONE NUMBER</label><div className="auth-input"><Phone size={17}/><PhoneCountryPicker value={phoneCountry} onChange={setPhoneCountry}/><input id="phone" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{4,14}" placeholder="3001234567" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 14))} required /></div></div> : <div className="auth-forgot"><Link href="/forgot-password">Forgot password?</Link></div>}<div className="field"><label htmlFor="password">PASSWORD</label><div className="auth-input"><LockKeyhole size={17}/><input id="password" type={showPassword ? "text" : "password"} autoComplete={isSignup ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={isSignup ? 12 : 1} maxLength={128} placeholder={isSignup ? "At least 12 characters" : "Enter your password"} required /><button type="button" className="auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div>{isSignup && <small className="auth-hint">Use 12–128 characters.</small>}</div>{!isSignup && <label className="check"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Keep me signed in on this device</span></label>}{isSignup ? <label className="check"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} required /><span>I agree to the organizer terms. New listings remain private until reviewed.</span></label> : null}<p className="auth-hint">Your password is never saved in browser storage.</p><button disabled={pending || (isSignup && !terms)} className="button">{pending ? "Please wait…" : isSignup ? "Create organizer account" : "Sign in"}</button></form><p className="auth-foot">{isSignup ? "Already have an organizer account?" : "New organizer?"} <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create account"}</Link></p><p className="auth-foot"><a href={CUSTOMER_WEB_URL}>Return to AVENTRA</a></p></section></main>;
}
