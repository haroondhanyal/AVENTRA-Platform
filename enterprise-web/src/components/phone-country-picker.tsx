"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js";

const displayNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries().map((code) => ({
  code,
  name: displayNames.of(code) ?? code,
  dialCode: getCountryCallingCode(code),
  flag: String.fromCodePoint(...code.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0))),
})).sort((a, b) => a.name.localeCompare(b.name));

export function PhoneCountryPicker({ value, onChange }: { value: CountryCode; onChange: (value: CountryCode) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const selected = countries.find((country) => country.code === value) ?? countries.find((country) => country.code === "PK")!;
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase().replace(/^\+/, "");
    if (!query) return countries;
    return countries.filter((country) => `${country.name} ${country.code} ${country.dialCode}`.toLowerCase().includes(query));
  }, [search]);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return <div className="phone-country-picker" ref={root}>
    <button className="phone-country-trigger" type="button" aria-label={`Country: ${selected.name}, +${selected.dialCode}`} aria-haspopup="listbox" aria-expanded={open} onClick={() => { setOpen(!open); setSearch(""); }}>
      <span aria-hidden="true">{selected.flag}</span><b>+{selected.dialCode}</b><ChevronDown size={14}/>
    </button>
    {open && <div className="phone-country-menu">
      <label className="phone-country-search"><Search size={15}/><input autoFocus aria-label="Search countries" placeholder="Search country or code" value={search} onChange={(event) => setSearch(event.target.value)}/></label>
      <div className="phone-country-options" role="listbox" aria-label="Country and dialing code">
        {filtered.map((country) => <button type="button" role="option" aria-selected={value === country.code} className="phone-country-option" key={country.code} onClick={() => { onChange(country.code as CountryCode); setOpen(false); }}>
          <span className="phone-country-flag" aria-hidden="true">{country.flag}</span><span className="phone-country-name">{country.name}</span><span className="phone-country-code">+{country.dialCode}</span>
        </button>)}
        {!filtered.length && <p className="phone-country-empty">No matching country.</p>}
      </div>
    </div>}
  </div>;
}
