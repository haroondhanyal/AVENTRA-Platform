"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { PhoneCountryPicker } from "@/components/phone-country-picker";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [remember, setRemember] = useState(true);
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>("PK");
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    const parsedPhone = isSignup ? parsePhoneNumberFromString(phone, phoneCountry) : undefined;
    if (isSignup && !parsedPhone?.isValid()) {
      setPending(false);
      setError("Enter a valid phone number for the selected country.");
      return;
    }
    const body = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      remember_me: remember,
      ...(isSignup ? { display_name: String(formData.get("name") ?? ""), phone_number: parsedPhone!.number, terms_accepted: formData.get("terms") === "on" } : {}),
    };

    try {
      const response = await fetch(`/api/session/${mode === "signup" ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) throw new Error(result.error?.message ?? "Unable to sign in. Please try again.");
      router.push(isSignup ? "/onboarding" : "/app");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to connect. Check that AVENTRA API is running.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-card">
      <Link className="back-link" href="/" aria-label="Back to home"><ArrowLeft size={16} /> Back to home</Link>
      <div className="auth-icon"><ShieldCheck size={24} strokeWidth={1.7} /></div>
      <p className="eyebrow">YOUR FINANCIAL COMMUNITY</p>
      <h1>{isSignup ? "A better way to grow together." : "Welcome back."}</h1>
      <p className="auth-subtitle">{isSignup ? "Create your account to explore trusted savings committees." : "Sign in to see your committees and activity."}</p>

      <form className="auth-form" onSubmit={submit}>
        {isSignup && (
          <label className="field-label">
            Full name
            <span className="input-wrap"><UserRound size={17} /><input autoComplete="name" name="name" placeholder="Your name" required /></span>
          </label>
        )}
        <label className="field-label">
          {isSignup ? "Email address" : "Email or phone number"}
          <span className="input-wrap"><Mail size={17} /><input autoComplete="username" name="email" type={isSignup ? "email" : "text"} placeholder={isSignup ? "you@example.com" : "you@example.com or +923001234567"} required /></span>
        </label>
        {isSignup && <label className="field-label">Phone number<span className="input-wrap phone-input"><Phone size={17} /><PhoneCountryPicker value={phoneCountry} onChange={setPhoneCountry}/><input aria-label="Phone number" autoComplete="tel-national" inputMode="numeric" name="phone" pattern="[0-9]{4,14}" placeholder="3001234567" value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 14))} required /></span></label>}
        {!isSignup && <div className="forgot-password-link"><Link href="/forgot-password">Forgot password?</Link></div>}
        <label className="field-label">
          Password
          <span className="input-wrap"><LockKeyhole size={17} /><input autoComplete={isSignup ? "new-password" : "current-password"} name="password" type={visible ? "text" : "password"} minLength={isSignup ? 12 : 1} maxLength={128} placeholder={isSignup ? "At least 12 characters" : "Enter your password"} required /><button className="icon-button password-toggle" type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
        </label>
        {isSignup && <p className="field-hint">Use 12 or more characters for a stronger password.</p>}
        {!isSignup && <label className="remember-check"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Keep me signed in on this device</span></label>}
        {isSignup && <label className="terms-check"><input name="terms" type="checkbox" required /><span>I agree to the <Link href="/terms">Terms</Link> and acknowledge the <Link href="/privacy">Privacy Policy</Link>.</span></label>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-dark button-full" disabled={pending} type="submit">
          {pending ? "Please wait…" : isSignup ? "Create account" : "Log in"} {!pending && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="auth-switch">{isSignup ? "Already have an account?" : "New to AVENTRA?"} <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Create account"}</Link></p>
      <p className="auth-legal">By continuing, you agree to our <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>. Email verification will be available when the email provider is configured.</p>
    </div>
  );
}
