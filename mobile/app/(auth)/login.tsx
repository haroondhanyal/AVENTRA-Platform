import { Link, router } from "expo-router";
import { useState } from "react";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../src/auth";
import { Brand, Button, ErrorText, Field, Heading, Screen } from "../../src/components/ui";
import { theme } from "../../src/theme";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [pending, setPending] = useState(false);
  async function submit() {
    setPending(true); setError("");
    try { await login(email.trim(), password); router.replace("/"); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not sign in. Try again."); }
    finally { setPending(false); }
  }
  return <Screen><Brand /><Heading eyebrow="Your financial community" title="Welcome back." detail="Sign in to check your committees and account activity." />{error ? <ErrorText>{error}</ErrorText> : null}<Field label="EMAIL ADDRESS" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" /><Field label="PASSWORD" value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry /><Pressable onPress={() => router.push("/(auth)/recovery")}><Text style={{ color: theme.teal, fontSize: 12, textAlign: "right" }}>Forgot password?</Text></Pressable><Button title="Log in" onPress={() => void submit()} loading={pending} /><Text style={{ color: theme.muted, fontSize: 12, textAlign: "center" }}>New to AVENTRA? <Link href="/(auth)/signup" style={{ color: theme.teal, fontWeight: "700" }}>Create account</Link></Text></Screen>;
}
