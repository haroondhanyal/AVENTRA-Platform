import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, UsersRound } from "lucide-react";
import { Brand } from "@/components/brand";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return <main className="auth-layout"><section className="auth-side"><div className="auth-side-top"><Brand /></div><div className="auth-side-content"><p className="eyebrow">YOUR COMMUNITY, CONNECTED</p><h2>Make every<br />next step <em>clear.</em></h2><p>One thoughtful place to follow your committee journey and stay close to what matters.</p><div className="auth-benefits"><span><ShieldCheck size={17} /> Clear, verified activity</span><span><UsersRound size={17} /> A community-first experience</span></div></div><div className="auth-side-bottom"><span>ONE NETWORK. SHARED PROSPERITY.</span><Link href="/how-it-works">How AVENTRA works <ArrowUpRight size={15} /></Link></div><div className="auth-side-rings" /></section><section className="auth-main"><AuthForm mode="login" /></section></main>;
}
