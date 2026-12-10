import { TriangleAlert } from 'lucide-react';
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { config } from '@/content/config';
import type { LegalBlock, LegalDoc } from '@/content/en/legal';
import { useI18n } from '@/lib/i18n';
import { Seo, type SeoProps } from '@/lib/seo';

const PLACEHOLDER = /(\[[^\]]+\])/;
// min-w-11: a one-word contents entry ("Age") would otherwise be narrower than a 44px tap target.
const linkClass = 'inline-flex min-h-11 min-w-11 items-center font-semibold text-teal-600 underline underline-offset-4';

/** Highlights [placeholders]. The brackets and dashed border carry the meaning without colour. */
function Text({ children }: { children: string }) {
  // With one capture group, every odd part of the split is a placeholder.
  return children.split(PLACEHOLDER).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded border border-dashed border-triage-mid-accent bg-triage-mid px-1 font-semibold">
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function textsOf(block: LegalBlock): string[] {
  if (block.type === 'p') return [block.text];
  if (block.type === 'list') return block.items;
  if (block.type === 'table') return block.rows.flat();
  return [];
}

function countPlaceholders(doc: LegalDoc): number {
  const texts = [...doc.summary, ...doc.sections.flatMap((s) => s.blocks.flatMap(textsOf))];
  return texts.reduce((total, text) => total + (text.split(PLACEHOLDER).length - 1) / 2, 0);
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === 'p') {
    return (
      <p>
        <Text>{block.text}</Text>
      </p>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.items.map((item) => (
          <li key={item}>
            <Text>{item}</Text>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'link') {
    return (
      <p className="print:hidden">
        <Link to={block.to} className={linkClass}>
          {block.label}
        </Link>
      </p>
    );
  }
  return (
    // A wide table scrolls inside its own box on small screens. It is focusable so keyboard users can scroll it.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div role="region" aria-label={block.caption} tabIndex={0} className="overflow-x-auto print:overflow-visible">
      <table className="w-full min-w-xl border-collapse text-left text-sm print:min-w-0">
        <caption className="mb-2 text-left font-semibold text-teal-900">{block.caption}</caption>
        <thead>
          <tr>
            {block.columns.map((column) => (
              <th key={column} scope="col" className="border border-ink-600 bg-ivory-100 p-3 align-top">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([first, ...rest]) => (
            <tr key={first} className="break-inside-avoid">
              <th scope="row" className="border border-ink-600 p-3 align-top font-semibold">
                <Text>{first}</Text>
              </th>
              {rest.map((cell, i) => (
                <td key={i} className="border border-ink-600 p-3 align-top">
                  <Text>{cell}</Text>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Shared layout of the three legal pages: draft banner, version, summary, contents, sections and history. */
export function LegalPage({ doc, seo }: { doc: LegalDoc; seo: SeoProps }) {
  const { content, num } = useI18n();
  const { site } = content;
  const l = content.legal.labels;
  const [current] = doc.history;
  const placeholders = countPlaceholders(doc);
  // A page with placeholders left is a draft, whatever the status says.
  const draft = config.legalStatus !== 'final' || placeholders > 0;

  return (
    <>
      <Seo {...seo} noindex={draft} />
      {/* .legal-doc switches on the print styles in styles/index.css. */}
      <Section container="narrow" className="legal-doc">
        {draft && (
          <div
            role="note"
            className="mb-8 flex items-start gap-3 rounded-card border-2 border-triage-mid-accent bg-triage-mid p-5"
          >
            <TriangleAlert aria-hidden size={22} className="mt-0.5 shrink-0" />
            <p>
              <strong className="block font-bold">{l.banner}</strong>
              {l.bannerText}
              {placeholders > 0 && ` ${l.placeholders(placeholders, num(placeholders))}`}
            </p>
          </div>
        )}

        <SectionHeading as="h1">{doc.title}</SectionHeading>
        <p className="mt-3 text-ink-600">
          {`${l.version} ${num(current.version)} · ${l.updated} `}
          <time dateTime={current.date}>{current.dateLabel}</time>
        </p>

        <div className="mt-8 rounded-card bg-teal-50 p-6">
          <h2 className="text-xl font-bold text-teal-900">{l.summary}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {doc.summary.map((item) => (
              <li key={item}>
                <Text>{item}</Text>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="legal-contents" className="mt-8 print:hidden">
          <h2 id="legal-contents" className="text-xl font-bold text-teal-900">
            {l.contents}
          </h2>
          <ol className="legal-contents mt-2 list-decimal pl-6">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={linkClass}>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {doc.sections.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="mt-10 scroll-mt-24"
          >
            <h2 id={`${section.id}-title`} className="text-2xl font-bold text-teal-900">
              {`${num(i + 1)}. ${section.title}`}
            </h2>
            <div className="mt-4 space-y-4">
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 border-t border-line pt-6 text-sm text-ink-600">
          <h2 className="font-bold text-teal-900">{l.history}</h2>
          <ul className="mt-2 space-y-1">
            {doc.history.map((entry) => (
              <li key={entry.version}>{`${l.version} ${num(entry.version)} · ${entry.dateLabel} · ${entry.note}`}</li>
            ))}
          </ul>
          {/* The footer is not printed, so a printed copy carries these lines itself. */}
          <p className="mt-6 hidden print:block">{site.disclaimer}</p>
        </div>
      </Section>
    </>
  );
}
