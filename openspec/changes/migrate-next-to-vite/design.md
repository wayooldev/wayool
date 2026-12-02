## Context

See proposal.md — Why. The site is a mostly client-side marketing surface on Next 14 with Framer Motion, Tailwind, Serwist PWA, Sentry, and one Vercel Blob-backed APK download route. Pages do not fetch server data; waitlist is local-only success UI.

Constraints:
- Preserve visual/motion parity and public URL paths.
- Stay deployable on Vercel.
- Keep private APK streaming (Blob) without exposing the blob publicly.
- Existing showcase product URLs and favicon assets remain as-is.

## Goals / Non-Goals

**Goals:**
- Ship a Vite + React SPA with React Router that matches current UI/UX.
- Prerender public document routes so crawlers still get meaningful HTML/meta.
- Keep PWA offline document fallback and Sentry client monitoring.
- Keep APK download working via a small serverless function beside the static app.

**Non-Goals:**
- Redesign, copy rewrites, or showcase content changes.
- Real waitlist backend / CRM integration.
- Moving host off Vercel.
- Server-rendered personalized pages or auth.

## Decisions

1. **Vite + React 18 + React Router (browser SPA) with build-time prerender**  
   Why: Matches the client-heavy codebase; prerender preserves SEO for static legal/support/home routes without keeping Next.  
   Alternatives: Next stays (rejected — migration requested); SPA-only without prerender (rejected — regresses OG/crawlers); Astro islands (viable but more rewrite than needed).

2. **Folder layout: `src/` app shell, keep `public/` assets**  
   Map `app/_components` → `src/components`, `app/_lib` → `src/lib`, `lib/seo` → `src/lib/seo`, routes under `src/pages` or `src/routes`.  
   Alternatives: keep `app/` naming (confusing post-Next).

3. **Fonts via `@fontsource` (Plus Jakarta Sans + Source Sans 3)**  
   Why: Closest drop-in to `next/font` without runtime font optimizer. CSS variables `--font-display` / `--font-sans` stay.  
   Alternatives: Google Fonts `<link>` (extra network), self-host woff2 manually (more ops).

4. **Images: plain `<img>` / SVG for logo mark**  
   Why: Only a few static icons; no need for image CDN optimizer.  
   Alternatives: `vite-imagetools` (unnecessary complexity now).

5. **SEO: static `index.html` defaults + per-route head via `react-helmet-async` (or equivalent) + generated `sitemap.xml` / `robots.txt` / `manifest.webmanifest` in `public/` or build script**  
   Why: Replaces Next Metadata API without inventing a full SSR framework. Prerender must emit the per-route title/description into HTML.  
   Alternatives: full SSR framework (overkill).

6. **PWA: `vite-plugin-pwa` (Workbox) with offline fallback to `/~offline`**  
   Why: Mature Vite path; Serwist Next plugin goes away. Behavior target remains: document navigations offline → offline page.  
   Alternatives: keep Serwist via Vite plugin (acceptable if DX is clear; default to vite-plugin-pwa for simpler Vite docs).

7. **Sentry: `@sentry/react` + `@sentry/vite-plugin`**  
   Why: Direct replacement for browser + build source maps. Drop server/edge Sentry configs that no longer apply to static hosting.  
   Alternatives: omit Sentry (rejected — current site has it).

8. **APK download: `api/downloads/luz-parroquial.ts` (Vercel serverless) using `@vercel/blob`**  
   Why: Static Vite output cannot stream private Blob; keep one function colocated in the same Vercel project. Front continues to hit `/api/downloads/luz-parroquial`.  
   Alternatives: Cloudflare Worker (extra platform); public Blob URL (security regression).

9. **Env: `VITE_SITE_URL`, `VITE_SENTRY_DSN`; server-only Blob/Sentry org vars stay non-`VITE_`**  
   Why: Vite only exposes `VITE_*` to the client. Map former `NEXT_PUBLIC_SITE_URL` / DSN accordingly.

10. **Cutover in-repo (replace Next), not parallel app folder**  
    Why: Single source of truth; cleaner dependency graph. Rollback = git revert / redeploy previous Next build.

11. **Package manager: Bun**  
    Why: Repo standard going forward — use `bun` for install/scripts/CI (`bun install`, `bun run …`). Drop `package-lock.json` in favor of Bun’s lockfile. Keep scripts runtime-agnostic where practical (`vite`, `tsc`) so `bun run` just orchestrates.  
    Alternatives: stay on npm (rejected — Bun required for this migration).

## Risks / Trade-offs

- [Prerender misses a route] → Mitigation: drive prerender list from the same path list as sitemap (`PUBLIC_SITEMAP_PATHS` + `/~offline` + privacy product pages).
- [SEO meta not in first HTML] → Mitigation: verify prerendered HTML contains title/description/OG for home and one legal page before cutover.
- [PWA caching stale assets after deploy] → Mitigation: standard Workbox precache revisioning; bump SW on each build.
- [APK function misconfigured on Vite Vercel project] → Mitigation: keep path `/api/downloads/luz-parroquial`, document `BLOB_READ_WRITE_TOKEN` (or existing Blob auth) in `.env.example`.
- [Lighthouse CI / framework detection breaks] → Mitigation: update workflow to `vite build` + `vite preview` (or static serve `dist`).
- [Motion jank from hydration mismatch] → Mitigation: client-only motion roots already; ensure prerender/hydration wrappers don’t double-mount incorrectly.

## Migration Plan

1. Add Vite scaffold alongside existing app; port modules until `vite build` serves full site locally.
2. Implement serverless APK route for Vercel; verify download against Blob.
3. Port PWA + Sentry + SEO artifacts; compare route list and visual smoke (home + one legal + offline).
4. Remove Next packages/config; switch `package.json` scripts; update CI and `.env.example`.
5. Deploy to Vercel (Vite preset / static `dist`); smoke production URLs including APK.
6. Rollback: redeploy last known-good Next deployment from git history if critical regression.

## Open Questions

- None blocking: product privacy pages under `/legal/privacy/*` that are not in `PUBLIC_SITEMAP_PATHS` MUST still be routable and prerendered if they exist today.
