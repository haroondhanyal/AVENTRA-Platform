import { Link } from "expo-router";
import { Text } from "react-native";
import { Brand, Card, Heading, Screen } from "../../src/components/ui";

export default function RecoveryScreen() {
  return <Screen><Brand /><Heading eyebrow="Account access" title="Password recovery" detail="Password reset delivery will be available after the email provider is configured." /><Card><Text style={{ color: "#536174", fontSize: 13, lineHeight: 20 }}>If you cannot sign in, contact the AVENTRA support team and include the email address on your account.</Text><Link href="/(auth)/login" style={{ color: "#167c78", fontWeight: "700" }}>Back to sign in</Link></Card></Screen>;
}
