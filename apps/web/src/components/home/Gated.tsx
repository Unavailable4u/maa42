import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Recognition } from '@/content/en/recognition';
import type { Story } from '@/content/en/stories';
import type { Testimonial } from '@/content/en/testimonials';

type Entry = { key: string; heading: string; body: string; href?: string };

function Grid({ id, title, entries }: { id: string; title: string; entries: Entry[] }) {
  if (!entries.length) return null;
  return (
    <Section aria-labelledby={id}>
      <SectionHeading id={id}>{title}</SectionHeading>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {entries.map((e) => (
          <Card as="li" key={e.key}>
            <h3 className="font-bold text-teal-900">
              {e.href ? (
                <Link to={e.href} className="underline">
                  {e.heading}
                </Link>
              ) : (
                e.heading
              )}
            </h3>
            <p className="mt-2 text-ink-600">{e.body}</p>
          </Card>
        ))}
      </ul>
    </Section>
  );
}

export const Testimonials = ({ title, items }: { title: string; items: Testimonial[] }) => (
  <Grid
    id="testimonials-title"
    title={title}
    entries={items.map((t) => ({ key: t.quote, heading: t.name, body: t.quote }))}
  />
);
export const Awards = ({ title, items }: { title: string; items: Recognition[] }) => (
  <Grid
    id="recognition-title"
    title={title}
    entries={items.map((r) => ({ key: r.title, heading: r.title, body: r.issuer }))}
  />
);
export const Stories = ({ title, items }: { title: string; items: Story[] }) => (
  <Grid
    id="stories-title"
    title={title}
    entries={items.map((s) => ({ key: s.href, heading: s.title, body: s.summary, href: s.href }))}
  />
);
