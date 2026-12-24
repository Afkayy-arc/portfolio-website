"use client";

import { useState } from "react";
import { personalInfo } from "@/constants/data";

export default function Contact() {
  const { email, social } = personalInfo;
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      if (res.ok) return setState("sent");
      setError((await res.json()).error);
    } catch {
      setError("The message didn’t send. Email me directly instead.");
    }
    setState("idle");
  };

  return (
    <div className="pad">
      {state === "sent" ? (
        <p role="status">Message sent. I’ll reply within a working day.</p>
      ) : (
        <form onSubmit={send}>
          <p>To <a href={`mailto:${email}`}>{email}</a></p>
          <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={255} /></label>
          <label>What do you need, and by when?<textarea name="message" rows={5} required minLength={10} maxLength={5000} /></label>
          {error && <p className="err" role="alert">{error}</p>}
          <button className="b" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
        </form>
      )}
      <p className="acts"><a href={social.linkedin}>LinkedIn</a><a href={social.upwork}>Upwork</a><a href={social.github}>GitHub</a></p>
    </div>
  );
}
