import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const publicDir = join(root, "public");

const PUBLIC_SITEMAP_PATHS = [
  "/",
  "/blog",
  "/careers",
  "/support/faq",
  "/support/help",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
];

const siteUrl = (process.env.VITE_SITE_URL || "https://wayool.com").replace(
  /\/$/,
  ""
);

mkdirSync(publicDir, { recursive: true });

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_SITEMAP_PATHS.map(
  (path) => `  <url>
    <loc>${siteUrl}${path === "/" ? "" : path}</loc>
  </url>`
).join("\n")}
</urlset>
`;

writeFileSync(join(publicDir, "sitemap.xml"), sitemap);

const robots = `User-agent: *
Allow: /

Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(join(publicDir, "robots.txt"), robots);

const manifest = {
  name: "Wayool — Web & mobile product studio",
  short_name: "Wayool",
  description:
    "Compact product engineering studio: polished web and mobile apps, performance-minded delivery, and launches built to scale.",
  start_url: "/",
  display: "standalone",
  background_color: "#09090b",
  theme_color: "#09090b",
  orientation: "any",
  icons: [
    {
      src: "/icons/icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/maskable-icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/icons/maskable-icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/icons/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
      purpose: "any",
    },
  ],
};

writeFileSync(
  join(publicDir, "manifest.webmanifest"),
  `${JSON.stringify(manifest, null, 2)}\n`
);

console.log("Generated sitemap.xml, robots.txt, manifest.webmanifest");
