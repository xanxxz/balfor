import { HomePage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Автокомпоненты BALFOR: резина, силикон, ТЭП",
  path: "/",
  description:
    "Российское производство BALFOR в Балаково: автокомпоненты из резины, силикона и ТЭП, продукция собственного бренда и контрактные заказы.",
  image: { path: "/images/production/production-hero-equipment.webp", width: 1800, height: 1350 },
});

export default function Page() {
  return <HomePage />;
}
