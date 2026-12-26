// Single source of truth: the desktop, the summary page and the chat assistant all read from here.

export type AppId =
  | "about" | "talkvane" | "tickly" | "tapreview" | "clinic" | "projects"
  | "calendar" | "terminal" | "experience" | "cv" | "contact" | "ticket";

export const personalInfo = {
  name: "Muhammad Abdullah",
  title: "Full-stack engineer",
  headline: "Muhammad Abdullah builds ticketing systems, phone agents and automations.",
  summary: "Full-stack engineer in Islamabad, working remotely (UTC+5). Available for freelance and full-time work.",
  email: "m.abdullah.work.1385@gmail.com",
  location: "Islamabad, Pakistan",
  timezone: "UTC+5",
  cvPath: "/CV/Full_Stack_CV.pdf",
  coords: { lat: 33.6844, lon: 73.0479 }, // Islamabad, for the live weather
  social: {
    linkedin: "https://linkedin.com/in/afkayyy",
    upwork: "https://www.upwork.com/freelancers/afkayy",
    github: "https://github.com/Afkayy-arc",
  },
};

export interface Project {
  title: string;
  kind: string;
  summary: string;
  tags: string[];
  app?: AppId; // the desktop app that demos it
  icon?: AppId; // borrowed icon when there is no demo
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean; // shown on the summary page
}

export const projects: Project[] = [
  {
    title: "pg-doctor", kind: "AI agent and MCP server", featured: true, repoUrl: "https://github.com/Afkayy-arc/pg-doctor",
    summary: "Lets AI assistants find and fix security and performance problems in Postgres and Supabase, without being able to change data. An agent tests every fix in a sandbox first and solved 28 of 36 held-out benchmark runs with a local model.",
    tags: ["Python", "MCP", "AI agents", "RAG", "pgvector", "Ollama"],
  },
  {
    title: "GPT from scratch", kind: "Language model", featured: true, image: "/projects/gpt-from-scratch.webp",
    liveUrl: "https://afkayy-arc.github.io/gpt-from-scratch/", repoUrl: "https://github.com/Afkayy-arc/gpt-from-scratch",
    summary: "A 12.3M-parameter GPT where every part is hand-written: tokenizer, transformer, training loop, and a JavaScript engine that runs it in your browser. Try it: it writes short stories.",
    tags: ["PyTorch", "Transformers", "JavaScript"],
  },
  {
    title: "Talkvane", kind: "AI receptionist", app: "talkvane", featured: true, image: "/projects/talkvane.webp", liveUrl: "https://talkvane.vercel.app",
    summary: "An AI receptionist that answers calls from the owner’s documents, books on the calendar and texts a confirmation.",
    tags: ["Next.js", "Python", "Pipecat", "Twilio", "Deepgram", "Groq", "Supabase", "Stripe"],
  },
  {
    title: "Tickly", kind: "Event ticketing", app: "tickly", featured: true,
    summary: "Event ticketing with a drag-and-drop seat designer that stays smooth past 1,000 seats. Double-bookings dropped to zero.",
    tags: ["React", "PHP", "Fabric.js", "MySQL", "Stripe"],
  },
  {
    title: "TapReview", kind: "QR code to Google review", app: "tapreview", featured: true, image: "/projects/tapreview.webp",
    liveUrl: "https://afkayy-arc.github.io/tapreview/", repoUrl: "https://github.com/Afkayy-arc/tapreview",
    summary: "Takes a customer from a QR code to a Google review, in English or Urdu.",
    tags: ["JavaScript", "Google Apps Script"],
  },
  {
    title: "Dental clinic automation", kind: "Bookings and reminders", app: "clinic", featured: true,
    summary: "Books and reminds patients over chat, phone and WhatsApp. 200+ appointments a month, 40% fewer no-shows.",
    tags: ["n8n", "WhatsApp", "Stripe", "Google Calendar"],
  },
  {
    title: "Houdini Tickets", kind: "Theatre ticketing", icon: "tickly", image: "/projects/houdini.webp", liveUrl: "https://houdinitickets.com",
    summary: "A seat-map storefront with live availability and Stripe checkout.",
    tags: ["React", "Canvas API", "Stripe"],
  },
  {
    title: "Transaction pipeline", kind: "Data engineering", featured: true,
    summary: "Validates and reclassifies 100K+ transactions a day into PostgreSQL, with retries on every stage.",
    tags: ["Airflow", "Python", "PostgreSQL"],
  },
  {
    title: "CRM interaction logger", kind: "Sales activity",
    summary: "Email, chat and call events flow into PostgreSQL through webhooks, so a sales team sees each rep’s activity.",
    tags: ["n8n", "Webhooks", "PostgreSQL"],
  },
  {
    title: "RAG search", kind: "Document search",
    summary: "Plain-language questions answered from a client’s own documents.",
    tags: ["Python", "LangChain"],
  },
  {
    title: "Purrfect Assistant", kind: "Flutter app",
    summary: "Breed detection on the phone, a health log, a vet finder and vaccination reminders.",
    tags: ["Flutter", "Firebase"],
  },
  {
    title: "MERN blog", kind: "Blogging platform", repoUrl: "https://github.com/Afkayy-arc/Mern-Blog-",
    summary: "Roles, a rich-text editor and a Redis cache that cut database reads by 60%.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Redis"],
  },
];

export const stack = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Flutter", "React Native", "Firebase", "Node.js", "Express", "PHP", "GraphQL", "WebSockets",
  "PostgreSQL", "MySQL", "MongoDB", "Firestore", "Redis", "n8n", "Airflow", "LangChain", "OpenAI API", "AWS", "Docker", "Linux", "Vercel",
];

export const experience = [
  { role: "Team Lead", company: "Twodotzero Innovation Agency", place: "Barcelona (remote)", period: "Nov 2026 to now", detail: "Leads a development team and still writes code every day: architecture, databases, code review and releases." },
  { role: "Full Stack Engineer", company: "Twodotzero Innovation Agency", place: "Barcelona (remote)", period: "Sep 2025 to Nov 2026", detail: "Backend admin systems and Firestore data layers for client platforms." },
  { role: "AI Engineer", company: "DevMechanix", place: "Islamabad", period: "Feb to Oct 2025", detail: "n8n automations that cut manual operations by 35%, document search, and the dental clinic system." },
  { role: "Full-stack Engineer Intern", company: "IT Solera", place: "Remote", period: "Jul to Sep 2023", detail: "An ML video platform on a MERN backend, with API latency cut by 45%." },
  { role: "Backend Database Developer Intern", company: "ROBX.AI", place: "Remote", period: "Apr to Sep 2022", detail: "Schema and index work that made data access 35% faster for 500+ users." },
];

// The other side of a window: "How I built it".
export interface Built { problem: string; steps: [string, string][]; hard: string; result: string }

export const built: Partial<Record<AppId, Built>> = {
  talkvane: {
    problem: "Small businesses miss calls while they’re busy with customers.",
    steps: [["Phone call", "Twilio"], ["Live audio", "Pipecat, Deepgram"], ["Answer", "Groq, owner’s documents"], ["Booking", "Cal.com"], ["Text", "Confirmation"]],
    hard: "Many businesses share one system, so each one’s data is walled off in the database itself. Outgoing calls pass fraud checks, and each owner’s AI keys sit in an encrypted vault.",
    result: "A working product with sign-up, usage billing through Stripe, and a hand-off to a real person.",
  },
  tickly: {
    problem: "Two people pay for the same seat at the same second.",
    steps: [["Seat designer", "Fabric.js canvas"], ["Seat picked", "React"], ["Seat locked", "PHP API"], ["Payment", "Stripe"], ["Seat sold", "MySQL"]],
    hard: "The lock has to come before payment. The first buyer holds the seat, and everyone else is refused straight away instead of after they’ve paid.",
    result: "Double-bookings dropped to zero, and the canvas stays smooth past 1,000 seats.",
  },
  tapreview: {
    problem: "Happy customers rarely get round to leaving a review.",
    steps: [["QR code", "On the table"], ["Stars", "Half-star slider"], ["Words", "English or Urdu"], ["Google", "Ready to paste"]],
    hard: "It has to work for any restaurant without an install, so it’s a static page with a small widget, and Google Sheets keeps the numbers.",
    result: "Live, open source, and embeddable on any site.",
  },
  clinic: {
    problem: "Patients forgot appointments and staff spent hours on reminders.",
    steps: [["Message", "WhatsApp or chat"], ["Understood", "Language model"], ["Slot found", "Google Calendar"], ["Paid", "Stripe"], ["Reminded", "Phone call, WhatsApp"]],
    hard: "People don’t write in form fields. “Anything tomorrow? It hurts” has to become an urgent request with a date before n8n can act on it.",
    result: "200+ appointments a month and 40% fewer no-shows.",
  },
};

export const appLabels: Record<AppId, string> = {
  about: "About me", talkvane: "Talkvane", tickly: "Tickly", tapreview: "TapReview", clinic: "Dental clinic", projects: "Projects",
  calendar: "Calendar", terminal: "Terminal", experience: "Experience", cv: "CV", contact: "Contact", ticket: "Your ticket",
};
// Everything with a permanent icon. The ticket only appears once a seat is booked.
export const appIds: AppId[] = (Object.keys(appLabels) as AppId[]).filter((id) => id !== "ticket");
