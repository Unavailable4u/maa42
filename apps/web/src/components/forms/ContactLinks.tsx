import { Linkedin, Mail } from 'lucide-react';
import { contact } from '@/content/contact';
import { site } from '@/content/site';

const link = 'inline-flex min-h-11 items-center gap-2 font-semibold text-teal-600 underline underline-offset-4';

/** Email and LinkedIn from content/site.ts. Each shows only if it has a value (decision D10). */
export function ContactLinks() {
  const email: string = site.email;
  const linkedin: string = site.social.linkedin;
  const c = contact.details;
  return (
    <ul>
      {email && (
        <li>
          <a href={`mailto:${email}`} className={link}>
            <Mail aria-hidden size={18} strokeWidth={1.75} />
            {`${c.emailLabel}: ${email}`}
          </a>
        </li>
      )}
      {linkedin && (
        <li>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <Linkedin aria-hidden size={18} strokeWidth={1.75} />
            {c.linkedinLabel}
            <span className="sr-only"> {c.newTab}</span>
          </a>
        </li>
      )}
    </ul>
  );
}
