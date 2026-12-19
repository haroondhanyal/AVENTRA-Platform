import { useEffect, useState } from "react";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { api } from "../../src/api";
import { Card, commonStyles, Empty, ErrorText, Field, Heading, Screen } from "../../src/components/ui";
import { Committee } from "../../src/types";
import { theme } from "../../src/theme";

type PageResult<T> = { items: T[]; total: number };
export default function DiscoverScreen() {
  const [search, setSearch] = useState(""); const [items, setItems] = useState<Committee[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  async function load(query = "") { setLoading(true); setError(""); try { const params = query ? `?query=${encodeURIComponent(query)}` : ""; const result = await api<PageResult<Committee>>(`committees${params}`); setItems(result.items); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load committees."); } finally { setLoading(false); } }
  useEffect(() => { void load(); }, []);
  return <Screen><Heading eyebrow="Find your community" title="Explore circles." detail="Compare contribution plans and terms before requesting to join." /><Field label="SEARCH BY NAME" value={search} onChangeText={setSearch} placeholder="Search committees" /><Text onPress={() => void load(search.trim())} style={{ color: theme.teal, fontSize: 13, fontWeight: "700" }}>Search committees →</Text>{error ? <ErrorText>{error}</ErrorText> : null}{!loading && !error && !items.length ? <Empty title="No committees listed yet" message="Published organizer listings will appear here when available." /> : null}{items.map((item) => <Card key={item.id}><View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}><Text style={commonStyles.status}>{item.frequency}</Text><Text style={{ color: theme.muted, fontSize: 11 }}>{item.location}</Text></View><Text style={commonStyles.cardTitle}>{item.name}</Text><Text numberOfLines={3} style={commonStyles.cardBody}>{item.description}</Text><Text style={{ color: theme.navy, fontSize: 15, fontWeight: "700", marginTop: 4 }}>{item.currency} {Number(item.contribution_amount).toLocaleString()} <Text style={{ color: theme.muted, fontSize: 11, fontWeight: "400" }}>per cycle · {item.duration} cycles</Text></Text><Link href={{ pathname: "/committee/[id]", params: { id: item.id } }} style={{ color: theme.teal, fontSize: 13, fontWeight: "700", marginTop: 6 }}>Review details →</Link></Card>)}{loading ? <Text style={{ color: theme.muted }}>Loading published committees…</Text> : null}</Screen>;
}
