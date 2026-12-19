import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LocationOption } from "../types";
import { theme } from "../theme";

export function SelectField({ label, value, options, placeholder, onChange }: { label: string; value: string; options: LocationOption[]; placeholder: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const selected = options.find((item) => item.id === value);
  return <View style={styles.wrap}><Text style={styles.label}>{label}</Text><Pressable style={styles.select} onPress={() => setOpen(true)}><Text style={{ color: selected ? theme.ink : theme.muted }}>{selected?.name ?? placeholder}</Text><Text style={styles.chevron}>⌄</Text></Pressable><Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}><View style={styles.scrim}><View style={styles.sheet}><Text style={styles.heading}>{label}</Text><ScrollView>{options.map((option) => <Pressable key={option.id} style={styles.option} onPress={() => { onChange(option.id); setOpen(false); }}><Text style={styles.optionText}>{option.name}</Text></Pressable>)}</ScrollView><Pressable onPress={() => setOpen(false)} style={styles.cancel}><Text style={{ color: theme.teal, fontWeight: "700" }}>Cancel</Text></Pressable></View></View></Modal></View>;
}

const styles = StyleSheet.create({ wrap: { gap: 8 }, label: { color: "#536174", fontSize: 11, fontWeight: "700" }, select: { alignItems: "center", backgroundColor: theme.white, borderColor: theme.line, borderRadius: 10, borderWidth: 1, flexDirection: "row", justifyContent: "space-between", minHeight: 48, paddingHorizontal: 14 }, chevron: { color: theme.muted, fontSize: 18 }, scrim: { backgroundColor: "rgba(16,29,50,.45)", flex: 1, justifyContent: "flex-end" }, sheet: { backgroundColor: theme.paper, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "74%", padding: 22 }, heading: { color: theme.navy, fontSize: 17, fontWeight: "700", marginBottom: 12 }, option: { borderBottomColor: theme.line, borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 16 }, optionText: { color: theme.ink, fontSize: 14 }, cancel: { alignItems: "center", paddingTop: 16 } });
