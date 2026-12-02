## Why

Wayool’s public marketing site is almost entirely client-rendered UI (Framer Motion + Tailwind) wrapped in Next.js App Router. Migrating to Vite removes Next-specific ceremony while keeping the same look, feel, animations, routes, PWA, and SEO outcomes on a simpler static-first stack.

## What Changes

- **BREAKING**: Replace Next.js 14 App Router runtime with Vite + React + React Router.
- Port all marketing pages and shared UI (`Hero`, `AppShowcase`, `ValueProps`, `Waitlist`, `Navbar`, `Footer`, legal/support/content pages) without redesign.
- Replace `next/link`, `next/image`, and `next/font` with Vite-compatible equivalents.
- Preserve public SEO surfaces: page titles/descriptions/OG/Twitter, JSON-LD, `sitemap.xml`, `robots.txt`, web manifest, icons.
- Preserve PWA offline fallback (`/~offline`) via Vite PWA tooling instead of `@serwist/next`.
- Port Sentry client instrumentation from `@sentry/nextjs` to `@sentry/react` (+ Vite plugin).
- Extract `/api/downloads/luz-parroquial` to a small Vercel serverless function (or equivalent) that still streams the private Blob APK.
- Switch package management/scripts/CI to **Bun** (`bun install`, `bun run`, Bun lockfile; remove npm lockfile).
- Update scripts, TypeScript config, Lighthouse CI, and Vercel project settings for Vite static output.
- Remove Next-only packages/config (`next`, `@serwist/next`, Next metadata route modules, `next.config.mjs`).

## Capabilities

### New Capabilities
- `marketing-site`: Public pages, client UI, routing, and visual/motion parity after leaving Next.
- `site-seo`: Canonical URLs, metadata/OG/Twitter, JSON-LD, sitemap, robots, and indexing rules on the Vite build.
- `site-pwa`: Installable PWA, precache, and offline document fallback.
- `apk-download`: Authenticated/private Luz Parroquial APK download endpoint outside the Vite SPA bundle.

### Modified Capabilities
- `app-showcase`: No requirement changes expected (same public product tiles/URLs); keep as reference only — no delta unless parity work forces a behavior change.

## Impact

- Entire frontend app under `app/`, `components/`, `lib/seo/`, and root Next/Sentry/Serwist config.
- Dependencies: drop `next` / `@serwist/next` / `@sentry/nextjs`; add `vite`, `react-router-dom`, PWA plugin, `@sentry/react`, font loading strategy.
- Tooling: npm → **Bun** for installs, local scripts, and CI.
- Deploy: Vercel framework preset moves from Next to Vite static; one serverless function remains for APK download + Blob env.
- CI: Lighthouse workflow uses Bun; env var naming (`NEXT_PUBLIC_*` → `VITE_*` where needed).
- User-facing URLs and visual design stay the same; only the delivery stack changes.
