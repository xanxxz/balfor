import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { SiteMotion } from "@/components/SiteDesign/SiteMotion";
import { CONTACTS } from "@/lib/contacts";
import { getAbsoluteUrl, metadataBase } from "@/lib/seo";
import { withBasePath } from "@/lib/public-path";
import "@/styles/globals.css";

const onest = localFont({
  src: [
    {
      path: "./fonts/Onest-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Onest-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Onest-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Onest-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-onest",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "BALFOR — российский производитель автокомпонентов",
    template: "%s | BALFOR",
  },
  applicationName: "BALFOR",
  category: "manufacturing",
  icons: {
    icon: withBasePath("/brand/znak_s.png"),
  },
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
  },
};

const organizationUrl = getAbsoluteUrl("/");
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BALFOR",
  legalName: "ООО «БАЛФОР»",
  telephone: CONTACTS.phoneHref.replace(/^tel:/u, ""),
  email: CONTACTS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Транспортная, д. 10/1",
    addressLocality: "Балаково",
    addressRegion: "Саратовская область",
    addressCountry: "RU",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACTS.phoneHref.replace(/^tel:/u, ""),
    email: CONTACTS.email,
    contactType: "customer service",
    availableLanguage: "Russian",
    ...(getAbsoluteUrl("/contacts") ? { url: getAbsoluteUrl("/contacts") } : {}),
  },
  ...(organizationUrl
    ? {
        "@id": `${organizationUrl}#organization`,
        url: organizationUrl,
        logo: new URL(
          withBasePath("/brand/logo_rus_s.png"),
          new URL(organizationUrl).origin,
        ).toString(),
      }
    : {}),
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body className={onest.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <SiteMotion />
        {children}
        <Footer />
      </body>
    </html>
  );
}
