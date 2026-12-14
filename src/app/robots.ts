import type { MetadataRoute } from "next";

import { getAbsoluteUrl, isSiteIndexable } from "@/lib/seo";
import { withBasePath } from "@/lib/public-path";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const sitemap = getAbsoluteUrl("/sitemap.xml");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: withBasePath("/api/"),
    },
    sitemap: isSiteIndexable ? (sitemap ?? undefined) : undefined,
  };
}
