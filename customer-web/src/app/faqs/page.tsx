import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Frequently asked questions" };

export default function FaqPage() {
  return <InfoPage eyebrow="FREQUENTLY ASKED QUESTIONS" title="The details matter." intro="Quick answers to common questions about community committees and using AVENTRA." sections={[
    { title: "Are my contributions guaranteed?", body: "No. AVENTRA does not guarantee contributions, payouts or recovery. Participation carries risks, so read committee terms carefully.", icon: "shield" },
    { title: "Can I change my payout turn?", body: "The payout order is defined by the committee terms. Any changes must follow an authorized and documented process.", icon: "file" },
    { title: "Does verification guarantee a member?", body: "No. Verification confirms only that a review step was completed; it cannot predict future behavior.", icon: "check" },
  ]} />;
}
