import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Gallery } from "@/components/Gallery/Gallery";
import { Hero } from "@/components/Hero/Hero";
import { ProductionTeaser } from "@/components/ProductionTeaser/ProductionTeaser";
import { ProductionVideo } from "@/components/ProductionVideo/ProductionVideo";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  absoluteTitle: true,
  title: "BALFOR — производство автокомпонентов",
  description:
    "BALFOR производит автокомпоненты, резиновые и резинометаллические изделия, силиконовые патрубки и рукава. Дистрибьюторство и контрактное производство.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProductionTeaser />
      <ProductionVideo
        videoSrc="/videos/balfor-home.mp4"
        posterSrc="/images/production/video/balfor-home-video-poster-detail.webp"
        muted
        durationLabel="01:25"
      />
      <Gallery />
      <ContactSection sectionNumber="05" />
    </main>
  );
}
