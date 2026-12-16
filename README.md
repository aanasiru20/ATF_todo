# Lists — a small to-do list app

## What was built
A multi-user to-do list app: email/password signup and login, per-user lists,
items within lists (add/edit/toggle done/delete), open-item counts, and
server-enforced data isolation between users.

## Stack and hosting
- **Framework:** Next.js 14 (App Router), TypeScript
- **Auth + database:** Supabase (Postgres + built-in email/password auth)
- **Data isolation:** Postgres Row Level Security policies (see
  `supabase/schema.sql`) — enforced in the database itself, not just in the
  app's code, so it holds even against a direct API request with someone
  else's list/item ID.
- **Hosting:** [FILL IN — e.g. Vercel, at https://your-app.vercel.app]

## Run it locally
1. Create a free project at supabase.com.
2. In the Supabase SQL editor, run `supabase/schema.sql` once to create the
   tables and RLS policies.
3. In Supabase → Authentication → Providers, confirm email/password is
   enabled. For local testing, consider turning **off** "Confirm email" under
   Authentication → Settings, so test accounts can log in immediately.
4. Copy `.env.local.example` to `.env.local` and fill in your project's URL
   and anon key (Supabase → Project Settings → API).
5. Install and run:
   ```
   npm install
   npm run dev
   ```
6. Open http://localhost:3000 — you'll be redirected to `/signup`.

## Known issues / out of scope for this warm-up
- No stretch goals implemented (due dates, drag-and-drop, filters, OAuth,
  sharing, CI, dark mode) — focus was the required feature list only.
- If Supabase's "Confirm email" is left on in production, a new signup won't
  be able to log in until they click the confirmation email link; the judge
  test account should be created with that setting off, or pre-confirmed.
- Basic styling only; not pixel-polished, but responsive from phone to
  desktop width.

## Test account
- Email: [FILL IN]
- Password: [FILL IN]
- Has one list with a mix of open and done items, seeded for judging.
