"use client";

import { experience, personalInfo } from "@/constants/data";
import { dayName } from "@/lib/time";
import { useDesktop } from "../store";

export function About() {
  const { open, setSummary } = useDesktop();
  return (
    <div className="pad about">
      <h1>I’m {personalInfo.name}. I build software that answers phones and sells out seats.</h1>
      <p>I’m a full-stack engineer in Islamabad, working remotely for a Barcelona agency. Everything on this desktop runs, so open something and try it.</p>
      <div className="acts">
        <button type="button" className="b" onClick={() => open("talkvane")}>Take a test call</button>
        <button type="button" className="b o" onClick={() => setSummary(true)}>Just show me the summary</button>
        <button type="button" className="b o" onClick={() => open("contact")}>Contact me</button>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <div className="pad">
      <ol className="jobs">
        {experience.map((e) => <li key={e.company}><h3>{e.role}, {e.company}</h3><p className="soft">{e.period}, {e.place}</p><p>{e.detail}</p></li>)}
      </ol>
    </div>
  );
}

export function Cv() {
  const { open } = useDesktop();
  return (
    <div className="pad">
      <p>My CV as a PDF, one click away.</p>
      <div className="acts">
        <a className="b" href={personalInfo.cvPath} download="Muhammad_Abdullah_CV.pdf">Download CV</a>
        <button type="button" className="b o" onClick={() => open("experience")}>Read it here</button>
      </div>
    </div>
  );
}

export function TapReview() {
  return <iframe title="TapReview, live demo" loading="lazy" src="https://afkayy-arc.github.io/tapreview/" />;
}

export function Ticket() {
  const booking = useDesktop().bookings.tickly;
  if (!booking?.seats) return null;
  const code = booking.seats.join("");
  return (
    <div className="ticket">
      <div>
        <h1>An Evening of Made-up Theatre</h1>
        <p>{dayName(booking.day)}, {booking.time}</p>
        <p>Seats {booking.seats.join(", ")}</p>
      </div>
      <div className="code" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) => <i key={i} style={{ height: 2 + ((code.charCodeAt(i % code.length) * (i + 3)) % 6), marginBottom: 1 + (i % 3) }} />)}
      </div>
    </div>
  );
}
