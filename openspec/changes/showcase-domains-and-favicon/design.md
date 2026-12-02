## Context

See proposal.md — Why. Homepage products live in `app/_components/AppShowcase.tsx` as `APPS`. Branded products already use Cloudflare CNAME `*.wayool.com` → `cname.vercel-dns.com` (`proxied: false`) plus a Vercel project domain (see archived change `add-dragon-territory-showcase`). FinSos, Health Erino, and Watchily only have `*.vercel.app` today. Header brand mark is `/icons/logo-mark.png`; `public/favicon.ico` is PNG bytes with a `.ico` extension.

## Goals / Non-Goals

**Goals:**
- Wire three branded hosts with the same DNS + Vercel pattern as Passward / Dragon Territory
- Update showcase visit links and remove ArbPulse from the grid
- Make tab/shortcut icons reliably show the header logo mark

**Non-Goals:**
- CRT Líneas subdomain migration
- Deleting or changing ArbPulse DNS (`arbpulse.wayool.com` A record)
- Changing code or env inside the FinSos / Health Erino / Watchily application repos
- Cloudflare orange-cloud proxy on the new CNAMEs

## Decisions

1. **Subdomain names: product-style (short)**  
   `finsos.wayool.com`, `healtherino.wayool.com`, `watchily.wayool.com` — not project slugs `health-erino` / `watchily-ho`. Matches how visitors read the cards; Vercel project IDs stay as-is for attachment.

2. **DNS: CNAME → `cname.vercel-dns.com`, DNS-only**  
   Same as `passward.wayool.com` / `dragon-territory.wayool.com`. Prefer over A/`76.76.21.21` (older hosts like `te-kae`) for consistency and cert issuance.

3. **Ops order: DNS → Vercel domain → card href**  
   Domain verify is smoother when DNS already points at Vercel. Keep existing `*.vercel.app` domains.

4. **Vercel project mapping**  
   - `finsos.wayool.com` → project `finsos` (`prj_Ak3XILKdUjc41F7iRRdawO0HJrE0`)  
   - `healtherino.wayool.com` → project `health-erino` (`prj_QvbDCffXHXRksdKPA2UfggmllXcg`)  
   - `watchily.wayool.com` → project `watchily-ho` (`prj_VRxdIbloK7aNbB1iOn5EBFhYzPhg`)  
   Team: `team_hUSsjGJ9wvJ5FY0nHaZlJUkp` (`mauricioabhs-projects`).

5. **Favicon: derive from `logo-mark.png`, ship a real ICO**  
   Regenerate `favicon.ico` (true ICO, multi-size if practical) and ensure `favicon-16` / `favicon-32` (and metadata shortcut) match the mark. Keep using existing metadata paths unless a path must change for the new file. Do not invent a second mark.

6. **ArbPulse: UI-only removal**  
   Delete the `APPS` entry (+ unused `TrendingUp` import). Leave DNS alone.

## Risks / Trade-offs

- [DNS / SSL verify lag] → Create Cloudflare record first; confirm Vercel domain `verified`; dig/list before marking done  
- [Accidental Cloudflare proxy] → Explicitly set `proxied: false`  
- [Browser favicon cache] → Hard refresh / verify after deploy; proper ICO reduces fallback oddities  
- [Apps with absolute canonicals on vercel.app] → Out of scope for those repos; branded URL still serves the same deployment

## Migration Plan

1. Cloudflare: create three CNAMEs (`finsos`, `healtherino`, `watchily`) → `cname.vercel-dns.com`, proxied false  
2. Vercel: `add_project_domain` on each mapped project; verify listed + verified  
3. Wayool code: update three `visitHref`s; remove ArbPulse; regenerate favicon assets  
4. Deploy Wayool; smoke-check tab icon and each branded URL  
5. Rollback: revert card hrefs / ArbPulse entry; remove Vercel domains + Cloudflare records if needed (favicon revert via git)
