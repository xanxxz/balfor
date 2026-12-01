import { aboutCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionCapabilities.module.css";

export function ProductionCapabilities() {
  return (
    <section className={styles.section} id="production-capabilities" aria-labelledby="capabilities-title">
      <Container>
        <header className={styles.intro}>
          <h2 className={styles.title} id="capabilities-title">{aboutCopy.capabilitiesTitle}</h2>
        </header>
        <div className={styles.composition}>
          <figure className={styles.mainVisual}>
            <Image className={styles.image} src="/images/production/capabilities/equipment-retouched.webp" alt="Оборудование на участке производства BALFOR" fill sizes="(max-width: 820px) calc(100vw - 40px), 58vw" />
          </figure>
          <ul className={styles.capabilityList}>
            {aboutCopy.capabilities.map(([title, description]) => (
              <li key={title}><div><h3>{title}</h3>{description && <p>{description}</p>}</div></li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
