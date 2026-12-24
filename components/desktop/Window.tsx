"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { built, type AppId, type Built } from "@/constants/data";
import { apps } from "./apps";
import { AppIcon } from "./icons";
import { isPhone, useDesktop, type Win } from "./store";

// Memoised, so moving a window never re-renders the app inside it.
const Content = memo(function Content({ id }: { id: AppId }) {
  const App = apps[id].App;
  return <App />;
});

function BackSide({ info }: { info: Built }) {
  return (
    <div className="pad">
      <h3>The problem</h3>
      <p>{info.problem}</p>
      <h3>How it works</h3>
      <ol className="flow">{info.steps.map(([step, tool]) => <li key={step}>{step}<small>{tool}</small></li>)}</ol>
      <h3>The hard part</h3>
      <p>{info.hard}</p>
      <h3>The result</h3>
      <p>{info.result}</p>
    </div>
  );
}

export default function Window({ win, preview }: { win: Win; preview: (zone: Win["snap"]) => void }) {
  const { active, focusRequest, focus, close, minimise, place } = useDesktop();
  const { id, snap } = win;
  const info = built[id];
  const [flipped, setFlipped] = useState(false);
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    if (focusRequest.id === id && !el.current?.contains(document.activeElement)) el.current?.focus({ preventScroll: true });
  }, [focusRequest, id]);

  const toggleMax = () => place(id, { snap: snap === "max" ? undefined : "max" });

  const flip = async () => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const turn = (from: number, to: number) =>
      still ? null : el.current?.animate([from, to].map((d) => ({ transform: `perspective(1400px) rotateY(${d}deg)` })), { duration: 170, easing: to ? "ease-in" : "ease-out" }).finished;
    await turn(0, 88);
    flushSync(() => setFlipped((f) => !f));
    await turn(-88, 0);
  };

  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = el.current;
    if (!box || snap === "max" || isPhone() || (e.target as HTMLElement).closest("button")) return;
    const bar = e.currentTarget;
    const start = box.getBoundingClientRect();
    const dy = e.clientY - start.top;
    let dx = e.clientX - start.left;
    let snapped = !!snap;
    let moved = false;
    let zone: Win["snap"];
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = (m) => {
      if (snapped) {
        if (Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 6) return;
        flushSync(() => place(id, { snap: undefined })); // back to its own size before it moves
        snapped = false;
        dx = Math.min(dx, box.offsetWidth / 2);
      }
      moved = true;
      // Written straight to the element while dragging; the store gets the final position on release.
      box.style.left = `${Math.max(80 - box.offsetWidth, Math.min(innerWidth - 80, m.clientX - dx))}px`;
      box.style.top = `${Math.max(0, Math.min(innerHeight - 90, m.clientY - dy))}px`;
      zone = m.clientX < 14 ? "l" : m.clientX > innerWidth - 14 ? "r" : m.clientY < 8 ? "max" : undefined;
      preview(zone);
    };
    bar.onpointerup = bar.onpointercancel = () => {
      bar.onpointermove = bar.onpointerup = bar.onpointercancel = null;
      preview(undefined);
      if (moved) place(id, { x: parseFloat(box.style.left), y: parseFloat(box.style.top), snap: zone });
    };
  };

  return (
    <section
      ref={el}
      role="dialog"
      aria-label={apps[id].title}
      tabIndex={-1}
      hidden={win.min}
      className={`w${active === id ? " act" : ""}${snap === "max" ? " max" : snap ? ` snap-${snap}` : ""}`}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDownCapture={() => focus(id)}
      onFocus={() => focus(id)}
    >
      <div className="tb" onPointerDown={drag} onDoubleClick={(e) => !(e.target as HTMLElement).closest("button") && !isPhone() && toggleMax()}>
        <AppIcon id={id} />
        <h2>{apps[id].title}</h2>
        {info && <button type="button" className="how" aria-pressed={flipped} onClick={flip}>{flipped ? "Back to the app" : "How I built it"}</button>}
        <button type="button" className="mn" aria-label="Minimise" onClick={() => minimise(id)}><svg><path d="M0 5h10" /></svg></button>
        <button type="button" className="mx" aria-label={snap === "max" ? "Restore" : "Maximise"} onClick={toggleMax}><svg><path d="M.5.5h9v9h-9z" /></svg></button>
        <button type="button" className="x" aria-label="Close" onClick={() => close(id)}><svg><path d="m0 0 10 10M10 0 0 10" /></svg></button>
      </div>
      <div className="c" hidden={flipped}><Content id={id} /></div>
      {info && <div className="c back" hidden={!flipped} tabIndex={0}><BackSide info={info} /></div>}
    </section>
  );
}
