import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { PillButton } from '@/components/ui/PillButton';
import { cx } from '@/components/ui/cx';
import { useContent } from '@/lib/i18n';
import { EmergencyStrip } from './EmergencyStrip';
import { LanguageSwitcher } from './LanguageSwitcher';

/**
 * Hamburger + full-screen menu sheet (below the `lg` breakpoint).
 * The sheet is a native modal <dialog>: the browser traps focus inside it, makes the page behind it inert,
 * closes it on Esc and returns focus to the hamburger button. We add the scroll lock and close-on-navigate.
 */
export function MobileMenu({ dark }: { dark: boolean }) {
  const { pathname } = useLocation();
  const { site, ui } = useContent();
  // Open only on the route where it was opened: navigating (links, back button) closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const close = () => setOpenAt(null);

  // Keep the <dialog> in step with state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Focus trap: the modal <dialog> already makes the page behind it inert; this also wraps Tab / Shift+Tab inside the
  // sheet (instead of letting focus escape to the browser UI), which matters most in installed-PWA windows.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
        (el) => el.getClientRects().length > 0,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener('keydown', onKeyDown);
    return () => dialog.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Scroll lock while open.
  useEffect(() => {
    if (!open) return;
    const { documentElement: html, body } = document;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev[0];
      body.style.overflow = prev[1];
    };
  }, [open]);

  // If the window grows to the desktop layout while the sheet is open, close it (the hamburger disappears).
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia('(min-width: 64rem)');
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpenAt(null);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [open]);

  const { product, links, contact } = site.nav;
  const row = ({ isActive }: { isActive: boolean }) =>
    cx(
      'flex min-h-12 items-center text-2xl font-semibold text-white',
      isActive && 'underline decoration-coral-400 decoration-4 underline-offset-8',
    );

  return (
    <>
      <button
        type="button"
        aria-label={ui.openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpenAt(pathname)}
        className={cx(
          'grid size-11 place-items-center rounded-full transition-colors lg:hidden',
          dark ? 'text-white hover:bg-white/10' : 'text-teal-900 hover:bg-teal-900/5',
        )}
      >
        <Menu size={26} strokeWidth={1.75} aria-hidden />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={ui.menu}
        onClose={close}
        className="m-0 h-dvh max-h-none w-dvw max-w-none overflow-y-auto border-0 bg-teal-950 p-0 text-white backdrop:bg-transparent open:animate-fade-in"
      >
        <div className="flex min-h-full flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(0.5rem,env(safe-area-inset-top))]">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Link to="/" onClick={close} aria-label={ui.homeLink} className="inline-flex min-h-11 items-center">
              <Logo variant="light" />
            </Link>
            <button
              type="button"
              aria-label={ui.closeMenu}
              onClick={close}
              className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
            >
              <X size={26} strokeWidth={1.75} aria-hidden />
            </button>
          </div>

          <nav aria-label={ui.mobileNav} className="mt-6 flex-1">
            <ul className="space-y-1">
              <li>
                <p className="mb-1 text-sm font-bold uppercase tracking-widest text-coral-300">{product.label}</p>
                <ul className="mb-4 space-y-0.5">
                  {product.items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end
                        onClick={close}
                        className={({ isActive }) =>
                          cx(
                            'flex min-h-12 items-center text-xl font-semibold text-teal-200 hover:text-white',
                            isActive && 'text-white underline decoration-coral-400 decoration-4 underline-offset-8',
                          )
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              {[...links, contact].map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} onClick={close} className={row}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-4">
            <LanguageSwitcher tone="dark" />
            <PillButton to={site.appCta.to} external variant="coral" className="w-full justify-between">
              {site.appCta.label}
            </PillButton>
            <EmergencyStrip variant="panel-dark" />
          </div>
        </div>
      </dialog>
    </>
  );
}
