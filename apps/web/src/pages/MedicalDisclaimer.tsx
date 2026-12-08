import { LegalPage } from '@/components/legal/LegalPage';
import { disclaimer } from '@/content/legal/disclaimer';
import { site } from '@/content/site';

export default function MedicalDisclaimer() {
  return <LegalPage doc={disclaimer} seo={site.seo.pages['/medical-disclaimer']} />;
}
