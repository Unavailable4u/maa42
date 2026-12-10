import { Linkedin, Mail } from 'lucide-react';
import { config } from '@/content/config';
import { useContent } from '@/lib/i18n';

// [overflow-wrap:anywhere]: an e-mail address has no break points and would push the page sideways at 320px (WCAG 1.4.10).
const link =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-teal-600 underline underline-offset-4 [overflow-wrap:anywhere]';

/** Email and LinkedIn from content/config.ts. Each shows only if it has a value (decision D10). */
export function ContactLinks() {
  const email: string = config.email;
  const linkedin: string = config.social.linkedin;
  const c = useContent().contact.details;
  return (
    <ul>
      {email && (
        <li>
          <a href={`mailto:${email}`} className={link}>
            <Mail aria-hidden size={18} strokeWidth={1.75} className="shrink-0" />
            {`${c.emailLabel}: ${email}`}
          </a>
        </li>
      )}
      {linkedin && (
        <li>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <Linkedin aria-hidden size={18} strokeWidth={1.75} className="shrink-0" />
            {c.linkedinLabel}
            <span className="sr-only"> {c.newTab}</span>
          </a>
        </li>
      )}
    </ul>
  );
}
