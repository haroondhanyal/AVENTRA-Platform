import Link from "next/link";
import { ArrowRight, BadgeDollarSign, Compass, FileText, Globe2, HeartHandshake, LifeBuoy, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";

const exploreLinks = [
  { href: "/how-it-works", label: "How it works", icon: Compass },
  { href: "/safety", label: "Safety & trust", icon: ShieldCheck },
  { href: "/help", label: "Help center", icon: LifeBuoy },
  { href: "/contact", label: "Contact our team", icon: Mail },
];

const policyLinks = [
  { href: "/terms", label: "Terms of service", icon: FileText },
  { href: "/privacy", label: "Privacy policy", icon: LockKeyhole },
  { href: "/pricing", label: "Fees & pricing", icon: BadgeDollarSign },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section className="footer-brand-block" aria-label="AVENTRA">
          <Brand />
          <p className="footer-note">One Network. Shared Prosperity.</p>
          <div className="footer-trust"><span><HeartHandshake size={16}/></span><p><strong>Community finance, with clarity.</strong><small>Clear schedules. Shared progress.</small></p></div>
        </section>
        <nav className="footer-column" aria-label="Explore AVENTRA">
          <h2 className="footer-heading"><span><Compass size={15}/></span>Explore</h2>
          <div className="footer-links">{exploreLinks.map(({ href, label, icon: Icon }) => <Link href={href} key={href}><Icon size={15}/><span>{label}</span><ArrowRight className="footer-link-arrow" size={13}/></Link>)}</div>
        </nav>
        <nav className="footer-column" aria-label="Policies and pricing">
          <h2 className="footer-heading"><span><ShieldCheck size={15}/></span>Policies</h2>
          <div className="footer-links">{policyLinks.map(({ href, label, icon: Icon }) => <Link href={href} key={href}><Icon size={15}/><span>{label}</span><ArrowRight className="footer-link-arrow" size={13}/></Link>)}</div>
        </nav>
        <section className="footer-region">
          <h2 className="footer-heading"><span><Globe2 size={15}/></span>Where we are</h2>
          <div className="footer-region-card"><span className="footer-region-flag" aria-hidden="true">🇵🇰</span><p><strong>Launching in Pakistan</strong><small>More communities coming soon</small></p><Sparkles size={16}/></div>
          <Link className="footer-region-link" href="/committees">Explore the community <ArrowRight size={14}/></Link>
        </section>
      </div>
      <div className="footer-base"><div className="container footer-bottom">
        <span className="footer-copyright">© {new Date().getFullYear()} AVENTRA. All rights reserved.</span>
        <span className="footer-bottom-message"><ShieldCheck size={15}/>Built around trust and shared progress</span>
        <Link className="footer-back-top" href="#top" aria-label="Back to top">Back to top <ArrowRight size={14}/></Link>
      </div></div>
    </footer>
  );
}
