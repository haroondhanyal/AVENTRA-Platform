import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpenCheck, CircleHelp, FileText, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/public-layout";

const iconMap = { shield: ShieldCheck, book: BookOpenCheck, help: CircleHelp, file: FileText, check: BadgeCheck } as const;

export function InfoPage({
  eyebrow,
  title,
  intro,
  sections,
  note,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { title: string; body: string; icon?: keyof typeof iconMap }[];
  note?: string;
}) {
  return <PublicLayout><section className="info-hero"><div className="container info-hero-inner"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div><div className="info-hero-decoration" /></section><section className="section info-content"><div className="container info-grid">{sections.map((section, index) => { const Icon = iconMap[section.icon ?? "check"]; return <article className="info-card" key={section.title}><span className="info-number">0{index + 1}</span><span className="info-icon"><Icon size={21} /></span><h2>{section.title}</h2><p>{section.body}</p></article>; })}</div>{note && <div className="container info-note"><ShieldCheck size={19} /><p>{note}</p></div>}<div className="container info-cta"><div><strong>Ready to take a look?</strong><span>Explore committees and review the details at your own pace.</span></div><Link href="/committees" className="button button-dark">Explore committees <ArrowRight size={16} /></Link></div></section></PublicLayout>;
}
