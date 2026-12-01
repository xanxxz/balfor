import type { MetadataRoute } from "next";

import { getAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const publicPages = [
  "/",
  "/about",
  "/brand",
  "/contract-production",
  "/contacts",
  "/privacy",
  "/personal-data-consent",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((path) => {
    const url = getAbsoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
