import { useEffect, useState } from "react";
import { router } from "expo-router";
import { Text } from "react-native";
import { api } from "../src/api";
import { Button, Card, commonStyles, ErrorText, Field, Heading, Screen } from "../src/components/ui";
import { theme } from "../src/theme";

type Ticket = { id: string; category: string; subject: string; message: string; status: string; created_at: number };
export default function SupportScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]); const [category, setCategory] = useState("account"); const [subject, setSubject] = useState(""); const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { let active = true; api<Ticket[]>("me/support/tickets").then((items) => { if (active) setTickets(items); }).catch((reason) => { if (active) setError(reason.message); }); return () => { active = false; }; }, []);
  async function submit() { setBusy(true); setError(""); try { const created = await api<Ticket>("support/tickets", { method: "POST", body: JSON.stringify({ category, subject, message }) }); setTickets((items) => [created, ...items]); setSubject(""); setMessage(""); } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not send support request."); } finally { setBusy(false); } }
  return <Screen><Text onPress={() => router.back()} style={{ color: theme.teal, fontWeight: "700" }}>← Back</Text><Heading eyebrow="We are here to help" title="Support." detail="Send a request to the AVENTRA team and follow its status." />{error ? <ErrorText>{error}</ErrorText> : null}<Field label="CATEGORY (ACCOUNT / COMMITTEE / PAYMENT / SAFETY)" value={category} onChangeText={setCategory} placeholder="account" /><Field label="SUBJECT" value={subject} onChangeText={setSubject} placeholder="A short summary" /><Field label="MESSAGE" value={message} onChangeText={setMessage} placeholder="Tell us what happened (10 characters minimum)" multiline /><Button title="Send support request" onPress={() => void submit()} loading={busy} /><Text style={commonStyles.cardTitle}>My requests</Text>{tickets.map((ticket) => <Card key={ticket.id}><Text style={commonStyles.status}>{ticket.status}</Text><Text style={commonStyles.cardTitle}>{ticket.subject}</Text><Text style={commonStyles.cardBody}>{ticket.category}</Text></Card>)}{!tickets.length ? <Text style={{ color: theme.muted, fontSize: 12 }}>Your submitted requests will appear here.</Text> : null}</Screen>;
}
