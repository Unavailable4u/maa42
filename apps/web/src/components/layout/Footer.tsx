import type { Ref } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, type LucideIcon } from 'lucide-react';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { EmergencyStrip } from './EmergencyStrip';

const linkClass =
  'inline-flex min-h-11 items-center text-teal-200 underline-offset-4 transition-colors hover:text-white hover:underline';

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
  const connect: ConnectItem[] = [];
  if (site.social.linkedin) {
    connect.push({ key: 'linkedin', label: 'LinkedIn', href: site.social.linkedin, icon: Linkedin, external: true });
  }
  if (site.email) {
    connect.push({ key: 'email', label: site.email, href: `mailto:${site.email}`, icon: Mail, external: false });
  }

  return (
    <footer ref={ref} className="mt-24 rounded-t-hero bg-teal-950 text-teal-200">
      <Container className="pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_3fr]">
          <div>
            <Link to="/" aria-label="Maa42 home" className="inline-flex min-h-11 items-center">
              <Logo variant="light" />
            </Link>
            <p className="mt-4 max-w-xs text-lead text-teal-200">{site.tagline}</p>
            {site.address && <p className="mt-3 text-teal-300">{site.address}</p>}
            {connect.length > 0 && (
              <ul className="mt-4">
                {connect.map(({ key, label, href, icon: Icon, external }) => (
                  <li key={key}>
                    <a
                      href={href}
                      className={`${linkClass} gap-2`}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden />
                      {label}
                      {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            <Column title="Product" items={site.footer.product} />
            <Column title="Company" items={site.footer.company} />
            <Column title="Legal" items={site.footer.legal} />
          </nav>
        </div>

        <EmergencyStrip variant="panel-dark" className="mt-12" />

        <p className="mt-8 border-t border-teal-800 pt-6 text-sm text-teal-300">
          © {new Date().getFullYear()} {site.name}. {site.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
