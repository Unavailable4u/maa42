// Shared settings and types for the legal pages (docs/patches/PATCH-11-legal-pages.md, docs/01-blueprint.md §12).
// DRAFT TEXT, NOT LEGAL ADVICE. Counsel reviews it before launch (decision D12).
//
// Square brackets mean "placeholder": [Like this]. The page highlights and counts them, so never use square brackets
// for anything else in this folder. Keep docs/legal-checklist.md in step when you add or fill one.

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] }
  | { type: 'link'; label: string; to: string };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalVersion = { version: string; date: string; dateLabel: string; note: string };

export type LegalDoc = {
  title: string;
  summary: string[];
  sections: LegalSection[];
  /** Newest first. The first entry is shown as the current version and "last updated" date. */
  history: [LegalVersion, ...LegalVersion[]];
};

export const legal = {
  /** 'draft' shows the banner and keeps the pages out of search. Must be 'final' before launch (PATCH-15). */
  status: 'draft' as 'draft' | 'final',

  labels: {
    banner: 'DRAFT — counsel review required',
    bannerText: 'This text is not final and a lawyer has not reviewed it.',
    placeholders: (count: number) =>
      `${count} highlighted ${count === 1 ? 'item is' : 'items are'} still to be filled in on this page.`,
    version: 'Version',
    updated: 'Last updated',
    summary: 'In plain words',
    contents: 'Contents',
    history: 'Version history',
  },
};
