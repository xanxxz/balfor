import { ContractPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Контрактное производство автокомпонентов",
  path: "/contract-production",
  description:
    "Контрактное изготовление автокомпонентов и выпуск продукции под вашим брендом: патрубки, пыльники, брызговики, детали ходовой, подвеска глушителя и прокладки.",
  image: { path: "/images/gallery/balfor-workshop.webp", width: 1400, height: 1000 },
});

export default function Page() {
  return <ContractPage />;
}
