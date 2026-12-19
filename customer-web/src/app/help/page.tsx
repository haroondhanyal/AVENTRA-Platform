import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Help center" };

export default function HelpPage() {
  return <InfoPage eyebrow="HELP CENTER" title="Find your way around AVENTRA." intro="Here are the basics for using the customer experience. For account-specific help, sign in and contact our support team." sections={[
    { title: "How do I join a committee?", body: "Open a committee, review its terms and schedule, then send a membership request. An organizer must review and respond to the request.", icon: "book" },
    { title: "What does verified mean?", body: "It means a particular review was completed. Verification does not ensure that a person will meet every future commitment.", icon: "check" },
    { title: "How are payments confirmed?", body: "Payment status is confirmed through the supported provider or review process. Uploading a receipt does not by itself confirm payment.", icon: "shield" },
  ]} note="Support ticket submission is available after you sign in. Please do not include passwords or one-time codes in support messages." />;
}
