import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <InfoPage eyebrow="PRIVACY" title="Your privacy deserves care." intro="AVENTRA’s full privacy notice will describe exactly what information is collected, why it is used, how long it is kept and how to exercise your choices." sections={[
    { title: "Collect only what is needed", body: "The service should request only information needed to provide account and committee features in the supported country.", icon: "check" },
    { title: "Protect account access", body: "Use a unique password and do not share it. Sign out on devices you do not control.", icon: "shield" },
    { title: "Control your information", body: "The published policy will explain access, correction, retention and account closure requests.", icon: "file" },
  ]} note="Do not submit identity documents or sensitive personal information until the relevant verification flow and privacy notice are available." />;
}
