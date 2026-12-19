import { InfoPage } from "@/components/info-page";

export const metadata = { title: "For organizers" };

export default function OrganizersPage() {
  return <InfoPage eyebrow="FOR ORGANIZERS" title="Bring your committee into clearer view." intro="AVENTRA’s organizer workspace is being prepared to help committee leaders share terms, review requests and keep members updated." sections={[
    { title: "Set out the rules", body: "Publish contribution amounts, schedule, member capacity, payout order and clear terms for applicants to review.", icon: "book" },
    { title: "Review requests carefully", body: "Manage membership applications with a clear record of decisions and member status.", icon: "check" },
    { title: "Keep everyone informed", body: "Monitor recorded contributions and payout stages and share timely updates with your members.", icon: "file" },
  ]} note="Organizer tools are not live yet. AVENTRA does not provide custody of pooled funds or guarantee participant contributions." />;
}
