import type { Metadata } from "next";

import { Container } from "@/components/Container/Container";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Политика конфиденциальности сайта BALFOR.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="page-placeholder">
      <Container>
        <h1>Политика конфиденциальности</h1>
      </Container>
    </main>
  );
}
