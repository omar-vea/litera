import { terms as doc } from '@/content/legal/terms';
import { LegalPage, legalMetadata } from '@/components/templates/LegalPage';

export const metadata = legalMetadata(doc);

export default function Page() {
  return <LegalPage doc={doc} />;
}
