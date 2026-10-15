import Link from "next/link";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./BalforToday.module.css";
import { BalforTodayReveal } from "./BalforTodayReveal";

const FACTS = [
  "Собственный бренд BALFOR",
  "Контрактное производство",
  "Автокомпоненты для ВАЗ, ГАЗ, УАЗ и КАМАЗ",
] as const;

export function BalforToday() {
  return (
    <section
      className={styles.section}
      id="balfor-today"
      aria-labelledby="balfor-today-title"
    >
      <Container>
        <BalforTodayReveal>
          <div className={styles.layout}>
            <div className={styles.content}>
              <p className={styles.sectionIndex} data-reveal-item>
                <span>02</span>
                <span aria-hidden="true">/</span>
                <span>BALFOR сегодня</span>
              </p>

              <h2
                className={styles.title}
                id="balfor-today-title"
                data-reveal-item
              >
                Производство, которое продолжает развиваться
              </h2>

              <p className={styles.description} data-reveal-item>
                Сегодня BALFOR производит автокомпоненты под собственным брендом
                и выполняет контрактные заказы для других марок.
              </p>

              <p className={styles.detail} data-reveal-item>
                Производство охватывает путь от подготовки резиновых смесей до
                выпуска и упаковки готовой продукции.
              </p>

              <p className={styles.detail} data-reveal-item>
                Наша миссия — создавать продукт, который превосходит ожидания.
                За каждой деталью стоят технологии, контроль и внимание к результату.
              </p>

              <ol className={styles.facts} data-reveal-item>
                {FACTS.map((fact, index) => (
                  <li key={fact}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {fact}
                  </li>
                ))}
              </ol>

              <Link className={styles.link} href="#production-capabilities" data-reveal-item>
                <span>Посмотреть производство</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </div>

            <figure className={styles.visual} data-reveal-item>
              <Image
                className={styles.image}
                src="/images/about/today/production-presses-retouched.webp"
                alt="Промышленные прессы в производственном цехе BALFOR"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                fill
                placeholder="blur"
                sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 56vw, 760px"
              />
            </figure>
          </div>
        </BalforTodayReveal>
      </Container>
    </section>
  );
}
