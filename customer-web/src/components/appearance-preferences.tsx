"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw, Sparkles } from "lucide-react";

type Accent = "teal" | "blue" | "violet";
type Preferences = { accent: Accent; density: "comfortable" | "compact"; text: "standard" | "large"; reduceMotion: boolean };
const defaults: Preferences = { accent: "teal", density: "comfortable", text: "standard", reduceMotion: false };
const accents: { id: Accent; label: string; color: string; detail: string }[] = [
  { id: "teal", label: "AVENTRA teal", color: "#167c78", detail: "Brand default" },
  { id: "blue", label: "Ocean blue", color: "#356acb", detail: "Cool and focused" },
  { id: "violet", label: "Soft violet", color: "#7657bd", detail: "A warmer accent" },
];

function apply(preferences: Preferences) {
  const root = document.documentElement;
  root.dataset.aventraAccent = preferences.accent;
  root.dataset.aventraDensity = preferences.density;
  root.dataset.aventraText = preferences.text;
  root.dataset.aventraReduceMotion = String(preferences.reduceMotion);
}

export function AppearancePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("aventra-customer-appearance");
        if (saved) setPreferences({ ...defaults, ...JSON.parse(saved) as Partial<Preferences> });
      } catch { /* Keep accessible defaults if local storage is unavailable. */ }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (ready) apply(preferences); }, [preferences, ready]);
  function update(next: Preferences) {
    setPreferences(next);
    try { localStorage.setItem("aventra-customer-appearance", JSON.stringify(next)); } catch { /* Preferences still apply for this visit. */ }
  }

  return <section className="panel settings-panel appearance-panel"><div className="panel-heading"><div><p className="eyebrow">PERSONALIZE</p><h2>Appearance</h2></div><span className="subtle-icon"><Sparkles size={19} /></span></div><p className="appearance-intro">Adjust the interface for easier reading. These preferences stay in this browser.</p>
    <fieldset className="appearance-fieldset"><legend>Accent color</legend><div className="accent-options">{accents.map((item) => <button key={item.id} type="button" className={`accent-option ${preferences.accent === item.id ? "selected" : ""}`} aria-pressed={preferences.accent === item.id} onClick={() => update({ ...preferences, accent: item.id })}><span className="accent-swatch" style={{ backgroundColor: item.color }}>{preferences.accent === item.id && <Check size={15} />}</span><span><strong>{item.label}</strong><small>{item.detail}</small></span></button>)}</div></fieldset>
    <div className="appearance-controls"><fieldset className="appearance-fieldset"><legend>Layout density</legend><div className="segmented-options"><button type="button" aria-pressed={preferences.density === "comfortable"} onClick={() => update({ ...preferences, density: "comfortable" })}>Comfortable</button><button type="button" aria-pressed={preferences.density === "compact"} onClick={() => update({ ...preferences, density: "compact" })}>Compact</button></div></fieldset><fieldset className="appearance-fieldset"><legend>Text size</legend><div className="segmented-options"><button type="button" aria-pressed={preferences.text === "standard"} onClick={() => update({ ...preferences, text: "standard" })}>Standard</button><button type="button" aria-pressed={preferences.text === "large"} onClick={() => update({ ...preferences, text: "large" })}>Large</button></div></fieldset></div>
    <label className="motion-setting"><span><strong>Reduce motion</strong><small>Limit animated transitions and scrolling effects.</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={(event) => update({ ...preferences, reduceMotion: event.target.checked })} /></label><button type="button" className="appearance-reset" onClick={() => update(defaults)}><RotateCcw size={15} /> Reset appearance</button>
  </section>;
}
