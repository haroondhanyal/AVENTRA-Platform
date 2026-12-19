import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../src/auth";
import { theme } from "../src/theme";

export default function Index() {
  const { user, ready } = useAuth();
  if (!ready) return <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}><ActivityIndicator color={theme.teal} /></View>;
  return <Redirect href={user ? (user.city ? "/(tabs)/home" : "/onboarding") : "/(auth)/login"} />;
}
