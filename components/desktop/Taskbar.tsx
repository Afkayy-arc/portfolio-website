"use client";

import { useEffect, useRef, useState } from "react";
import { appIds, appLabels, type AppId } from "@/constants/data";
import { answer } from "@/lib/answers";
import { clock } from "@/lib/time";
import { AppIcon } from "./icons";
import { useSettings } from "./settings";
import { useDesktop } from "./store";

function StartMenu() {
  const { open, setChat, setMenu } = useDesktop();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);

  const q = query.trim().toLowerCase();
  const matches = appIds.filter((id) => appLabels[id].toLowerCase().includes(q));
  const found = q.length > 2 ? answer(q) : null;
  const askInstead = q.length > 2 && !found && !matches.length;
  const ask = () => { setMenu(false); setChat({ open: true, question: query.trim() }); };

  return (
    <div id="menu" onKeyDown={(e) => e.key === "Escape" && setMenu(false)}>
      <form onSubmit={(e) => { e.preventDefault(); if (found) open(found.app); else if (askInstead) ask(); else if (matches[0]) open(matches[0]); }}>
        <label htmlFor="q" className="vh">Search apps or ask a question</label>
        <input id="q" ref={input} type="search" autoComplete="off" maxLength={300} placeholder="Search, or ask “have you used Stripe?”" value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <div id="ans" aria-live="polite">
        {found && <><p>{found.text}</p><div className="acts"><button type="button" className="b" onClick={() => open(found.app)}>Open {appLabels[found.app]}</button></div></>}
        {askInstead && <><p>Nothing on the desktop matches that.</p><div className="acts"><button type="button" className="b" onClick={ask}>Ask the chat</button></div></>}
      </div>
      <ul>{matches.map((id) => <li key={id}><button type="button" className="ic" onClick={() => open(id)}><AppIcon id={id} />{appLabels[id]}</button></li>)}</ul>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState(clock);
  useEffect(() => { const t = setInterval(() => setTime(clock()), 15_000); return () => clearInterval(t); }, []);
  return <div id="clk">{time}<br />Islamabad</div>;
}

export default function Taskbar({ inert }: { inert: boolean }) {
  const { wins, active, open, minimise, menu, setMenu, setSummary } = useDesktop();
  const { phase, nextPhase, reading } = useSettings();
  const press = (id: AppId, min?: boolean) => (active === id && !min ? minimise(id) : open(id));

  useEffect(() => {
    if (!menu) return;
    const away = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest("#menu,#st")) setMenu(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [menu, setMenu]);

  return (
    <>
      {menu && <StartMenu />}
      <nav id="bar" aria-label="Taskbar" inert={inert}>
        <button type="button" id="st" aria-label="All apps and search" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <svg viewBox="0 0 26 26" aria-hidden="true"><path d="M2 21 9.5 8l4 6.5L16.5 10 24 21z" fill="var(--acc)" /><circle cx="19" cy="6" r="2.6" fill="#ffb02e" /></svg>
        </button>
        <div id="run">
          {wins.map((w) => <button key={w.id} type="button" className={active === w.id ? "act" : undefined} aria-label={appLabels[w.id]} onClick={() => press(w.id, w.min)}><AppIcon id={w.id} /></button>)}
        </div>
        <div id="tray">
          <button type="button" id="sm" onClick={() => setSummary(true)}>Summary</button>
          {reading && <div id="wxt">{reading}</div>}
          <button type="button" id="tod" aria-label={`Time of day: ${phase}. Change it`} onClick={nextPhase}>{phase[0].toUpperCase() + phase.slice(1)}</button>
          <Clock />
        </div>
      </nav>
    </>
  );
}
