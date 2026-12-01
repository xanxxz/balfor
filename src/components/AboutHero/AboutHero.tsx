import { aboutCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <section className={styles.section} aria-labelledby="about-hero-title" data-enter>
      <Container>
        <h1 className={styles.title} id="about-hero-title">{aboutCopy.title}</h1>
        <div className={styles.copy} data-enter-lead>
          {aboutCopy.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Container>
    </section>
  );
}
