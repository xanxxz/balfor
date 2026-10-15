import { CONTACTS } from "@/lib/contacts";

import { Container } from "../Container/Container";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import styles from "./ProductionCta.module.css";

export function ProductionCta() {
  return (
    <section className={styles.section} aria-labelledby="production-cta-title">
      <Container>
        <ProductGroupsReveal>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h2 className={styles.title} id="production-cta-title">
              Есть задача для производства?
            </h2>
            <p className={styles.description}>
              Обсудим продукцию BALFOR, дистрибьюторство или контрактное производство.
            </p>
          </div>

          <div className={styles.actions}>
            <CooperationLink className={styles.button}>
              Обсудить сотрудничество
            </CooperationLink>
            <a className={styles.phone} href={CONTACTS.phoneHref}>
              {CONTACTS.phone}
            </a>
          </div>
        </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
