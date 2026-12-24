"use client";

import { useEffect, useRef, useState } from "react";
import { daysUntil } from "@/lib/time";
import { useDesktop } from "../store";
import { useScript } from "./useScript";

const lines: { ask: string; reply: string; source?: string; books?: boolean }[] = [
  { ask: "Do you do whitening?", reply: "We do. It’s $349 and takes about an hour. Would you like to book?", source: "services.pdf" },
  { ask: "Are you open on Saturday?", reply: "Yes, from 10 until 2 on Saturdays.", source: "hours.txt" },
  { ask: "Book me in for Tuesday at three", reply: "You’re booked for Tuesday at 15:00. I’ve sent you a text.", books: true },
  { ask: "I’d rather speak to a person", reply: "Of course. Putting you through to the front desk now." },
];

export default function Talkvane() {
  const { book } = useDesktop();
  const { wait } = useScript();
  const [said, setSaid] = useState<{ text: string; me?: boolean; source?: string }[]>([{ text: "Bright Smile Dental, how can I help?" }]);
  const [used, setUsed] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState(false);
  const options = useRef<HTMLDivElement>(null);

  // Keep the next options in view, and keep a keyboard user on them.
  useEffect(() => {
    if (!used.length) return;
    options.current?.scrollIntoView({ block: "nearest" });
    if (!busy) options.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [said, busy, used.length]);

  const say = async (line: (typeof lines)[number]) => {
    setBusy(true);
    setUsed((u) => [...u, line.ask]);
    setSaid((s) => [...s, { text: line.ask, me: true }]);
    if (!(await wait(750))) return;
    setSaid((s) => [...s, { text: line.reply, source: line.source }]);
    if (line.books) {
      setBooked(true);
      book("talkvane", { day: daysUntil(2), time: "15:00", title: "Teeth whitening, Bright Smile Dental" });
    }
    setBusy(false);
  };

  return (
    <div className="two">
      <div>
        <h3>Bright Smile Dental</h3>
        <p className="soft">You’re the caller. Pick what to say.</p>
        <ul className="msgs" aria-live="polite">
          {said.map((m, i) => <li key={i} className={m.me ? "me" : undefined}>{m.text}{m.source && <small>From {m.source}</small>}</li>)}
        </ul>
        <div className="acts q" ref={options}>
          {lines.filter((l) => !used.includes(l.ask)).map((l) => <button key={l.ask} type="button" className="b o" disabled={busy} onClick={() => say(l)}>{l.ask}</button>)}
        </div>
      </div>
      <div className="side">
        <h3>The clinic’s calendar</h3>
        <div className="cal">
          <b>14:00</b><i>Checkup, Ana</i>
          <b>15:00</b><i className={booked ? "new" : undefined}>{booked ? "Whitening, you" : "Free"}</i>
          <b>16:00</b><i>Filling, Omar</i>
        </div>
        <h3>Your phone</h3>
        <ul className="msgs" aria-live="polite"><li>{booked ? "Bright Smile Dental: whitening, Tuesday 15:00. Reply C to cancel." : "No messages yet."}</li></ul>
        <p className="soft">A sample call with made-up data. <a href="https://talkvane.vercel.app" target="_blank" rel="noopener">Visit the real product</a></p>
      </div>
    </div>
  );
}
