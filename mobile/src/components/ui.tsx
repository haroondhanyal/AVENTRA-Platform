import { PropsWithChildren, ReactNode } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme";

export function Screen({ children, scroll = true }: PropsWithChildren<{ scroll?: boolean }>) {
  return <SafeAreaView style={styles.safe}>{scroll ? <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView> : <View style={styles.content}>{children}</View>}</SafeAreaView>;
}

export function Brand({ subtitle = "One Network. Shared Prosperity." }: { subtitle?: string }) {
  return <View style={styles.brand}><View style={styles.brandMark}><Text style={styles.brandGlyph}>A</Text></View><View><Text style={styles.brandName}>AVENTRA</Text><Text style={styles.brandSubtitle}>{subtitle}</Text></View></View>;
}

export function Heading({ eyebrow, title, detail }: { eyebrow?: string; title: string; detail?: string }) {
  return <View style={styles.heading}>{eyebrow ? <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text> : null}<Text style={styles.title}>{title}</Text>{detail ? <Text style={styles.detail}>{detail}</Text> : null}</View>;
}

export function Button({ title, onPress, secondary = false, disabled = false, loading = false }: { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean; loading?: boolean }) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled || loading} style={({ pressed }) => [styles.button, secondary && styles.secondaryButton, (pressed || disabled || loading) && styles.dim]}><Text style={[styles.buttonText, secondary && styles.secondaryText]}>{loading ? "Please wait…" : title}</Text>{loading ? <ActivityIndicator color={secondary ? theme.navy : theme.white} /> : null}</Pressable>;
}

export function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, multiline }: { label: string; value: string; onChangeText: (value: string) => void; placeholder?: string; secureTextEntry?: boolean; keyboardType?: "default" | "email-address" | "numeric"; multiline?: boolean }) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#9aa3ad" secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize={keyboardType === "email-address" ? "none" : "sentences"} multiline={multiline} style={[styles.input, multiline && styles.multiline]} /></View>;
}

export function Card({ children, style }: PropsWithChildren<{ style?: object }>) { return <View style={[styles.card, style]}>{children}</View>; }
export function ErrorText({ children }: PropsWithChildren) { return <Text accessibilityRole="alert" style={styles.error}>{children}</Text>; }
export function Empty({ icon = "✦", title, message }: { icon?: string; title: string; message: string }) { return <Card style={styles.empty}><Text style={styles.emptyIcon}>{icon}</Text><Text style={styles.cardTitle}>{title}</Text><Text style={styles.detail}>{message}</Text></Card>; }
export function LabelValue({ label, value, trailing }: { label: string; value: string; trailing?: ReactNode }) { return <View style={styles.row}><View style={{ flex: 1 }}><Text style={styles.label}>{label.toUpperCase()}</Text><Text style={styles.rowValue}>{value}</Text></View>{trailing}</View>; }

export const commonStyles = StyleSheet.create({ cardTitle: { color: theme.navy, fontSize: 17, fontWeight: "700" }, cardBody: { color: theme.muted, fontSize: 13, lineHeight: 20, marginTop: 6 }, status: { alignSelf: "flex-start", borderRadius: 20, backgroundColor: "#f2f4f1", color: theme.teal, fontSize: 10, fontWeight: "700", overflow: "hidden", paddingHorizontal: 10, paddingVertical: 6, textTransform: "uppercase" } });

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.paper }, content: { flexGrow: 1, paddingHorizontal: 22, paddingVertical: 20, gap: 18 },
  brand: { alignItems: "center", flexDirection: "row", gap: 11, marginBottom: 16 }, brandMark: { alignItems: "center", backgroundColor: theme.navy, borderRadius: 13, height: 45, justifyContent: "center", width: 45 }, brandGlyph: { color: theme.gold, fontFamily: "Georgia", fontSize: 27 }, brandName: { color: theme.navy, fontSize: 14, fontWeight: "800", letterSpacing: 3 }, brandSubtitle: { color: theme.muted, fontSize: 10, marginTop: 3 },
  heading: { gap: 8 }, eyebrow: { color: theme.teal, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: theme.navy, fontFamily: "Georgia", fontSize: 32, lineHeight: 38 }, detail: { color: theme.muted, fontSize: 13, lineHeight: 20 },
  button: { alignItems: "center", backgroundColor: theme.navy, borderRadius: 11, flexDirection: "row", gap: 10, justifyContent: "center", minHeight: 50, paddingHorizontal: 18 }, buttonText: { color: theme.white, fontSize: 14, fontWeight: "700" }, secondaryButton: { backgroundColor: theme.white, borderColor: theme.line, borderWidth: 1 }, secondaryText: { color: theme.navy }, dim: { opacity: 0.68 },
  field: { gap: 8 }, label: { color: "#536174", fontSize: 11, fontWeight: "700" }, input: { backgroundColor: theme.white, borderColor: theme.line, borderRadius: 10, borderWidth: 1, color: theme.ink, fontSize: 14, minHeight: 48, paddingHorizontal: 14 }, multiline: { minHeight: 100, paddingTop: 13, textAlignVertical: "top" },
  card: { backgroundColor: theme.white, borderColor: theme.line, borderRadius: 14, borderWidth: 1, gap: 10, padding: 17 }, error: { backgroundColor: "#fbefed", borderRadius: 9, color: theme.danger, fontSize: 12, lineHeight: 18, padding: 11 }, empty: { alignItems: "center", paddingVertical: 28 }, emptyIcon: { color: theme.gold, fontSize: 24 }, cardTitle: { color: theme.navy, fontSize: 16, fontWeight: "700", textAlign: "center" }, row: { alignItems: "center", borderBottomColor: theme.line, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row", gap: 12, paddingVertical: 12 }, rowValue: { color: theme.navy, fontSize: 14, fontWeight: "600", marginTop: 6 },
});
