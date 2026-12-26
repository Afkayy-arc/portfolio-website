"use client";

import { useEffect, useRef, useState } from "react";
import { appIds, appLabels, experience, personalInfo, type AppId } from "@/constants/data";
import { ask } from "@/lib/chat";
import { useSettings } from "../settings";
import { useDesktop } from "../store";

const prompt = "guest@abdullah:~$";
const help = `apps            list the apps
open <app>      open one, e.g. open ticketrush
ask <question>  e.g. ask have you used stripe
whoami          who you’re visiting
work            where I’ve worked
weather         right now in Islamabad
time            switch between day, dusk and night
summary         the one-page version
clear, exit`;

export default function Terminal() {
  const { open, close, setSummary } = useDesktop();
  const { nextPhase, reading } = useSettings();
  const [out, setOut] = useState<{ text: string; cmd?: boolean }[]>([{ text: "Type help to see what you can do." }]);
  const [line, setLine] = useState("");
  const [busy, setBusy] = useState(false);
  const history = useRef<string[]>([]);
  const at = useRef(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { input.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { input.current?.scrollIntoView({ block: "nearest" }); }, [out]);

  const commands: Record<string, (arg: string) => string | void | Promise<string>> = {
    help: () => help,
    apps: () => appIds.join("  "),
    open: (arg) => {
      if (!appIds.includes(arg as AppId)) return `No app called “${arg}”. Try: ${appIds.join(", ")}`;
      open(arg as AppId);
      return `Opened ${appLabels[arg as AppId]}.`;
    },
    ask: async (arg) => (arg ? (await ask([{ role: "user", content: arg }], () => {})).text : "Ask me something, e.g. ask are you available"),
    whoami: () => `${personalInfo.name}. ${personalInfo.summary}`,
    work: () => experience.map((e) => `${e.period.padEnd(22)}${e.role}, ${e.company}`).join("\n"),
    weather: () => reading ?? "No reading right now.",
    time: () => `It’s ${nextPhase()} now.`,
    summary: () => setSummary(true),
    clear: () => setOut([]),
    exit: () => close("terminal"),
  };

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = line.trim();
    if (!text || busy) return;
    setLine("");
    at.current = history.current.push(text);
    setOut((o) => [...o, { text: `${prompt} ${text}`, cmd: true }]);
    const [name, ...rest] = text.split(/\s+/);
    const command = Object.hasOwn(commands, name.toLowerCase()) ? commands[name.toLowerCase()] : () => `${name} isn’t a command. Type help.`;
    setBusy(true);
    const reply = await command(rest.join(" "));
    setBusy(false);
    if (reply) setOut((o) => [...o, { text: reply }]);
  };

  const recall = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
    if (!step) return;
    e.preventDefault();
    at.current = Math.max(0, Math.min(history.current.length, at.current + step));
    setLine(history.current[at.current] ?? "");
  };

  return (
    <div className="term" onClick={() => !getSelection()?.toString() && input.current?.focus()}>
      <div aria-live="polite">{out.map((l, i) => <pre key={i} className={l.cmd ? "cmd" : undefined}>{l.text}</pre>)}</div>
      <form onSubmit={run}>
        <span>{prompt}</span>
        <input ref={input} aria-label="Command" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={300} value={line} onChange={(e) => setLine(e.target.value)} onKeyDown={recall} />
      </form>
    </div>
  );
}
