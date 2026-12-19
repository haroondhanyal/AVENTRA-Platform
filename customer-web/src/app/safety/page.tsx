import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Safety and trust" };

export default function SafetyPage() {
  return <InfoPage eyebrow="SAFETY & TRUST" title="Clear information. Honest expectations." intro="Trust starts with understanding what a platform can and cannot do. We show the available information and the status of recorded activity without promising outcomes." sections={[
    { title: "Verification has a scope", body: "A verified status means a defined review step was completed. It is not a guarantee of honesty, reliability or future financial behavior.", icon: "check" },
    { title: "Receipts are evidence, not confirmation", body: "An uploaded receipt alone does not make a payment successful. Payment records must be verified through the applicable provider or review process.", icon: "file" },
    { title: "Committee participation carries risk", body: "Contributions and payouts depend on participants, committee terms and applicable payment arrangements. AVENTRA does not claim contributions are insured or guaranteed.", icon: "shield" },
  ]} note="Never share your password or verification codes. Contact support if you notice an account or payment issue." />;
}
