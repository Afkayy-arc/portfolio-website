// Homepage behaviour: hero field, scroll story, demos, card flips and search.

const $ = (s, el = document) => el.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * (3 - 2 * t);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const COL = {}; const readCol = () => { const cs = getComputedStyle(document.documentElement), v = (n) => cs.getPropertyValue(n).trim();
  Object.assign(COL, { accent: v('--accent'), heroDot: v('--hero-dot'), deepAccent: v('--deep-accent'), deepDot: v('--deep-dot') }); }; readCol();
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* nav docks into a pill after the first screen */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("docked", scrollY > 60), { passive: true });

/* fit a canvas to its box at device resolution */
function fit(c) { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = r.width * d; c.height = r.height * d; const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); return { g, w: r.width, h: r.height }; }

/* ---------- hero: noise on the left settles into lanes on the right ---------- */
(() => {
  const c = $("#field"); let F = fit(c); addEventListener("resize", () => (F = fit(c)));
  const N = 900, lanes = 18, pts = Array.from({ length: N }, () => ({ x: rnd(), base: rnd(), ph: rnd() * 6.28, sp: .00025 + rnd() * .0004, lane: Math.floor(rnd() * lanes), a: rnd() * 2 + 1 }));
  const draw = (t) => {
    const { g, w, h } = F; g.clearRect(0, 0, w, h);
    const top = h * .3, band = h * .4;
    for (const p of pts) {
      if (!reduce) p.x += p.sp; if (p.x > 1.02) p.x = -.02;
      const s = ease(clamp((p.x - .3) / .35));
      const yNoise = p.base + Math.sin(t * .0006 * p.a + p.ph + p.x * 9) * .18;
      const yLane = (p.lane + .5) / lanes;
      const y = top + band * (yNoise * (1 - s) + yLane * s);
      const lime = s > .6 && p.lane === 11;
      g.fillStyle = lime ? COL.accent : `rgba(${COL.heroDot},${.25 + s * .55})`;
      g.fillRect(p.x * w, y, lime ? 2.6 : 1.8, lime ? 2.6 : 1.8);
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();

/* ---------- morph: one set of dots becomes each project ---------- */
const N = 720;
const SHAPES = {
  noise: () => Array.from({ length: N }, () => [rnd(), rnd(), 0]),
  db: () => { const out = []; for (let r = 0; r < 12; r++) for (let c = 0; c < 60; c++) out.push([.1 + c / 59 * .8, .2 + r / 11 * .6, r === 3 || r === 8 ? 1 : 0]); return out; },
  rag: () => { const out = [], k = 9; for (let i = 0; i < k; i++) { const a = i / k * 6.283, cx = .5 + Math.cos(a) * .3, cy = .5 + Math.sin(a) * .3;
      for (let j = 0; j < N / k; j++) { const rr = Math.sqrt(rnd()) * .075, aa = rnd() * 6.283; out.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr, i === 2 ? 1 : 0]); } } return out; },
  gpt: () => { const L = [[0, 8.35], [500, 2.9], [1000, 2.32], [2000, 2.0], [3000, 1.87], [4000, 1.79], [5000, 1.74], [6000, 1.71], [6500, 1.69]];
    const loss = (s) => { for (let i = 1; i < L.length; i++) if (s <= L[i][0]) { const [a, b] = [L[i - 1], L[i]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); } return 1.69; };
    const out = []; for (let i = 0; i < 480; i++) { const s = i / 479 * 6500; out.push([.14 + s / 6500 * .76, .2 + (8.6 - loss(s)) / 7.4 * .6, 1]); }
    for (let i = 0; i < 150; i++) out.push([.12 + i / 149 * .8, .82, 0]); for (let i = 0; i < 90; i++) out.push([.12, .16 + i / 89 * .66, 0]); return out; },
  voice: () => { const out = [], bars = 60, per = N / bars; for (let b = 0; b < bars; b++) { const x = .1 + b / (bars - 1) * .8, env = Math.sin(b / (bars - 1) * Math.PI);
      const hgt = .06 + env * (.25 + .2 * Math.abs(Math.sin(b * .9) * Math.cos(b * .37)));
      for (let j = 0; j < per; j++) out.push([x, .5 + (j / (per - 1) - .5) * hgt * 2, b > 22 && b < 38 ? 1 : 0]); } return out; },
  seats: () => { const out = [], held = new Set([77, 140, 141, 333, 512, 600]); for (let r = 0; r < 18; r++) for (let c = 0; c < 40; c++) {
      const x0 = c / 39, x = .1 + x0 * .8 + (c >= 13 ? .012 : 0) + (c >= 27 ? .012 : 0), y = .24 + r * .032 + .22 * (x0 - .5) ** 2;
      out.push([x, y, held.has(r * 40 + c) ? 1 : 0]); } return out; },
};
const ORDER = ["noise", "db", "rag", "gpt", "voice", "seats"];
const TARGETS = ORDER.map((k) => SHAPES[k]());
(() => {
  const c = $("#morph"), story = $("#story"), steps = [...document.querySelectorAll(".step")], fill = $("#railFill");
  let F = fit(c); addEventListener("resize", () => (F = fit(c)));
  const delay = Array.from({ length: N }, (_, i) => ((i * 37) % N) / N * .35);
  let last = -1;
  const frame = (t) => {
    const r = story.getBoundingClientRect(), span = story.offsetHeight - innerHeight;
    const p = clamp(-r.top / span) * (ORDER.length - 1), i = Math.min(Math.floor(p), ORDER.length - 2), f = p - i;
    const on = Math.round(p); if (on !== last) { steps.forEach((s, k) => s.classList.toggle("on", k === on)); last = on; }
    fill.style.height = (p / (ORDER.length - 1) * 100) + "%";
    const { g, w, h } = F; g.clearRect(0, 0, w, h);
    const S = Math.min(w, h), ox = (w - S) / 2, oy = (h - S) / 2, A = TARGETS[i], B = TARGETS[i + 1];
    for (let n = 0; n < N; n++) {
      const k = ease(clamp((f * 1.35 - delay[n]))), a = A[n], b = B[n];
      let x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; const hi = a[2] + (b[2] - a[2]) * k;
      if (!reduce) { x += Math.sin(t * .001 + n) * .0025; y += Math.cos(t * .0012 + n * 1.3) * .0025; }
      g.fillStyle = hi > .5 ? COL.deepAccent : `rgba(${COL.deepDot},.78)`;
      const sz = hi > .5 ? 3.2 : 2.4; g.fillRect(ox + x * S - sz / 2, oy + y * S - sz / 2, sz, sz);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

/* ---------- demos inside the cards ---------- */
const go = (id, fn) => { const d = document.getElementById(id), b = $("[data-go]", d);
  b.onclick = async () => { b.disabled = true; await fn($("[data-out]", d)); b.disabled = false; b.textContent = b.textContent.replace(/^(Scan|Write|Play)\b.*/, "Run it again"); }; };

go("d-db", async (t) => { t.innerHTML = "";
  for (const [l, w] of [['<span class="dim">$ diagnose</span>', 300], ['<span class="crit">critical</span>  public.notes     readable by anyone, row level security is off', 400],
    ['<span class="crit">critical</span>  public.comments  anyone can post as anyone', 400], ['<span class="warn">warning </span>  public.tasks     foreign key without an index', 400], ['', 150],
    ['<span class="dim">$ agent "Notes are private to their owner"</span>', 450], ['writing a migration, then testing it in a sandbox…', 900],
    ['<span class="dim">  alter table notes enable row level security;</span>', 200], ['<span class="dim">  create policy own_notes on notes to authenticated</span>', 200],
    ['<span class="dim">    using (user_id = (select auth.uid()));</span>', 400], ['<span class="ok">passed</span>    0 findings left, 0 rows lost', 0]]) { t.innerHTML += l + "\n"; await sleep(w); } });

const STORY = " there was a loyal dog named Spot. Spot loved to help his friends. One sunny day, he saw a big, scary cat stuck in a tree. Spot wanted to help the cat, so he barked loudly. \"Come help me!\" said the cat.";
go("d-gpt", async (o) => { o.innerHTML = '<span class="pr">Once upon a time,</span>'; const n = o.appendChild(document.createTextNode(""));
  for (const w of STORY.match(/\S+\s*|\s+/g)) { n.textContent += w; await sleep(40); } });

go("d-voice", async (c) => { c.innerHTML = "";
  for (const [k, t] of [["c", "Hi, do you have anything for a cleaning on Thursday?"], ["a", "Yes, Thursday has 11:30 or 4:15. Which works better?"], ["c", "4:15, please. It's for Sara."],
    ["a", "Booked for Thursday at 4:15. I've texted you the details."], ["s", "Added to the calendar, confirmation sent by text"]]) {
    const b = document.createElement("div"); b.className = "bubble k-" + k; b.textContent = t; c.appendChild(b); await sleep(800); } });

const seen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; seen.unobserve(e.target); const b = $("[data-go]", e.target); if (!b.disabled) b.click(); }), { threshold: .35 });
["d-db", "d-gpt", "d-voice"].forEach((id) => seen.observe(document.getElementById(id)));

/* real results saved from the docs index (keyword stage) */
const RAG = [
 {
  "q": "My policy is slow because auth.uid() runs for every row",
  "hits": [
   [
    "Row Level Security › Secure a table with RLS › Write a policy for each operation",
    "UPDATE policies",
    "Supabase",
    "https://supabase.com/docs/guides/database/postgres/row-level-security#update-policies",
    "You can specify update policies by combining the using and with check expressions. The using clause decides which existing rows can be updated. The with check clause decides what the resulting row is allowed to l…"
   ],
   [
    "Row Level Security performance",
    "Avoid joins in policy expressions",
    "Supabase",
    "https://supabase.com/docs/guides/database/postgres/row-level-security-performance#avoid-joins-in-policy-expressions",
    "You can often rewrite a policy to avoid a join between the source and the target table. Fetch the relevant data from the target table into an array or set instead, then use an in or any operation in your filter. This…"
   ],
   [
    "Row Level Security › Secure a table with RLS",
    "Call functions with select",
    "Supabase",
    "https://supabase.com/docs/guides/database/postgres/row-level-security#call-functions-with-select",
    "You can use select statement to improve policies that use functions. For example, instead of this: sql create policy \"rls_test_select\" on test_table to authenticated using ( auth.uid() = user_id );  You can do:…"
   ]
  ]
 },
 {
  "q": "How do I write a safe security definer function?",
  "hits": [
   [
    "CREATE FUNCTION",
    "Writing SECURITY DEFINER Functions Safely",
    "Postgres",
    "https://www.postgresql.org/docs/17/sql-createfunction.html#SQL-CREATEFUNCTION-SECURITY",
    "search_path configuration parameter use in securing functions createrole_self_grant configuration parameter use in securing functions Because a SECURITY DEFINER function is executed with the privileges of the user that o…"
   ],
   [
    "Row Level Security › RLS reference",
    "Use security definer functions",
    "Supabase",
    "https://supabase.com/docs/guides/database/postgres/row-level-security#use-security-definer-functions",
    "A \"security definer\" function runs using the same role that _created_ the function. This means that if you create a role with a superuser (like postgres), then that function will have bypassrls privileges. For exampl…"
   ],
   [
    "Database functions › Secure a database function",
    "Security definer vs invoker",
    "Supabase",
    "https://supabase.com/docs/guides/database/functions#security-definer-vs-invoker",
    "Postgres runs a function either as the user _calling_ it (invoker) or as its _creator_ (definer). For example: sql create or replace function hello_world() returns text language plpgsql security definer set search…"
   ]
  ]
 },
 {
  "q": "Should I index foreign key columns?",
  "hits": [
   [
    "Data Definition › Constraints",
    "Foreign Keys",
    "Postgres",
    "https://www.postgresql.org/docs/17/ddl-constraints.html#DDL-CONSTRAINTS-FK",
    "A foreign key must reference columns that either are a primary key or form a unique constraint, or are columns from a non-partial unique index. This means that the referenced columns always have an index to allow effici…"
   ],
   [
    "spi — Server Programming Interface features/examples",
    "refint — Functions for Implementing Referential Integrity",
    "Postgres",
    "https://www.postgresql.org/docs/17/contrib-spi.html#CONTRIB-SPI-REFINT",
    "CREATE TRIGGER mytrigger BEFORE INSERT OR UPDATE ON referencing_table FOR EACH ROW EXECUTE PROCEDURE check_primary_key ( 'column A', 'column B', -- referencing table columns 'myschema.\"referenced table\"', -- referenced t…"
   ],
   [
    "CREATE TABLE",
    "Parameters",
    "Postgres",
    "https://www.postgresql.org/docs/17/sql-createtable.html",
    "Produce an error indicating that the deletion or update would create a foreign key constraint violation. If the constraint is deferred, this error will be produced at constraint check time if there still exist any refer…"
   ]
  ]
 }
];
(() => { const d = $("#d-rag");
  d.innerHTML = `<form class="search"><input aria-label="Question" placeholder="Ask about Postgres or Supabase"><button class="btn">Search</button></form>
    <div class="asks">${RAG.map((r, i) => `<button type="button" data-i="${i}">${esc(r.q)}</button>`).join("")}</div><ol class="hits"></ol>
    <p class="note">Saved results from keyword search over the 9,492 sections, unedited. The 12 of 20 score is for vector search with LLM reranking, which runs on a local model and isn't live here.</p>`;
  const show = (i) => { $("input", d).value = RAG[i].q; d.querySelectorAll(".asks button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.i === i));
    $(".hits", d).innerHTML = RAG[i].hits.map(([crumb, t, src, url, body]) => `<li><small>${esc(crumb)}</small><a href="${url}">${esc(t)}</a><span class="src">${src}</span><p>${esc(body)}</p></li>`).join(""); };
  $(".asks", d).onclick = (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); };
  $("form", d).onsubmit = (e) => { e.preventDefault(); const v = $("input", d).value.trim().toLowerCase(), i = RAG.findIndex((r) => r.q.toLowerCase() === v);
    if (i >= 0) show(i); else $(".hits", d).innerHTML = `<li><p>This page only has the three saved questions above. The full engine runs locally; the code is on GitHub.</p></li>`; };
  show(0); })();

(() => { const d = $("#d-seats"), grid = $(".seats", d), n = 70, sold = new Set([3, 4, 17, 18, 30, 44, 45, 58]); let held = new Set([9, 23, 37]), mine = null;
  grid.innerHTML = Array.from({ length: n }, (_, i) => `<button class="seat" data-i="${i}" aria-label="Seat ${String.fromCharCode(65 + Math.floor(i / 14))}${i % 14 + 1}"></button>`).join("");
  const paint = () => grid.querySelectorAll(".seat").forEach((s) => { const i = +s.dataset.i; s.className = "seat" + (sold.has(i) ? " sold" : i === mine ? " mine" : held.has(i) ? " held" : ""); });
  grid.onclick = (e) => { const s = e.target.closest(".seat"); if (!s) return; const i = +s.dataset.i, l = s.getAttribute("aria-label");
    $(".seatMsg", d).textContent = sold.has(i) ? `${l} is sold.` : held.has(i) ? `${l} is locked by a buyer paying now. Pick another.` : (mine = i, `${l} is locked for you while you pay. Anyone else is turned away.`); paint(); };
  paint(); if (!reduce) setInterval(() => { const free = [...Array(n).keys()].filter((i) => !sold.has(i) && i !== mine && !held.has(i));
    held = new Set([...held].slice(1)); held.add(free[Math.floor(Math.random() * free.length)]); paint(); }, 2500); })();

/* ---------- timeline: bars grow as it scrolls into view ---------- */
(() => {
  const Y0 = 2021.5, Y1 = 2027.1, pos = (y) => ((y - Y0) / (Y1 - Y0) * 100).toFixed(2) + "%", NOW = 2026.99;
  $("#years").innerHTML = [2022, 2023, 2024, 2025, 2026, 2027].map((y) => `<span style="left:${pos(y)}">${y}</span>`).join("");
  const rows = [["B.S. Computer Science", "FAST NUCES, Islamabad", 2021.67, 2025.42, "4 yrs"], ["Backend database intern", "ROBX.AI", 2022.25, 2022.75, "6 mo"],
    ["Full-stack intern", "IT Solera", 2023.5, 2023.75, "3 mo"], ["AI Engineer", "DevMechanix", 2025.08, 2025.83, "9 mo"],
    ["Software Developer, now Team Lead", "Twodotzero, Barcelona (remote)", 2025.83, NOW, "now"]];
  const tl = $("#tl");
  tl.insertAdjacentHTML("beforeend", rows.map(([t, s, a, b, len]) => `<div class="row"><div><b>${t}</b><small>${s}</small></div>
    <div class="track"><i class="${len === "now" ? "now" : ""}" style="left:${pos(a)}; width:calc(${pos(b)} - ${pos(a)})"></i></div><div class="len">${len}</div></div>`).join(""));
  const bars = [...tl.querySelectorAll(".track i")];
  const upd = () => { const r = tl.getBoundingClientRect(), p = clamp((innerHeight - r.top) / (r.height + innerHeight * .3));
    bars.forEach((b, i) => b.style.setProperty("--g", reduce ? 1 : ease(clamp(p * 1.8 - i * .12)))); };
  addEventListener("scroll", upd, { passive: true }); upd();
})();


/* ---------- how it's built: flip each card to a diagram and four short points ---------- */
const BUILT = {
  db: { nodes: [["AI assistant", "Claude, Cursor or any MCP client"], ["MCP server", "8 checks, schema and query tools"], ["Read-only session", "Postgres blocks every write"], ["Agent", "drafts a migration"], ["Sandbox database", "re-checks, counts lost rows"]],
    points: [["Read-only by Postgres, not by regex", "A read-only transaction, a statement timeout and a cursor around one statement. No SQL text filtering."],
      ["Checks are catalog queries", "RLS switched off, always-true policies, definer views, unindexed foreign keys and more."],
      ["A hand-written agent loop", "Four tools: describe a table, search the docs, test a migration, submit. It can only submit what passed."],
      ["A fresh sandbox per attempt", "The fix runs as a normal user, then hidden tests check who can read and write."]] },
  rag: { nodes: [["Docs", "Postgres 17 and Supabase guides"], ["Chunker", "one piece per section, with its link"], ["Embeddings", "nomic-embed-text on Ollama"], ["pgvector", "HNSW index, 9,492 sections"], ["LLM rerank", "picks the best of the top hits"]],
    points: [["Split along headings", "Every result links to an exact section of the docs, not just a page."],
      ["Four methods, measured", "Keyword, vector, hybrid and vector with reranking, on 40 hand-written questions."],
      ["Reranking won", "Right section first 12 times in 20, against 8 for vector alone, at about 2.7 seconds."],
      ["A fair test", "Questions were split so tuning never saw the 20 used for the final numbers."]] },
  gpt: { nodes: [["Tokenizer", "byte-level BPE, 4,096 tokens"], ["Transformer", "6 layers, 6 heads, 12.3M parameters"], ["Training", "AdamW, cosine schedule, Apple M5"], ["Export", "float16 weights, 24.6 MB"], ["Your browser", "JavaScript with a KV cache"]],
    points: [["Every part written by hand", "Tokenizer, attention, training loop and inference. No model libraries."],
      ["Trained on a laptop", "6,500 steps on 53M tokens of TinyStories in 43 minutes."],
      ["Loss 8.35 to 1.69", "From random guessing to short, coherent children's stories."],
      ["Same answers in the browser", "A test checks the JavaScript engine picks the same tokens as PyTorch."]] },
  voice: { nodes: [["Phone call", "Twilio"], ["Live audio", "Pipecat, Deepgram"], ["Answer", "Groq, the owner's documents"], ["Booking", "Cal.com"], ["Text", "confirmation to the caller"]],
    points: [["One system, many businesses", "Each business's data is walled off in the database itself."],
      ["Safe by default", "Outgoing calls pass fraud checks, and each owner's AI keys sit in an encrypted vault."],
      ["Answers from real documents", "The receptionist answers from what the owner uploads, not from guesses."],
      ["A real product", "Sign-up, usage billing through Stripe and a hand-off to a person."]] },
  seats: { nodes: [["Seat designer", "Fabric.js canvas"], ["Seat picked", "React"], ["Seat locked", "PHP API"], ["Payment", "Stripe"], ["Seat sold", "MySQL"]],
    points: [["Lock before payment", "The first buyer holds the seat. Everyone else is refused straight away, not after paying."],
      ["One seat, one ticket", "The booking API locks the seat, so two buyers can never pay for the same one."],
      ["Smooth past 1,000 seats", "The designer draws the venue on a canvas, so big maps stay responsive."],
      ["Built for venues", "Drag-and-drop layout, payments and an admin dashboard in one platform."]] },
};
function flow(nodes) {
  const W = 360, bh = 58, gap = 30, H = nodes.length * (bh + gap) - gap;
  let g = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${nodes.map((n) => n[0]).join(", then ")}">`;
  nodes.forEach(([t, sub], i) => { const y = i * (bh + gap);
    g += `<rect x="1" y="${y + 1}" width="${W - 2}" height="${bh}" rx="12" fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-opacity=".55"/>
      <text x="18" y="${y + 25}" font-size="16" font-weight="600" fill="currentColor">${t}</text>
      <text x="18" y="${y + 45}" font-size="13" fill="currentColor" opacity=".75">${sub}</text>`;
    if (i < nodes.length - 1) g += `<path d="M${W / 2} ${y + bh + 4} v${gap - 10}" stroke="currentColor" stroke-width="1.6"/><path d="M${W / 2 - 5} ${y + bh + gap - 10} l5 6 l5 -6" fill="none" stroke="currentColor" stroke-width="1.6"/>`; });
  return g + "</svg>";
}
const KEYS = ["db", "rag", "gpt", "voice", "seats"];
document.querySelectorAll(".card").forEach((card, i) => {
  const k = KEYS[i], b = BUILT[k], name = card.querySelector("h3").textContent; card.id = "c-" + k;
  const front = document.createElement("div"); front.className = "face front"; front.append(...card.childNodes);
  const back = document.createElement("div"); back.className = "face back"; back.setAttribute("aria-hidden", "true");
  back.innerHTML = `<div>${flow(b.nodes)}</div><div><div class="tag"><span>How it's built</span><span>${name}</span></div><h3>${name}, under the hood</h3>
    <ul>${b.points.map(([h, t]) => `<li><b>${h}</b>${t}</li>`).join("")}</ul><button class="flipBtn" data-flip>Back to the demo</button></div>`;
  const flip = document.createElement("div"); flip.className = "flip"; flip.append(front, back); card.append(flip);
  if (!front.querySelector(".links")) front.firstElementChild.insertAdjacentHTML("beforeend", '<div class="links"></div>');
  front.querySelector(".links").insertAdjacentHTML("beforeend", `<button class="flipBtn" data-flip>How it's built</button>`);
  card.addEventListener("click", (e) => { if (!e.target.closest("[data-flip]")) return;
    const on = card.classList.toggle("flipped"); front.setAttribute("aria-hidden", on); back.setAttribute("aria-hidden", !on);
    front.inert = on; back.inert = !on; (on ? back : front).querySelector("[data-flip]").focus({ preventScroll: true }); });
  back.inert = true;
});
if (reduce) document.querySelectorAll(".flip").forEach((f) => (f.style.transition = "none"));

/* ---------- search: projects, skills, sections and links ---------- */
const goTo = (sel) => () => document.querySelector(sel).scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
const openUrl = (u) => () => window.open(u, "_blank", "noopener");
const PROJ = { db: "pg-doctor", rag: "Docs search", gpt: "GPT from scratch", voice: "Talkvane", seats: "Tickly" };
const SK = [["Python", ["db", "rag", "gpt", "voice"]], ["PostgreSQL", ["db", "rag"]], ["Supabase", ["db", "voice"]], ["pgvector", ["rag"]], ["MCP servers", ["db"]],
  ["AI agents", ["db"]], ["RAG", ["rag"]], ["LLM evaluation", ["db", "rag"]], ["Ollama", ["db", "rag"]], ["PyTorch", ["gpt"]], ["Transformers", ["gpt"]], ["JavaScript", ["gpt"]],
  ["Next.js", ["voice"]], ["Twilio", ["voice"]], ["Pipecat", ["voice"]], ["Deepgram", ["voice"]], ["Groq", ["voice"]], ["Stripe", ["voice", "seats"]],
  ["React", ["seats"]], ["PHP", ["seats"]], ["MySQL", ["seats"]], ["Fabric.js", ["seats"]], ["Docker", ["db"]]];
const ITEMS = [
  ...[["Download my CV", "PDF", openUrl("/CV/Full_Stack_CV.pdf")], ["Email me", "m.abdullah.work.1385@gmail.com", () => (location.href = "mailto:m.abdullah.work.1385@gmail.com")],
     ["GitHub", "Afkayy-arc", openUrl("https://github.com/Afkayy-arc")], ["LinkedIn", "afkayyy", openUrl("https://linkedin.com/in/afkayyy")]].map(([t, s, run]) => ({ g: "Links", t, s, run })),
  ...Object.entries(PROJ).map(([k, t]) => ({ g: "Projects", t, s: "Try it", run: goTo("#c-" + k) })),
  ...Object.entries(PROJ).map(([k, t]) => ({ g: "How it's built", t: `How ${t} is built`, s: "Flip the card", run: () => { const c = document.querySelector("#c-" + k); goTo("#c-" + k)(); if (!c.classList.contains("flipped")) setTimeout(() => c.querySelector("[data-flip]").click(), 500); } })),
  ...SK.map(([t, ps]) => ({ g: "Skills", t, s: "Used in " + ps.map((k) => PROJ[k]).join(", "), run: goTo("#c-" + ps[0]) })),
  { g: "On this page", t: "Open the desktop version", s: "The old interactive desktop", run: () => (location.href = "/desktop") },
  ...[["The scroll story", "#story"], ["All projects", "#work"], ["Numbers I measured", "#path"], ["Career timeline", "#tl"]].map(([t, sel]) => ({ g: "On this page", t, s: "", run: goTo(sel) })),
];
(() => {
  const dlg = $("#pal"), q = $("#palQ"), list = $("#palList"); let shown = [], sel = 0;
  const render = () => {
    const v = q.value.trim().toLowerCase();
    shown = v ? ITEMS.filter((it) => (it.t + " " + it.s + " " + it.g).toLowerCase().includes(v)) : ITEMS.filter((it) => it.g !== "Skills" && it.g !== "How it's built").concat(ITEMS.filter((it) => it.g === "Skills").slice(0, 6));
    if (v.length > 1) { const askIt = { g: "Ask", t: `Ask: "${q.value.trim()}"`, s: "Answered by my assistant", keep: true, run: () => ask(q.value.trim()) };
      const question = !shown.length || v.includes("?") || v.split(/\s+/).length >= 4; shown = question ? [askIt, ...shown] : [...shown, askIt]; }
    sel = Math.min(sel, Math.max(shown.length - 1, 0)); let last = "";
    list.innerHTML = shown.length ? shown.map((it, i) => (it.g !== last ? `<li class="grp" role="presentation">${(last = it.g)}</li>` : "") +
      `<li class="it" role="option" data-i="${i}" aria-selected="${i === sel}"><span>${it.t}</span><small>${it.s}</small></li>`).join("")
      : `<li class="none">Nothing matches "${q.value.replace(/[<&]/g, "")}". Try a skill like Python or a project name.</li>`;
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  };
  const run = (i) => { const it = shown[i]; if (!it) return; if (it.keep) return it.run(); dlg.close(); it.run(); };
  /* questions go to the same assistant as the desktop chat, and the answer streams in */
  const ans = $("#palAns"), history = [];
  const JUMP = { tickly: "#c-seats", talkvane: "#c-voice", projects: "#work", experience: "#tl", about: "#story" };
  async function ask(question) {
    history.push({ role: "user", content: question.slice(0, 1000) });
    q.value = ""; q.placeholder = "Ask a follow-up, or search"; render();
    ans.hidden = false; ans.innerHTML = `<p class="q"></p><p class="a">Thinking…</p>`; ans.querySelector(".q").textContent = question;
    const out = ans.querySelector(".a"); let text = "";
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) });
      if (!res.ok) { const e = await res.json().catch(() => ({})); out.textContent = e.error || "The assistant is unavailable right now. Email works too."; history.pop(); return; }
      const rd = res.body.getReader(), dec = new TextDecoder();
      for (;;) { const { done, value } = await rd.read(); if (done) break; text += dec.decode(value, { stream: true });
        out.textContent = text.replace(/\n?\[\[[^\]]*\]?\]?\s*$/, "").trim() || "Thinking…"; }
    } catch { out.textContent = "Couldn't reach the assistant. Check your connection, or email me."; history.pop(); return; }
    const tag = text.match(/\[\[open:\s*([a-z]+)\s*\]\]/), clean = text.replace(/\[\[[^\]]*\]\]/g, "").trim();
    out.textContent = clean; history.push({ role: "assistant", content: clean });
    const app = tag?.[1];
    const act = app === "cv" ? ["Download my CV", () => window.open("/CV/Full_Stack_CV.pdf", "_blank", "noopener")]
      : app === "contact" ? ["Email me", () => (location.href = "mailto:m.abdullah.work.1385@gmail.com")]
      : JUMP[app] ? ["Show me", () => { dlg.close(); goTo(JUMP[app])(); }] : null;
    if (act) { const b = document.createElement("button"); b.className = "go"; b.textContent = act[0]; b.onclick = act[1]; ans.append(b); }
  }
  const open = () => { q.value = ""; sel = 0; render(); dlg.showModal(); q.focus(); };
  q.placeholder = "Search projects, skills, CV, or ask a question";
  $("#find").addEventListener("click", open);
  addEventListener("keydown", (e) => { if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName))) { e.preventDefault(); open(); } });
  q.addEventListener("input", () => { sel = 0; render(); });
  q.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length; render(); } else if (e.key === "Enter") run(sel); });
  list.addEventListener("click", (e) => { const li = e.target.closest(".it"); if (li) run(+li.dataset.i); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();
