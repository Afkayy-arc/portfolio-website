# Muhammad Abdullah, portfolio

A portfolio that works like a small desktop: each project is an app you can use. Next.js 15 (App Router), React 19, TypeScript and plain CSS, with no UI libraries.

## Editing content

Everything comes from `constants/data.ts`: profile, projects, tools, experience and the "How I built it" text. The apps, the summary page, search and the chat assistant all read from it.

Instant answers for search and chat are in `lib/answers.ts`. Tool questions ("have you used Stripe?") are worked out from the project tags.

## How it fits together

```
app/
  page.tsx              the desktop, with the server-rendered summary inside it
  error.tsx             shows the summary if the desktop ever breaks
  api/chat/             Gemini assistant, streaming, 20 second limit across the model chain
  api/contact/          contact form: validation, rate limit, email
  api/status/           Islamabad weather, cached for 30 minutes
components/
  Summary.tsx           the one-page version, also what search engines and no-JS visitors get
  desktop/
    store.tsx           open windows, bookings, notifications
    settings.tsx        wallpaper, time of day, weather, sound
    Window.tsx          dragging, snapping, "How I built it"
    apps/               one file per app, registered in apps/index.ts
lib/                    answers, chat client, dates, weather, email
test/                   unit tests for lib
```

To add an app: add its id and label in `constants/data.ts`, an icon in `icons.tsx`, a size in `sizes.ts` and the component in `apps/index.ts`. TypeScript reports whichever one is missing.

## Running

```bash
npm install
cp .env.example .env.local
npm run dev
npm test
npm run build && npm start
```

Without the keys the site still works: chat falls back to the instant answers, and the contact form asks people to email instead.

## Environment

| Variable | Purpose |
|---|---|
| `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `RECIPIENT_EMAIL` | Contact form delivery |
| `RATE_LIMIT_MAX_REQUESTS`, `RATE_LIMIT_WINDOW_MS` | Contact form limit (default 3 an hour per IP, in memory) |
| `NEXT_PUBLIC_SITE_URL` | Only needed for a custom domain. Otherwise Vercel's production domain is used |
| `GEMINI_API_KEY` | Chat assistant. The models are listed in `app/api/chat/route.ts`. Free keys have a small daily limit per model, so common questions are answered without it |
