import type { AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  variant?: 'coral' | 'teal' | 'ghost-light' | 'ghost-dark';
  arrow?: boolean;
  external?: boolean; // true for the /app/ link (full page load, not client routing)
};

const styles = {
  coral: 'bg-coral-400 text-teal-950 hover:bg-coral-300',
  teal: 'bg-teal-900 text-white hover:bg-teal-800',
  'ghost-light': 'border border-teal-300 text-white hover:bg-white/10',
  'ghost-dark': 'border border-teal-900/30 text-teal-900 hover:bg-teal-900/5',
} as const;

// Pill button with the template's "label + arrow chip" signature. Refined in PATCH-01.
export function Button({ to, variant = 'coral', arrow = true, external, className = '', children, ...rest }: Props) {
  const pad = arrow ? 'pl-6 pr-2' : 'px-6';
  const cls = `inline-flex items-center gap-3 rounded-full ${pad} py-2 font-semibold transition-colors min-h-12 ${styles[variant]} ${className}`;
  const chip = arrow ? (
    <span className="grid size-9 place-items-center rounded-full bg-white/90 text-teal-950"><ArrowRight size={18} aria-hidden /></span>
  ) : null;
  return external ? (
    <a href={to} className={cls} {...rest}>{children}{chip}</a>
  ) : (
    <Link to={to} className={cls} {...rest}>{children}{chip}</Link>
  );
}
