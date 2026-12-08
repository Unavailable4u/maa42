import { Link, NavLink } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { PillButton } from '@/components/ui/PillButton';
import { cx } from '@/components/ui/cx';
import { useContent } from '@/lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';
import { NavDropdown } from './NavDropdown';
import { useScrolled } from './useScrolled';

type Props = {
  /** true = transparent over a dark hero (home) · false = light header on ivory. */
  dark: boolean;
};

/** Height of the header before it shrinks. Layout reserves this much space under the light variant. */
export const HEADER_HEIGHT_CLASS = 'h-20';

/**
 * Sticky site header. Shrinks on scroll; the dark variant turns solid teal once the page moves so text always
 * has contrast. Desktop (≥1024px): nav + "Product ▾" dropdown + CTA. Below that: hamburger → full-screen sheet.
 */
export function Header({ dark }: Props) {
  const scrolled = useScrolled(8);
  const { site, ui } = useContent();
  const { product: _product, links, contact } = site.nav;

  // Shared by every text link and the dropdown trigger. Underline (not only colour) marks the current page.
  const linkClass = (active: boolean) =>
    cx(
      'inline-flex min-h-11 items-center rounded-full px-3 font-semibold transition-colors',
      dark
        ? active
          ? 'text-white'
          : 'text-teal-200 hover:text-white'
        : active
          ? 'text-teal-900'
          : 'text-ink-600 hover:text-teal-900',
      active && 'underline decoration-coral-500 decoration-2 underline-offset-8',
    );

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300',
        dark
          ? scrolled
            ? 'border-teal-900 bg-teal-950 shadow-soft'
            : 'border-transparent bg-transparent'
          : scrolled
            ? 'border-line bg-ivory-50/95 shadow-soft backdrop-blur'
            : 'border-line bg-ivory-50',
      )}
    >
      <div
        className={cx(
          'mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 transition-[height] duration-300 motion-reduce:transition-none',
          scrolled ? 'h-16' : HEADER_HEIGHT_CLASS,
        )}
      >
        <Link to="/" aria-label={ui.homeLink} className="inline-flex min-h-11 items-center">
          <Logo variant={dark ? 'light' : 'dark'} />
        </Link>

        <nav aria-label={ui.mainNav} className="hidden items-center gap-1 lg:flex">
          <NavDropdown dark={dark} triggerClass={linkClass} />
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => linkClass(isActive)}>
              {item.label}
            </NavLink>
          ))}
          <NavLink to={contact.to} className={({ isActive }) => linkClass(isActive)}>
            {contact.label}
          </NavLink>
          <LanguageSwitcher tone={dark ? 'dark' : 'light'} className="mx-2" />
          <PillButton to={site.appCta.to} external variant="coral" arrow={false} className="ml-2">
            {site.appCta.label}
          </PillButton>
        </nav>

        <MobileMenu dark={dark} />
      </div>
    </header>
  );
}
