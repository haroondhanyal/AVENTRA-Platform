import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Check, CircleHelp, Compass, FileCheck2, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { PublicLayout } from "@/components/public-layout";

const steps = [
  { number: "01", title: "Find your circle", description: "Explore committees by location, contribution and schedule. Compare the details before you decide.", icon: Compass },
  { number: "02", title: "Join with clarity", description: "Review the terms, request a place and follow your application from your own space.", icon: UsersRound },
  { number: "03", title: "Stay in the know", description: "See your schedule and verified activity together, with clear updates along the way.", icon: FileCheck2 },
];

export default function HomePage() {
  return (
    <PublicLayout>
      <section className="hero-section">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-star"><Sparkles size={14} /></span> COMMUNITY FINANCE, MADE CLEAR</div>
            <h1>Progress feels<br />better <em>together.</em></h1>
            <p className="hero-description">A clearer way to discover savings committees, understand your schedule and stay connected to your financial community.</p>
            <div className="hero-buttons"><Link href="/signup" className="button button-gold">Start your journey <ArrowUpRight size={17} /></Link><Link href="/how-it-works" className="text-link">See how it works <ArrowRight size={16} /></Link></div>
            <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>R</span><span>S</span><span>+</span></div><p><strong>Built around community</strong><br /><span>Designed for clear, shared progress.</span></p></div>
          </div>
          <div className="hero-art" aria-label="Illustration of a shared progress cycle">
            <div className="art-orbit orbit-outer" /><div className="art-orbit orbit-inner" />
            <div className="orbit-dot orbit-dot-one" /><div className="orbit-dot orbit-dot-two" /><div className="orbit-dot orbit-dot-three" />
            <div className="hero-art-center"><div className="center-mark"><svg viewBox="0 0 48 48" fill="none"><path d="M7 38 20 10h8l13 28H30l-3-7H17l-3 7H7Zm13-14h5l-2.5-6L20 24Z" fill="currentColor"/><path d="M8 43h32" stroke="#167C78" strokeWidth="2.5" strokeLinecap="round"/></svg></div><span>AVENTRA</span><small>ONE NETWORK</small></div>
            <div className="floating-note note-schedule"><span className="note-icon"><Check size={15} /></span><span><strong>Clear schedules</strong><small>Know what comes next</small></span></div>
            <div className="floating-note note-community"><span className="note-icon note-icon-teal"><UsersRound size={16} /></span><span><strong>Shared progress</strong><small>Built around people</small></span></div>
            <div className="art-caption"><span className="caption-line" />Thoughtfully connected, from day one</div>
          </div>
        </div>
        <div className="hero-bottom"><div className="container hero-bottom-inner"><span>MADE FOR MOMENTS THAT MATTER</span><ArrowDownRight size={18} /></div></div>
      </section>

      <section className="trust-strip"><div className="container trust-strip-inner"><span><ShieldCheck size={18} /> Clear terms before you join</span><span><BadgeCheck size={18} /> Verification status shown honestly</span><span><FileCheck2 size={18} /> Activity you can follow</span></div></section>

      <section className="section section-how" id="how-it-works"><div className="container"><div className="section-heading"><div><p className="eyebrow">A MORE THOUGHTFUL WAY</p><h2>Simple to follow.<br /><em>Made for people.</em></h2></div><p className="section-intro">Good financial experiences begin with knowing where you stand. AVENTRA brings the key details of your committee journey into one clear place.</p></div>
        <div className="steps-grid">{steps.map(({ number, title, description, icon: Icon }) => <article className="step-card" key={number}><div className="step-top"><span>{number}</span><Icon size={20} strokeWidth={1.7} /></div><h3>{title}</h3><p>{description}</p><span className="step-line" /></article>)}</div>
      </div></section>

      <section className="section preview-section"><div className="container preview-layout"><div className="preview-copy"><p className="eyebrow">YOUR SPACE, AT A GLANCE</p><h2>Everything in its<br /><em>right place.</em></h2><p>See your committees, upcoming dates, membership requests and account updates from a calm, focused dashboard.</p><ul className="check-list"><li><Check size={16} /> Your schedule and next steps</li><li><Check size={16} /> Membership and verification status</li><li><Check size={16} /> Payments recorded with clear status</li></ul><Link href="/signup" className="text-link">Create your AVENTRA account <ArrowRight size={16} /></Link></div>
        <div className="dashboard-preview" aria-label="Illustrative customer dashboard design preview"><div className="preview-window-top"><div className="window-dots"><span /><span /><span /></div><span className="preview-window-brand">AVENTRA <small>DESIGN PREVIEW</small></span><span className="preview-avatar">A</span></div><div className="preview-window-body"><div className="preview-greeting"><span>YOUR ACCOUNT OVERVIEW</span><strong>Your community, at a glance <span>✦</span></strong><small>A preview of the information shown in your space.</small></div><div className="preview-metrics"><div><span>MEMBERSHIP STATUS</span><strong>Easy to follow</strong><small><i /> Clear updates</small></div><div><span>CONTRIBUTION SCHEDULE</span><strong>Shown clearly</strong><small>When a committee is active</small></div></div><div className="preview-committee"><div className="mini-committee-icon"><UsersRound size={16} /></div><div><strong>Committee details</strong><span>Terms · Schedule · Organizer</span></div><span className="status-pill">CLEAR</span></div><div className="preview-progress-head"><span>ACTIVITY</span><span>Recorded status</span></div><div className="preview-progress"><span /></div><div className="preview-next"><span className="next-icon"><FileCheck2 size={15} /></span><span><strong>Know what happens next</strong><small>See updates from your committees</small></span><ArrowUpRight size={15} /></div></div></div>
      </div></section>

      <section className="section section-values"><div className="container values-layout"><div><p className="eyebrow">BUILT WITH CARE</p><h2>Trust begins with<br /><em>being clear.</em></h2><p className="values-copy">Committee contributions are commitments between members. AVENTRA helps you understand the details and follow recorded activity, while making the risks clear.</p><Link href="/safety" className="text-link">Our approach to safety <ArrowRight size={16} /></Link></div><div className="values-list"><article><span className="value-number">01</span><div><strong>Understand the terms</strong><p>Review contribution amounts, schedules, fees and committee rules before you request to join.</p></div><ArrowUpRight size={17} /></article><article><span className="value-number">02</span><div><strong>Know what verification means</strong><p>Verification indicates that a review step was completed. It does not guarantee a person&apos;s future actions.</p></div><ArrowUpRight size={17} /></article><article><span className="value-number">03</span><div><strong>See status, not assumptions</strong><p>Scheduled, processing and completed activity are clearly distinguished in your account.</p></div><ArrowUpRight size={17} /></article></div></div></section>

      <section className="cta-section"><div className="container cta-inner"><div><p className="eyebrow">YOUR NEXT STEP STARTS HERE</p><h2>Make room for<br /><em>shared progress.</em></h2></div><div className="cta-action"><p>Create your account and explore what’s available in your community.</p><Link href="/signup" className="button button-light">Get started <ArrowUpRight size={17} /></Link><small>No guarantees. Just clarity at every step.</small></div><div className="cta-ring cta-ring-one" /><div className="cta-ring cta-ring-two" /></div></section>

      <section className="faq-teaser"><div className="container faq-teaser-inner"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Questions before<br /><em>you begin?</em></h2></div><div className="faq-teaser-copy"><CircleHelp size={21} /><p>Learn how committee schedules work, what verification means, and how payment status is recorded.</p><Link href="/help" className="text-link">Visit the help center <ArrowRight size={16} /></Link></div></div></section>
    </PublicLayout>
  );
}
