import Link from "next/link";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import styles from "./Hero.module.css";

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
              <Link className={styles.secondaryAction} href="/about#production-capabilities">
                О производстве
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <Image
              className={styles.image}
              src="/images/home/hero-production-balfor-retouched.webp"
              alt="Реальная литьевая машина в производственном цехе BALFOR"
              blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
              fill
              placeholder="blur"
              preload
              sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1399px) 48vw, 650px"
            />
            <span className={styles.visualIndex}>01 / BALFOR</span>
          </div>

          <ul className={styles.markers} aria-label="Направления работы BALFOR">
            <li><Link href="/brand">Собственный бренд BALFOR</Link></li>
            <li><Link href="/contract-production">Контрактное производство</Link></li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
