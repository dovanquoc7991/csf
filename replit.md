# CSF Solution — Website

A bilingual (Vietnamese / English) marketing website for **Công ty TNHH Tư vấn, Chuyển giao Công nghệ Thực phẩm (CSF)** with an admin posting/sharing feature.

## Stack

- **Frontend:** React 18 + Vite + Tailwind + shadcn/ui + i18next (vi/en) + wouter v3 routing + TanStack Query.
- **Backend:** Node + Express, served through Vite middleware in dev.
- **Database:** PostgreSQL via Drizzle ORM (`@db` alias), Replit-provided.
- **Auth:** session-based (express-session + connect-pg-simple), passwords hashed with `crypto.scrypt`.

## Scripts

- `npm run dev` — start the integrated Express + Vite dev server on port 5000.
- `npm run db:push` — sync the Drizzle schema to the database.
- `npm run db:seed` — seed services, testimonials, sample posts and the admin user.
- `npm run build` / `npm run start` — build & run production.

## Features

### Public site
- Hero with stats badges, About, Mission, Services, Vision, Testimonials, **Blog** (latest posts), Contact, Footer.
- Polished header with sticky backdrop blur, gradient hero, hover micro-interactions.
- Language switcher (vi / en) — translations live in `client/src/locales/{vi,en}/*.json`.

### Blog
- `/posts` — public listing of all published posts.
- `/posts/:id` — single post detail.
- Latest 3 posts auto-shown on home page in `BlogSection`.

### Admin
- `/admin/login` — admin login screen. Default credentials: **admin / admin123** (change in production!).
- `/admin` — dashboard for creating, editing, publishing/un-publishing and deleting posts.
- Admin shortcut button appears in the header when an admin is logged in.

### Newsletter
- `NewsletterSection` placed before the contact section on the home page.
- POST `/api/newsletter` (public) — collects an email + optional name, deduplicates by email.
- GET `/api/admin/newsletter` (admin) — list of all subscribers.
- Stored in the `newsletter_subscribers` table.

### Layout & visual system
- Shared `SectionHeader` component (badge + title + gradient accent + subtitle) used across all sections for consistency.
- All sections use framer-motion scroll-triggered entrance animations.
- Section backgrounds: white / soft gray / gradient primary, with blurred color blobs and subtle grid/dot overlays for depth.
- Cards: rounded-2xl/3xl, gradient icon badges, hover lift + shadow growth, top accent line on hover.
- Vision and Mission sections highlight key content via gradient cards with quote marks and floating stat callouts.

## Important Files

- `shared/schema.ts` — Drizzle tables: `users` (with `role`), `services`, `testimonials`, `contactSubmissions`, `posts`.
- `server/auth.ts` — password hashing + `requireAdmin` middleware.
- `server/routes.ts` — REST API (auth, services, testimonials, contact, posts, admin posts).
- `server/index.ts` — express app, session middleware, Vite integration.
- `client/src/hooks/use-auth.tsx` — `AuthProvider` + `useAuth` hook.
- `client/src/pages/{Admin,AdminLogin,Posts,PostDetail,Home}.tsx` — main pages.
- `client/src/components/BlogSection.tsx` — featured posts on the home page.

## Environment

`DATABASE_URL` is provided by Replit's database integration (no `.env` file is committed). Optional: `SESSION_SECRET` for production-grade sessions.
