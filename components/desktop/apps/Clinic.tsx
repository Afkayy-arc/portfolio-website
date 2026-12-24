"use client";

import { useState } from "react";
import { useDesktop } from "../store";
import { useScript } from "./useScript";

const opening = "I have a toothache. Anything tomorrow?";
const slots = ["11:00", "16:30"];
const idle = ["Waiting for a patient."];

export default function Clinic() {
  const { book } = useDesktop();
  const { wait } = useScript();
  const [chat, setChat] = useState<{ text: string; me?: boolean }[]>([]);
  const [steps, setSteps] = useState(idle);
  const [stage, setStage] = useState<"start" | "busy" | "slots" | "done">("start");
  const say = (text: string, me?: boolean) => setChat((c) => [...c, { text, me }]);
  const step = (text: string) => setSteps((s) => [...s, text]);

  const begin = async () => {
    setStage("busy");
    setSteps([]);
    say(opening, true);
    if (!(await wait(500))) return;
    step("Understood: urgent, wants tomorrow.");
    if (!(await wait(600))) return;
    step("Checked Google Calendar. Two slots free.");
    say("Sorry to hear that. I can do 11:00 or 16:30 tomorrow.");
    setStage("slots");
  };

  const choose = async (time: string) => {
    setStage("busy");
    say(`${time}, please`, true);
    if (!(await wait(600))) return;
    say(`Booked for ${time} tomorrow. See you then.`);
    book("clinic", { day: 1, time, title: "Emergency dental appointment" });
    for (const s of ["Added to the calendar.", "Reminder call set for 18:00 tonight.", "WhatsApp reminder set for the morning.", "Follow-up set for the day after."]) {
      if (!(await wait(420))) return;
      step(s);
    }
    setStage("done");
  };

  const again = () => { setChat([]); setSteps(idle); setStage("start"); };

  return (
    <div className="two">
      <div>
        <h3>WhatsApp</h3>
        <ul className="msgs" aria-live="polite">{chat.map((m, i) => <li key={i} className={m.me ? "me" : undefined}>{m.text}</li>)}</ul>
        <div className="acts q">
          {stage === "start" && <button type="button" className="b o" onClick={begin}>{opening}</button>}
          {stage === "slots" && slots.map((t) => <button key={t} type="button" className="b o" onClick={() => choose(t)}>{t}</button>)}
          {stage === "done" && <button type="button" className="b o" onClick={again}>Start again</button>}
        </div>
      </div>
      <div className="side">
        <h3>What happens behind it</h3>
        <ul className="log" aria-live="polite">{steps.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="soft">A rebuild with made-up data. The real one handles 200+ appointments a month and cut no-shows by 40%.</p>
      </div>
    </div>
  );
}
