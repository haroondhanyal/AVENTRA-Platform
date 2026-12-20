import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Text } from "react-native";
import { api } from "../src/api";
import { Payment } from "../src/types";
import { Card, commonStyles, Empty, ErrorText, Heading, Screen } from "../src/components/ui";
import { theme } from "../src/theme";

export default function PaymentsScreen() {
  const [items, setItems] = useState<Payment[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  useEffect(() => { let active = true; api<Payment[]>("me/payments").then((result) => { if (active) setItems(result); }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load payments."); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <Screen><Heading eyebrow="Account activity" title="Payment history." detail="Only records returned by the AVENTRA API are shown here." />{error ? <ErrorText>{error}</ErrorText> : null}{items.map((item) => <Card key={item.id}><Text style={commonStyles.status}>{item.status}</Text><Text style={commonStyles.cardTitle}>{item.currency} {Number(item.amount).toLocaleString()}</Text><Text style={{ color: theme.muted, fontSize: 12 }}>{item.reference || "No reference"} · {new Date(item.created_at * 1000).toLocaleDateString()}</Text></Card>)}{!loading && !error && !items.length ? <Empty title="No payment records yet" message="Payment activity will appear after the API records it." /> : null}{loading ? <Text style={{ color: theme.muted }}>Loading payment records…</Text> : null}<Link href="/(tabs)/activity" style={{ color: theme.teal, fontWeight: "700" }}>← Account activity</Link></Screen>;
}
