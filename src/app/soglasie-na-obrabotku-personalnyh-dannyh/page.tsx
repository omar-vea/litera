import { soglasie as doc } from '@/content/legal/soglasie';
import { LegalPage, legalMetadata } from '@/components/templates/LegalPage';

export const metadata = legalMetadata(doc);

export default function Page() {
  return <LegalPage doc={doc} />;
}
