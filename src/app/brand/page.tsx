import { BrandPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Продукция и силиконовые патрубки",
  path: "/brand",
  description:
    "Автокомпоненты BALFOR для двигателя, трансмиссии, подвески, рулевого управления, тормозной системы и других узлов. Резиновые изделия и силиконовые патрубки.",
  image: { path: "/images/brand/purple-hoses-range.webp", width: 1800, height: 1286 },
});

export default function Page() {
  return <BrandPage />;
}
