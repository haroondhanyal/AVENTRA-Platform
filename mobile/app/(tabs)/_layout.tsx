import { ActivityIndicator, View, type ColorValue } from "react-native";
import { Redirect, Tabs } from "expo-router";
import { SymbolView, type AndroidSymbol, type SFSymbol } from "expo-symbols";
import { useAuth } from "../../src/auth";
import { theme } from "../../src/theme";

export default function TabsLayout() {
  const { user, ready } = useAuth();
  if (!ready) return <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}><ActivityIndicator color={theme.teal} /></View>;
  if (!user) return <Redirect href="/(auth)/login" />;
  const icon = (ios: SFSymbol, android: AndroidSymbol) => ({ color }: { color: ColorValue | null }) => <SymbolView name={{ ios, android, web: android }} tintColor={color ?? theme.muted} size={21} />;
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: theme.teal, tabBarInactiveTintColor: theme.muted, tabBarStyle: { backgroundColor: theme.paper, borderTopColor: theme.line, height: 66, paddingBottom: 8, paddingTop: 8 }, tabBarLabelStyle: { fontSize: 9, fontWeight: "600" } }}>
    <Tabs.Screen name="home" options={{ title: "Home", tabBarAccessibilityLabel: "Home overview", tabBarIcon: icon("house.fill", "home") }} />
    <Tabs.Screen name="discover" options={{ title: "Explore", tabBarIcon: icon("magnifyingglass", "search") }} />
    <Tabs.Screen name="memberships" options={{ title: "My circles", tabBarIcon: icon("person.2.fill", "groups") }} />
    <Tabs.Screen name="activity" options={{ title: "Activity", tabBarIcon: icon("bell.fill", "notifications") }} />
    <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: icon("person.crop.circle.fill", "account_circle") }} />
  </Tabs>;
}
