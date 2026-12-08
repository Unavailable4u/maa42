import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Product from '@/pages/Product';
import Sophia from '@/pages/Sophia';
import ComingSoon from '@/pages/ComingSoon';
import NotFound from '@/pages/NotFound';
import { routes } from '@/routes';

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
        {routes.filter((r) => !['/', '/product', '/product/sophia'].includes(r.path)).map((r) => (
          <Route key={r.path} path={r.path} element={<ComingSoon />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
