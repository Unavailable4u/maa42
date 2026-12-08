import { site } from '@/content/site';
import { home, sections as s } from '@/content/home';
import { faq } from '@/content/faq';
import { recognition } from '@/content/recognition';
import { stories } from '@/content/stories';
import { testimonials } from '@/content/testimonials';
import { Bento, Problem, ProductTabs } from '@/components/home/Features';
import { EarlyAccess, Faq, HowItWorks, SafetyPromise, Scenarios } from '@/components/home/Closing';
import { Awards, Stories, Testimonials } from '@/components/home/Gated';
import { Hero } from '@/components/home/Hero';
import { Seo } from '@/lib/seo';

// Section order follows docs/patches/PATCH-05. Gated sections render nothing while their arrays are empty.
export default function Home() {
  return (
    <>
      <Seo {...site.seo.pages['/']} />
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
