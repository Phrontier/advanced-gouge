# Advanced Gouge

A lightweight deck-based study app with Supabase-backed progress and Cloudflare Pages deployment.

## Local Development

```bash
npm install
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` to enable Supabase persistence. Without those values, the app runs against bundled seed data and local browser state.

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`

## Supabase

Apply the SQL in `supabase/migrations` to create the deck, card, and user-progress tables. Seed examples live in `supabase/seed.sql`.
