import { CONTACTS } from "@/lib/contacts";

import { Container } from "../Container/Container";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import styles from "./ContactsLocation.module.css";

const mapHref = `https://yandex.ru/maps/?text=${encodeURIComponent(CONTACTS.address)}`;
const addressParts = CONTACTS.address.split(", ");
const addressLines = [
  addressParts[0],
  addressParts[1],
  addressParts.slice(2).join(", "),
];

export function ContactsLocation() {
  return (
    <section className={styles.section} aria-labelledby="location-title">
      <Container>
        <ProductGroupsReveal>
          <div className={styles.layout}>
            <div className={styles.heading}>
              <p className={styles.sectionIndex} data-reveal-item>
                <span>02</span>
                <span aria-hidden="true">/</span>
                <span>Адрес</span>
              </p>
              <h2 className={styles.title} id="location-title" data-reveal-item>
                Производство в Балаково
              </h2>
            </div>

            <div className={styles.location} data-reveal-item>
              <p aria-label={CONTACTS.address}>
                {addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <a href={mapHref} rel="noreferrer" target="_blank">
                Построить маршрут <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
