import { useLocation } from 'react-router-dom';
import { useContent } from '@/lib/i18n';
import { Seo } from '@/lib/seo';
import { routes } from '@/routes';
import NotFound from './NotFound';

// Stub shown for every page that has not been built yet. Replaced patch by patch.
// It still sets the route's own title/description (content/<locale>/site.ts → seo.pages) so every route has unique metadata.
export default function ComingSoon() {
  const { pathname } = useLocation();
  const { site, ui } = useContent();
  const r = routes.find((x) => x.path === pathname);
  if (!r) return <NotFound />; // unknown URL (defensive: the router already sends these to NotFound)
  const meta = site.seo.pages[pathname];
  return (
    <>
      {meta && <Seo {...meta} />}
      <section className="mx-auto max-w-3xl px-6 py-32">
        <p className="font-semibold text-coral-700">{ui.notBuilt}</p>
        <h1 className="mt-2 text-4xl font-light">{r.title}</h1>
        <p className="mt-4 text-ink-600">
          {ui.builtIn} <b>{r.patch}</b> — {ui.seePatches} <code>docs/patches/</code>.
        </p>
      </section>
    </>
  );
}
