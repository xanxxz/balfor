import type { Metadata } from "next";

import { ContactSection } from "@/components/ContactSection/ContactSection";
import { ContactsIntro } from "@/components/ContactsIntro/ContactsIntro";
import { ContactsLocation } from "@/components/ContactsLocation/ContactsLocation";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Контакты",
  description:
    "Контакты BALFOR: телефон, email, адрес производства в Балаково и форма для обсуждения сотрудничества.",
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <main>
      <ContactsIntro />
      <ContactsLocation />
      <ContactSection
        description="Оставьте имя и телефон — свяжемся с вами и обсудим задачу."
        sectionNumber="03"
        title="Оставить заявку"
        variant="contacts"
      />
    </main>
  );
}
