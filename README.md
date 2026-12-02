# Wayool

## What is Wayool?

Wayool is a **web and mobile product studio** that ships polished apps with performance-minded delivery — from landing pages and PWAs to full-stack products on Vercel.

**Live:** https://wayool.com

## Who is it for?

Founders and teams who need a compact engineering partner for production-ready web and mobile experiences.

## FAQ

### What does Wayool build?
Vite + React web apps, React Native / Expo mobile apps, and studio sites with SEO, PWA, and deployment on Vercel.

### Where can I see shipped apps?
The homepage showcases Luz Parroquial, Live Countdown for Fortnite Fans, and other studio projects with live links.

### How do I contact Wayool?
Email support@wayool.com or use the site contact paths in the footer.

---

## Getting Started

Requires [Bun](https://bun.sh) (`packageManager` is pinned in `package.json`).

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
|--------|----------------|
| `bun run dev` | Vite dev server |
| `bun run build` | Typecheck + production build + SEO prerender |
| `bun run preview` | Serve `dist/` locally |
| `bun run lint` | ESLint on `src` and `api` |

Copy `.env.example` → `.env.local` and set `VITE_SITE_URL` / `VITE_SENTRY_DSN` as needed.

## Production practices

- **Core Web Vitals (RUM):** `@sentry/react` with `browserTracingIntegration` — set `VITE_SENTRY_DSN` in `.env.local`.
- **Lab:** Lighthouse CI on PRs (`.github/workflows/lighthouse.yml`) via Bun + Vite preview.
- Dev probe: `GET /api/debug/sentry` (disabled when `VERCEL_ENV=production`).
- APK download: `GET /api/downloads/luz-parroquial` (Vercel Blob; server-only token).
