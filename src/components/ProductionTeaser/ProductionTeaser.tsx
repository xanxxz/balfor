import Link from "next/link";

import { IMAGE_PLACEHOLDER_DARK } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import styles from "./ProductionTeaser.module.css";

const directions = [
  "Резиновые смеси",
  "Резинометаллические изделия",
  "Силиконовые патрубки и рукава",
] as const;

export function ProductionTeaser() {
  return (
    <section className={styles.section} aria-labelledby="production-teaser-title">
      <Container>
        <ProductGroupsReveal>
          <div className={styles.frame}>
            <div className={styles.content}>
              <div className={styles.heading}>
                <p className={styles.sectionIndex}>
                  <span>02</span>
                  <span aria-hidden="true">/</span>
                  <span>Производство</span>
                </p>
                <h2 className={styles.title} id="production-teaser-title">
                  Производство автокомпонентов
                </h2>
                <p className={styles.intro}>
                  От разработки и подготовки резиновых смесей до изготовления и
                  упаковки готовых автокомпонентов.
                </p>
              </div>

              <ol className={styles.directions}>
                {directions.map((direction, index) => (
                  <li className={styles.direction} key={direction}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{direction}</strong>
                  </li>
                ))}
              </ol>

              <Link className={styles.cta} href="/about#production-capabilities">
                Подробнее о производстве
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className={styles.visual}>
              <Image
                className={styles.image}
                src="/images/production/production-teaser.webp"
                alt="Формование резинотехнических деталей на промышленном прессе"
                blurDataURL={IMAGE_PLACEHOLDER_DARK}
                fill
                placeholder="blur"
                sizes="(max-width: 799px) calc(100vw - 40px), (max-width: 1023px) 55vw, 760px"
              />
            </div>
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
