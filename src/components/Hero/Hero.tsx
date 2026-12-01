import Link from "next/link";

import { homeCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./Hero.module.css";

const directions = [
  { href: "/brand", label: homeCopy.brand },
  { href: "/contract-production", label: homeCopy.contract },
] as const;

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-enter>
      <Container>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h1 className={styles.title} id="hero-title">
              <span>Производство</span>{" "}
              <span>автокомпонентов</span>
            </h1>
            <ul className={styles.directions} aria-label="Направления работы BALFOR" data-enter-lead>
              {directions.map(({ label, href }) => (
                <li key={href}><Link className={styles.direction} href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <figure className={styles.visual} data-enter-media>
            <Image
              className={styles.image}
              src="/images/production/gallery/essay-presses-retouched.webp"
              alt="Прессовое оборудование в производственном цехе BALFOR"
              sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 48vw, 650px"
              fill
              preload
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
