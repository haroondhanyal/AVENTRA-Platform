import { InfoPage } from "@/components/info-page";

export const metadata = { title: "About AVENTRA" };

export default function AboutPage() {
  return <InfoPage eyebrow="ABOUT AVENTRA" title="A more connected way to save together." intro="AVENTRA is building a clear, digital space for community savings committees—bringing members, organizers and shared progress into one network." sections={[
    { title: "Community at the center", body: "Savings committees work because people make commitments together. Our tools are designed to make each member's role easier to understand.", icon: "book" },
    { title: "Clarity in every step", body: "From committee terms to contribution status, we aim to show what is known, what is pending and what happens next.", icon: "check" },
    { title: "Built to grow thoughtfully", body: "AVENTRA is beginning with a focused experience and will expand to new communities and countries as local needs are understood.", icon: "shield" },
  ]} note="AVENTRA helps members and organizers track committee activity. It does not guarantee contributions, payouts or recovery of missed payments." />;
}
