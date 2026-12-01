import { Container } from "../Container/Container";
import styles from "./ContactsIntro.module.css";

export function ContactsIntro({ title }: Readonly<{ title: string }>) {
  return (
    <header className={styles.section}>
      <Container>
        <h1 className={styles.title}>{title}</h1>
      </Container>
    </header>
  );
}
