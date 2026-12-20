"use client";

import { useEffect, useState } from "react";
import type { Country, State, City } from "@tansuasici/country-state-city";

type Values = { country: string; province: string; city: string };

export function AccountLocationFields({ value, onChange }: { value: Values; onChange: (value: Values) => void }) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [loadedStateKey, setLoadedStateKey] = useState("");
  const loadingCities = Boolean(value.province && states.find((item) => item.name === value.province) && loadedStateKey !== `${value.country}:${states.find((item) => item.name === value.province)?.id}`);

  useEffect(() => {
    import("@tansuasici/country-state-city").then(({ CountryStateCity }) => {
      setCountries(CountryStateCity.getAllCountries() as Country[]);
      setLoadingCountries(false);
    }).catch(() => setLoadingCountries(false));
  }, []);

  useEffect(() => {
    if (!value.country) return;
    import("@tansuasici/country-state-city").then(({ CountryStateCity }) => {
      setStates(CountryStateCity.getStatesByCountryCode(value.country) as State[]);
    });
  }, [value.country]);

  useEffect(() => {
    const state = states.find((item) => item.name === value.province);
    if (!state) return;
    let active = true;
    import("@tansuasici/country-state-city").then(({ CountryStateCity }) => CountryStateCity.getCitiesByStateId(state.id))
      .then((result) => { if (active) { setCities(result as City[]); setLoadedStateKey(`${value.country}:${state.id}`); } })
      .catch(() => { if (active) { setCities([]); setLoadedStateKey(`${value.country}:${state.id}`); } });
    return () => { active = false; };
  }, [states, value.country, value.province]);

  return <>
    <label className="field">Country
      <select value={value.country} disabled={loadingCountries} onChange={(event) => onChange({ country: event.target.value, province: "", city: "" })}>
        <option value="">{loadingCountries ? "Loading countries…" : "Select a country"}</option>
        {countries.map((country) => <option value={country.iso2} key={country.iso2}>{country.emoji} {country.name}</option>)}
      </select>
    </label>
    <label className="field">Province / state
      <select value={value.province} disabled={!value.country || !states.length} onChange={(event) => onChange({ ...value, province: event.target.value, city: "" })}>
        <option value="">{!value.country ? "Select country first" : states.length ? "Select province / state" : "No states listed"}</option>
        {states.map((state) => <option value={state.name} key={state.id}>{state.name}</option>)}
      </select>
    </label>
    <label className="field">City
      <select value={value.city} disabled={!value.province || !cities.length || loadingCities} onChange={(event) => onChange({ ...value, city: event.target.value })}>
        <option value="">{!value.province ? "Select province / state first" : loadingCities ? "Loading cities…" : cities.length ? "Select a city" : "No cities listed"}</option>
        {cities.map((city) => <option value={city.name} key={city.id}>{city.name}</option>)}
      </select>
    </label>
  </>;
}
