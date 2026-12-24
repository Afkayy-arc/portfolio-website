"use client";

import { useEffect, useState } from "react";
import { AppIcon } from "./icons";
import { useDesktop, type Toast } from "./store";

function Item({ toast }: { toast: Toast }) {
  const { dismiss, open } = useDesktop();
  const [held, setHeld] = useState(false); // stays up while someone is reading or reaching for it
  useEffect(() => {
    if (held) return;
    const t = setTimeout(() => dismiss(toast.key), toast.call ? 25_000 : 8_000);
    return () => clearTimeout(t);
  }, [held, dismiss, toast]);

  return (
    <div className={`toast${toast.call ? " call" : ""}`} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <AppIcon id={toast.icon} />
      <div><b>{toast.title}</b><div>{toast.body}</div></div>
      <div className="acts">
        {toast.actions.map((a, i) => <button key={a.label} type="button" className={i ? "b o" : "b"} onClick={() => { dismiss(toast.key); open(a.open); }}>{a.label}</button>)}
        <button type="button" className={toast.call ? "b no" : "b o"} onClick={() => dismiss(toast.key)}>{toast.call ? "Decline" : "Dismiss"}</button>
      </div>
    </div>
  );
}

export default function Toasts({ inert }: { inert: boolean }) {
  const { toasts } = useDesktop();
  return <div id="toasts" role="status" inert={inert}>{toasts.map((t) => <Item key={t.key} toast={t} />)}</div>;
}
