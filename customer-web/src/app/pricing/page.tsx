import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Pricing and fees" };

export default function PricingPage() {
  return <InfoPage eyebrow="PRICING & FEES" title="Know the cost before you commit." intro="Fees can vary by country, committee and approved payment method. We will show applicable charges before a customer confirms an action." sections={[
    { title: "Committee terms", body: "The organizer's committee rules describe contribution amounts, schedule and any committee-level charges. Review them before you apply.", icon: "book" },
    { title: "Payment charges", body: "Any provider or payment charge will be shown when a supported provider and payment method are available for your location.", icon: "file" },
    { title: "No hidden promises", body: "AVENTRA does not describe committee contributions as guaranteed returns. Fees and terms should be clear before you proceed.", icon: "shield" },
  ]} note="Specific AVENTRA fees are not published yet. Current fees will be displayed in the product before any charge is confirmed." />;
}
