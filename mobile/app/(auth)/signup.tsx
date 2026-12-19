import { Link, router } from "expo-router";
import { useState } from "react";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../src/auth";
import { Brand, Button, ErrorText, Field, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";

export default function SignupScreen() {
  const { register } = useAuth();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [pending, setPending] = useState(false); const [terms, setTerms] = useState(false);
  async function submit() {
    setPending(true); setError("");
    try { await register(name.trim(), email.trim(), password); router.replace("/onboarding"); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not create your account."); }
    finally { setPending(false); }
  }
  return <Screen><Brand /><Heading eyebrow="Create your AVENTRA account" title="Grow together." detail="Start with your profile, then explore committees that fit." />{error ? <ErrorText>{error}</ErrorText> : null}<Field label="FULL NAME" value={name} onChangeText={setName} placeholder="Your name" /><Field label="EMAIL ADDRESS" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" /><Field label="PASSWORD" value={password} onChangeText={setPassword} placeholder="At least 12 characters" secureTextEntry /><Pressable onPress={() => setTerms(!terms)} style={{ alignItems: "center", flexDirection: "row", gap: 10 }}><Text style={{ borderColor: terms ? theme.teal : theme.line, borderRadius: 4, borderWidth: 1, color: theme.teal, height: 19, lineHeight: 17, textAlign: "center", width: 19 }}>{terms ? "✓" : ""}</Text><Text style={{ color: theme.muted, flex: 1, fontSize: 11, lineHeight: 17 }}>I agree to the AVENTRA Terms and Privacy Policy.</Text></Pressable><Button title="Create account" onPress={() => void submit()} loading={pending} disabled={!terms} /><Text style={{ color: theme.muted, fontSize: 12, textAlign: "center" }}>Already registered? <Link href="/(auth)/login" style={{ color: theme.teal, fontWeight: "700" }}>Log in</Link></Text></Screen>;
}
