import type { MetadataRoute } from "next";
import { LEGAL_SLUGS } from "@/lib/legal";
import { PAGE_NAMES } from "@/lib/pages";

const SITE_URL = "https://www.pilatesspace.cy";

// Only the indexable pages (home, prices, legal documents, standalone pages). Not /welcome, /booking, /policies or promotions (noindex or redirects).
// No lastModified: the build time is not when a page last changed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/prices` },
    ...LEGAL_SLUGS.map((slug) => ({ url: `${SITE_URL}/${slug}` })),
    ...PAGE_NAMES.map((name) => ({ url: `${SITE_URL}/${name}` })),
  ];
}
