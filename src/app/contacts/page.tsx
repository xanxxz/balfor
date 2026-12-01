import { ContactsPage } from "@/components/SiteDesign/SiteDesign";
import { createPageMetadata } from "@/lib/seo";
import { CONTACTS } from "@/lib/contacts";

export const metadata = createPageMetadata({
  title: "Контакты производителя",
  path: "/contacts",
  description: `Свяжитесь с BALFOR: телефон ${CONTACTS.phone}, email ${CONTACTS.email}. Адрес производства: ${CONTACTS.address}.`,
  image: { path: "/images/gallery/balfor-workshop.webp", width: 1400, height: 1000 },
});

export default function Page() {
  return <ContactsPage />;
}
