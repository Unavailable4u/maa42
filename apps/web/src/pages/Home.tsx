import { Bento, Problem, ProductTabs } from '@/components/home/Features';
import { EarlyAccess, Faq, HowItWorks, SafetyPromise, Scenarios } from '@/components/home/Closing';
import { Awards, Stories, Testimonials } from '@/components/home/Gated';
import { Hero } from '@/components/home/Hero';
import { useI18n } from '@/lib/i18n';
import { JsonLd, Seo } from '@/lib/seo';
import { organizationSchema, softwareApplicationSchema, websiteSchema } from '@/lib/structured-data';

// Section order follows docs/patches/PATCH-05. Gated sections render nothing while their arrays are empty.
export default function Home() {
  const { locale, content } = useI18n();
  const { site, home, sections: s, faq, recognition, stories, testimonials } = content;
  return (
    <>
      <Seo {...site.seo.pages['/']} />
      <JsonLd
        data={[organizationSchema(content), websiteSchema(locale, content), softwareApplicationSchema(locale, content)]}
      />
      <Hero content={home.hero} />
      <Problem {...s.problem} />
      <ProductTabs {...s.features} />
      <Bento {...s.bento} emergency={home.hero.emergencyLine} />
      <HowItWorks {...s.how} />
      <Scenarios {...s.scenarios} />
      <SafetyPromise {...s.safety} />
      <Testimonials title={s.gated.testimonials} items={testimonials} />
      <Awards title={s.gated.recognition} items={recognition} />
      <Stories title={s.gated.stories} items={stories} />
      <Faq {...s.faq} items={faq} />
      <EarlyAccess {...s.cta} />
    </>
  );
}
