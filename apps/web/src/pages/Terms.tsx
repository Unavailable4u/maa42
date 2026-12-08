import { LegalPage } from '@/components/legal/LegalPage';
import { useContent } from '@/lib/i18n';

export default function Terms() {
  const { site, terms } = useContent();
  return <LegalPage doc={terms} seo={site.seo.pages['/terms']} />;
}
