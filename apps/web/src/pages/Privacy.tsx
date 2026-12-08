import { LegalPage } from '@/components/legal/LegalPage';
import { useContent } from '@/lib/i18n';

export default function Privacy() {
  const { site, privacy } = useContent();
  return <LegalPage doc={privacy} seo={site.seo.pages['/privacy']} />;
}
