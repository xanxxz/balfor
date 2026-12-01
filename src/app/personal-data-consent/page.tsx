import type { Metadata } from 'next';
import { ConsentDocumentPage } from '@/components/LegalDocuments/LegalDocuments';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Согласие на обработку персональных данных',
  path: '/personal-data-consent',
  description: 'Согласие на обработку персональных данных при отправке формы на сайте BALFOR, условия обработки и порядок отзыва согласия.',
});

export default function Page() {
  return <ConsentDocumentPage />;
}
