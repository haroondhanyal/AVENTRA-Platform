import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text } from "react-native";
import { api } from "../src/api";
import { useAuth } from "../src/auth";
import { Button, ErrorText, Field, Heading, Screen } from "../src/components/ui";
import { SelectField } from "../src/components/select-field";
import { Country, LocationOption, User } from "../src/types";
import { theme } from "../src/theme";

export default function OnboardingScreen() {
  const { user, updateUser } = useAuth();
  const [countries, setCountries] = useState<Country[]>([]); const [provinces, setProvinces] = useState<LocationOption[]>([]); const [cities, setCities] = useState<LocationOption[]>([]);
  const [country, setCountry] = useState(user?.country_code ?? "PK"); const [province, setProvince] = useState(""); const [city, setCity] = useState(""); const [name, setName] = useState(user?.display_name ?? "");
  const [language, setLanguage] = useState(user?.preferred_language ?? "en");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false); const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; api<Country[]>("countries").then((items) => { if (active) setCountries(items); }).catch((reason) => { if (active) setError(reason.message); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  useEffect(() => { let active = true; setProvinces([]); setCities([]); if (country !== user?.country_code) { setProvince(""); setCity(""); } if (country) api<LocationOption[]>(`locations?parent_id=${country}`).then((items) => { if (!active) return; setProvinces(items); if (country === user?.country_code && user.province) setProvince(items.find((item) => item.name === user.province)?.id ?? ""); }).catch((reason) => { if (active) setError(reason.message); }); return () => { active = false; }; }, [country, user?.country_code, user?.province]);
  useEffect(() => { let active = true; setCities([]); if (province !== provinces.find((item) => item.name === user?.province)?.id) setCity(""); if (province) api<LocationOption[]>(`locations?parent_id=${province}`).then((items) => { if (!active) return; setCities(items); if (items.some((item) => item.name === user?.city) && provinces.find((item) => item.id === province)?.name === user?.province) setCity(items.find((item) => item.name === user?.city)?.id ?? ""); }).catch((reason) => { if (active) setError(reason.message); }); return () => { active = false; }; }, [province, provinces, user?.city, user?.province]);

  async function save() {
    const provinceName = provinces.find((item) => item.id === province)?.name; const cityName = cities.find((item) => item.id === city)?.name;
    if (!provinceName || !cityName) { setError("Choose your province and city to continue."); return; }
    setBusy(true); setError("");
    try { const updated = await api<User>("auth/me", { method: "PATCH", body: JSON.stringify({ display_name: name.trim(), country_code: country, province: provinceName, city: cityName, preferred_language: language }) }); updateUser(updated); router.replace("/(tabs)/home"); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save your profile."); }
    finally { setBusy(false); }
  }
  if (loading) return <Screen><ActivityIndicator color={theme.teal} /></Screen>;
  return <Screen><Heading eyebrow="Profile setup" title="Make your space yours." detail="Your location helps you find relevant communities. You can change it later." />{error ? <ErrorText>{error}</ErrorText> : null}<Field label="FULL NAME" value={name} onChangeText={setName} placeholder="Your name" /><SelectField label="COUNTRY" value={country} options={countries.map((item) => ({ id: item.code, name: item.name, type: "country" }))} placeholder="Choose country" onChange={setCountry} /><SelectField label="PROVINCE / REGION" value={province} options={provinces} placeholder="Choose province" onChange={setProvince} /><SelectField label="CITY" value={city} options={cities} placeholder="Choose city" onChange={setCity} /><SelectField label="PREFERRED LANGUAGE" value={language} options={[{ id: "en", name: "English", type: "language" }, { id: "ur", name: "اردو", type: "language" }]} placeholder="Choose language" onChange={setLanguage} /><Text style={{ color: theme.muted, fontSize: 11 }}>Location options are loaded directly from AVENTRA API.</Text><Button title="Save and continue" onPress={() => void save()} loading={busy} /></Screen>;
}
