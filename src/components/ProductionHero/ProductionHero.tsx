import { IMAGE_PLACEHOLDER_DARK } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionHero.module.css";

const DIRECTIONS = [
  "Резиновые смеси",
  "Резинометаллические изделия",
  "Силиконовые патрубки и рукава",
  "Технологическая оснастка",
] as const;

export function ProductionHero() {
  return (
    <section className={styles.section} aria-labelledby="production-hero-title">
      <Container>
        <div className={styles.stage}>
          <div className={styles.content}>
            <p className={styles.sectionIndex}>
              <span>01</span>
              <span aria-hidden="true">/</span>
              <span>Производство</span>
            </p>

            <h1 className={styles.title} id="production-hero-title">
              Производство автокомпонентов
            </h1>

            <p className={styles.description}>
              От изготовления резиновых смесей и технологической оснастки до
              выпуска готовых автокомпонентов.
            </p>
          </div>

          <ul className={styles.technicalStrip} aria-label="Направления производства">
            {DIRECTIONS.map((direction) => (
              <li key={direction}>{direction}</li>
            ))}
          </ul>

          <div className={styles.visual}>
            <Image
              className={styles.image}
              src="/images/production/production-hero-equipment.webp"
              alt="Литьевое промышленное оборудование в производственном цехе BALFOR"
              blurDataURL={IMAGE_PLACEHOLDER_DARK}
              fill
              placeholder="blur"
              preload
              sizes="(max-width: 820px) 100vw, (max-width: 1199px) 88vw, 1160px"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
