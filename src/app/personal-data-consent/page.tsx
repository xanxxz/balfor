import type { Metadata } from "next";

import { Container } from "@/components/Container/Container";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  description: "Согласие на обработку персональных данных на сайте BALFOR.",
  robots: { index: false, follow: true },
};

export default function PersonalDataConsentPage() {
  return (
    <main className="page-placeholder">
      <Container>
        <h1>Согласие на обработку персональных данных</h1>
      </Container>
    </main>
  );
}
