import { InfoPage } from "@/components/info-page";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return <InfoPage eyebrow="HOW IT WORKS" title="Know the steps before you join." intro="A committee is a group of people who agree to contribute on a schedule and follow a shared payout order. AVENTRA helps make those details visible." sections={[
    { title: "Explore the details", body: "Review contribution amount, frequency, duration, location, organizer information, available places and committee terms.", icon: "book" },
    { title: "Request membership", body: "Create your account, review the committee rules and send a request. The organizer reviews applications and confirms member selection.", icon: "check" },
    { title: "Follow your schedule", body: "Once a committee is active, members can check recorded contribution and payout status and review their remaining obligations.", icon: "file" },
  ]} note="Committee terms are agreements between participants. Read them carefully and make sure the schedule suits you before joining." />;
}
