# Frisco Tennis Hub

A community web app for the Frisco ISD high school tennis community. Players
sign in, share their UTR (Universal Tennis Rating), and post tips and content
for the community.

This repository contains the initial scaffold — directory structure, config,
and integration stubs. UI has intentionally not been built yet.

## Tech stack

- **Framework:** [Next.js 14](https://nextjs.org) with the App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS (tennis-themed palette: court green, navy, white, gold)
- **Backend:** Next.js Route Handlers (`app/api/**`)
- **Database:** [Supabase](https://supabase.com) (PostgreSQL)
- **Auth:** [NextAuth.js](https://next-auth.js.org) with the Google OAuth provider
- **Deployment:** Ready for [Vercel](https://vercel.com)

## Project structure

```
app/
  (auth)/signin/        # sign-in route (placeholder)
  api/
    auth/[...nextauth]/ # NextAuth.js route handler
    posts/              # community posts API (placeholder)
    profile/            # profile API (placeholder)
    utr/                # UTR API (placeholder)
  dashboard/            # authenticated dashboard (placeholder)
  feed/                 # community feed (placeholder)
  posts/                # post composer / list (placeholder)
  profile/[username]/   # public player profiles (placeholder)
  layout.tsx            # root layout
  page.tsx              # landing page
  globals.css           # Tailwind entry + base styles
components/             # reusable UI components (to be added)
lib/
  auth.ts               # NextAuth options (Google provider)
  supabase.ts           # Supabase client (browser + admin)
types/
  next-auth.d.ts        # NextAuth session type augmentation
tailwind.config.ts      # Tennis-themed color palette
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and fill in credentials:

   ```bash
   cp .env.local.example .env.local
   ```

   Required variables:

   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` — Google OAuth credentials
   - `NEXTAUTH_SECRET` — `openssl rand -base64 32`
   - `NEXTAUTH_URL` — e.g. `http://localhost:3000`
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public Supabase keys
   - `SUPABASE_SERVICE_ROLE_KEY` — server-only admin key

3. Run the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Deployment

The project is deployment-ready for Vercel. Import the repo in Vercel, set the
same environment variables from `.env.local.example` in the Vercel project
settings, and deploy.
