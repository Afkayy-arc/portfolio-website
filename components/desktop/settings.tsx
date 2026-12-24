"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { phaseNow, type Phase } from "@/lib/time";
import { skies, type Sky } from "@/lib/weather";
import { useDesktop } from "./store";
import { places, type PlaceName } from "./Wallpaper";

const saved = (key: string) => { try { return localStorage.getItem(`ma-${key}`); } catch { return null; } };
const save = (key: string, value: string) => { try { localStorage.setItem(`ma-${key}`, value); } catch { /* storage blocked: the choice lasts for this visit */ } };
const after = <T,>(list: readonly T[], value: T) => list[(list.indexOf(value) + 1) % list.length];
const phases = ["day", "dusk", "night"] as const;
const skyChoices = ["live", "clear", "rain", "fog", "snow"] as const;

// Wallpaper, time of day, weather and sound. Only ever rendered in the browser, so storage can be read up front.
function useSettingsStore() {
  const { sound, setSound, blip } = useDesktop();
  const [phase, setPhase] = useState<Phase>(phaseNow);
  const [place, setPlace] = useState<PlaceName>(() => { const p = saved("place"); return p && p in places ? (p as PlaceName) : "Margalla"; });
  const [choice, setChoice] = useState<(typeof skyChoices)[number]>("live");
  const [live, setLive] = useState<{ temp: number; sky: Sky } | null>(null);

  useEffect(() => { document.documentElement.dataset.t = phase; }, [phase]);
  useEffect(() => { setSound(saved("sound") === "on"); }, [setSound]);
  useEffect(() => {
    const load = () => fetch("/api/status").then((r) => (r.ok ? r.json() : null)).then((w) => w && setLive(w)).catch(() => {});
    load();
    const timer = setInterval(load, 1_800_000);
    return () => clearInterval(timer);
  }, []);

  return useMemo(() => ({
    phase, place, sound,
    sky: choice === "live" ? live?.sky ?? "clear" : choice,
    skyLabel: choice === "live" ? "Live" : skies[choice],
    reading: live && `${live.temp}° ${skies[live.sky]}`,
    nextPhase: () => { const p = after(phases, phase); setPhase(p); return p; },
    nextPlace: () => { const p = after(Object.keys(places) as PlaceName[], place); setPlace(p); save("place", p); },
    nextSky: () => setChoice(after(skyChoices, choice)),
    toggleSound: () => { setSound(!sound); save("sound", sound ? "off" : "on"); if (!sound) blip("note"); },
  }), [phase, place, sound, choice, live, setSound, blip]);
}

const Context = createContext<ReturnType<typeof useSettingsStore> | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  return <Context.Provider value={useSettingsStore()}>{children}</Context.Provider>;
}

export function useSettings() {
  const store = useContext(Context);
  if (!store) throw new Error("useSettings must be used inside SettingsProvider");
  return store;
}
