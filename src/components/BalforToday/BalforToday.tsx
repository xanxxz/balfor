import { aboutCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import styles from "./BalforToday.module.css";

export function BalforToday() {
  return (
    <section className={styles.section} aria-labelledby="balfor-today-title" id="balfor-today">
      <Container>
        <h2 className={styles.title} id="balfor-today-title">{aboutCopy.missionTitle}</h2>
        <p className={styles.mission}>{aboutCopy.mission}</p>
      </Container>
    </section>
  );
}
