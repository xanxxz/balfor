import type { Metadata } from "next";

import { ProductionCapabilities } from "@/components/ProductionCapabilities/ProductionCapabilities";
import { ProductionCta } from "@/components/ProductionCta/ProductionCta";
import { ProductionGallery } from "@/components/ProductionGallery/ProductionGallery";
import { ProductionHero } from "@/components/ProductionHero/ProductionHero";
import { ProductionProcess } from "@/components/ProductionProcess/ProductionProcess";
import { ProductionVideo } from "@/components/ProductionVideo/ProductionVideo";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Производство автокомпонентов",
  description:
    "Производство автокомпонентов BALFOR: резиновые смеси, резинометаллические изделия, силиконовые патрубки и технологическая оснастка.",
  path: "/production",
});

export default function ProductionPage() {
  return (
    <main>
      <ProductionHero />
      <ProductionVideo />
      <ProductionCapabilities />
      <ProductionProcess />
      <ProductionGallery />
      <ProductionCta />
    </main>
  );
}
