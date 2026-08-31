import Image from "next/image";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <section className={styles.section} aria-labelledby="about-hero-title">
      <Container>
        <div className={styles.entrance}>
          <div className={styles.headingRow}>
            <div className={styles.heading}>
              <p className={styles.sectionIndex}>
                <span>01</span>
                <span aria-hidden="true">/</span>
                <span>О компании</span>
              </p>
              <h1 className={styles.title} id="about-hero-title">
                BALFOR — производство, которое растёт вместе с задачами рынка
              </h1>
            </div>

            <p className={styles.description}>
              Производим автокомпоненты из резины, силикона и ТЭП и
              последовательно развиваем собственную производственную
              инфраструктуру.
            </p>
          </div>

          <div className={styles.story}>
            <div className={styles.marker}>
              <span className={styles.period}>2024 — настоящее время</span>
              <span className={styles.markerText}>
                Развитие собственного производства
              </span>
            </div>

            <div className={styles.visual}>
              <Image
                className={styles.image}
                src="/images/about/about-production.webp"
                alt="Промышленный пресс и оснастка для изготовления резиновых компонентов"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                fill
                placeholder="blur"
                preload
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 76vw, 1040px"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
