import Link from "next/link";
import { ArrowLeft, CircleHelp } from "lucide-react";

export default function ForgotPasswordPage() {
  return <main className="auth-page"><section className="auth-card">
    <Link className="back-link" href="/login"><ArrowLeft size={16} /> Back to sign in</Link>
    <div className="auth-icon"><CircleHelp size={24} strokeWidth={1.7} /></div>
    <p className="eyebrow">ACCOUNT ACCESS</p><h1>Password recovery</h1>
    <p className="auth-subtitle">Password reset emails are not active yet because the email delivery provider has not been configured.</p>
    <div className="verification-banner"><div><strong>Need help getting back in?</strong><span>Contact the AVENTRA support team and include the email address on your account.</span></div></div>
    <Link className="button button-dark button-full" href="/help">Visit help center</Link>
  </section></main>;
}
