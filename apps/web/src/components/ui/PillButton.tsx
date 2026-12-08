import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cx } from './cx';

export type PillButtonVariant = 'coral' | 'teal' | 'ghost-light' | 'ghost-dark';

type Common = {
  /** coral / teal = filled · ghost-light = outline for DARK surfaces · ghost-dark = outline for LIGHT surfaces */
  variant?: PillButtonVariant;
  /** Show the split arrow chip (the template's signature). Default true. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'> & {
    /** Internal route (client-side <Link>) — or, with `external`, a plain URL. */
    to: string;
    /** Full page load via <a href>. Use for `/app/`, mailto:, tel: and other sites. Detected automatically for URLs. */
    external?: boolean;
  };

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    to?: undefined;
    external?: undefined;
  };

export type PillButtonProps = AsLink | AsButton;

// Text colours are chosen for contrast (docs: tokens.css audit). Coral buttons ALWAYS use dark text (white on coral = 3.0:1).
const variants: Record<PillButtonVariant, string> = {
  coral: 'bg-coral-400 text-teal-950 hover:bg-coral-300',
  teal: 'bg-teal-900 text-white hover:bg-teal-800',
  'ghost-light': 'border border-teal-300 text-white hover:bg-white/10',
  'ghost-dark': 'border border-teal-600 text-teal-900 hover:bg-teal-900/5',
};

const isUrl = (to: string) => /^(https?:|mailto:|tel:)/i.test(to);

/** Pill button with the "label + arrow chip" signature. Renders <Link>, <a> or <button> depending on the props. */
export function PillButton(props: PillButtonProps) {
  const { variant = 'coral', arrow = true, className, children } = props;
  const cls = cx(
    'group inline-flex min-h-12 items-center gap-3 rounded-full py-2 font-semibold transition-colors',
    arrow ? 'pl-6 pr-2' : 'px-6',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <span className="grid size-9 place-items-center rounded-full bg-white/90 text-teal-950 transition-transform motion-safe:group-hover:translate-x-0.5">
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden />
        </span>
      )}
    </>
  );

  if (props.to !== undefined) {
    // Variant/arrow/className/children are stripped so they don't reach the DOM.
    const { to, external, variant: _v, arrow: _a, className: _c, children: _ch, ...rest } = props;
    if (external || isUrl(to)) {
      return (
        <a href={to} className={cls} {...(rest.target === '_blank' ? { rel: 'noopener noreferrer' } : null)} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }

  const {
    to: _t,
    external: _e,
    variant: _v,
    arrow: _a,
    className: _c,
    children: _ch,
    type = 'button',
    ...rest
  } = props;
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}
