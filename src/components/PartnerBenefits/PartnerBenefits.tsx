import { brandCopy } from "@/lib/customer-copy";
import { Container } from "../Container/Container";
import styles from "./PartnerBenefits.module.css";

export function PartnerBenefits() {
  return (
    <section className={styles.section} aria-labelledby="partner-benefits-title">
      <Container>
        <h2 className={styles.title} id="partner-benefits-title">{brandCopy.partnersTitle}</h2>
        <ul className={styles.benefits}>
          {brandCopy.partners.map(([title, copy]) => (
            <li className={styles.benefit} key={title}><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
