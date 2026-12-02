## Why

Three live studio products still deep-link to `*.vercel.app` instead of branded `*.wayool.com` URLs, ArbPulse should leave the public showcase, and the browser tab icon is unreliable because `favicon.ico` is a mislabeled PNG rather than a proper icon derived from the header logo mark.

## What Changes

- Remove the ArbPulse card from the homepage `AppShowcase` grid (leave Cloudflare DNS for `arbpulse.wayool.com` unchanged)
- Point FinSos, Health Erino, and Watchily visit links to branded subdomains: `finsos.wayool.com`, `healtherino.wayool.com`, `watchily.wayool.com`
- Create Cloudflare DNS CNAMEs (DNS-only) for those three hosts → `cname.vercel-dns.com`
- Attach the same three domains on their existing Vercel projects (`finsos`, `health-erino`, `watchily-ho`) without removing the existing `*.vercel.app` domains
- Regenerate / replace favicon assets so the tab and shortcut icons use the same Wayool logo mark as the site header (`/icons/logo-mark.png`), including a real `.ico` file

## Capabilities

### New Capabilities
- `site-favicon`: Browser tab, shortcut, and related icon metadata SHALL present the Wayool ribbon logo mark used in the site header

### Modified Capabilities
- `app-showcase`: Drop ArbPulse from the listed products; FinSos, Health Erino, and Watchily visit links SHALL use their branded `*.wayool.com` URLs

## Impact

- Code: `app/_components/AppShowcase.tsx` (`APPS` entries + unused icon import); favicon files under `public/` / `public/icons/`; possibly `lib/seo/metadata.ts` / `app/manifest.ts` if icon paths need alignment
- Infra: Cloudflare zone `wayool.com` DNS; Vercel projects `finsos`, `health-erino`, `watchily-ho` (team `mauricioabhs-projects`)
- Out of scope: CRT Líneas subdomain; ArbPulse DNS cleanup; changing app code inside FinSos / Health Erino / Watchily repos
