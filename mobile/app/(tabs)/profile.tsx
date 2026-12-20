import { Link, router } from "expo-router";
import { useEffect, useState } from "react";
import { Switch, Text, View } from "react-native";
import { api } from "../../src/api";
import { useAuth } from "../../src/auth";
import { Button, Card, commonStyles, ErrorText, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";
import type { NotificationPreferences } from "../../src/types";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [notificationPreference, setNotificationPreference] = useState<boolean | null>(null);
  const [preferenceError, setPreferenceError] = useState("");
  useEffect(() => { api<NotificationPreferences>("me/notification-preferences").then((value) => setNotificationPreference(value.in_app_enabled)).catch((reason) => setPreferenceError(reason instanceof Error ? reason.message : "Could not load notification preference.")); }, []);
  async function updateNotifications(enabled: boolean) {
    setPreferenceError("");
    try { const saved = await api<NotificationPreferences>("me/notification-preferences", { method: "PATCH", body: JSON.stringify({ in_app_enabled: enabled }) }); setNotificationPreference(saved.in_app_enabled); }
    catch (reason) { setPreferenceError(reason instanceof Error ? reason.message : "Could not save notification preference."); }
  }
  async function signOut() { await logout(); router.replace("/(auth)/login"); }
  return <Screen><Heading eyebrow="Your account" title="Profile & settings." detail="Review your account information and help options." /><Card><Text style={commonStyles.cardTitle}>{user?.display_name || "AVENTRA member"}</Text><Text style={commonStyles.cardBody}>{user?.email}</Text><Text style={{ color: theme.muted, fontSize: 12 }}>{[user?.city, user?.province, user?.country_code].filter(Boolean).join(", ") || "Location not added"}</Text><Text style={commonStyles.status}>{user?.email_verified ? "Email verified" : "Email unverified"}</Text></Card><Link href="/onboarding" style={{ color: theme.teal, fontWeight: "700" }}>Edit profile and location →</Link><Link href="/support" style={{ color: theme.teal, fontWeight: "700" }}>Help & support →</Link><Card><View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}><View style={{ flex: 1, paddingRight: 12 }}><Text style={commonStyles.cardTitle}>In-app notifications</Text><Text style={commonStyles.cardBody}>{notificationPreference === null ? "Loading preference…" : notificationPreference ? "Account alerts are visible in the app." : "In-app alerts are paused."}</Text></View><Switch accessibilityLabel="Enable in-app notifications" disabled={notificationPreference === null} value={notificationPreference ?? true} onValueChange={(enabled) => void updateNotifications(enabled)} trackColor={{ false: "#d8ded9", true: theme.teal }} /></View><Text style={commonStyles.cardBody}>Email and push delivery need provider setup.</Text></Card>{preferenceError ? <ErrorText>{preferenceError}</ErrorText> : null}<Card><Text style={commonStyles.cardTitle}>Security</Text><Text style={commonStyles.cardBody}>Your session tokens are stored using the device secure storage. Password recovery is pending email provider setup.</Text></Card><Button title="Sign out" onPress={() => void signOut()} /></Screen>;
}
