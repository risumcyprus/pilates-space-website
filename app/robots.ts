import type { MetadataRoute } from "next";

// Everything may be crawled; pages that must stay out of search (/welcome, promotions) say so
// with their own noindex tag, which crawlers can only see if they are allowed to fetch the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.pilatesspace.cy/sitemap.xml",
  };
}
