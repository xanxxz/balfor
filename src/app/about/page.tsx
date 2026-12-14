import { AboutPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Производство автокомпонентов в Балаково",
  path: "/about",
  description:
    "О компании «Балфор»: производство автокомпонентов для ВАЗ, ГАЗ, УАЗ и КАМАЗ. Подготовка силиконовой смеси, вулканизация, литьё и выпуск патрубков.",
  image: {
    path: "/images/design/equipment-retouched.webp",
    width: 1448,
    height: 1086,
    alt: "Оборудование для подготовки смеси на предприятии «Балфор»",
  },
});

export default function Page() {
  return <AboutPage />;
}
