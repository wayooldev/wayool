import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  PRODUCT_NAME,
  allowSearchIndexing,
  getSiteUrl,
} from "@/lib/seo/site";

export type PageMeta = {
  title: string;
  description?: string;
  pathname: string;
  noIndex?: boolean;
};

function resolveTitle(title: string): string {
  return title.includes(PRODUCT_NAME) ? title : `${title} — ${PRODUCT_NAME}`;
}

export function buildPageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  pathname,
  noIndex = false,
}: PageMeta) {
  const canonicalPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const pageUrl = new URL(canonicalPath, getSiteUrl()).href;
  const resolvedTitle = resolveTitle(title);
  const indexingBlocked = noIndex || !allowSearchIndexing();
  const ogImage = new URL(DEFAULT_OG_IMAGE_PATH, getSiteUrl()).href;

  return {
    title: resolvedTitle,
    description,
    canonicalPath,
    pageUrl,
    indexingBlocked,
    ogImage,
    siteName: PRODUCT_NAME,
  };
}

export function rootDefaultMeta() {
  const defaultTitle = `${PRODUCT_NAME} — Web & mobile product studio`;
  return buildPageMeta({
    title: defaultTitle,
    pathname: "/",
  });
}
