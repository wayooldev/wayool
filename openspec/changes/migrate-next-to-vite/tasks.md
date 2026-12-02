## 1. Scaffold Vite + Bun

- [x] 1.1 Add Vite + React + TypeScript + React Router + Tailwind toolchain (`vite.config`, `index.html`, `src/main.tsx`, PostCSS) and verify `bun run dev` starts without Next
- [x] 1.2 Move/port path aliases (`@/`) and TypeScript config for Vite; verify `bunx tsc --noEmit` (or Vite typecheck) succeeds on the new entrypoints
- [x] 1.3 Update `package.json` scripts for Vite + Bun (`bun install`, `bun run dev/build/preview`), remove npm lockfile, and verify `bun run build` produces a `dist/` output

## 2. Port marketing UI and routes

- [x] 2.1 Port shared chrome and UI (`Navbar`, `Footer`, `GlowButton`, `SectionWrapper`, brand logo, motion helpers, globals.css/fonts) and verify home chrome renders under Vite
- [x] 2.2 Port home sections (`Hero`, `AppShowcase`, `ValueProps`, `Waitlist`) and verify motion + waitlist success UX work locally
- [x] 2.3 Port content pages (blog, careers, support, legal, product privacy pages, `~offline`) with React Router and verify each path from the previous site resolves
- [x] 2.4 Replace `next/link` and `next/image` usages and verify internal navigation and logo mark render correctly

## 3. SEO and static artifacts

- [x] 3.1 Port SEO helpers to Vite env (`VITE_SITE_URL`, indexing gate) and per-route head metadata; verify home and one legal page expose correct title/description in prerendered or document head HTML
- [x] 3.2 Emit/serve `sitemap.xml`, `robots.txt`, and `manifest.webmanifest` (plus icons already in `public/`) and verify HTTP 200 for those URLs in preview
- [x] 3.3 Port JSON-LD Organization/WebSite injection on home and verify scripts appear in the document

## 4. PWA, Sentry, and APK API

- [x] 4.1 Configure `vite-plugin-pwa` (or equivalent) with offline fallback to `/~offline` and verify production preview registers a SW and serves offline fallback
- [x] 4.2 Replace `@sentry/nextjs` with `@sentry/react` (+ Vite plugin as needed), remove Next server/edge Sentry files, and verify client init uses `VITE_SENTRY_DSN` without bundling server secrets
- [x] 4.3 Add Vercel serverless function for `GET /api/downloads/luz-parroquial` using `@vercel/blob` and verify 200 stream when blob exists and 404 when missing
- [x] 4.4 Update `.env.example` for `VITE_*` client vars and server-only Blob/Sentry build vars; verify example documents the new names

## 5. Cutover and cleanup

- [x] 5.1 Remove Next-only packages and files (`next.config.mjs`, App Router leftovers, `@serwist/next`, Next metadata route modules) and verify the repo no longer depends on `next` in `package.json`
- [x] 5.2 Update Lighthouse CI / GitHub workflow for Bun + Vite preview or static `dist` and verify the workflow uses `bun install` / `bun run build`
- [x] 5.3 Smoke-check production-like preview: home look/motion, one legal page, offline route, sitemap/robots/manifest, and APK path wiring; verify no regressions vs the migration specs
