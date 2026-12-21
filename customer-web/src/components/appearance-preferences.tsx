"use client";

import { useEffect, useState } from "react";
import { Check, MonitorCog, RotateCcw, Sparkles } from "lucide-react";

export type ThemeId = "teal" | "emerald" | "forest" | "mint" | "sky" | "ocean" | "blue" | "cobalt" | "indigo" | "violet" | "plum" | "rose" | "coral" | "ember" | "amber" | "gold";
export type Preferences = { accent: ThemeId; mode: "system" | "light" | "dark"; density: "comfortable" | "compact"; text: "standard" | "large"; reduceMotion: boolean };
const defaults: Preferences = { accent: "teal", mode: "system", density: "comfortable", text: "standard", reduceMotion: false };
export const colorThemes: { id: ThemeId; label: string; color: string }[] = [
  { id: "teal", label: "AVENTRA teal", color: "#167c78" }, { id: "emerald", label: "Emerald", color: "#087d55" },
  { id: "forest", label: "Forest", color: "#276443" }, { id: "mint", label: "Mint", color: "#168d82" },
  { id: "sky", label: "Sky", color: "#267d9d" }, { id: "ocean", label: "Ocean", color: "#176890" },
  { id: "blue", label: "Blue", color: "#356acb" }, { id: "cobalt", label: "Cobalt", color: "#3153a5" },
  { id: "indigo", label: "Indigo", color: "#5053a7" }, { id: "violet", label: "Violet", color: "#7657bd" },
  { id: "plum", label: "Plum", color: "#853c78" }, { id: "rose", label: "Rose", color: "#b23f68" },
  { id: "coral", label: "Coral", color: "#b94e45" }, { id: "ember", label: "Ember", color: "#a84a28" },
  { id: "amber", label: "Amber", color: "#a16b0a" }, { id: "gold", label: "AVENTRA gold", color: "#96711d" },
];

export function applyAppearance(preferences: Preferences) {
  const root = document.documentElement;
  root.dataset.aventraAccent = preferences.accent;
  root.dataset.aventraMode = preferences.mode;
  root.dataset.aventraEffectiveMode = preferences.mode === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : preferences.mode;
  root.dataset.aventraDensity = preferences.density;
  root.dataset.aventraText = preferences.text;
  root.dataset.aventraReduceMotion = String(preferences.reduceMotion);
  root.style.setProperty("--teal", colorThemes.find((item) => item.id === preferences.accent)?.color ?? colorThemes[0].color);
}

export function readPreferences(): Preferences {
  try {
    const raw = localStorage.getItem("aventra-customer-appearance");
    if (!raw) return defaults;
    const saved = JSON.parse(raw) as Partial<Preferences>;
    const accent = colorThemes.some((item) => item.id === saved.accent) ? saved.accent! : defaults.accent;
    const mode = ["system", "light", "dark"].includes(String(saved.mode)) ? saved.mode! : defaults.mode;
    return { ...defaults, ...saved, accent, mode };
  } catch { return defaults; }
}

export function AppearancePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const saved = readPreferences();
    applyAppearance(saved);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate preferences stored by this browser
    setPreferences(saved);
    setReady(true);
  }, []);
  useEffect(() => { if (ready) applyAppearance(preferences); }, [preferences, ready]);
  function update(next: Preferences) {
    setPreferences(next);
    try { localStorage.setItem("aventra-customer-appearance", JSON.stringify(next)); } catch { /* Keep changes for this visit. */ }
  }

  return <section className="panel settings-panel appearance-panel"><div className="panel-heading"><div><p className="eyebrow">PERSONALIZE</p><h2>Appearance</h2></div><span className="subtle-icon"><Sparkles size={19} /></span></div><p className="appearance-intro">Choose a colour and display mode. System follows your device setting; your choices are saved in this browser.</p>
    <fieldset className="appearance-fieldset"><legend>Colour theme · 16 options</legend><div className="theme-grid">{colorThemes.map((item) => <button key={item.id} type="button" className={`theme-option ${preferences.accent === item.id ? "selected" : ""}`} aria-label={`${item.label} colour theme`} aria-pressed={preferences.accent === item.id} onClick={() => update({ ...preferences, accent: item.id })}><span className="accent-swatch" style={{ backgroundColor: item.color }}>{preferences.accent === item.id && <Check size={15} />}</span><span>{item.label}</span></button>)}</div></fieldset>
    <fieldset className="appearance-fieldset"><legend><MonitorCog size={15} /> Display mode</legend><div className="segmented-options">{(["system", "light", "dark"] as const).map((mode) => <button key={mode} type="button" aria-pressed={preferences.mode === mode} onClick={() => update({ ...preferences, mode })}>{mode === "system" ? "System" : mode === "light" ? "Light" : "Dark"}</button>)}</div></fieldset>
    <div className="appearance-controls"><fieldset className="appearance-fieldset"><legend>Layout density</legend><div className="segmented-options"><button type="button" aria-pressed={preferences.density === "comfortable"} onClick={() => update({ ...preferences, density: "comfortable" })}>Comfortable</button><button type="button" aria-pressed={preferences.density === "compact"} onClick={() => update({ ...preferences, density: "compact" })}>Compact</button></div></fieldset><fieldset className="appearance-fieldset"><legend>Text size</legend><div className="segmented-options"><button type="button" aria-pressed={preferences.text === "standard"} onClick={() => update({ ...preferences, text: "standard" })}>Standard</button><button type="button" aria-pressed={preferences.text === "large"} onClick={() => update({ ...preferences, text: "large" })}>Large</button></div></fieldset></div>
    <label className="motion-setting"><span><strong>Reduce motion</strong><small>Limit animated transitions and scrolling effects.</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={(event) => update({ ...preferences, reduceMotion: event.target.checked })} /></label><button type="button" className="appearance-reset" onClick={() => update(defaults)}><RotateCcw size={15} /> Reset appearance</button>
  </section>;
}
