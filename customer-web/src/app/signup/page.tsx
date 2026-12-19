import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, ShieldCheck, UsersRound } from "lucide-react";
import { Brand } from "@/components/brand";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Create your account" };

export default function SignupPage() {
  return <main className="auth-layout"><section className="auth-side"><div className="auth-side-top"><Brand /></div><div className="auth-side-content"><p className="eyebrow">A CLEARER WAY TO BEGIN</p><h2>Find your circle.<br /><em>Grow together.</em></h2><p>Explore committee details, understand the schedule and make an informed choice.</p><div className="auth-benefits"><span><Compass size={17} /> Explore what’s available</span><span><ShieldCheck size={17} /> Review terms with clarity</span><span><UsersRound size={17} /> Follow your membership</span></div></div><div className="auth-side-bottom"><span>ONE NETWORK. SHARED PROSPERITY.</span><Link href="/safety">Our approach to trust <ArrowUpRight size={15} /></Link></div><div className="auth-side-rings" /></section><section className="auth-main"><AuthForm mode="signup" /></section></main>;
}
