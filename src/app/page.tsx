import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Gallery } from "@/components/Gallery/Gallery";
import { Hero } from "@/components/Hero/Hero";
import { PartnerBenefits } from "@/components/PartnerBenefits/PartnerBenefits";
import { ProductionTeaser } from "@/components/ProductionTeaser/ProductionTeaser";
import { ProductGroups } from "@/components/ProductGroups/ProductGroups";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  absoluteTitle: true,
  title: "BALFOR — производство автокомпонентов",
  description:
    "BALFOR производит автокомпоненты, резиновые и резинометаллические изделия, силиконовые патрубки и рукава. Дилерство и контрактное производство.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProductGroups />
      <PartnerBenefits />
      <ProductionTeaser />
      <Gallery />
      <ContactSection />
    </main>
  );
}
