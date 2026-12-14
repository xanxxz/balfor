import { HomePage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata, getAbsoluteUrl } from "@/lib/seo";

const description = "Российский производитель автокомпонентов из резины, силикона и ТЭП в Балаково. Продукция BALFOR и контрактное производство для других брендов.";

export const metadata = createPageMetadata({
  title: "BALFOR — российский производитель автокомпонентов",
  path: "/",
  description,
  image: {
    path: "/images/production/production-hero-equipment.webp",
    width: 1800,
    height: 1350,
    alt: "Оборудование на производстве автокомпонентов в Балаково",
  },
});

export default function Page() {
  const url = getAbsoluteUrl("/");
  const website = url ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}#website`,
    url,
    name: "BALFOR",
    description,
    inLanguage: "ru",
    publisher: { "@id": `${url}#organization` },
  } : null;

  return <>
    {website && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</gu, "\\u003c") }}
      />
    )}
    <HomePage />
  </>;
}
