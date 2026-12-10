# QA report — accessibility, responsive and end-to-end (PATCH-14)

Date: 2026-12-10 · Built on `main` at PATCH-17 (`047f6a1`) · Tested: the production build (`npm run build`), served by the website's own server (`npm start`) · Browser: Chromium 1243 (Playwright 1.63), desktop 1280×800 and a 360×740 phone profile.

This report says what was **checked by a machine**, what was **fixed**, and, just as important, what **nobody has checked yet**. A green suite is not the same as "accessible": it covers the things a script can judge. Read the last section before launch.

## 1. How to re-run it

```bash
npm ci
npx playwright install --with-deps chromium   # once
npm run build
npm run test:e2e                              # the whole suite, desktop + 360px phone (about 8 minutes with 3 workers)
npx playwright test e2e/a11y.spec.ts          # one spec
npx playwright show-report apps/web/playwright-report   # after a failure in CI
```

The same suite runs in CI after the build (`.github/workflows/ci.yml`); a failing run uploads the report.

To check **Bangla** (it is left out of production builds until reviewed, so the normal run cannot see it):

```bash
VITE_BN_PREVIEW=true npm run build && npm run test:e2e
```

The specs notice the `/bn` pages in `dist/` and test them too (smoke, axe, layout). The claims spec is English-only.

## 2. Result

On the production build: **242 passed, 76 skipped, 0 failed.** The skips are deliberate (a test that only makes sense on desktop or only on the phone profile is skipped in the other project, and one test is skipped because Bangla is not in the build).

| Spec | What it proves | Result |
|---|---|---|
| `smoke` | All 14 routes load with status 200, hydrate with no console or script errors, have one `<h1>`, one banner, one main, one footer landmark, the right `lang`, a title and description. Every title is unique. Every page is readable with JavaScript off. Unknown address → real 404 page. `/safety/` → `/safety`. | pass |
| `a11y` | **axe-core** (WCAG 2.0 A/AA, 2.1 A/AA, 2.2 AA and best practices): every route at rest, and again after scrolling through it; the 404 page; every home tab; the scrolled (solid) header; the skip link with focus; FAQ with every answer open; all three contact forms empty and with errors; the Product menu; the mobile menu sheet; the mobile bottom bar. **0 violations at any impact level** (the bar was "0 serious or critical"). | pass |
| `navigation` | Header links, `aria-current`, focus moves to the new `<h1>`; Product menu (click, keyboard, Esc, outside click); mobile menu is a dialog, traps focus, closes with Esc and returns focus; bottom bar appears/leaves/is inert when hidden; skip link; every footer link resolves; every "Open the app" link has the same address and says Beta, and a click goes there. | pass |
| `forms` | Validation (errors announced, focus on the first problem, `aria-invalid` + `aria-describedby`); success path through the **real** `/api/leads` into a stub webhook: only the allowed fields arrive, consent version present, no values in the URL; partner and general forms; honeypot; 503, 429 and no-network failures keep the answers, offer another way and can be retried. | pass |
| `keyboard` | Tabs (arrows, Home/End, wrap, roving tabindex); carousel (arrow keys, buttons, end of track keeps focus); FAQ (Enter/Space, permalinks land below the header); **every tab stop on six pages has a visible focus indicator**; **focus is never hidden under the header or bottom bar, forwards and backwards (WCAG 2.2 SC 2.4.11)**. | pass |
| `responsive` | 360 / 768 / 1024 / 1280: no sideways scroll, every button, tab, field and standalone link ≥ 44×44. 320 px (400 % zoom) and 640 px (200 % zoom): no sideways scroll. Text at 200 % and WCAG 1.4.12 text spacing: no overflow. No `user-scalable=no`, no `maximum-scale` below 5. `prefers-reduced-motion`: nothing hidden waiting to fade in, no animation longer than 50 ms, scrolling not smooth. | pass |
| `lowend` | Lighthouse's mobile profile (4× CPU, 1.6 Mbit/s, 150 ms RTT) on a 360 px phone: the page hydrates and responds, CLS ≤ 0.1, LCP < 4 s. Measured: **LCP 1.2–2.9 s (the high end on a heavily loaded machine), CLS 0.000, ready to use after 3.3–6.9 s** on Home, Safety and Contact. | pass |
| `claims` | See section 4. | pass |

Also run: `npm run lint` (type-checks the site, the server and the e2e project; ESLint with jsx-a11y; translation check), `npm test` (forms server, 7 tests) and `npm run format:check`.

**Bangla preview build** (`VITE_BN_PREVIEW=true`): all 14 `/bn` pages pass smoke, axe and the layout checks (320 px, 200 %, text spacing, tap targets) after the fixes below. This says nothing about whether the Bangla is *correct*. That still needs the review in `docs/translation-review.md`.

## 3. What was found and fixed

| # | Problem | Standard | Fix |
|---|---|---|---|
| 1 | After **Shift+Tab** (and when stepping back through a page), the focused element could sit underneath the fixed header or, on phones, the bottom "Open the app" bar. Without the fix **every** page in the suite failed. | WCAG 2.2 SC 2.4.11 Focus Not Obscured (AA) | `scroll-padding-top: 5.5rem` and, below the `lg` breakpoint, `scroll-padding-bottom` on `html` (`styles/index.css`). |
| 2 | At 320 px the Home page scrolled sideways by 32 px: the phone mock in the feature tabs stretched its grid column. | WCAG 1.4.10 Reflow (AA) | `grid-cols-[minmax(0,1fr)]` (`home/Features.tsx`). |
| 3 | The carousel was a named `<section>` (a landmark) inside a section with the same name: two landmarks called the same. | axe `landmark-unique` (best practice) | `role="group"` + `aria-roledescription="carousel"` (`ui/Carousel.tsx`). |
| 4 | Footer and legal-contents links with one short word ("FAQ", "Age") were 33–36 px wide. | AGENTS.md 44 px tap targets (WCAG 2.5.8 asks 24 px) | `min-w-11` (`layout/Footer.tsx`, `legal/LegalPage.tsx`). |
| 5 | **Bangla only.** The language switcher showed "EN" but was named "English" (speech control saying "click EN" would miss it); its links were 36 px tall. | WCAG 2.5.3 Label in Name (**A**); 44 px rule | Name is now "EN (English)"; links `min-h-11` (`layout/LanguageSwitcher.tsx`). |
| 6 | **Bangla preview only.** The "unreviewed translation" notice was outside every landmark. | axe `region` | `<aside>` (`layout/Layout.tsx`). |
| 7 | **Found when rebasing onto PATCH-17.** The status line in the MaterniBot phone mock-up (`text-teal-300` faded with `opacity-80` on a `bg-teal-800` panel) came out at 3.5:1. | WCAG 1.4.3 (AA), axe `color-contrast` (serious) | Solid `text-teal-200` (6.0:1) (`pages/MaterniBot.tsx`). |
| 8 | **Found when rebasing onto PATCH-17.** The new public e-mail address (27 characters, no break points) in the footer and on the Contact page made **every page** scroll sideways at 320 px (by 13 px) and with increased text spacing at 360 px (by 28 px). The footer's single-column grid had an auto track, the same cause as #2. | WCAG 1.4.10 Reflow (AA), 1.4.12 Text Spacing (AA) | `minmax(0,1fr)` footer grid, `overflow-wrap:anywhere` on the e-mail links, icons `shrink-0` (`layout/Footer.tsx`, `forms/ContactLinks.tsx`). |

Items 7 and 8 are regressions that PATCH-17 introduced after this suite was first written. The suite caught both on the first run after the rebase, which is its purpose: the next content or layout patch gets the same check.

Things that looked like problems and were not:

- Contrast "failures" on the contact tabs were axe measuring text **mid-fade-in** (300 ms). The tests now wait for animations to finish before measuring.
- axe could not decide the contrast of the transparent header and hero text over the faint line art ("could not determine", not a failure). A direct measurement against the real background (`lowContrastText` in `e2e/support/helpers.ts`) passes in both header states, and a self-test proves the measurement can fail.
- A 1,200 px-tall focusable tab panel on a phone sits partly under the header. It is taller than the screen, and WCAG only requires focus not to be *entirely* hidden. The check applies the strict rule to elements that fit on screen and this one to taller ones.

## 4. Claims checklist (docs/04 §6)

A test cannot judge whether a sentence is **true**. It can make sure the known-bad wording and the missing statements cannot come back. A person still has to read the copy.

| Checklist item | How it was checked | Result |
|---|---|---|
| Can we prove it? If not, delete it. | **Not checked by a machine, and I did not do a line-by-line editorial read.** | **open: owner or reviewer** |
| Does it imply diagnosis, treatment, prevention? | All text on every page (including closed tabs and FAQ answers, alt/aria text, meta and JSON-LD) is scanned for the "don't write" table in docs/04 §2: clinical oversight, doctor-approved, clinically validated, prevents complications, saves lives, 24/7, hotline, unhackable, "audited by AI", healing frequencies, certifications, press/award/rating wording. "Diagnose" is allowed only when negated in the same sentence ("Not a diagnosis tool", "What Sophia won't do: Diagnose…", "Does the tracker diagnose anything? No."). The checker has a self-test with both good and bad sentences. | pass, all 14 pages |
| Real doctor, clinic or partner implied? | Covered by the same scan ("monitored by doctors", "reviewed by clinicians"…). | pass |
| Promises an outcome? | Covered by the same scan. | pass |
| Statistic without source/date? | A count of people, families, downloads, clinics, etc. is forbidden. Numbers in general are **not** scanned. | partial |
| Testimonial, avatar or logo real and consented? | `testimonials`, `recognition`, `stories`, `stats`: every entry that exists must have `source`, `consentRef` and `verifiedOn`; while a list is empty no matching heading appears on Home, About or Product. All four are empty today. | pass |
| Beta label and not-an-emergency line where needed? | Footer disclaimer and "Not an emergency service" on every page and the 404 page; the emergency strip on the five symptom/triage pages (in the strip, not an FAQ copy); every "Open the app" link says Beta; all three forms say "Please don't share medical details here", and no form field is named like health data. | pass |

## 5. NOT verified. Please read before launch

- **No real screen reader was used** (NVDA, JAWS, VoiceOver, TalkBack). I read the accessibility tree that Chromium builds (names, roles, states of the header, Product menu, tabs, a form with errors, the mobile menu, the FAQ) and it was sound, but that is not how a person hears the page. A 30-minute pass with VoiceOver on iPhone and TalkBack on Android is still the most valuable check left.
- **Only Chromium** was tested. Safari (iOS) and Firefox were not. Focus scrolling and `scroll-padding` are known to differ between engines.
- **No real low-end device.** The "low-end" result is emulated CPU and network throttling on a laptop.
- **Keyboard-only use** was tested by script (tab order, visible focus, traps, shortcuts), not by a person.
- **Contrast** is measured for text; non-text contrast (icon-only buttons, form field borders, focus ring against every background) is only covered where axe checks it.
- **Zoom:** 200 % and 400 % are simulated with viewport widths, which is how WCAG is usually tested, not with a real browser zoom control.
- **Bangla** content, fonts and conjunct rendering on real Android phones were not checked, only the layout and axe results.
- **The MedSophia app** is a separate site and was not tested (PATCH-16). The website tests never contact it: "Open the app" is checked as a link, and the click is intercepted.
- **CI:** the suite passes locally. It has not yet run on GitHub's runners, which are slower than a laptop: the long keyboard walks use `test.slow()` and the CI job timeout is 30 minutes. If a run is too slow, lower the cost first (e.g. fewer pages in `focusPages` in `e2e/keyboard.spec.ts`) rather than raising timeouts again.

## 6. Observations and known limits (not fixed)

- Setting the root font size to 200 % on a 360 px phone still makes several pages scroll sideways. That multiplies every rem-based width and padding, which is harsher than a real text-size setting or WCAG's 200 % zoom (both of which pass), so it was left alone.
- "Open the app · Beta" now goes to another domain in the **same tab** without saying so. This is allowed by WCAG A/AA; opening it in a new tab or adding "(opens the app site)" is a design choice for the owner.
- On wide screens every carousel slide fits, but the two arrow buttons still show, both disabled. Harmless; hiding them when there is nothing to scroll would be neater, but it needs care to avoid layout shift on phones.
- The "Product" menu links have long names ("Overview How the pieces fit together") because the description is part of the link. Fine for screen readers; some may find it wordy.
- The Home `<title>` is 66 characters (noted in PATCH-13).
- `docs/04` lists `partners.ts` as a gated file; it does not exist in the repo, so the claims test does not cover it.
