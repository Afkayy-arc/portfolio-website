"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { AppId } from "@/constants/data";
import { play } from "@/lib/sound";
import { dayName } from "@/lib/time";
import { appSizes } from "./sizes";

export type Snap = "l" | "r" | "max";
export type Win = { id: AppId; x: number; y: number; w: number; h: number; z: number; min?: boolean; snap?: Snap };
export type Booking = { day: number; time: string; title: string; seats?: string[] };
export type Toast = { key: number; icon: AppId; title: string; body: string; call?: boolean; actions: { label: string; open: AppId }[] };

export const isPhone = () => window.innerWidth <= 700;

const topOf = (wins: Win[]) => wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id ?? null;

function useDesktopStore() {
  const [wins, setWins] = useState<Win[]>([]);
  // Asks a window (or the desktop, when id is null) to take keyboard focus.
  const [focusRequest, setFocusRequest] = useState<{ id: AppId | null; n: number }>({ id: null, n: 0 });
  const [bookings, setBookings] = useState<Partial<Record<AppId, Booking>>>({});
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [summary, setSummary] = useState(false);
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState<{ open: boolean; question?: string }>({ open: false });
  const [sound, setSoundState] = useState(false);
  const soundOn = useRef(false);
  const count = useRef(10);

  const blip = useCallback((name: Parameters<typeof play>[0]) => { if (soundOn.current) play(name); }, []);
  const setSound = useCallback((on: boolean) => { soundOn.current = on; setSoundState(on); }, []);
  const requestFocus = useCallback((id: AppId | null) => setFocusRequest((f) => ({ id, n: f.n + 1 })), []);

  const focus = useCallback((id: AppId) => setWins((all) => (topOf(all) === id ? all : all.map((w) => (w.id === id ? { ...w, z: ++count.current } : w)))), []);

  const open = useCallback((id: AppId) => {
    setMenu(false);
    if (isPhone()) setChat({ open: false });
    const z = ++count.current;
    setWins((all) => {
      if (all.some((w) => w.id === id)) return all.map((w) => (w.id === id ? { ...w, z, min: false } : w));
      const [w0, h0] = appSizes[id];
      const w = Math.min(w0, innerWidth - 24), h = Math.min(h0, innerHeight - 74), step = (z % 5) * 30;
      const x = Math.max(12, Math.min(innerWidth - w - 12, (innerWidth - w) / 2 + step - 60));
      const y = Math.max(8, Math.min(innerHeight - h - 60, (innerHeight - 50 - h) / 2 + step - 70));
      return [...all, { id, x, y, w, h, z }];
    });
    requestFocus(id);
    blip("open");
  }, [blip, requestFocus]);

  const leave = useCallback((next: Win[]) => { setWins(next); requestFocus(topOf(next)); }, [requestFocus]);
  const close = useCallback((id: AppId) => { blip("close"); leave(wins.filter((w) => w.id !== id)); }, [blip, leave, wins]);
  const minimise = useCallback((id: AppId) => leave(wins.map((w) => (w.id === id ? { ...w, min: true } : w))), [leave, wins]);
  const minimiseAll = useCallback(() => leave(wins.map((w) => ({ ...w, min: true }))), [leave, wins]);
  const place = useCallback((id: AppId, change: Partial<Win>) => setWins((all) => all.map((w) => (w.id === id ? { ...w, ...change } : w))), []);
  const sideBySide = useCallback(() => {
    const [a, b] = wins.filter((w) => !w.min).sort((p, q) => q.z - p.z);
    if (b) place(b.id, { snap: "l" });
    if (a) place(a.id, { snap: b ? "r" : "l" });
  }, [wins, place]);

  const notify = useCallback((t: Omit<Toast, "key">) => {
    setToasts((all) => [...all, { ...t, key: ++count.current }].slice(-3));
    blip(t.call ? "ring" : "note");
  }, [blip]);
  const dismiss = useCallback((key: number) => setToasts((all) => all.filter((t) => t.key !== key)), []);

  // Every demo books through here, which is what makes the apps feel connected.
  const book = useCallback((from: AppId, b: Booking) => {
    setBookings((all) => ({ ...all, [from]: b }));
    const ticket = from === "tickly";
    notify({
      icon: ticket ? "ticket" : "calendar",
      title: ticket ? "Your ticket is on the desktop" : "Added to your calendar",
      body: `${b.title}. ${dayName(b.day)}, ${b.time}`,
      actions: ticket ? [{ label: "Show ticket", open: "ticket" }, { label: "Calendar", open: "calendar" }] : [{ label: "Open calendar", open: "calendar" }],
    });
  }, [notify]);

  const active = topOf(wins);
  return useMemo(
    () => ({ wins, active, focusRequest, open, close, minimise, minimiseAll, focus, place, sideBySide, bookings, book, toasts, notify, dismiss, summary, setSummary, menu, setMenu, chat, setChat, sound, setSound, blip }),
    [wins, active, focusRequest, open, close, minimise, minimiseAll, focus, place, sideBySide, bookings, book, toasts, notify, dismiss, summary, menu, chat, sound, setSound, blip]
  );
}

const Context = createContext<ReturnType<typeof useDesktopStore> | null>(null);

export function DesktopProvider({ children }: { children: React.ReactNode }) {
  return <Context.Provider value={useDesktopStore()}>{children}</Context.Provider>;
}

export function useDesktop() {
  const store = useContext(Context);
  if (!store) throw new Error("useDesktop must be used inside DesktopProvider");
  return store;
}
