# Pinpoint Landing

Marketing site for Pinpoint — built with React, TypeScript, Vite, and Tailwind CSS v4.

## Develop

```bash
npm install
npm run dev
```

## Structure

- `src/components/` — page sections (Navbar, Hero, Solutions, WhyChooseUs, FAQ, Contact, Footer) and the "Get Started" lead modal
- `src/lib/constants.ts` — nav links, social links, and the App Store URL for Pinpoint Driver
- `api/` — Vercel serverless functions (`lead.ts`, `contact.ts`) backing the two forms
- `server.js` — Express server with the same two endpoints, used when deploying as a Node web service (e.g. Render) instead of Vercel functions

Both form handlers currently **validate and log, then return success** — they don't send email or write to a database yet. Wire `api/lead.ts` / `api/contact.ts` (and the matching routes in `server.js`) to whatever you use for that (Resend, Firestore, Airtable, etc.) before relying on them for real leads.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — it auto-detects Vite, and `api/*.ts` becomes serverless functions automatically. No extra config needed (`vercel.json` is included for clarity).

Or via CLI:

```bash
npm i -g vercel
vercel
```

## Deploy to Render

Render's static-site product can't run the `/api` routes, so this deploys as a **Web Service** instead — `server.js` serves the built app and implements the same two endpoints.

1. Push this repo to GitHub.
2. In Render, "New +" → "Blueprint", point it at this repo — `render.yaml` configures the service (`npm install && npm run build` to build, `npm run start` to run).

Or manually create a Web Service with:
- Build command: `npm install && npm run build`
- Start command: `npm run start`
