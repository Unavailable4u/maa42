import { site } from '@/content/site';
import { home } from '@/content/home';
import { Hero } from '@/components/home/Hero';
import { Seo } from '@/lib/seo';

// PATCH-04 builds the hero. The sections below it (tabs, bento, scenarios, safety, how-it-works, CTA) come in PATCH-05.
export default function Home() {
  return (
    <>
      <Seo {...site.seo.pages['/']} />
      <Hero content={home.hero} />
    </>
  );
}
