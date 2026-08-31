import type { Metadata } from "next";

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function parseSiteUrl(value: string | undefined) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    url.pathname = "/";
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
  absoluteTitle?: boolean;
  description: string;
  path: `/${string}` | "/";
  title: string;
}>;

export function getAbsoluteUrl(path: `/${string}` | "/") {
  return siteUrl ? new URL(path, siteUrl).toString() : null;
}

export function createPageMetadata({
  absoluteTitle = false,
  description,
  path,
  title,
}: PageMetadataOptions): Metadata {
  const canonical = getAbsoluteUrl(path);
  const socialImage = getAbsoluteUrl(
    "/images/production/production-hero-equipment.webp",
  );
  const socialTitle = absoluteTitle ? title : `${title} | BALFOR`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: socialTitle,
      description,
      url: canonical ?? undefined,
      siteName: "BALFOR",
      locale: "ru_RU",
      type: "website",
      images: socialImage
        ? [
            {
              url: socialImage,
              width: 1800,
              height: 1350,
              alt: "Производственное оборудование в цехе BALFOR",
            },
          ]
        : undefined,
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
