import { BrandPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    title: "Бренд BALFOR",
    path: "/brand",
    description:
      "Автокомпоненты BALFOR для двигателя, трансмиссии, подвески и других систем автомобиля. Фиолетовые силиконовые патрубки и условия для дистрибьюторов.",
    image: {
      path: "/images/brand/brand-hero-collage.webp",
      width: 1448,
      height: 1086,
      alt: "Автокомпоненты и фирменная упаковка BALFOR",
    },
  }),
  title: { absolute: "Бренд BALFOR" },
};

export default function Page() {
  return <BrandPage />;
}
