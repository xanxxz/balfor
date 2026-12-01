import { AboutPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "О компании",
  path: "/about",
  description:
    "Производство BALFOR в Балаково: автокомпоненты для ВАЗ, ГАЗ, УАЗ и КАМАЗ, материалы и основные производственные процессы.",
  image: { path: "/images/design/equipment-retouched.webp", width: 1448, height: 1086 },
});

export default function Page() {
  return <AboutPage />;
}
