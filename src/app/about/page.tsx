import { AboutPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Производство автокомпонентов в Балаково",
  path: "/about",
  description:
    "О компании «Балфор»: производство автокомпонентов для ВАЗ, ГАЗ, УАЗ и КАМАЗ. Подготовка силиконовой смеси, вулканизация, литьё и выпуск патрубков.",
  image: {
    path: "/images/about/rubber-workshop-hero.webp",
    width: 1585,
    height: 992,
    alt: "Оборудование в резиновом цехе «Балфор»",
  },
});

export default function Page() {
  return <AboutPage />;
}
