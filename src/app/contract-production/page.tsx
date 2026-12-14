import { ContractPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Контрактное производство автокомпонентов",
  path: "/contract-production",
  description:
    "Контрактное изготовление автокомпонентов и выпуск продукции под вашим брендом: патрубки, пыльники, брызговики, детали ходовой, подвеска глушителя и прокладки.",
  image: {
    path: "/images/brand/press-operator-hero.webp",
    width: 1536,
    height: 1024,
    alt: "Оператор у пресса на производстве автокомпонентов",
  },
});

export default function Page() {
  return <ContractPage />;
}
