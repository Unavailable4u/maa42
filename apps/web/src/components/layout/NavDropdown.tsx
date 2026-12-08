import { useEffect, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/components/ui/cx';
import { useContent } from '@/lib/i18n';

/**
 * "Product ▾" disclosure menu for the desktop header (disclosure pattern, not an ARIA menu: it is a list of links).
 * Button toggles it · Esc closes and returns focus to the button · clicking or tabbing outside closes it ·
 * following a link closes it.
 */
export function NavDropdown({ dark, triggerClass }: { dark: boolean; triggerClass: (active: boolean) => string }) {
  const { pathname } = useLocation();
  // The menu is "open" only on the route where it was opened, so a route change closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const { product } = useContent().site.nav;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenAt(null);
      buttonRef.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpenAt(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [open]);

  const sectionActive = pathname === product.to || pathname.startsWith(`${product.to}/`);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpenAt(open ? null : pathname)}
        className={cx(triggerClass(sectionActive), 'gap-1.5')}
      >
        {product.label}
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          aria-hidden
          className={cx('transition-transform motion-reduce:transition-none', open && 'rotate-180')}
        />
      </button>
      {open && (
        <div
          id={panelId}
          className={cx(
            'absolute left-0 top-full z-10 mt-2 w-80 animate-fade-in rounded-card bg-white p-2 text-ink-900 shadow-soft',
            dark && 'ring-1 ring-teal-800',
          )}
        >
          <ul>
            {product.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  onClick={() => setOpenAt(null)}
                  className={({ isActive }) =>
                    cx(
                      'block min-h-11 rounded-2xl px-4 py-2.5 transition-colors hover:bg-teal-50',
                      isActive && 'bg-teal-50',
                    )
                  }
                >
                  <span className="block font-semibold text-teal-900">{item.label}</span>
                  <span className="block text-sm text-ink-600">{item.description}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
