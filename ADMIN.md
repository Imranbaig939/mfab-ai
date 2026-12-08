# MFAB Admin CMS

## Setup

1. Copy `.env.example` to `.env` and set:
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` — owner login
   - `AUTH_SECRET` — long random string
   - `DATABASE_URL` — Postgres connection string (Neon / Vercel Postgres)
2. Install and seed:

```bash
npm install
npx prisma migrate deploy
npm run db:seed
```

3. Start the app: `npm run dev`

## Admin

- Login: http://localhost:3000/admin/login (or https://MFAB-AI.com/admin/login in production)
- Default seeded credentials come from `.env` (`admin@mfab-ai.com` / `ChangeMeAdmin123!` unless you changed them)
- Production site: https://MFAB-AI.com
- Manage products (images + PDF brochures), categories, assets library, contact **Messages**, and the dashboard
- On each product, set **image max height**, **hero height**, **title text size**, and **body text size** (px). These apply on Home, Work, and product detail pages.

## Production (Vercel)

- Build command: `prisma generate && prisma migrate deploy && next build` (configured in `package.json`)
- Required env: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- Optional: `AUTH_URL=https://MFAB-AI.com`
- After first deploy, run `npm run db:seed` once against production `DATABASE_URL`
- Keep Octoberate.com on its existing Vercel project; attach **mfab-ai.com** only to this MFAB project

## Backup

Export Postgres (provider dashboard) and copy the `public/uploads` folder if you store user uploads there.
