import { politika as doc } from '@/content/legal/politika';
import { LegalPage, legalMetadata } from '@/components/templates/LegalPage';

export const metadata = legalMetadata(doc);

export default function Page() {
  return <LegalPage doc={doc} />;
}
