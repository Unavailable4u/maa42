import { expect, test } from '@playwright/test';
import { recognition } from '../src/content/en/recognition';
import { stats } from '../src/content/en/stats';
import { stories } from '../src/content/en/stories';
import { testimonials } from '../src/content/en/testimonials';
import { englishPaths, openPage, symptomPaths } from './support/helpers';

// The automated half of the claims checklist (docs/04-content-and-claims.md §2, §2b, §3, §5). It cannot judge whether a
// sentence is true, so a person still reads the copy; it makes sure the known-bad wording and the missing statements
// cannot come back unnoticed. Runs once: the text does not depend on the screen size.
test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, 'the text is the same on every screen size');
});

/** Wording docs/04 §2 says never to write. Each entry: what is matched, and why it is not allowed. */
const FORBIDDEN: Array<{ pattern: RegExp; why: string }> = [
  { pattern: /clinical (oversight|engine|AI)\b/i, why: 'implies clinical involvement' },
  { pattern: /monitored by (a |our )?(doctors?|clinicians?|nurses?|midwives)/i, why: 'implies someone is watching' },
  {
    pattern:
      /doctor[- ]approved|doctor[- ]reviewed|clinician[- ]reviewed|reviewed by (a |our )?(doctors?|clinicians?)/i,
    why: 'no clinician review has been recorded (D4)',
  },
  {
    pattern: /clinically (validated|proven|tested|verified)|medically (proven|validated|approved)/i,
    why: 'unprovable claim',
  },
  {
    pattern: /prevents? (complications|stillbirth|preeclampsia|pre-eclampsia|deaths?|hemorrhage|haemorrhage)/i,
    why: 'promises an outcome',
  },
  { pattern: /makes? pregnancy safer|saves? (your |a |mothers' |many )?lives/i, why: 'promises an outcome' },
  {
    pattern: /24\s*\/\s*7|around[- ]the[- ]clock (doctor|care|triage)|24[- ]hour (doctor|helpline|triage|hotline)/i,
    why: 'implies a staffed line that does not exist',
  },
  { pattern: /\b(triage )?hotline\b/i, why: 'implies a staffed line that does not exist' },
  {
    pattern: /unhackable|fully secure|100 ?% secure|completely (secure|safe)|military[- ]grade/i,
    why: 'unprovable security claim',
  },
  {
    pattern: /signed (off )?by AI|audited by AI|AI[- ](signed|audited|certified)/i,
    why: 'AI cannot sign anything off',
  },
  { pattern: /solfeggio|healing frequenc|\b432 ?hz\b|\b528 ?hz\b/i, why: 'audio is relaxation content only' },
  {
    pattern:
      /\b(FDA|CE[- ]marked|ISO ?\d{4,5}|HIPAA|GDPR)[- ](approved|certified|compliant|cleared)|\bcertified by\b|\baccredited by\b/i,
    why: 'unverified certification',
  },
  {
    pattern: /as seen (in|on)|featured (in|on|by)|trusted by|award[- ]winning|\b(top|best)[- ]rated\b|#1\b/i,
    why: 'press, award or rating claim (gated, docs/04 §3)',
  },
  {
    pattern:
      /\b\d[\d,.]*\s*(\+|k|m)?\s+(mothers|women|moms|users|families|downloads|clinics|hospitals|doctors|partners)\b/i,
    why: 'a count nobody has sourced (docs/04 §5)',
  },
];

/** "diagnose" is allowed only to say what Maa42 does NOT do ("not diagnosis", "does not diagnose", "never diagnoses"). */
const NEGATION =
  /\b(not|no|never|without|cannot|can't|can’t|isn't|isn’t|doesn't|doesn’t|don't|don’t|won't|won’t|wouldn't|wouldn’t|neither|nor)\b/i;

/** Everything a visitor or a screen reader can be given by a page, including closed tabs and answers. */
async function pageText(page: import('@playwright/test').Page): Promise<string> {
  return page.evaluate(() => {
    const parts: string[] = [];
    // Text nodes joined by a space, so "Beta" and "See how it works" in neighbouring elements do not become "BetaSee".
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) =>
        node.parentElement?.closest('script, style, template') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) parts.push(node.textContent ?? '');
    for (const el of document.querySelectorAll('[alt], [aria-label], [title]')) {
      parts.push(el.getAttribute('alt') ?? '', el.getAttribute('aria-label') ?? '', el.getAttribute('title') ?? '');
    }
    for (const meta of document.querySelectorAll(
      'meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]',
    )) {
      parts.push(meta.getAttribute('content') ?? '');
    }
    for (const ld of document.querySelectorAll('script[type="application/ld+json"]')) parts.push(ld.textContent ?? '');
    parts.push(document.title);
    return parts.join(' ').replace(/\s+/g, ' ');
  });
}

/**
 * A match is fine when the sentence it is in says it is NOT so ("Not a diagnosis tool", "No online service is completely
 * safe"), or when it is a question answered "No." ("Does the tracker diagnose anything? No.").
 */
function isNegated(text: string, index: number, length: number): boolean {
  const sentence =
    text
      .slice(Math.max(0, index - 120), index)
      .split(/[.?!]\s*/)
      .pop() ?? '';
  if (NEGATION.test(sentence)) return true;
  return /^[^?.]{0,60}\?\s*No\b/.test(text.slice(index + length));
}

function findings(text: string): string[] {
  const found: string[] = [];
  const around = (index: number, length: number) => `…${text.slice(Math.max(0, index - 40), index + length + 40)}…`;
  for (const { pattern, why } of FORBIDDEN) {
    for (const match of text.matchAll(new RegExp(pattern.source, 'gi'))) {
      if (!isNegated(text, match.index!, match[0].length))
        found.push(`"${match[0]}" (${why}) ${around(match.index!, match[0].length)}`);
    }
  }
  for (const match of text.matchAll(/\bdiagnos(e|es|ed|ing|is|tic|tics)\b/gi)) {
    if (!isNegated(text, match.index!, match[0].length)) {
      found.push(`"${match[0]}" without a negation ${around(match.index!, match[0].length)}`);
    }
  }
  return found;
}

test.describe('wording (docs/04 §2)', () => {
  for (const url of englishPaths) {
    test(`${url} uses none of the forbidden wording`, async ({ page }) => {
      await openPage(page, url);
      expect(findings(await pageText(page))).toEqual([]);
    });
  }

  test('the checker itself catches the wording it is meant to catch', () => {
    expect(findings('Our doctor-approved plan prevents complications.')).toHaveLength(2);
    expect(findings('Sophia can diagnose your symptoms.')).toHaveLength(1);
    expect(findings('Trusted by 10,000 mothers, available 24/7.')).toHaveLength(3);
    expect(findings('Our focus is not diagnosis, and Sophia does not diagnose.')).toEqual([]);
    expect(findings('Share updates with your own doctor and family.')).toEqual([]);
    // Saying what Maa42 is NOT is allowed, in the same sentence or as the answer to a question...
    expect(findings('Not a diagnosis tool. No online service is completely safe.')).toEqual([]);
    expect(findings('What Sophia won’t do Diagnose Prescribe Replace your doctor')).toEqual([]);
    expect(findings('Does the tracker diagnose anything? No. It shows your week.')).toEqual([]);
    // ...but a "no" in a neighbouring sentence does not excuse a claim.
    expect(findings('There are no fees. Doctor-approved care for you.')).toHaveLength(1);
    expect(findings('It is not free. Sophia can diagnose you.')).toHaveLength(1);
  });
});

test.describe('statements that must always be there (docs/04 §2b)', () => {
  for (const url of [...englishPaths, '/this-page-does-not-exist']) {
    test(`${url} carries the footer disclaimer`, async ({ page }) => {
      await openPage(page, url);
      const footer = page.getByRole('contentinfo');
      await expect(footer).toContainText('not a substitute for professional medical advice, diagnosis, or treatment');
      await expect(footer).toContainText('Not an emergency service');
    });
  }

  for (const url of symptomPaths) {
    test(`${url} says what to do in an emergency, in the strip under the header`, async ({ page }) => {
      await openPage(page, url);
      // The strip itself, not an FAQ answer that happens to repeat the sentence: outside <main>, <footer> and any dialog.
      const inStrip = await page.evaluate(() =>
        [...document.querySelectorAll('p')].some(
          (p) =>
            /call your local emergency number or go to the nearest hospital/i.test(p.textContent ?? '') &&
            !p.closest('main, footer, dialog') &&
            p.getBoundingClientRect().height > 0,
        ),
      );
      expect(inStrip).toBe(true);
    });
  }

  test('"Open the app" never appears without the Beta label', async ({ page }) => {
    for (const url of englishPaths) {
      await openPage(page, url);
      const labels = await page
        .locator('a', { hasText: /open the app/i })
        .evaluateAll((els) => els.map((el) => el.textContent ?? ''));
      for (const label of labels) expect(label, `${url}: "${label}"`).toMatch(/beta/i);
    }
  });

  test('every form asks people not to share medical details', async ({ page }) => {
    await openPage(page, '/contact');
    const panels = page.locator('[role="tabpanel"]'); // all three, including the ones not shown
    expect(await panels.count()).toBe(3);
    for (let i = 0; i < 3; i++) {
      expect(await panels.nth(i).locator('form').count()).toBe(1);
      expect(await panels.nth(i).textContent()).toMatch(/Please don[’']t share medical details here\./);
    }
    // ...and none has a field that would collect health details.
    const fieldNames = await page.locator('form [name]').evaluateAll((els) => els.map((el) => el.getAttribute('name')));
    expect(fieldNames.join(' ')).not.toMatch(
      /symptom|pregnan|week|health|medical|condition|medication|diagnos|due_?date|weight/i,
    );
  });
});

// docs/04 §3: gated sections hold real, sourced, consented entries or nothing at all.
test.describe('gated content (docs/04 §3)', () => {
  const gated = { testimonials, recognition, stories, stats } as Record<string, Array<Record<string, unknown>>>;
  for (const [name, entries] of Object.entries(gated)) {
    test(`${name}: every entry that exists has a source, a consent reference and a verification date`, () => {
      for (const entry of entries) {
        for (const field of ['source', 'consentRef', 'verifiedOn']) {
          expect(
            typeof entry[field] === 'string' && (entry[field] as string).trim().length > 0,
            `${name} entry is missing "${field}"`,
          ).toBe(true);
        }
        expect(String(entry.verifiedOn)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    });
  }

  test('while a gated list is empty, nothing for it is on any page', async ({ page }) => {
    const empty = Object.entries(gated)
      .filter(([, entries]) => entries.length === 0)
      .map(([name]) => name);
    test.skip(empty.length === 0, 'every gated list has entries');
    for (const url of ['/', '/about', '/product']) {
      await openPage(page, url);
      const headings = await page.getByRole('heading').allTextContents();
      for (const heading of headings) {
        expect(heading, `${url} has a heading for gated content`).not.toMatch(
          /testimonial|what (mothers|families|women) (say|are saying)|awards?|recognition|press|as seen|our partners|stories from/i,
        );
      }
    }
  });
});
