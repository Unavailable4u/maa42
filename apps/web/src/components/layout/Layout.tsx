import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold" aria-label="Maa42 home">
      <img src="/logo-mark.svg" alt="" className="size-9" />
      <span className={light ? 'text-white' : 'text-teal-900'}>Maa<span className="text-coral-500">42</span></span>
    </Link>
  );
}

// Minimal shell. PATCH-02 replaces this with the real header (dark-hero variant, mobile menu), footer, emergency strip.
export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  const dark = pathname === '/';
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <header className={dark ? 'absolute inset-x-0 top-0 z-20 text-white' : 'border-b border-line'}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Logo light={dark} />
          <nav aria-label="Main" className="hidden gap-8 font-semibold md:flex">
            {site.nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={dark ? 'text-teal-200 hover:text-white' : 'text-ink-600 hover:text-teal-900'}>{n.label}</NavLink>
            ))}
          </nav>
          <Button to={site.appUrl} external variant={dark ? 'coral' : 'teal'} arrow={false}>
            Open the app{site.beta ? ' · Beta' : ''}
          </Button>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-24 border-t border-line bg-ivory-100">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <Logo />
          <p className="mt-3 max-w-md text-ink-600">{site.tagline}</p>
          <p className="mt-8 text-sm text-ink-600">© {new Date().getFullYear()} Maa42. {site.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
