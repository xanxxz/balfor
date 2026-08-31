import type { Metadata } from "next";

import { AboutHero } from "@/components/AboutHero/AboutHero";
import { AboutHistory } from "@/components/AboutHistory/AboutHistory";
import { BalforToday } from "@/components/BalforToday/BalforToday";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "О компании",
  description:
    "История развития BALFOR и собственного производства автокомпонентов из резины, силикона и ТЭП в Балаково.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutHistory />
      <BalforToday />
    </main>
  );
}
