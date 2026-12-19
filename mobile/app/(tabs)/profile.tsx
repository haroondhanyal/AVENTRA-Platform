import { Link, router } from "expo-router";
import { Text } from "react-native";
import { useAuth } from "../../src/auth";
import { Button, Card, commonStyles, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  async function signOut() { await logout(); router.replace("/(auth)/login"); }
  return <Screen><Heading eyebrow="Your account" title="Profile & settings." detail="Review your account information and help options." /><Card><Text style={commonStyles.cardTitle}>{user?.display_name || "AVENTRA member"}</Text><Text style={commonStyles.cardBody}>{user?.email}</Text><Text style={{ color: theme.muted, fontSize: 12 }}>{[user?.city, user?.province, user?.country_code].filter(Boolean).join(", ") || "Location not added"}</Text><Text style={commonStyles.status}>{user?.email_verified ? "Email verified" : "Email unverified"}</Text></Card><Link href="/onboarding" style={{ color: theme.teal, fontWeight: "700" }}>Edit profile and location →</Link><Link href="/support" style={{ color: theme.teal, fontWeight: "700" }}>Help & support →</Link><Card><Text style={commonStyles.cardTitle}>Security</Text><Text style={commonStyles.cardBody}>Your session tokens are stored using the device secure storage. Password recovery is pending email provider setup.</Text></Card><Button title="Sign out" onPress={() => void signOut()} /></Screen>;
}
