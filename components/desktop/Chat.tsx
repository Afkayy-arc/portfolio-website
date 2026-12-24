"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { appLabels, type AppId } from "@/constants/data";
import { ask, type Msg } from "@/lib/chat";
import { useDesktop } from "./store";

const suggestions = ["Are you available?", "Have you used Stripe?", "How do you stop double-bookings?"];

export default function Chat({ inert }: { inert: boolean }) {
  const { chat, setChat, open, blip } = useDesktop();
  const [log, setLog] = useState<(Msg & { app?: AppId })[]>([]);
  const [draft, setDraft] = useState("");
  const busy = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const send = useCallback(async (text: string) => {
    const content = text.trim();
    if (!content || busy.current) return false;
    busy.current = true;
    const history: Msg[] = [...log.map(({ role, content }) => ({ role, content })), { role: "user", content }];
    const show = (reply: { text: string; app?: AppId }) => setLog([...log, { role: "user", content }, { role: "assistant", content: reply.text, app: reply.app }]);
    show({ text: "" });
    show(await ask(history, (partial) => show({ text: partial })));
    busy.current = false;
    blip("note");
    return true;
  }, [log, blip]);

  useEffect(() => { if (chat.open) input.current?.focus(); }, [chat.open]);
  // A question handed over from the Start menu.
  useEffect(() => {
    if (!chat.question) return;
    setChat({ open: true });
    void send(chat.question);
  }, [chat.question, setChat, send]);
  useEffect(() => { scroller.current?.scrollTo(0, scroller.current.scrollHeight); }, [log, chat.open]);

  const close = () => { setChat({ open: false }); button.current?.focus(); };

  return (
    <>
      <button ref={button} type="button" id="fab" inert={inert} aria-label="Chat: ask about my work" aria-expanded={chat.open} aria-controls="chat" onClick={() => (chat.open ? close() : setChat({ open: true }))}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {chat.open ? <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /> : <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor" />}
        </svg>
      </button>
      <section id="chat" role="dialog" aria-label="Chat" hidden={!chat.open} inert={inert} onKeyDown={(e) => e.key === "Escape" && close()}>
        <header><h2>Ask about my work</h2><p>Automatic answers, any time of day</p></header>
        <div className="log2" ref={scroller}>
          <ul className="msgs" aria-live="polite">
            <li>Hi. Ask me about my projects, tools or availability.</li>
            {log.map((m, i) => (
              <li key={i} className={m.role === "user" ? "me" : undefined}>
                {m.content || "Typing…"}
                {m.app && <button type="button" className="b o" style={{ display: "block" }} onClick={() => open(m.app!)}>Open {appLabels[m.app]}</button>}
              </li>
            ))}
          </ul>
        </div>
        {!log.length && <div className="sug">{suggestions.map((q) => <button key={q} type="button" className="b o" onClick={() => { void send(q); input.current?.focus(); }}>{q}</button>)}</div>}
        <form onSubmit={(e) => { e.preventDefault(); if (busy.current) return; void send(draft); setDraft(""); }}>
          <input ref={input} aria-label="Your question" placeholder="Type a question" maxLength={300} autoComplete="off" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button className="b">Send</button>
        </form>
      </section>
    </>
  );
}
