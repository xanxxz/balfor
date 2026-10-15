import { CONTACTS } from "@/lib/contacts";

import { Container } from "../Container/Container";
import styles from "./ContactsIntro.module.css";

const addressParts = CONTACTS.address.split(", ");
const addressLines = [
  addressParts[0],
  addressParts[1],
  addressParts.slice(2).join(", "),
];

export function ContactsIntro() {
  return (
    <section className={styles.section} aria-labelledby="contacts-title">
      <Container>
        <div className={styles.layout}>
          <header className={styles.intro}>
            <p className={styles.sectionIndex}>
              <span>01</span>
              <span aria-hidden="true">/</span>
              <span>Контакты</span>
            </p>
            <h1 className={styles.title} id="contacts-title">
              Свяжитесь с BALFOR
            </h1>
            <p className={styles.description}>
              Обсудим продукцию, дистрибьюторство, контрактное производство и другие
              вопросы сотрудничества.
            </p>
          </header>

          <address className={styles.contacts}>
            <div className={styles.contactRow}>
              <p className={styles.label}>Телефон</p>
              <a className={styles.phone} href={CONTACTS.phoneHref}>
                {CONTACTS.phone}
              </a>
            </div>
            <div className={styles.contactRow}>
              <p className={styles.label}>Почта</p>
              <a href={CONTACTS.emailHref}>{CONTACTS.email}</a>
            </div>
            <div className={styles.contactRow}>
              <p className={styles.label}>Адрес</p>
              <p className={styles.address} aria-label={CONTACTS.address}>
                {addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>
          </address>
        </div>
      </Container>
    </section>
  );
}
