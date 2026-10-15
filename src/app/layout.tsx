import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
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

const description =
  "Производство автокомпонентов из резины, силикона и ТЭП. Собственный бренд BALFOR и контрактное производство.";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "BALFOR — производство автокомпонентов",
    template: "%s | BALFOR",
  },
  description,
  icons: {
    icon: withBasePath("/brand/znak_s.png"),
  },
  openGraph: {
    title: "BALFOR",
    description,
    siteName: "BALFOR",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BALFOR — производство автокомпонентов",
    description,
  },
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
  telephone: CONTACTS.phone,
  email: CONTACTS.email,
  address: CONTACTS.address,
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
        {children}
        <Footer />
      </body>
    </html>
  );
}
