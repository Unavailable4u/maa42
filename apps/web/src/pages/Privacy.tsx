import { LegalPage } from '@/components/legal/LegalPage';
import { privacy } from '@/content/legal/privacy';
import { site } from '@/content/site';

export default function Privacy() {
  return <LegalPage doc={privacy} seo={site.seo.pages['/privacy']} />;
}
