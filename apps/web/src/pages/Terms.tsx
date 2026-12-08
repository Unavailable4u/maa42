import { LegalPage } from '@/components/legal/LegalPage';
import { terms } from '@/content/legal/terms';
import { site } from '@/content/site';

export default function Terms() {
  return <LegalPage doc={terms} seo={site.seo.pages['/terms']} />;
}
