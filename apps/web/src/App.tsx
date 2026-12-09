import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import ComingSoon from '@/pages/ComingSoon';
import NotFound from '@/pages/NotFound';
import { lazyPages } from '@/pages/registry';
import { routes } from '@/routes';

// Every page except Home is a lazy chunk (pages/registry.ts). Created once, so a page's module is loaded once.
const pageElements = Object.entries(lazyPages).map(([path, { load }]) => {
  const Page = lazy(load);
  return { path, element: <Page /> };
});

// Internal design kit (noindex). Lazy so it never weighs on the main bundle.
const DesignKit = lazy(() => import('@/pages/DesignKit'));

export default function App() {
  return (
    <Routes>
      <Route
        path="/_design"
        element={
          <Suspense fallback={null}>
            <DesignKit />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {pageElements.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        {/* Routes in routes.ts that have no page yet show the "Not built yet" stub. */}
        {routes
          .filter((r) => r.path !== '/' && !(r.path in lazyPages))
          .map((r) => (
            <Route key={r.path} path={r.path} element={<ComingSoon />} />
          ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
