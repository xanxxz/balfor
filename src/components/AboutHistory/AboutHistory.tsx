import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./AboutHistory.module.css";
import { AboutHistoryReveal } from "./AboutHistoryReveal";

export function AboutHistory() {
  return (
    <section className={styles.section} aria-labelledby="history-title">
      <Container>
        <AboutHistoryReveal>
          <header className={styles.intro} data-history-chapter>
            <p className={styles.sectionIndex} data-reveal-item>
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>История</span>
            </p>

            <div className={styles.introGrid}>
              <h2 className={styles.title} id="history-title" data-reveal-item>
                Как развивалось производство BALFOR
              </h2>
              <p className={styles.description} data-reveal-item>
                От ремонта первого цеха до дальнейшего расширения собственной
                производственной инфраструктуры.
              </p>
            </div>
          </header>

          <div className={styles.story}>
            <article
              className={`${styles.stage} ${styles.renovation}`}
              data-history-chapter
            >
              <StageHeading
                dateTime="2024-02"
                year="2024"
                month="Февраль"
                title="Ремонт первого цеха"
              />

              <figure className={styles.renovationVisual} data-reveal-item>
                <div className={styles.imageFrame}>
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2024-04-workshop-renovation-01.webp"
                    alt="Ремонт производственного помещения BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 65vw, 860px"
                  />
                </div>
                <figcaption className={styles.caption}>
                  Архивный кадр / 10 апреля 2024
                </figcaption>
              </figure>
            </article>

            <article
              className={`${styles.stage} ${styles.equipment}`}
              data-history-chapter
            >
              <StageHeading
                dateTime="2024-07"
                year="2024"
                month="Июль"
                title="Первые станки из Азии"
              />

              <div className={styles.equipmentGallery}>
                <figure
                  className={`${styles.photo} ${styles.equipmentMain}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2024-07-equipment-02.webp"
                    alt="Первое производственное оборудование в цехе BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 65vw, 860px"
                  />
                  <figcaption className={styles.photoLabel}>
                    11 июля 2024
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.equipmentDetail}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2024-07-equipment-01.webp"
                    alt="Производственный станок в цехе BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(100vw - 40px), (max-width: 1199px) 31vw, 390px"
                  />
                  <figcaption className={styles.photoLabel}>
                    2 июля 2024
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.equipmentWide}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2024-07-equipment-03.webp"
                    alt="Подготовленный производственный цех с оборудованием BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(100vw - 40px), (max-width: 1199px) 31vw, 520px"
                  />
                  <figcaption className={styles.photoLabel}>
                    11 июля 2024
                  </figcaption>
                </figure>
              </div>
            </article>

            <article
              className={`${styles.stage} ${styles.warehouse}`}
              data-history-chapter
            >
              <StageHeading
                dateTime="2025-11"
                year="2025"
                month="Ноябрь"
                title="Запуск склада сырья и склада готовой продукции"
              />

              <div className={styles.warehouseGallery}>
                <figure
                  className={`${styles.photo} ${styles.warehouseMain}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2025-07-materials-storage-01.webp"
                    alt="Материалы в производственном помещении BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 65vw, 860px"
                  />
                  <figcaption className={styles.photoLabel}>
                    6 ноября 2025
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.warehouseDetail}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2025-07-components-storage-01-clean.webp"
                    alt="Компоненты на стеллажах BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(50vw - 26px), (max-width: 1199px) 31vw, 390px"
                  />
                  <figcaption className={styles.photoLabel}>
                    14 ноября 2025
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.warehouseProducts}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2025-07-products-storage-01.webp"
                    alt="Готовые силиконовые изделия на стеллажах BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(50vw - 26px), (max-width: 1199px) 31vw, 520px"
                  />
                  <figcaption className={styles.photoLabel}>
                    27 ноября 2025
                  </figcaption>
                </figure>
              </div>
            </article>

            <article
              className={`${styles.stage} ${styles.expansion}`}
              data-history-chapter
            >
              <StageHeading
                dateTime="2026-06"
                year="2026"
                month="Июнь"
                title="Строительство нового производственного участка"
              />

              <div className={styles.expansionGallery}>
                <figure
                  className={`${styles.photo} ${styles.expansionMarchMain}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2026-03-expansion-01.webp"
                    alt="Монтаж металлоконструкций нового производственного участка BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 65vw, 860px"
                  />
                  <figcaption className={styles.photoLabel}>
                    26 марта 2026
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.expansionMarchDetail}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2026-03-expansion-02.webp"
                    alt="Каркас строящегося производственного участка BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(50vw - 26px), (max-width: 1199px) 31vw, 390px"
                  />
                  <figcaption className={styles.photoLabel}>
                    26 марта 2026
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.expansionAprilMain}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2026-04-expansion-01.webp"
                    alt="Монтаж стен нового производственного участка BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 559px) calc(50vw - 26px), (max-width: 1199px) 31vw, 520px"
                  />
                  <figcaption className={styles.photoLabel}>
                    27 апреля 2026
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.photo} ${styles.expansionAprilDetail}`}
                  data-reveal-item
                >
                  <Image
                    className={styles.image}
                    src="/images/about/history/enhanced/2026-04-expansion-02.webp"
                    alt="Строительные работы внутри нового участка BALFOR"
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 65vw, 860px"
                  />
                  <figcaption className={styles.photoLabel}>
                    27 апреля 2026
                  </figcaption>
                </figure>
              </div>
            </article>
          </div>
        </AboutHistoryReveal>
      </Container>
    </section>
  );
}

type StageHeadingProps = Readonly<{
  dateTime: string;
  year: string;
  month: string;
  title: string;
}>;

function StageHeading({ dateTime, year, month, title }: StageHeadingProps) {
  return (
    <header className={styles.stageHeading} data-reveal-item>
      <time className={styles.date} dateTime={dateTime}>
        <span className={styles.year}>{year}</span>
        <span className={styles.month}>{month}</span>
      </time>
      <h3 className={styles.stageTitle}>{title}</h3>
    </header>
  );
}
