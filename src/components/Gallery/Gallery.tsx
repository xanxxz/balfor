import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import styles from "./Gallery.module.css";

const images = [
  {
    src: "/images/production/gallery/essay-presses-retouched.webp",
    alt: "Прессовое оборудование в производственном цехе BALFOR",
    className: styles.workshop,
    sizes: "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 50vw, 55vw",
  },
  {
    src: "/images/gallery/balfor-formed-products.webp",
    alt: "Готовые формованные изделия BALFOR на производственном участке",
    className: styles.rubberParts,
    sizes: "(max-width: 767px) calc(50vw - 28px), (max-width: 1023px) 25vw, 23vw",
  },
  {
    src: "/images/production/video/candidate-silicone-hoses.webp",
    alt: "Силиконовые патрубки BALFOR в производственном цехе",
    className: styles.siliconeHoses,
    sizes: "(max-width: 767px) calc(50vw - 28px), (max-width: 1023px) 25vw, 23vw",
  },
  {
    src: "/images/gallery/balfor-metal-components-retouched.webp",
    alt: "Металлические компоненты на производственных стеллажах BALFOR",
    className: styles.metalRubber,
    sizes: "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 50vw, 45vw",
  },
  {
    src: "/images/gallery/balfor-production-line-retouched.webp",
    alt: "Литьевое оборудование и рабочий участок в цехе BALFOR",
    className: styles.packaging,
    sizes: "(max-width: 767px) calc(100vw - 40px), (max-width: 1439px) 92vw, 1320px",
  },
] as const;

export function Gallery() {
  return (
    <section className={styles.section} aria-labelledby="gallery-title">
      <Container>
        <ProductGroupsReveal>
          <header className={styles.heading}>
            <div>
              <p className={styles.sectionIndex}>
                <span>04</span>
                <span aria-hidden="true">/</span>
                <span>Галерея</span>
              </p>
              <h2 className={styles.title} id="gallery-title">
                Производство в деталях
              </h2>
            </div>
            <p className={styles.intro}>
              Оборудование, производственные процессы и автокомпоненты BALFOR.
            </p>
          </header>

          <div className={styles.gallery}>
            {images.map((image) => (
              <figure className={`${styles.item} ${image.className}`} key={image.src}>
                <Image
                  className={styles.image}
                  src={image.src}
                  alt={image.alt}
                  blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                  fill
                  placeholder="blur"
                  sizes={image.sizes}
                />
              </figure>
            ))}
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
