// Instant answers to common questions, so search is immediate and the AI quota is kept for the rest.
import { personalInfo, projects, stack, type AppId } from "../constants/data.ts";

export type Answer = { text: string; app: AppId };

const norm = (s: string) => s.toLowerCase().replace(/[.\s]/g, "");
const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);

const usedIn = new Map<string, string[]>(stack.map((t) => [t, []]));
for (const p of projects) for (const t of p.tags) usedIn.set(t, [...(usedIn.get(t) ?? []), p.title]);
const aliases: Record<string, string> = { postgres: "PostgreSQL", tailwind: "Tailwind CSS", mongo: "MongoDB", openai: "OpenAI API", node: "Node.js", next: "Next.js", js: "JavaScript" };
// Longest first, so "React Native" wins over "React".
const tools = [...usedIn.keys()].sort((a, b) => b.length - a.length);

const topics: [RegExp, string, AppId][] = [
  [/price|cost|\brates?\b|charge|budget|expensive/, "It depends on the scope. Tell me what you need and I’ll come back with questions and a rough estimate.", "contact"],
  [/availab|hire|freelance|full.?time|start work/, "Yes, I’m available for freelance and full-time work, and I reply within a working day.", "contact"],
  [/double.?book|\block|same seat/, "Seats and the order are saved in one database transaction, and each request carries a key, so repeats don’t buy twice. You can try it.", "ticketrush"],
  [/\bwhere\b|location|based|time.?zone|remote|country/, "I’m in Islamabad, Pakistan (UTC+5), and I work remotely.", "contact"],
  [/experience|worked|\bjobs?\b|company|career/, "I’m a Team Lead at Twodotzero in Barcelona (remote), where I started as a Full Stack Engineer. Before that I was an AI Engineer at DevMechanix, after two internships.", "experience"],
  [/\bmcp\b|pg.?doctor|database (security|audit)|\brls\b|row level/, "That’s pg-doctor: an MCP server and agent that find and fix Postgres and Supabase security problems, testing every fix in a sandbox first. The code is on GitHub.", "projects"],
  [/\bgpt\b|language model|\bllm\b|transformer|from scratch|pytorch|train(ed|ing)? a model/, "I wrote a small GPT from scratch, tokenizer, transformer, training loop and a browser engine, and trained it myself. The code is on GitHub.", "projects"],
  [/phone|\bcalls?\b|voice|receptionist/, "That’s Talkvane. It answers calls, books appointments and hands over to a person.", "talkvane"],
  [/clinic|dent(al|ist)|no.?show|remind/, "I automated a dental clinic’s bookings and reminders: 200+ appointments a month and 40% fewer no-shows.", "clinic"],
  [/ticket|\bseats?\b|theat/, "I’ve built two ticketing systems, TicketRush and Houdini Tickets. Try buying a ticket.", "ticketrush"],
  [/review|restaurant|\bqr\b/, "That’s TapReview, from a QR code to a Google review in three taps.", "tapreview"],
  [/email|contact|reach|linkedin|upwork/, `Email ${personalInfo.email}. I reply within a working day.`, "contact"],
  [/\bcv\b|resume|résumé/, "You can download my CV as a PDF.", "cv"],
  [/\bstack\b|\btools?\b|technolog|languages?|framework/, "Mostly React, Next.js, Node.js, PHP and Python, with PostgreSQL, MySQL, Firestore, n8n and Airflow.", "projects"],
  [/who are you|about you|yourself/, "I’m Muhammad Abdullah, a full-stack engineer who builds ticketing, AI phone agents and automation.", "about"],
];

export function answer(question: string): Answer | null {
  const q = question.toLowerCase();
  const words = q.split(/[^a-z0-9.]+/).map(norm).filter(Boolean);
  const terms = new Set([...words, ...words.map((w, i) => w + (words[i + 1] ?? ""))]);
  // "next" and "node" are ordinary words, so those two aliases only count in a very short query.
  const alias = words.map((w) => (["next", "node", "js"].includes(w) && words.length > 2 ? undefined : aliases[w])).find(Boolean);
  const tool = tools.find((t) => terms.has(norm(t))) ?? alias;
  if (tool) {
    const where = usedIn.get(tool) ?? [];
    return { text: where.length ? `Yes. I used ${tool} for ${list(where)}.` : `Yes, ${tool} is part of my regular toolkit.`, app: "projects" };
  }
  const hit = topics.find(([re]) => re.test(q));
  return hit ? { text: hit[1], app: hit[2] } : null;
}
