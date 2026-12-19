"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    const body = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      ...(isSignup ? { display_name: String(formData.get("name") ?? ""), terms_accepted: formData.get("terms") === "on" } : {}),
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
          Email address
          <span className="input-wrap"><Mail size={17} /><input autoComplete="email" name="email" type="email" placeholder="you@example.com" required /></span>
        </label>
        {!isSignup && <div className="forgot-password-link"><Link href="/forgot-password">Forgot password?</Link></div>}
        <label className="field-label">
          Password
          <span className="input-wrap"><LockKeyhole size={17} /><input autoComplete={isSignup ? "new-password" : "current-password"} name="password" type={visible ? "text" : "password"} minLength={isSignup ? 12 : 1} maxLength={128} placeholder={isSignup ? "At least 12 characters" : "Enter your password"} required /><button className="icon-button password-toggle" type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
        </label>
        {isSignup && <p className="field-hint">Use 12 or more characters for a stronger password.</p>}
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
