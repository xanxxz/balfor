import type { Metadata } from "next";

import { AboutHero } from "@/components/AboutHero/AboutHero";
// Restore AboutHistory here and below when the history section is ready to return.
import { BalforToday } from "@/components/BalforToday/BalforToday";
import { ProductionCapabilities } from "@/components/ProductionCapabilities/ProductionCapabilities";
import { ProductionGallery } from "@/components/ProductionGallery/ProductionGallery";
import { ProductionProcess } from "@/components/ProductionProcess/ProductionProcess";
import { ProductionVideo } from "@/components/ProductionVideo/ProductionVideo";
import { ProductionCta } from "@/components/ProductionCta/ProductionCta";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "О компании",
  description:
    "История и производство BALFOR: работа с резиной, силиконом и ТЭП, изготовление автокомпонентов и контроль качества.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      {/* History is temporarily hidden. Restore its import/render and subsequent section numbers together. */}
      <BalforToday />
      <ProductionCapabilities />
      <ProductionProcess />
      <ProductionVideo sectionNumber="05" />
      <ProductionGallery />
      <ProductionCta />
    </main>
  );
}
