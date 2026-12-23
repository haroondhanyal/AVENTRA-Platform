"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, Compass, Globe2, MapPin, Search, SlidersHorizontal, UsersRound } from "lucide-react";
import { FormEvent, useState } from "react";
import { PublicLayout } from "@/components/public-layout";
import { CommitteeCard } from "@/components/committee-card";
import { EmptyState } from "@/components/empty-state";
import { api } from "@/lib/api";
import type { Committee, Country, LocationOption, PageResult } from "@/lib/types";

export default function CommitteeDiscoveryPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [frequency, setFrequency] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [regionId, setRegionId] = useState("");
  const [citySelected, setCitySelected] = useState(false);
  const [page, setPage] = useState(1);
  const countriesQuery = useQuery({ queryKey: ["countries"], queryFn: () => api<Country[]>("countries") });
  const countries = countriesQuery.data ?? [];
  const regions = useQuery({ queryKey: ["locations", countryCode], queryFn: () => api<LocationOption[]>(`locations?parent_id=${encodeURIComponent(countryCode)}`), enabled: Boolean(countryCode) });
  const cities = useQuery({ queryKey: ["locations", regionId, location], queryFn: () => api<LocationOption[]>(`locations?parent_id=${encodeURIComponent(regionId)}&query=${encodeURIComponent(location)}&limit=40`), enabled: Boolean(regionId) && location.trim().length >= 2 });
  const [filters, setFilters] = useState({ search: "", location: "", frequency: "", countryCode: "", region: "" });
  const query = useQuery({
    queryKey: ["committees", filters, page],
    queryFn: () => {
      const params = new URLSearchParams();
      if (filters.search) params.set("query", filters.search);
      if (filters.location) params.set("location", filters.location);
      if (filters.frequency) params.set("frequency", filters.frequency);
      if (filters.countryCode) params.set("country_code", filters.countryCode);
      if (filters.region) params.set("region", filters.region);
      params.set("page", String(page));
      params.set("page_size", "12");
      return api<PageResult<Committee>>(`committees?${params.toString()}`);
    },
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (location.trim() && !citySelected) return;
    setPage(1);
    setFilters({ search: search.trim(), location: location.trim(), frequency, countryCode, region: regions.data?.find((item) => item.id === regionId)?.name ?? "" });
  }

  return <PublicLayout><section className="discovery-hero"><div className="container"><p className="eyebrow">FIND YOUR COMMUNITY</p><h1>Explore committees<br /><em>with clarity.</em></h1><p>Compare schedules, locations and contribution details before you send a request.</p><form className="search-panel" onSubmit={submit}><label><Search size={18} /><span><small>KEYWORD</small><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Committee name" /></span></label><label><Globe2 size={18} /><span><small>COUNTRY</small><select value={countryCode} onChange={(event) => { setCountryCode(event.target.value); setRegionId(""); setLocation(""); setCitySelected(false); }}><option value="">All countries</option>{countries.map((country) => <option key={country.code} value={country.code}>{country.flag} {country.name}</option>)}</select></span></label><label><MapPin size={18} /><span><small>STATE / REGION</small><select value={regionId} onChange={(event) => { setRegionId(event.target.value); setLocation(""); setCitySelected(false); }} disabled={!countryCode || regions.isLoading}><option value="">{countryCode ? "Choose region" : "Choose country first"}</option>{(regions.data ?? []).map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}</select></span></label><div className="committee-city-field"><label><Compass size={18} /><span><small>CITY</small><input value={location} onChange={(event) => { setLocation(event.target.value); setCitySelected(false); }} placeholder={regionId ? "Type city name" : "Choose region first"} disabled={!regionId} autoComplete="off" /></span></label>{location.length >= 2 && !citySelected && <div className="location-suggestions">{cities.isLoading ? <span>Searching cities…</span> : cities.data?.length ? cities.data.map((city) => <button key={city.id} type="button" onClick={() => { setCitySelected(true); setLocation(city.name); }}>{city.name}<Check size={14} /></button>) : <span>No city matches that search.</span>}</div>}{citySelected && <span className="location-selection"><Check size={14} /> {location}</span>}</div><label className="frequency-field"><SlidersHorizontal size={18} /><span><small>FREQUENCY</small><select value={frequency} onChange={(event) => setFrequency(event.target.value)}><option value="">Any schedule</option><option value="Monthly">Monthly</option><option value="Weekly">Weekly</option><option value="Bi-weekly">Bi-weekly</option></select></span></label><button className="button button-dark" type="submit" disabled={Boolean(location.trim() && !citySelected)}>Search <ArrowRight size={16} /></button></form><div className="search-helper">Only published committees are shown. Review each committee’s rules before applying.</div></div></section><section className="section discovery-results"><div className="container"><div className="results-heading"><div><p className="eyebrow">AVAILABLE COMMUNITIES</p><h2>{query.data?.total ?? "—"} committees found</h2></div><span className="results-country">{countryCode ? `${countries.find((item) => item.code === countryCode)?.flag ?? ""} ${countries.find((item) => item.code === countryCode)?.name ?? countryCode}` : "🌐 All countries"}</span></div>{query.isLoading ? <div className="loading-grid"><span className="loading-orb" />Finding committees…</div> : query.isError ? <EmptyState icon={<Compass size={24} />} title="We couldn’t load committees" message="Check your connection and try again. The AVENTRA API must be running to show current listings." action={<button className="button button-dark" onClick={() => query.refetch()}>Try again</button>} /> : query.data?.items.length ? <><div className="committee-grid">{query.data.items.map((committee) => <CommitteeCard key={committee.id} committee={committee} />)}</div>{query.data.total > query.data.page_size && <nav className="results-pagination" aria-label="Committee result pages"><button className="button button-outline" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}><ArrowLeft size={16} /> Previous</button><span>Page {query.data.page} of {Math.ceil(query.data.total / query.data.page_size)}</span><button className="button button-outline" disabled={page >= Math.ceil(query.data.total / query.data.page_size)} onClick={() => setPage((current) => current + 1)}>Next <ArrowRight size={16} /></button></nav>}</> : <EmptyState icon={<Compass size={24} />} title="No committees are listed yet" message="There are no published committees matching these filters right now. Check back as organizers add their communities." action={<button className="button button-outline" onClick={() => { setSearch(""); setLocation(""); setCitySelected(false); setRegionId(""); setFrequency(""); setCountryCode(""); setPage(1); setFilters({ search: "", location: "", frequency: "", countryCode: "", region: "" }); }}>Clear filters</button>} />}</div></section><section className="organizer-callout"><div className="container organizer-callout-inner"><div><span className="callout-mark"><UsersRound size={20} /></span><div><p className="eyebrow">KNOW AN ORGANIZER?</p><h2>Good communities start with people.</h2><p>Learn how organizers can bring their communities online.</p></div></div><Link href="/organizers" className="text-link">For organizers <ArrowRight size={16} /></Link></div></section></PublicLayout>;
}
