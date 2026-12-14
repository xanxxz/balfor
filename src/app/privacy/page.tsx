import type { Metadata } from 'next';
import { PrivacyDocumentPage } from '@/components/LegalDocuments/LegalDocuments';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Политика обработки персональных данных',
  path: '/privacy',
  description: 'Официальная политика ООО «Балфор» в отношении обработки персональных данных.',
});

export default function Page() {
  return <PrivacyDocumentPage />;
}
