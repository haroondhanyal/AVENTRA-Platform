"use client";

import { FormEvent, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, ChevronDown, MapPin, Save, UserRound } from "lucide-react";
import { api } from "@/lib/api";
import type { Country, LocationOption, User } from "@/lib/types";
import { avatarChoices, ProfileAvatar } from "@/components/profile-avatar";

export function ProfileSettingsForm({ user }: { user: User }) {
  const cache = useQueryClient();
  const [name, setName] = useState(user.display_name ?? "");
  const [phone, setPhone] = useState(user.phone_number ?? "");
  const [countryCode, setCountryCode] = useState(user.country_code ?? "PK");
  const [regionId, setRegionId] = useState("");
  const [citySearch, setCitySearch] = useState(user.city ?? "");
  const [cityValue, setCityValue] = useState(user.city ?? "");
  const [avatarStyle, setAvatarStyle] = useState(user.avatar_style ?? "initials");
  const [language, setLanguage] = useState(user.preferred_language ?? "en");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const countries = useQuery({ queryKey: ["countries"], queryFn: () => api<Country[]>("countries") });
  const regions = useQuery({ queryKey: ["locations", countryCode], queryFn: () => api<LocationOption[]>(`locations?parent_id=${encodeURIComponent(countryCode)}`), enabled: Boolean(countryCode) });
  const selectedRegion = regionId || regions.data?.find((item) => item.name === user.province)?.id || "";
  const selectedRegionName = useMemo(() => regions.data?.find((item) => item.id === selectedRegion)?.name ?? "", [regions.data, selectedRegion]);
  const cityOptions = useQuery({
    queryKey: ["locations", selectedRegion, citySearch],
    queryFn: () => api<LocationOption[]>(`locations?parent_id=${encodeURIComponent(selectedRegion)}&query=${encodeURIComponent(citySearch)}&limit=40`),
    enabled: Boolean(selectedRegion) && citySearch.trim().length >= 2,
  });

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice("");
    if (!selectedRegionName || !cityValue || !cityOptions.data?.some((item) => item.name === cityValue)) {
      setError("Choose a region and select a matching city from the suggestions."); return;
    }
    setPending(true);
    try {
      const updated = await api<User>("auth/me", { method: "PATCH", body: JSON.stringify({ display_name: name.trim(), phone_number: phone.trim() || null, country_code: countryCode, province: selectedRegionName, city: cityValue, preferred_language: language, avatar_style: avatarStyle }) });
      cache.setQueryData(["current-user"], updated);
      window.dispatchEvent(new CustomEvent("aventra:profile-updated", { detail: updated }));
      setNotice("Profile details saved.");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save your profile."); }
    finally { setPending(false); }
  }

  const initials = name.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "A";
  const country = countries.data?.find((item) => item.code === countryCode);

  return <form className="profile-edit-form" onSubmit={save}>
    <div className="profile-edit-heading"><div><span className="settings-icon"><UserRound size={18} /></span><div><p className="eyebrow">PERSONAL DETAILS</p><h2>Edit your profile</h2><p>Update your name, location, language and profile icon.</p></div></div><ProfileAvatar style={avatarStyle} initials={initials} size="large" /></div>
    <div className="form-grid">
      <label className="field-label">Full name<input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={160} autoComplete="name" required /></label>
      <label className="field-label">Email address<div className="readonly-field">{user.email}<span className={`status-pill ${user.email_verified ? "status-active" : "status-pending"}`}>{user.email_verified ? "Verified" : "Unverified"}</span></div></label>
      <label className="field-label">Phone number<input type="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value.replace(/[^\d+\s()-]/g, ""))} placeholder={country?.phone_code ? `+${country.phone_code} 3001234567` : "+923001234567"} autoComplete="tel" minLength={8} maxLength={24} aria-describedby="profile-phone-help"/><small id="profile-phone-help">{country?.flag} Include the {country?.name ?? "selected country"} calling code (+{country?.phone_code ?? "country code"}). Leave blank to remove it.</small></label>
      <label className="field-label">Country<select value={countryCode} onChange={(event) => { setCountryCode(event.target.value); setRegionId(""); setCityValue(""); setCitySearch(""); }} required>{(countries.data ?? []).map((item) => <option value={item.code} key={item.code}>{item.flag ?? "🌐"} {item.name}</option>)}</select></label>
      <label className="field-label">State / province / region<select value={selectedRegion} onChange={(event) => { setRegionId(event.target.value); setCityValue(""); setCitySearch(""); }} required disabled={regions.isLoading || !regions.data?.length}><option value="">{regions.isLoading ? "Loading regions…" : "Choose a region"}</option>{(regions.data ?? []).map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <div className="field-label location-search-field"><label htmlFor="profile-city">City</label><span className="location-search-input"><MapPin size={16} /><input id="profile-city" value={citySearch} onChange={(event) => { setCitySearch(event.target.value); setCityValue(""); }} placeholder={selectedRegion ? "Type at least 2 letters" : "Choose a region first"} autoComplete="off" disabled={!selectedRegion} aria-autocomplete="list" aria-controls="profile-city-options" /></span>{citySearch !== cityValue && citySearch.length >= 2 && <div id="profile-city-options" className="location-suggestions" role="listbox">{cityOptions.isLoading ? <span>Searching cities…</span> : cityOptions.data?.length ? cityOptions.data.map((item) => <button key={item.id} type="button" role="option" aria-selected={cityValue === item.name} onClick={() => { setCityValue(item.name); setCitySearch(item.name); }}>{item.name}<Check size={14} /></button>) : <span>No city matches that search.</span>}</div>}{cityValue && <span className="location-selection"><Check size={14} /> Selected: {cityValue}</span>}</div>
      <label className="field-label">Preferred language<select value={language} onChange={(event) => setLanguage(event.target.value)}><option value="en">English</option><option value="ur">Urdu</option></select></label>
    </div>
    <fieldset className="profile-avatar-fieldset"><legend>Profile image / icon</legend><p>Choose the icon shown beside your name in the customer workspace.</p><div className="profile-avatar-options">{avatarChoices.map((choice) => <button key={choice.id} type="button" className={`profile-avatar-choice ${avatarStyle === choice.id ? "selected" : ""}`} aria-label={`${choice.label} profile icon`} aria-pressed={avatarStyle === choice.id} onClick={() => setAvatarStyle(choice.id)}><ProfileAvatar style={choice.id} initials={initials} /><span>{choice.label}</span>{avatarStyle === choice.id && <Check size={14} />}</button>)}</div></fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}{notice && <p className="form-success" role="status">{notice}</p>}
    <div className="profile-form-actions"><p><MapPin size={15} /> Selected location: {[country?.name, selectedRegionName, cityValue].filter(Boolean).join(" · ") || "Choose your country, region and city"}</p><button className="button button-dark" type="submit" disabled={pending || countries.isLoading || regions.isLoading || cityOptions.isLoading}><Save size={16} />{pending ? "Saving…" : "Save profile"}<ChevronDown size={14} className="save-chevron" /></button></div>
  </form>;
}
