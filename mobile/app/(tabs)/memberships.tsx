import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Text } from "react-native";
import { api } from "../../src/api";
import { Application } from "../../src/types";
import { Card, commonStyles, Empty, ErrorText, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";

export default function MembershipsScreen() {
  const [items, setItems] = useState<Application[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; api<Application[]>("me/memberships").then((result) => { if (active) setItems(result); }).catch((reason) => { if (active) setError(reason.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <Screen><Heading eyebrow="Your community" title="My circles." detail="Track membership requests and decisions from organizers." />{error ? <ErrorText>{error}</ErrorText> : null}{!loading && !error && !items.length ? <Empty icon="◎" title="Your list is ready" message="Explore committees and send a request when you find one that fits." /> : null}{items.map((item) => <Card key={item.id}><Text style={commonStyles.status}>{item.status}</Text><Text style={commonStyles.cardTitle}>{item.committee_name}</Text><Text style={commonStyles.cardBody}>{item.message || "Membership request sent"}</Text><Text style={{ color: theme.muted, fontSize: 11 }}>Submitted {new Date(item.created_at * 1000).toLocaleDateString()}</Text></Card>)}{loading ? <Text style={{ color: theme.muted }}>Loading memberships…</Text> : null}<Link href="/(tabs)/discover" style={{ color: theme.teal, fontWeight: "700" }}>Explore committees →</Link></Screen>;
}
