import Link from "next/link";

import { CONTACTS } from "@/lib/contacts";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./Footer.module.css";

const navigation = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О компании" },
  { href: "/brand", label: "Бренд BALFOR" },
  { href: "/contract-production", label: "Контрактное производство" },
  { href: "/contacts", label: "Контакты" },
] as const;

const legalLinks = [
  { href: "/privacy", label: "Политика конфиденциальности" },
  {
    href: "/personal-data-consent",
    label: "Согласие на обработку персональных данных",
  },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link aria-label="BALFOR — на главную" className={styles.logo} href="/">
              <Image
                alt="BALFOR"
                height={142}
                sizes="224px"
                src="/brand/logo_rus_b.png"
                width={992}
              />
            </Link>
            <p>Производство автокомпонентов из резины, силикона и ТЭП.</p>
          </div>

          <nav aria-label="Навигация в подвале" className={styles.navigation}>
            <p className={styles.label}>Навигация</p>
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <address className={styles.contacts}>
            <p className={styles.label}>Контакты</p>
            <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a>
            <a href={CONTACTS.emailHref}>{CONTACTS.email}</a>
          </address>
        </div>

        <div className={styles.bottom}>
          <p>© BALFOR, {year}</p>
          <nav aria-label="Юридическая информация" className={styles.legal}>
            {legalLinks.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
