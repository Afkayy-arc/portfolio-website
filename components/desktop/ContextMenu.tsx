"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { appLabels, type AppId } from "@/constants/data";
import { useSettings } from "./settings";
import { isPhone, useDesktop } from "./store";

type Item = [label: string, value: string, run: () => void];

export default function ContextMenu() {
  const { wins, open, minimiseAll, sideBySide, setSummary, setMenu } = useDesktop();
  const s = useSettings();
  const [at, setAt] = useState<{ x: number; y: number; app?: AppId } | null>(null);
  const el = useRef<HTMLDivElement>(null);
  const back = useRef<Element | null>(null);

  useEffect(() => {
    const show = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (isPhone() || t.closest(".c,#sum,#menu,#toasts,#ctx,#chat,#fab") || !t.closest(".desktop")) return;
      e.preventDefault();
      const box = t.getBoundingClientRect(); // opened from the keyboard, there is no pointer position
      back.current = document.activeElement;
      setMenu(false);
      setAt({ x: e.clientX || box.left + 20, y: e.clientY || box.top + 20, app: t.closest<HTMLElement>("#icons [data-app]")?.dataset.app as AppId | undefined });
    };
    const away = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest("#ctx")) setAt(null); };
    document.addEventListener("contextmenu", show);
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("contextmenu", show); document.removeEventListener("pointerdown", away); };
  }, [setMenu]);

  useLayoutEffect(() => {
    const box = el.current;
    if (!at || !box) return;
    box.style.left = `${Math.min(at.x, innerWidth - box.offsetWidth - 8)}px`;
    box.style.top = `${Math.min(at.y, innerHeight - box.offsetHeight - 58)}px`;
    box.querySelector("button")?.focus();
  }, [at]);

  if (!at) return null;
  const { app } = at;
  const groups: Item[][] = app
    ? [[[`Open ${appLabels[app]}`, "", () => open(app)]]]
    : [
        [["Wallpaper", s.place, s.nextPlace], ["Time of day", s.phase[0].toUpperCase() + s.phase.slice(1), s.nextPhase], ["Weather", s.skyLabel, s.nextSky], ["Sounds", s.sound ? "On" : "Off", s.toggleSound]],
        [
          ...(wins.some((w) => !w.min) ? ([["Put windows side by side", "", sideBySide], ["Show the desktop", "", minimiseAll]] as Item[]) : []),
          ["Open the terminal", "", () => open("terminal")],
          ["Show the summary", "", () => setSummary(true)],
        ],
      ];
  const close = () => { setAt(null); (back.current as HTMLElement | null)?.focus?.(); };
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return close();
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll("button")];
    all[(all.indexOf(document.activeElement as HTMLButtonElement) + step + all.length) % all.length].focus();
  };

  return (
    <div id="ctx" ref={el} role="menu" onKeyDown={keys}>
      {groups.map((items, g) => (
        <div key={g} role="group">
          {g > 0 && <hr />}
          {items.map(([label, value, run]) => <button key={label} type="button" role="menuitem" onClick={() => { close(); run(); }}>{label}{value && <span>{value}</span>}</button>)}
        </div>
      ))}
    </div>
  );
}
