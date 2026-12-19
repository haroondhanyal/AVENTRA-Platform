import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Terms and conditions" };

export default function TermsPage() {
  return <InfoPage eyebrow="TERMS & CONDITIONS" title="Terms are being prepared." intro="AVENTRA’s complete terms will be published before the service is made available for real committee participation." sections={[
    { title: "Read the committee agreement", body: "Each committee has its own contribution, timing, payout and participation rules. Review those terms before you request membership.", icon: "file" },
    { title: "Understand the service", body: "The final terms will explain customer and organizer responsibilities, platform functions, fees and how disputes are handled.", icon: "book" },
    { title: "Ask before you agree", body: "If a term is unclear, contact support before joining or making a financial commitment.", icon: "help" },
  ]} note="This page is informational and is not a substitute for AVENTRA’s final legal terms." />;
}
