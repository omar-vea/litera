import { rasprostranenie as doc } from '@/content/legal/rasprostranenie';
import { LegalPage, legalMetadata } from '@/components/templates/LegalPage';

export const metadata = legalMetadata(doc);

export default function Page() {
  return <LegalPage doc={doc} />;
}
