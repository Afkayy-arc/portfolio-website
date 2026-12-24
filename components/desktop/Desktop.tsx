"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { appIds, appLabels } from "@/constants/data";
import Chat from "./Chat";
import ContextMenu from "./ContextMenu";
import { AppIcon } from "./icons";
import { SettingsProvider, useSettings } from "./settings";
import { DesktopProvider, isPhone, useDesktop, type Snap } from "./store";
import Taskbar from "./Taskbar";
import Toasts from "./Toasts";
import Wallpaper from "./Wallpaper";
import Window from "./Window";

const FIRST_CALL_MS = 6000;

function Screen() {
  const { wins, open, focusRequest, bookings, notify, summary } = useDesktop();
  const { phase, sky, place } = useSettings();
  const [zone, setZone] = useState<Snap>();
  const icons = useRef<HTMLUListElement>(null);

  // Talkvane rings once, unless the visitor has already found it or is reading the summary.
  const skipCall = useRef(false);
  useEffect(() => { skipCall.current = summary || wins.some((w) => w.id === "talkvane"); }, [summary, wins]);
  useEffect(() => {
    if (!isPhone()) open("about");
    const t = setTimeout(() => {
      if (!skipCall.current) notify({ icon: "talkvane", title: "Talkvane is calling", body: "Want to hear how I answer a clinic’s phone?", call: true, actions: [{ label: "Answer", open: "talkvane" }] });
    }, FIRST_CALL_MS);
    return () => clearTimeout(t);
  }, [open, notify]);

  // With the last window gone, focus goes back to the desktop.
  useEffect(() => { if (focusRequest.n && !focusRequest.id) icons.current?.querySelector("button")?.focus({ preventScroll: true }); }, [focusRequest]);

  const shown = bookings.tickly ? [...appIds, "ticket" as const] : appIds;
  return (
    <>
      <Wallpaper phase={phase} sky={sky} place={place} />
      <main inert={summary}>
        <ul id="icons" ref={icons} aria-label="Apps">
          {shown.map((id) => <li key={id}><button type="button" className="ic" data-app={id} onClick={() => open(id)}><AppIcon id={id} />{appLabels[id]}</button></li>)}
        </ul>
        {zone && <div id="snap" style={zone === "max" ? { inset: "6px 6px 56px" } : { top: 6, bottom: 56, width: "calc(50% - 9px)", [zone === "l" ? "left" : "right"]: 6 }} />}
        {wins.map((w) => <Window key={w.id} win={w} preview={setZone} />)}
      </main>
      <Chat inert={summary} />
      <Toasts inert={summary} />
      <ContextMenu />
      <Taskbar inert={summary} />
    </>
  );
}

function SummaryPage({ children }: { children: React.ReactNode }) {
  const { summary, setSummary } = useDesktop();
  const button = useRef<HTMLButtonElement>(null);
  const back = useRef<Element | null>(null);
  useEffect(() => {
    if (!summary) return;
    back.current = document.activeElement;
    button.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setSummary(false); };
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("keydown", esc);
      // After React has made the desktop interactive again.
      setTimeout(() => (back.current?.isConnected && back.current !== document.body ? (back.current as HTMLElement) : document.getElementById("sm"))?.focus());
    };
  }, [summary, setSummary]);
  return (
    <article id="sum" aria-label="Summary" hidden={!summary}>
      <div>
        <button ref={button} type="button" className="b o bk" onClick={() => setSummary(false)}>Back to the desktop</button>
        {children}
      </div>
    </article>
  );
}

const never = () => () => {};

export default function Desktop({ summary }: { summary: React.ReactNode }) {
  // Window positions, the time in Islamabad and saved choices only exist in the browser.
  const ready = useSyncExternalStore(never, () => true, () => false);
  return (
    <DesktopProvider>
      <div className="desktop">
        {ready && <SettingsProvider><Screen /></SettingsProvider>}
        <SummaryPage>{summary}</SummaryPage>
      </div>
    </DesktopProvider>
  );
}
