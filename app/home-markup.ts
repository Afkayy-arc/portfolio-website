// Server-rendered markup for the homepage; public/home.js makes it interactive.
export const markup = `
<nav class="nav" id="nav">
  <span class="me">Muhammad Abdullah</span>
  <button class="find" id="find" aria-label="Search the site">Search <kbd>⌘K</kbd></button>
  <a href="#work">Work</a><a href="#path">Path</a><a class="cv" href="/CV/Full_Stack_CV.pdf" target="_blank" rel="noopener">CV</a>
  <a class="cta" href="mailto:m.abdullah.work.1385@gmail.com">Email me</a>
</nav>

<header class="hero">
  <canvas id="field" aria-hidden="true"></canvas>
  <h1 class="l1">From the database</h1>
  <p class="l2">to the AI on top.</p>
  <div class="sub">
    <p>I'm Muhammad Abdullah, a full-stack and AI engineer in Islamabad. I build AI agents, search and the apps around them, from the database to the screen.</p>
    <div class="acts"><a class="plain" href="#work">See the work</a><a class="btnw" href="mailto:m.abdullah.work.1385@gmail.com">Email me</a></div>
  </div>
</header>

<section class="story" id="story" style="height: 600vh">
  <div class="pin">
    <div class="steps" id="steps">
      <div class="rail"><i id="railFill"></i></div>
      <div class="step" data-k="noise"><div class="k">Scroll</div><h2>Every project starts as noise.</h2><p>Each one below is a mess of calls, seats, rows or text until the software gives it shape. Keep scrolling.</p></div>
      <div class="step" data-k="db"><div class="k">pg-doctor</div><h2>Rows that leaked, locked down.</h2><p>An agent finds security holes in a database, writes the fix and tests it in a throwaway copy. It fixed 28 of 36 held-out cases.</p></div>
      <div class="step" data-k="rag"><div class="k">Docs search</div><h2>9,492 sections, one right answer.</h2><p>A RAG search engine over the Postgres and Supabase docs. Related sections cluster together, and the question lands in the right one.</p></div>
      <div class="step" data-k="gpt"><div class="k">GPT from scratch</div><h2>A model that learned to write.</h2><p>My own tokenizer and transformer, trained on a laptop. Loss fell from 8.35 to 1.69 in 43 minutes.</p></div>
      <div class="step" data-k="voice"><div class="k">Talkvane</div><h2>A phone call, answered.</h2><p>An AI receptionist hears the caller, answers from the owner's documents and books the slot.</p></div>
      <div class="step" data-k="seats"><div class="k">TicketRush</div><h2>Every seat sold once.</h2><p>A ticket store built for the rush. It answered over a million requests in a local load test, and no seat was sold twice.</p></div>
    </div>
    <canvas id="morph" aria-hidden="true"></canvas>
  </div>
</section>

<section class="work" id="work">
  <h2 class="sec">See how they work.</h2>

  <article class="card" style="--i:0; --bg:#0f6b5f; --fg:#fff">
    <div><div class="tag"><span>AI agent, MCP server</span><span>1 of 5</span></div><h3>pg-doctor</h3>
      <p>Lets an AI assistant find and fix security holes in a Postgres or Supabase database. It can look but not change data, and every fix is tested in a throwaway copy first.</p>
      <div class="fig">28 of 36<small>held-out benchmark runs fixed, with a local model</small></div>
      <div class="chips"><span>Python</span><span>MCP</span><span>pgvector</span><span>Ollama</span></div>
      <div class="links"><a href="https://github.com/Afkayy-arc/pg-doctor">Source code</a></div></div>
    <div class="demo" id="d-db"><button class="btn" data-go>Scan the example database</button><pre class="term" data-out><span class="dim">Press the button to watch a scan, then a fix being tested.</span></pre><p class="note">A replay with made-up tables. The real tool connects to your own database, read-only.</p></div>
  </article>

  <article class="card" style="--i:1; --bg:#f2b33d; --fg:#2a1a00">
    <div><div class="tag"><span>RAG search engine</span><span>2 of 5</span></div><h3>Docs search</h3>
      <p>Ask a question about Postgres or Supabase in plain words and get the exact section of the docs that answers it.</p>
      <div class="fig">12 of 20<small>right section ranked first, after LLM reranking</small></div>
      <div class="chips"><span>pgvector</span><span>Embeddings</span><span>Reranking</span><span>Evaluation</span></div>
      <div class="links"><a href="https://github.com/Afkayy-arc/pg-doctor">Source code</a></div></div>
    <div class="demo" id="d-rag"></div>
  </article>

  <article class="card" style="--i:2; --bg:#b42f73; --fg:#fff">
    <div><div class="tag"><span>Language model</span><span>3 of 5</span></div><h3>GPT from scratch</h3>
      <p>A 12.3M-parameter model where I wrote every part: tokenizer, transformer, training loop and the engine that runs it in your browser.</p>
      <div class="fig">1.69<small>validation loss, down from 8.35</small></div>
      <div class="chips"><span>PyTorch</span><span>Transformers</span><span>JavaScript</span></div>
      <div class="links"><a href="https://afkayy-arc.github.io/gpt-from-scratch/">Live demo</a><a href="https://github.com/Afkayy-arc/gpt-from-scratch">Source code</a></div></div>
    <div class="demo" id="d-gpt"><button class="btn" data-go>Write a story</button><p class="storyText" data-out><span class="pr">Once upon a time,</span></p><p class="note">A real story from the trained model, replayed. The live demo runs the model itself.</p></div>
  </article>

  <article class="card" style="--i:3; --bg:#3346d8; --fg:#fff">
    <div><div class="tag"><span>AI receptionist</span><span>4 of 5</span></div><h3>Talkvane</h3>
      <p>Answers the phone from the owner's own documents, books the slot on the calendar and texts a confirmation.</p>
      <div class="fig">Live<small>with sign-up, Stripe billing and a hand-off to a person</small></div>
      <div class="chips"><span>Twilio</span><span>Pipecat</span><span>Deepgram</span><span>Groq</span></div>
      <div class="links"><a href="https://talkvane.vercel.app">Open Talkvane</a></div></div>
    <div class="demo" id="d-voice"><button class="btn" data-go>Play a test call</button><div class="call" data-out></div><p class="note">A replay of a test call. Open Talkvane to try the real one.</p></div>
  </article>

  <article class="card" style="--i:4; --bg:#ff7a2f; --fg:#2a0f00">
    <div><div class="tag"><span>Distributed ticketing system</span><span>5 of 5</span></div><h3>TicketRush</h3>
      <p>Sells tickets when everyone wants them at once. It never sells a seat twice, never charges twice, and keeps taking orders while payments are down.</p>
      <div class="fig">1,052,028<small>requests in about 64 seconds with none failed, in a local load test</small></div>
      <div class="chips"><span>TypeScript</span><span>PostgreSQL</span><span>Redis</span><span>RabbitMQ</span><span>Docker</span></div>
      <div class="links"><a href="/ticketrush">Live demo</a><a href="https://github.com/Afkayy-arc/ticketrush">Source code</a></div></div>
    <div class="demo" id="d-seats"><button class="btn" data-go>Send 200 buyers</button><div class="stageLine">Stage</div><div class="seats" aria-hidden="true"></div><p class="seatMsg" role="status">70 seats, and 200 people who want them.</p><p class="note">A small replay. In the live demo you can buy tickets yourself and switch off servers and payments.</p></div>
  </article>
</section>

<section class="light" id="path">
  <div class="wrap">
    <h2>Measured, not guessed.</h2>
    <div class="stats">
      <div><b>28/36</b><span>held-out database fixes by the agent</span></div>
      <div><b>9,492</b><span>doc sections in the search index</span></div>
      <div><b>40%</b><span>fewer no-shows for a dental clinic</span></div>
      <div><b>200+</b><span>appointments a month through that automation</span></div>
    </div>

    <h2>Five years of building.</h2>
    <div class="tl" id="tl">
      <div class="axis"><span></span><div class="years" id="years"></div><span></span></div>
    </div>
  </div>
</section>

<section class="end">
  <div class="wrap">
    <h2>Have something<br><b>that has to work?</b></h2>
    <div class="row2"><span>I reply within a working day.</span><a class="btnw" href="mailto:m.abdullah.work.1385@gmail.com">Email me</a></div>
  </div>
</section>




<dialog class="pal" id="pal" aria-label="Search">
  <input id="palQ" placeholder="Search projects, skills, CV…" autocomplete="off" aria-label="Search">
  <div class="ans" id="palAns" hidden aria-live="polite"></div>
  <ul id="palList" role="listbox"></ul>
</dialog>
`;
