"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw, Sparkles } from "lucide-react";

type Accent = "teal" | "blue" | "violet";
type Preferences = { accent: Accent; density: "comfortable" | "compact"; text: "standard" | "large"; reduceMotion: boolean };
const defaults: Preferences = { accent: "teal", density: "comfortable", text: "standard", reduceMotion: false };
const accents: { id: Accent; label: string; color: string }[] = [
  { id: "teal", label: "AVENTRA teal", color: "#167c78" },
  { id: "blue", label: "Ocean blue", color: "#356acb" },
  { id: "violet", label: "Soft violet", color: "#7657bd" },
];

function apply(p: Preferences) {
  const root = document.documentElement;
  root.dataset.aventraAccent = p.accent;
  root.dataset.aventraDensity = p.density;
  root.dataset.aventraText = p.text;
  root.dataset.aventraReduceMotion = String(p.reduceMotion);
}

export function AppearancePreferences() {
  const [value, setValue] = useState(defaults);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { const saved = localStorage.getItem("aventra-admin-appearance"); if (saved) setValue({ ...defaults, ...JSON.parse(saved) as Partial<Preferences> }); } catch { /* Keep defaults when storage is unavailable. */ }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (ready) apply(value); }, [value, ready]);
  function update(next: Preferences) { setValue(next); try { localStorage.setItem("aventra-admin-appearance", JSON.stringify(next)); } catch { /* Applies for this visit. */ } }
  return <section className="panel appearance-panel"><div className="panel-heading"><div><p className="eyebrow">WORKSPACE DISPLAY</p><h2>Appearance</h2></div><span className="nav-icon"><Sparkles size={17} /></span></div><p className="muted appearance-intro">Tune the admin workspace for your screen and reading preference. Saved in this browser.</p>
    <fieldset className="appearance-fieldset"><legend>Accent color</legend><div className="accent-options">{accents.map((a) => <button type="button" key={a.id} className={`accent-option ${value.accent === a.id ? "selected" : ""}`} aria-pressed={value.accent === a.id} onClick={() => update({ ...value, accent: a.id })}><span className="accent-swatch" style={{ background: a.color }}>{value.accent === a.id && <Check size={15} />}</span><strong>{a.label}</strong></button>)}</div></fieldset>
    <div className="appearance-controls"><fieldset className="appearance-fieldset"><legend>Layout density</legend><div className="segmented-options"><button type="button" aria-pressed={value.density === "comfortable"} onClick={() => update({ ...value, density: "comfortable" })}>Comfortable</button><button type="button" aria-pressed={value.density === "compact"} onClick={() => update({ ...value, density: "compact" })}>Compact</button></div></fieldset><fieldset className="appearance-fieldset"><legend>Text size</legend><div className="segmented-options"><button type="button" aria-pressed={value.text === "standard"} onClick={() => update({ ...value, text: "standard" })}>Standard</button><button type="button" aria-pressed={value.text === "large"} onClick={() => update({ ...value, text: "large" })}>Large</button></div></fieldset></div>
    <label className="motion-setting"><span><strong>Reduce motion</strong><small>Limit transitions and scrolling effects.</small></span><input type="checkbox" checked={value.reduceMotion} onChange={(e) => update({ ...value, reduceMotion: e.target.checked })} /></label><button type="button" className="appearance-reset" onClick={() => update(defaults)}><RotateCcw size={15} /> Reset appearance</button>
  </section>;
}
