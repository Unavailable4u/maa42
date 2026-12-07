import { useLocation } from 'react-router-dom';
import { routes } from '@/routes';

// Stub shown for every page that has not been built yet. Replaced patch by patch.
export default function ComingSoon() {
  const { pathname } = useLocation();
  const r = routes.find((x) => x.path === pathname);
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <p className="font-semibold text-coral-700">Not built yet</p>
      <h1 className="mt-2 text-4xl font-light">{r?.title ?? 'Page not found'}</h1>
      <p className="mt-4 text-ink-600">
        {r ? <>This page is built in <b>{r.patch}</b> — see <code>docs/patches/</code>.</> : 'This URL is not in the sitemap. (404 page: PATCH-02)'}
      </p>
    </section>
  );
}
