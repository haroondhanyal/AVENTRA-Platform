import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Text } from "react-native";
import { api } from "../src/api";
import { Notification, NotificationPreferences } from "../src/types";
import { Card, commonStyles, Empty, ErrorText, Heading, Screen } from "../src/components/ui";
import { theme } from "../src/theme";

export default function NotificationsScreen() {
  const [items, setItems] = useState<Notification[]>([]); const [enabled, setEnabled] = useState(true); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  useEffect(() => { let active = true; Promise.all([api<Notification[]>("me/notifications"), api<NotificationPreferences>("me/notification-preferences")]).then(([alerts, preferences]) => { if (active) { setEnabled(preferences.in_app_enabled); setItems(preferences.in_app_enabled ? alerts : []); } }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load notifications."); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  return <Screen><Heading eyebrow="Account activity" title="Notifications." detail="Account and committee updates from the AVENTRA API." />{error ? <ErrorText>{error}</ErrorText> : null}{!enabled && !loading ? <Empty title="In-app alerts are paused" message="Turn them on in profile settings to see account updates here." /> : items.map((item) => <Card key={item.id}><Text style={commonStyles.cardTitle}>{item.title}</Text><Text style={commonStyles.cardBody}>{item.message}</Text><Text style={{ color: theme.muted, fontSize: 10 }}>{new Date(item.created_at * 1000).toLocaleString()}</Text></Card>)}{enabled && !loading && !items.length && !error ? <Empty title="You are all caught up" message="New account updates will appear here." /> : null}{loading ? <Text style={{ color: theme.muted }}>Loading notifications…</Text> : null}<Link href="/(tabs)/profile" style={{ color: theme.teal, fontWeight: "700" }}>Notification preferences →</Link><Link href="/(tabs)/activity" style={{ color: theme.teal, fontWeight: "700" }}>← Account activity</Link></Screen>;
}
