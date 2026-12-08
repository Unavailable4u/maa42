import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { Seo } from '@/lib/seo';

// PLACEHOLDER hero that proves the design direction (dark teal, rounded bottom, light headline + one bold word).
// The real home page is built in PATCH-04 / PATCH-05 — follow docs/02-design-direction.md.
export default function Home() {
  return (
    <section className="rounded-b-[var(--radius-hero)] bg-teal-950 text-white">
      <Seo {...site.seo.pages['/']} />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-40 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-5 inline-block rounded-full bg-teal-900 px-4 py-2 text-sm font-semibold text-teal-200">Now in beta · Pregnancy to day 42</p>
          <h1 className="text-5xl font-light leading-[1.05] md:text-6xl">
            AI-assisted care for the <b className="font-extrabold">moments</b> mothers need it most.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-teal-200">Understand what you feel, spot danger signs early, and know when to see a doctor. Supportive guidance, never a diagnosis.</p>
          <div className="mt-10"><Button to={site.appUrl} external>Open the app</Button></div>
        </div>
        <div className="grid min-h-80 place-items-center rounded-[2.5rem] bg-coral-400/90 p-10">
          <img src="/logo-mark.svg" alt="Maa42 logo" className="w-48" />
        </div>
      </div>
    </section>
  );
}
