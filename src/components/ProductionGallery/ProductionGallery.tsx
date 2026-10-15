import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionGallery.module.css";
import { ProductionGalleryReveal } from "./ProductionGalleryReveal";

const GALLERY_IMAGES = [
  {
    src: "/images/production/gallery/essay-machine-retouched.webp",
    alt: "Производственное оборудование BALFOR в цехе",
    className: styles.main,
    sizes: "(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 64vw, 820px",
  },
  {
    src: "/images/production/gallery/essay-equipment-detail-retouched.webp",
    alt: "Крупный план производственного оборудования BALFOR",
    className: styles.supportingTop,
    sizes: "(max-width: 559px) calc(100vw - 40px), (max-width: 820px) 46vw, 400px",
  },
  {
    src: "/images/production/gallery/essay-presses-retouched.webp",
    alt: "Прессовое оборудование в цехе BALFOR",
    className: styles.supportingBottom,
    sizes: "(max-width: 559px) calc(100vw - 40px), (max-width: 820px) 46vw, 400px",
  },
  {
    src: "/images/production/gallery/essay-workstation-retouched.webp",
    alt: "Рабочий участок производства BALFOR",
    className: styles.wide,
    sizes: "(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 92vw, 1240px",
  },
] as const;

type GalleryImage = (typeof GALLERY_IMAGES)[number];

function GalleryFigure({ image }: Readonly<{ image: GalleryImage }>) {
  return (
    <figure
      className={`${styles.item} ${image.className}`}
      data-reveal-item
    >
      <div className={styles.frame}>
        <Image
          className={styles.image}
          src={image.src}
          alt={image.alt}
          blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
          width={1800}
          height={1350}
          placeholder="blur"
          sizes={image.sizes}
        />
      </div>
    </figure>
  );
}

export function ProductionGallery() {
  return (
    <section className={styles.section} aria-labelledby="production-gallery-title">
      <Container>
        <ProductionGalleryReveal>
          <header className={styles.heading}>
            <p className={styles.sectionIndex} data-reveal-item>
              <span>06</span>
              <span aria-hidden="true">/</span>
              <span>Производство в деталях</span>
            </p>
            <h2
              className={styles.title}
              id="production-gallery-title"
              data-reveal-item
            >
              Производство крупным планом
            </h2>
            <p className={styles.description} data-reveal-item>
              Реальные кадры производственных площадок, оборудования и
              продукции BALFOR.
            </p>
          </header>

          <div className={styles.gallery}>
            {GALLERY_IMAGES.map((image) => (
              <GalleryFigure image={image} key={image.src} />
            ))}
          </div>
        </ProductionGalleryReveal>
      </Container>
    </section>
  );
}
