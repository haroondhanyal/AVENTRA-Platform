import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { api } from "../../src/api";
import { Card, commonStyles, Empty, ErrorText, Field, Heading, Screen } from "../../src/components/ui";
import { SelectField } from "../../src/components/select-field";
import { Committee, PageResult } from "../../src/types";
import { theme } from "../../src/theme";

const frequencies = [{ id: "", name: "Any frequency", type: "frequency" }, ...["Weekly", "Bi-weekly", "Monthly"].map((name) => ({ id: name, name, type: "frequency" }))];

export default function DiscoverScreen() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [frequency, setFrequency] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [minDuration, setMinDuration] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [items, setItems] = useState<Committee[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showingOfflineCache, setShowingOfflineCache] = useState(false);

  async function load() {
    setLoading(true); setError("");
    if ((minAmount && (!Number.isFinite(Number(minAmount)) || Number(minAmount) < 0)) || (maxAmount && (!Number.isFinite(Number(maxAmount)) || Number(maxAmount) < 0)) || (minDuration && (!Number.isInteger(Number(minDuration)) || Number(minDuration) < 1 || Number(minDuration) > 60))) {
      setError("Use valid amounts and a whole cycle count between 1 and 60."); setLoading(false); return;
    }
    if (minAmount && maxAmount && Number(minAmount) > Number(maxAmount)) {
      setError("The minimum amount must be less than or equal to the maximum."); setLoading(false); return;
    }
    const params = new URLSearchParams();
    if (search.trim()) params.set("query", search.trim());
    if (location.trim()) params.set("location", location.trim());
    if (frequency) params.set("frequency", frequency);
    if (minAmount) params.set("min_amount", minAmount);
    if (maxAmount) params.set("max_amount", maxAmount);
    if (minDuration) params.set("min_duration", minDuration);
    if (availableOnly) params.set("available_only", "true");
    try {
      const result = await api<PageResult<Committee>>(`committees?${params.toString()}`);
      setItems(result.items); setTotal(result.total); setShowingOfflineCache(Boolean(result.offline_cache));
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load committees."); }
    finally { setLoading(false); }
  }

  async function clearFilters() {
    setSearch(""); setLocation(""); setFrequency(""); setMinAmount(""); setMaxAmount(""); setMinDuration(""); setAvailableOnly(false);
    setLoading(true); setError("");
    try { const result = await api<PageResult<Committee>>("committees"); setItems(result.items); setTotal(result.total); setShowingOfflineCache(Boolean(result.offline_cache)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load committees."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);

  return <Screen>
    <Heading eyebrow="Find your community" title="Explore circles." detail="Compare contribution plans and terms before requesting to join." />
    <Card>
      <Text style={commonStyles.cardTitle}>Filter committees</Text>
      <Field label="NAME OR KEYWORD" value={search} onChangeText={setSearch} placeholder="Search committees" />
      <Field label="CITY OR LOCATION" value={location} onChangeText={setLocation} placeholder="For example, Lahore" />
      <SelectField label="CONTRIBUTION FREQUENCY" value={frequency} options={frequencies} placeholder="Any frequency" onChange={setFrequency} />
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1 }}><Field label="MIN AMOUNT" value={minAmount} onChangeText={setMinAmount} placeholder="0" keyboardType="numeric" /></View>
        <View style={{ flex: 1 }}><Field label="MAX AMOUNT" value={maxAmount} onChangeText={setMaxAmount} placeholder="No limit" keyboardType="numeric" /></View>
      </View>
      <Field label="MINIMUM CYCLES" value={minDuration} onChangeText={setMinDuration} placeholder="Any duration" keyboardType="numeric" />
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: availableOnly }} onPress={() => setAvailableOnly((value) => !value)} style={{ alignItems: "center", flexDirection: "row", gap: 10, minHeight: 44 }}><View style={{ alignItems: "center", borderColor: availableOnly ? theme.teal : theme.line, borderRadius: 5, borderWidth: 1, height: 21, justifyContent: "center", width: 21, backgroundColor: availableOnly ? theme.teal : theme.white }}>{availableOnly ? <Text style={{ color: theme.white, fontSize: 14 }}>✓</Text> : null}</View><Text style={{ color: theme.ink, fontSize: 13 }}>Only show committees with open places</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => void load()} style={{ alignItems: "center", backgroundColor: theme.navy, borderRadius: 10, justifyContent: "center", minHeight: 48 }}><Text style={{ color: theme.white, fontWeight: "700" }}>{loading ? "Searching…" : "Apply filters"}</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => void clearFilters()}><Text style={{ color: theme.teal, fontSize: 12, fontWeight: "700", textAlign: "center" }}>Clear filters</Text></Pressable>
    </Card>
    <Heading eyebrow="Published listings" title={`${total} ${total === 1 ? "circle" : "circles"} found`} />
    {showingOfflineCache ? <Card><Text style={{ color: theme.navy, fontSize: 12, fontWeight: "700" }}>Offline saved results</Text><Text style={commonStyles.cardBody}>These public listings were saved on this device and may be out of date. Refresh when you are back online.</Text></Card> : null}
    {error ? <><ErrorText>{error}</ErrorText><Text onPress={() => void load()} style={{ color: theme.teal, fontWeight: "700" }}>Try again →</Text></> : null}
    {!loading && !error && !items.length ? <Empty title="No committees match yet" message="Change a filter or check again later for published listings." /> : null}
    {items.map((item) => <Card key={item.id}><View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}><Text style={commonStyles.status}>{item.frequency}</Text><Text style={{ color: theme.muted, fontSize: 11 }}>{item.location}</Text></View><Text style={commonStyles.cardTitle}>{item.name}</Text><Text numberOfLines={3} style={commonStyles.cardBody}>{item.description}</Text><Text style={{ color: theme.navy, fontSize: 15, fontWeight: "700", marginTop: 4 }}>{item.currency} {Number(item.contribution_amount).toLocaleString()} <Text style={{ color: theme.muted, fontSize: 11, fontWeight: "400" }}>per cycle · {item.duration} cycles</Text></Text><Text style={{ color: theme.muted, fontSize: 11 }}>{item.available_seats} places · Organizer {item.organizer_verified ? "verified" : "not verified"}</Text><Link href={{ pathname: "/committee/[id]", params: { id: item.id } }} style={{ color: theme.teal, fontSize: 13, fontWeight: "700", marginTop: 6 }}>Review details →</Link></Card>)}
    {loading ? <Text style={{ color: theme.muted }}>Loading published committees…</Text> : null}
  </Screen>;
}
