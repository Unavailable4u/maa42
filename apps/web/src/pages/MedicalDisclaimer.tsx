import { LegalPage } from '@/components/legal/LegalPage';
import { useContent } from '@/lib/i18n';

export default function MedicalDisclaimer() {
  const { site, disclaimer } = useContent();
  return <LegalPage doc={disclaimer} seo={site.seo.pages['/medical-disclaimer']} />;
}
