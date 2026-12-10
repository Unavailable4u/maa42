# Patch status board

Update this file in every patch PR. Statuses: `todo` · `in-progress` · `review` · `done` · `blocked`.

| Patch | Title | Size | Depends on | Status | Branch / PR |
|---|---|---|---|---|---|
| [00](PATCH-00-bootstrap.md) | Bootstrap, tooling & CI | S | — | `review` | `patch/00-bootstrap` |
| [01](PATCH-01-design-system.md) | Design system & UI primitives | M | PATCH-00 | `review` | `patch/01-design-system` |
| [02](PATCH-02-layout-shell.md) | Layout shell: header, footer, SEO helper, 404 | M | PATCH-01 | `review` | `patch/02-layout-shell` |
| [03](PATCH-03-integrate-medsophia-app.md) | Integrate the MedSophia app at /app (single deployable site) | L | PATCH-00 | `review` | `patch/03-integrate-medsophia-app` |
| [04](PATCH-04-home-hero.md) | Home page: hero | M | PATCH-01, PATCH-02 | `review` | `patch/04-home-hero` |
| [05](PATCH-05-home-sections.md) | Home page: tabs, bento, scenarios, safety, how-it-works, CTA | L | PATCH-04 | `review` | `patch/05-home-sections` |
| [06](PATCH-06-app-launch-blockers.md) | MedSophia app: launch blockers & honesty fixes | L | PATCH-03 | `review` | `patch/06-app-launch-blockers` |
| [07](PATCH-07-product-hub-sophia.md) | Product overview + Sophia page | M | PATCH-05 | `review` | `patch/07-product-hub-sophia` |
| [08](PATCH-08-product-feature-pages.md) | Recovery Tracker, Care Circle & MaterniBot pages | L | PATCH-07 | `review` | `patch/08-product-feature-pages` |
| [09](PATCH-09-trust-pages.md) | Safety, About & FAQ pages | M | PATCH-05 | `review` | `patch/09-trust-pages` |
| [10](PATCH-10-contact-and-leads.md) | Contact, early access & lead capture | M | PATCH-02 | `review` | `patch/10-contact-and-leads` |
| [11](PATCH-11-legal-pages.md) | Privacy, Terms & Medical Disclaimer | S | PATCH-02 | `review` | `patch/11-legal-pages` |
| [12](PATCH-12-i18n-bangla.md) | Internationalisation (English + বাংলা) | M | PATCH-09 | `review` | `patch/12-i18n-bangla` |
| [13](PATCH-13-seo-analytics-prerender.md) | SEO, prerendering, analytics & performance | M | PATCH-09 | `review` | `patch/13-seo-analytics-prerender` |
| [14](PATCH-14-a11y-qa.md) | Accessibility, responsive & end-to-end QA | M | PATCH-10, PATCH-11 | `review` | `patch/14-a11y-qa` |
| [15](PATCH-15-deploy-launch.md) | Deploy & launch | M | all | `todo` | |
| [16](PATCH-16-website-only.md) | Website only: the app lives in its own repo | M | PATCH-10 | `review` | `patch/16-website-only` |
| [17](PATCH-17-app-visuals-contact-team.md) | Phone mock-ups match the real app; public email; team list | M | PATCH-16 | `review` | `patch/17-app-visuals-and-contact` |

## Suggested order
`00 → 01 → 02 → 03 → 06 → 04 → 05 → 07 → 08 → 09 → 10 → 11 → 12 (optional for v1) → 13 → 14 → 15`

(03 and 06 are early on purpose: the app is the main focus and must be safe before the site promotes it.)

## Backlog (phase 2, not planned yet)
Blog/Resources (`/resources`), For clinics (`/for-clinics`), Press kit, Careers, PWA install guide, Changelog, real photography & video, Bangla for the app itself.
