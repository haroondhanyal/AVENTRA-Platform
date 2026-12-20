import { Link } from "expo-router";
import { Text, View } from "react-native";
import { Card, commonStyles, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";

const modules = [
  { href: "/payments" as const, title: "Payment history", detail: "See recorded contributions and transaction references." },
  { href: "/payouts" as const, title: "Payout information", detail: "Review payout records and schedules returned by AVENTRA." },
  { href: "/notifications" as const, title: "Notifications", detail: "Open account and committee updates." },
];

export default function ActivityScreen() {
  return <Screen><Heading eyebrow="Account activity" title="Your activity." detail="Choose a separate account module to see its details." />{modules.map((item) => <Link href={item.href} key={item.href} asChild><Card><View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}><View style={{ flex: 1 }}><Text style={commonStyles.cardTitle}>{item.title}</Text><Text style={commonStyles.cardBody}>{item.detail}</Text></View><Text accessibilityElementsHidden style={{ color: theme.teal, fontSize: 21 }}>↗</Text></View></Card></Link>)}</Screen>;
}
