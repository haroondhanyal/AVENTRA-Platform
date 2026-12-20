import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Text } from "react-native";
import { api } from "../src/api";
import { Payout } from "../src/types";
import { Card, commonStyles, Empty, ErrorText, Heading, Screen } from "../src/components/ui";
import { theme } from "../src/theme";

export default function PayoutsScreen() {
  const [items, setItems] = useState<Payout[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  useEffect(() => { let active = true; api<Payout[]>("me/payouts").then((result) => { if (active) setItems(result); }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load payouts."); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <Screen><Heading eyebrow="Account activity" title="Payout information." detail="Review schedules and records returned by the AVENTRA API." />{error ? <ErrorText>{error}</ErrorText> : null}{items.map((item) => <Card key={item.id}><Text style={commonStyles.status}>{item.status}</Text><Text style={commonStyles.cardTitle}>{item.currency} {Number(item.amount).toLocaleString()}</Text><Text style={{ color: theme.muted, fontSize: 12 }}>{item.expected_at ? `Expected ${new Date(item.expected_at * 1000).toLocaleDateString()}` : "Payout schedule from your committee"}</Text></Card>)}{!loading && !error && !items.length ? <Empty title="No payout information yet" message="A payout record will appear when the API has one to show." /> : null}{loading ? <Text style={{ color: theme.muted }}>Loading payout information…</Text> : null}<Link href="/(tabs)/activity" style={{ color: theme.teal, fontWeight: "700" }}>← Account activity</Link></Screen>;
}
