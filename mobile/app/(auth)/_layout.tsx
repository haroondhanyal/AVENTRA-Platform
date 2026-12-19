import { ActivityIndicator, View } from "react-native";
import { Redirect, Stack } from "expo-router";
import { useAuth } from "../../src/auth";
import { theme } from "../../src/theme";

export default function AuthLayout() {
  const { user, ready } = useAuth();
  if (!ready) return <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}><ActivityIndicator color={theme.teal} /></View>;
  if (user) return <Redirect href={user.city ? "/(tabs)/home" : "/onboarding"} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
