import type { Metadata } from "next";

const defaultSiteUrl = process.env.NODE_ENV === "development"
  ? "http://localhost:3000"
  : "https://bal-for.ru";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || defaultSiteUrl;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/u, "");
export const isSiteIndexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE !== "false";

function parseSiteUrl(value: string | undefined) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password) {
      return null;
    }

    const pathname = url.pathname.replace(/\/+$/u, "") || basePath;
    url.pathname = `${pathname}/`;
    url.search = "";
    url.hash = "";

    return url;
  } catch {
    return null;
  }
}

export const siteUrl = parseSiteUrl(rawSiteUrl);

export const metadataBase = siteUrl ?? undefined;

type PageMetadataOptions = Readonly<{
  description?: string;
  image?: Readonly<{ alt: string; height: number; path: `/${string}`; width: number }>;
  path: `/${string}` | "/";
  title: string;
}>;

export function getAbsoluteUrl(path: `/${string}` | "/") {
  const normalizedPath =
    path !== "/" && !path.endsWith("/") && !/\.[^/]+$/u.test(path)
      ? `${path}/`
      : path;
  const relativePath = normalizedPath.replace(/^\/+/, "");
  return siteUrl ? new URL(relativePath, siteUrl).toString() : null;
}

export function createPageMetadata({
  description,
  image,
  path,
  title,
}: PageMetadataOptions): Metadata {
  const canonical = getAbsoluteUrl(path);
  const socialImagePath = image?.path ?? "/images/production/production-hero-equipment.webp";
  const socialImage = getAbsoluteUrl(socialImagePath);
  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description,
      url: canonical ?? undefined,
      siteName: "BALFOR",
      locale: "ru_RU",
      type: "website",
      images: socialImage
        ? [
            {
              url: socialImage,
              width: image?.width ?? 1800,
              height: image?.height ?? 1350,
              alt: image?.alt ?? "Оборудование на производстве автокомпонентов в Балаково",
            },
          ]
        : undefined,
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
