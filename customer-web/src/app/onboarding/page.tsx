"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { api, currentUser } from "@/lib/api";
import type { Country, LocationOption, User } from "@/lib/types";

export default function OnboardingPage() {
  const router = useRouter();
  const userQuery = useQuery({ queryKey: ["current-user"], queryFn: () => currentUser<User>() });
  const countries = useQuery({ queryKey: ["countries"], queryFn: () => api<Country[]>("countries") });
  const [countryChoice, setCountryChoice] = useState("");
  const [provinceChoice, setProvinceChoice] = useState("");
  const [cityChoice, setCityChoice] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const country = countryChoice || userQuery.data?.country_code || "PK";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const provinces = useQuery({ queryKey: ["locations", country], queryFn: () => api<LocationOption[]>(`locations?parent_id=${country}`), enabled: Boolean(country) });
  const province = provinceChoice || provinces.data?.find((item) => item.name === userQuery.data?.province)?.id || "";
  const cities = useQuery({ queryKey: ["locations", province, citySearch], queryFn: () => api<LocationOption[]>(`locations?parent_id=${encodeURIComponent(province)}&query=${encodeURIComponent(citySearch)}&limit=40`), enabled: Boolean(province) && citySearch.trim().length >= 2 });
  const city = cityChoice || cities.data?.find((item) => item.name === citySearch)?.id || "";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      await api<User>("auth/me", { method: "PATCH", body: JSON.stringify({
        display_name: String(form.get("name") ?? ""), country_code: country,
        province: provinces.data?.find((item) => item.id === province)?.name ?? "",
        city: cities.data?.find((item) => item.id === city)?.name ?? citySearch,
        preferred_language: String(form.get("language") ?? "en"),
      }) });
      router.push("/app");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save your profile. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (userQuery.isLoading || countries.isLoading) return <main className="auth-page"><div className="page-loading"><span className="loading-orb" />Preparing your profile…</div></main>;
  if (!userQuery.data) return <main className="auth-page"><section className="auth-card"><p>Please sign in to continue.</p><Link className="button button-dark" href="/login">Go to sign in</Link></section></main>;

  return <main className="auth-page"><section className="auth-card onboarding-card">
    <Link className="back-link" href="/"><MapPin size={16} /> A few details about you</Link>
    <div className="auth-icon"><ShieldCheck size={24} strokeWidth={1.7} /></div>
    <p className="eyebrow">PROFILE SETUP</p><h1>Make your space yours.</h1>
    <p className="auth-subtitle">Your location helps you find relevant committees. You can update these details later.</p>
    <form className="auth-form" onSubmit={submit}>
      <label className="field-label">Full name<input name="name" defaultValue={userQuery.data.display_name ?? ""} minLength={2} maxLength={160} required /></label>
      <label className="field-label">Country<select value={country} onChange={(event) => { setCountryChoice(event.target.value); setProvinceChoice(""); setCityChoice(""); setCitySearch(""); }} required>{(countries.data ?? []).map((item) => <option value={item.code} key={item.code}>{item.flag ?? "🌐"} {item.name}</option>)}</select></label>
      <label className="field-label">Province / region<select value={province} onChange={(event) => { setProvinceChoice(event.target.value); setCityChoice(""); setCitySearch(""); }} required><option value="">Choose a province / region</option>{(provinces.data ?? []).map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <div className="field-label location-search-field"><label htmlFor="onboarding-city">City</label><span className="location-search-input"><MapPin size={16} /><input id="onboarding-city" value={citySearch} onChange={(event) => { setCitySearch(event.target.value); setCityChoice(""); }} placeholder={province ? "Type at least 2 letters" : "Choose a region first"} autoComplete="off" disabled={!province} required /></span>{citySearch !== (cities.data?.find((item) => item.id === city)?.name ?? "") && citySearch.length >= 2 && <div className="location-suggestions">{cities.isLoading ? <span>Searching cities…</span> : cities.data?.length ? cities.data.map((item) => <button key={item.id} type="button" onClick={() => { setCityChoice(item.id); setCitySearch(item.name); }}>{item.name}<span>Choose</span></button>) : <span>No city matches that search.</span>}</div>}{city && <span className="location-selection">Selected: {citySearch}</span>}</div>
      <label className="field-label">Preferred language<select name="language" defaultValue={userQuery.data.preferred_language ?? "en"}><option value="en">English</option><option value="ur">Urdu</option></select></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      {countries.isError && <p className="form-error" role="alert">Location options could not be loaded from AVENTRA API.</p>}
      <button className="button button-dark button-full" type="submit" disabled={pending || countries.isError}>{pending ? "Saving…" : "Save and continue"} {!pending && <ArrowRight size={16} />}</button>
      <button className="button button-outline button-full" type="button" onClick={() => router.push("/app")}>Skip for now</button>
    </form>
  </section></main>;
}
