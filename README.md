# Modern Homes

An e-commerce application for sanitary ware, built with Next.js 16, Supabase and Cloudinary. It includes a product catalog, customer authentication, cart and administrative routes.

[View website](https://modern-homes-sage.vercel.app)

## Setup

1. Copy `.env.example` to `.env.local` and fill in credentials.
2. Run SQL in Supabase SQL Editor:
   - `supabase/migrations/001_init.sql`
   - `supabase/migrations/002_fix_profiles_policy_recursion.sql`
   - `supabase/migrations/003_fix_profile_write_policies.sql`
   - `supabase/migrations/004_sync_profile_metadata_on_signup.sql`
   - `supabase/migrations/005_fix_signup_trigger.sql`
   - `supabase/seed.sql`
3. Promote admin after registering:

```sql
update profiles set role = 'admin' where email = 'your@email.com';
```

4. With Node.js 22.18+ (22.x) or 24.x installed, use the committed npm lockfile:

```bash
npm ci
npm run dev
```

Run `npm run lint`, `npm test`, `npm run build`, and `npm audit --omit=dev` before deploying. The production build can be checked with placeholder public configuration; live auth, commerce, and image upload require a separate test Supabase/Cloudinary environment. Configure your own Supabase project and Cloudinary settings; do not commit real credentials.

## Deploy (Vercel)

- Connect this repository (`Sarthak-Chauhan-Git/Modern-homes`)
- Set all env vars from `.env.example`
- Add Supabase redirect URL: `https://your-domain.com/api/auth/callback`

## Stack

Next.js 16 · TypeScript · Tailwind · Supabase · Cloudinary · Zustand · Framer Motion
