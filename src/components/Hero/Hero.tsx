import Image from "next/image";
import Link from "next/link";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import styles from "./Hero.module.css";

const markers = [
  "Собственный бренд BALFOR",
  "Контрактное производство",
  "Производство в России",
] as const;

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Российское производство BALFOR</p>
            <h1 className={styles.title} id="hero-title">
              Производство автокомпонентов
            </h1>
            <p className={styles.description}>
              Производим автокомпоненты из резины, силикона и ТЭП под брендом
              BALFOR и по контрактным заказам.
            </p>

            <div className={styles.actions}>
              <CooperationLink className={styles.primaryAction}>
                Обсудить сотрудничество
              </CooperationLink>
              <Link className={styles.secondaryAction} href="/production">
                О производстве
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <Image
              className={styles.image}
              src="/images/home/hero-production.webp"
              alt="Роботизированное оборудование в современном производственном цехе"
              blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
              fill
              placeholder="blur"
              preload
              sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1399px) 48vw, 650px"
            />
            <span className={styles.visualIndex}>01 / BALFOR</span>
          </div>

          <ul className={styles.markers} aria-label="Направления работы BALFOR">
            {markers.map((marker) => (
              <li key={marker}>{marker}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
