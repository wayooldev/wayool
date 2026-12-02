import { Helmet } from "react-helmet-async";
import { buildPageMeta, type PageMeta } from "@/lib/seo/metadata";

type PageMetaTagsProps = PageMeta;

export function PageMetaTags(props: PageMetaTagsProps) {
  const meta = buildPageMeta(props);

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={meta.pageUrl} />
      {meta.indexingBlocked ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={meta.pageUrl} />
      <meta property="og:site_name" content={meta.siteName} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={meta.ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.ogImage} />
    </Helmet>
  );
}
