"use client";

import { useState } from "react";
import { daysUntil } from "@/lib/time";
import { useDesktop } from "../store";
import { useScript } from "./useScript";

type State = "free" | "selected" | "held" | "sold";
const ids = [..."ABCDE"].flatMap((row) => Array.from({ length: 10 }, (_, i) => `${row}${i + 1}`));
const soldAtStart = ["A3", "A4", "B7", "C1", "C2", "D9", "E5", "E6"];
const fresh = () => Object.fromEntries(ids.map((id) => [id, soldAtStart.includes(id) ? "sold" : "free"])) as Record<string, State>;

export default function Tickly() {
  const { book } = useDesktop();
  const { wait, reset: stop } = useScript();
  const [seats, setSeats] = useState(fresh);
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const mine = ids.filter((id) => seats[id] === "selected");
  const say = (line: string) => setLog((l) => [...l, line]);
  const mark = (which: string[], state: State) => setSeats((s) => ({ ...s, ...Object.fromEntries(which.map((id) => [id, state])) }));

  const reset = () => { stop(); setSeats(fresh()); setLog([]); setBusy(false); };

  const buy = async () => {
    const rival = ids.find((id) => seats[id] === "free");
    setBusy(true);
    setLog([`You locked ${mine.join(", ")}.`]);
    mark(mine, "held");
    if (!(await wait(800))) return;
    say(`The other buyer tried ${mine[0]} and was refused.`);
    if (rival) { mark([rival], "held"); say(`They took ${rival} instead.`); }
    if (!(await wait(1100))) return;
    mark(rival ? [...mine, rival] : mine, "sold");
    say(`${rival ? "Both" : "You"} paid. No seat was sold twice.`);
    setBusy(false);
    book("tickly", { day: daysUntil(5), time: "20:00", seats: mine, title: `An Evening of Made-up Theatre, ${mine.length > 1 ? "seats" : "seat"} ${mine.join(", ")}` });
  };

  return (
    <div className="pad">
      <p>Pick seats and book. Another buyer goes for your first seat at the same moment.</p>
      <div className="seats" role="group" aria-label="Seat map">
        {ids.map((id) => (
          <button key={id} type="button" className="s" data-s={seats[id] === "selected" ? "mine" : seats[id]} aria-label={`Seat ${id}, ${seats[id]}`} aria-pressed={seats[id] === "selected"}
            disabled={busy || seats[id] === "sold" || seats[id] === "held"} onClick={() => mark([id], seats[id] === "selected" ? "free" : "selected")}>{id.slice(1)}</button>
        ))}
      </div>
      <div className="acts">
        <button type="button" className="b" disabled={busy || !mine.length} onClick={buy}>{mine.length ? `Book ${mine.length} seat${mine.length > 1 ? "s" : ""}` : "Book seats"}</button>
        <button type="button" className="b o" onClick={reset}>Reset</button>
      </div>
      <ul className="log" aria-live="polite">{log.map((l) => <li key={l}>{l}</li>)}</ul>
    </div>
  );
}
