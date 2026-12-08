import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Product from '@/pages/Product';
import Sophia from '@/pages/Sophia';
import RecoveryTracker from '@/pages/RecoveryTracker';
import CareCircle from '@/pages/CareCircle';
import MaterniBot from '@/pages/MaterniBot';
import ComingSoon from '@/pages/ComingSoon';
import NotFound from '@/pages/NotFound';
import { routes } from '@/routes';

// Routes that have their own page; every other route in routes.ts still shows the "Not built yet" stub.
const BUILT_PATHS: readonly string[] = [
  '/',
  '/product',
  '/product/sophia',
  '/product/recovery-tracker',
  '/product/care-circle',
  '/product/maternibot',
];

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
        <Route path="/product" element={<Product />} />
        <Route path="/product/sophia" element={<Sophia />} />
        <Route path="/product/recovery-tracker" element={<RecoveryTracker />} />
        <Route path="/product/care-circle" element={<CareCircle />} />
        <Route path="/product/maternibot" element={<MaterniBot />} />
        {routes
          .filter((r) => !BUILT_PATHS.includes(r.path))
          .map((r) => (
            <Route key={r.path} path={r.path} element={<ComingSoon />} />
          ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
