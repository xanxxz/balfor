import type { Metadata } from "next";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/u, "");

function parseSiteUrl(value: string | undefined) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    url.pathname = basePath ? `${basePath}/` : "/";
    url.search = "";
    url.hash = "";

    return url;
  } catch {
    return null;
  }
}

export const siteUrl = parseSiteUrl(rawSiteUrl);

export const metadataBase =
  siteUrl ??
  (process.env.NODE_ENV === "development"
    ? new URL("http://localhost:3000")
    : undefined);

type PageMetadataOptions = Readonly<{
  description?: string;
  image?: Readonly<{ height: number; path: `/${string}`; width: number }>;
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
              alt: "Производство BALFOR",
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
