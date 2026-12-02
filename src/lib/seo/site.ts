export const PRODUCT_NAME = "Wayool";

export const DEFAULT_DESCRIPTION =
  "Compact product engineering studio: polished web and mobile apps, performance-minded delivery, and launches built to scale.";

export const DEFAULT_OG_IMAGE_PATH = "/icons/icon-512.png";

export function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin.replace(/\/$/, "");
  }

  return "https://wayool.com";
}

const PRODUCTION_GIT_BRANCHES = new Set(["main", "master"]);

export function isPreviewDeployment(): boolean {
  if (import.meta.env.VITE_VERCEL_ENV === "preview") return true;

  const branch = import.meta.env.VITE_VERCEL_GIT_COMMIT_REF?.trim();
  if (branch && !PRODUCTION_GIT_BRANCHES.has(branch)) return true;

  return false;
}

export function allowSearchIndexing(): boolean {
  if (import.meta.env.VITE_OMNI_ALLOW_PREVIEW_INDEX === "true") return true;
  return !isPreviewDeployment();
}
