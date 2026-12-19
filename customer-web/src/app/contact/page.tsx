import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { PublicLayout } from "@/components/public-layout";

export const metadata = { title: "Contact AVENTRA" };

export default function ContactPage() {
  return <PublicLayout><section className="info-hero"><div className="container info-hero-inner"><p className="eyebrow">CONTACT</p><h1>We’re here to help.</h1><p>Sign in to share a question with our support team. That lets us help with your account safely.</p></div></section><section className="section"><div className="container contact-cards"><article className="contact-card"><span className="info-icon"><MessageCircle size={21} /></span><h2>Account support</h2><p>For account, committee or payment questions, create a support request after signing in.</p><Link href="/login" className="text-link">Sign in to contact support <ArrowRight size={16} /></Link></article><article className="contact-card"><span className="info-icon"><Mail size={21} /></span><h2>General enquiries</h2><p>For general questions, visit the help center. Support email details will be published when available.</p><Link href="/help" className="text-link">Visit the help center <ArrowRight size={16} /></Link></article></div></section></PublicLayout>;
}
