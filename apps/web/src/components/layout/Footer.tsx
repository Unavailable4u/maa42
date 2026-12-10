import type { Ref } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, type LucideIcon } from 'lucide-react';
import { config } from '@/content/config';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { useI18n } from '@/lib/i18n';
import { EmergencyStrip } from './EmergencyStrip';

// min-w-11: short labels such as "FAQ" would otherwise be narrower than a 44px tap target.
const linkClass =
  'inline-flex min-h-11 min-w-11 items-center text-teal-200 underline-offset-4 transition-colors hover:text-white hover:underline';

type Item = { label: string; to: string };
type ConnectItem = { key: string; label: string; href: string; icon: LucideIcon; external: boolean };

function Column({ title, items }: { title: string; items: readonly Item[] }) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-coral-300">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Deep-teal footer, four columns (docs/01 §6.2): brand + connect · Product · Company · Legal.
 * Anything without a value (e.g. the email, decision D10) is hidden — never an empty item or heading.
 */
export function Footer({ ref }: { ref?: Ref<HTMLElement> }) {
  const { content, num } = useI18n();
  const { site, ui } = content;
  const connect: ConnectItem[] = [];
  if (config.social.linkedin) {
    connect.push({ key: 'linkedin', label: 'LinkedIn', href: config.social.linkedin, icon: Linkedin, external: true });
  }
  if (config.email) {
    connect.push({ key: 'email', label: config.email, href: `mailto:${config.email}`, icon: Mail, external: false });
  }

  return (
    <footer ref={ref} className="mt-24 rounded-t-hero bg-teal-950 text-teal-200">
      <Container className="pb-10 pt-16">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1.5fr_3fr]">
          <div>
            <Link to="/" aria-label={ui.homeLink} className="inline-flex min-h-11 items-center">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 max-w-xs text-lead text-teal-200">{site.tagline}</p>
            {site.address && <p className="mt-3 text-teal-300">{site.address}</p>}
            {/* An e-mail address has no break points: the grid track is minmax(0,1fr) and the text may wrap anywhere, or at 320px (WCAG 1.4.10) it pushes the whole page sideways. */}
            {connect.length > 0 && (
              <ul className="mt-4">
                {connect.map(({ key, label, href, icon: Icon, external }) => (
                  <li key={key}>
                    <a
                      href={href}
                      className={`${linkClass} gap-2 [overflow-wrap:anywhere]`}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden className="shrink-0" />
                      {label}
                      {external && <span className="sr-only"> {ui.newTab}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label={ui.footerNav} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            <Column title={ui.footerColumns.product} items={site.footer.product} />
            <Column title={ui.footerColumns.company} items={site.footer.company} />
            <Column title={ui.footerColumns.legal} items={site.footer.legal} />
          </nav>
        </div>

        <EmergencyStrip variant="panel-dark" className="mt-12" />

        <p className="mt-8 border-t border-teal-800 pt-6 text-sm text-teal-300">
          © {num(new Date().getFullYear())} {site.name}. {site.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
