import { copyFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distDir = join(root, "dist");
const indexPath = join(distDir, "index.html");

if (!existsSync(indexPath)) {
  console.error("dist/index.html missing — run vite build first");
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || "https://wayool.com").replace(
  /\/$/,
  ""
);

const routes = [
  {
    path: "/",
    title: "Wayool — Web & mobile product studio",
    description:
      "Compact product engineering studio: polished web and mobile apps, performance-minded delivery, and launches built to scale.",
  },
  {
    path: "/blog",
    title: "Blog — Wayool",
    description:
      "Notes on shipping web and mobile products: process, UX, and engineering judgment.",
  },
  {
    path: "/careers",
    title: "Careers — Wayool",
    description: "Join a compact studio building polished web and mobile products.",
  },
  {
    path: "/support/faq",
    title: "FAQ — Wayool",
    description: "Frequently asked questions about Wayool products and services.",
  },
  {
    path: "/support/help",
    title: "Help Center — Wayool",
    description: "Get help with Wayool products and your account.",
  },
  {
    path: "/legal/privacy",
    title: "Privacy Policy — Wayool",
    description: "How Wayool collects, uses, and protects your information.",
  },
  {
    path: "/legal/terms",
    title: "Terms of Use — Wayool",
    description: "Terms governing use of Wayool websites and services.",
  },
  {
    path: "/legal/cookies",
    title: "Cookie Policy — Wayool",
    description: "How Wayool uses cookies and similar technologies.",
  },
  {
    path: "/legal/privacy/luz-parroquial",
    title: "Privacy Policy — Luz Parroquial (Mobile App) | Wayool",
    description:
      "Privacy policy for the Luz Parroquial mobile app from Wayool (Mexico): what we collect, how we use and share data, retention, security, your rights, and how to contact us. Effective April 16, 2026.",
  },
  {
    path: "/legal/privacy/live-countdown-fortnite",
    title: "Privacy Policy — Live Countdown: for Fortnite Fans (Mobile App) | Wayool",
    description:
      "Privacy policy for the Live Countdown: for Fortnite Fans mobile app (Android) from Wayool (Mexico): account data, favorites and history, device logs, legal bases, sharing, retention, your rights, and contact. Effective April 23, 2026.",
  },
  {
    path: "/~offline",
    title: "Offline — Wayool",
    description: "You are offline. Reconnect to continue browsing Wayool.",
  },
];

const baseHtml = readFileSync(indexPath, "utf8");

function injectMeta(html, { path, title, description }) {
  const pageUrl = `${siteUrl}${path === "/" ? "" : path}`;
  const ogImage = `${siteUrl}/icons/icon-512.png`;
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );

  if (!out.includes('rel="canonical"')) {
    out = out.replace(
      "</head>",
      `    <link rel="canonical" href="${escapeAttr(pageUrl)}" />\n  </head>`
    );
  } else {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`
    );
  }

  if (!out.includes('property="og:url"')) {
    out = out.replace(
      "</head>",
      `    <meta property="og:url" content="${escapeAttr(pageUrl)}" />\n  </head>`
    );
  }

  return out;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

for (const route of routes) {
  const html = injectMeta(baseHtml, route);
  if (route.path === "/") {
    writeFileSync(indexPath, html);
    continue;
  }
  const outDir = join(distDir, route.path.replace(/^\//, ""));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
}

console.log(`Prerendered meta for ${routes.length} routes`);
