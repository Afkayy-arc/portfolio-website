import { appIds, type AppId } from "../constants/data.ts";
import { answer, type Answer } from "./answers.ts";

export type Msg = { role: "user" | "assistant"; content: string };

const TAG = /\s*\[\[open:\s*([a-z]+)\s*\]\]\s*$/i;

/** Splits the model's trailing [[open: app]] tag from its text. Also hides a half-arrived tag mid-stream. */
export function parseReply(raw: string): { text: string; app?: AppId } {
  const id = raw.match(TAG)?.[1].toLowerCase() as AppId | undefined;
  const text = raw.replace(TAG, "").replace(/\s*\[\[?[^\]]*$/, "").replace(/\*\*/g, "").trim();
  return { text, app: id && appIds.includes(id) ? id : undefined };
}

const FALLBACK: Answer = { text: "I can’t answer that right now. Send me an email and I’ll reply myself.", app: "contact" };

/** Short common questions are answered locally; everything else streams from the assistant. */
export async function ask(history: Msg[], onText: (text: string) => void): Promise<{ text: string; app?: AppId }> {
  const q = history.at(-1)?.content ?? "";
  const local = answer(q);
  if (local && q.trim().split(/\s+/).length <= 6) return local;
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-11) }),
    });
    if (!res.ok || !res.body) return local ?? FALLBACK;
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let raw = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      raw += dec.decode(value, { stream: true });
      onText(parseReply(raw).text);
    }
    const reply = parseReply(raw);
    return reply.text ? reply : local ?? FALLBACK;
  } catch {
    return local ?? FALLBACK;
  }
}
