import { ContactsPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";
import { CONTACTS } from "@/lib/contacts";

export const metadata = createPageMetadata({
  title: "Контакты и адрес производства в Балаково",
  path: "/contacts",
  description: `Свяжитесь с BALFOR: телефон ${CONTACTS.phone}, email ${CONTACTS.email}. Адрес производства: ${CONTACTS.address}.`,
  image: {
    path: "/images/gallery/balfor-workshop.webp",
    width: 1400,
    height: 1000,
    alt: "Производственный цех предприятия «Балфор»",
  },
});

export default function Page() {
  return <ContactsPage />;
}
