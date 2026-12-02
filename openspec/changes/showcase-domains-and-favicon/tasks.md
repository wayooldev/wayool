## 1. Cloudflare DNS

- [x] 1.1 Create CNAME `finsos.wayool.com` → `cname.vercel-dns.com` with `proxied=false` and verify the record exists via Cloudflare API
- [x] 1.2 Create CNAME `healtherino.wayool.com` → `cname.vercel-dns.com` with `proxied=false` and verify the record exists via Cloudflare API
- [x] 1.3 Create CNAME `watchily.wayool.com` → `cname.vercel-dns.com` with `proxied=false` and verify the record exists via Cloudflare API

## 2. Vercel domains

- [x] 2.1 Add `finsos.wayool.com` to Vercel project `finsos` without removing `finsos.vercel.app`, and verify the domain is listed and verified
- [x] 2.2 Add `healtherino.wayool.com` to Vercel project `health-erino` without removing `health-erino.vercel.app`, and verify the domain is listed and verified
- [x] 2.3 Add `watchily.wayool.com` to Vercel project `watchily-ho` without removing `watchily-ho.vercel.app`, and verify the domain is listed and verified

## 3. Showcase catalog

- [x] 3.1 Remove the ArbPulse entry from `APPS` in `app/_components/AppShowcase.tsx` (and unused `TrendingUp` import) and verify the homepage showcase no longer renders an ArbPulse card
- [x] 3.2 Update FinSos, Health Erino, and Watchily `visitHref` values to `https://finsos.wayool.com`, `https://healtherino.wayool.com`, and `https://watchily.wayool.com` and verify those strings appear in `AppShowcase.tsx`

## 4. Favicon

- [x] 4.1 Regenerate `public/favicon.ico` as a real ICO derived from `/icons/logo-mark.png` (replace the mislabeled PNG) and verify the file magic is ICO, not PNG
- [x] 4.2 Align `favicon-16.png` / `favicon-32.png` (and metadata shortcut path if needed) with the header logo mark and verify `lib/seo/metadata.ts` still references working icon URLs

## 5. Smoke checks

- [x] 5.1 Confirm `https://finsos.wayool.com`, `https://healtherino.wayool.com`, and `https://watchily.wayool.com` resolve to their apps (or show verified SSL) without removing the existing `*.vercel.app` URLs
- [x] 5.2 Confirm the marketing site tab/shortcut icon shows the Wayool ribbon mark after a hard refresh
