import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import ComingSoon from '@/pages/ComingSoon';
import { routes } from '@/routes';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {routes.filter((r) => r.path !== '/').map((r) => (
          <Route key={r.path} path={r.path} element={<ComingSoon />} />
        ))}
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
