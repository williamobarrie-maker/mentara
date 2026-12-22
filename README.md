# Mentara

Between-session reflection for therapy clients and their practitioners.

MVP web app: Next.js on Vercel, Supabase (Sydney) for the database and logins, the Claude API for reflection prompts and practitioner summaries, and Resend for email.

> This app handles sensitive mental health information. Never commit secrets, API keys or real client data to this repository. Keys live only in Vercel's environment variables (and a local `.env.local`, which git ignores).

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
