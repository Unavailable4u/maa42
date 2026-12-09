> ## ⚠️ Addendum (read first) — what changed since this blueprint was written
> 1. **The MedSophia app is a separate repo and a separate deploy** (since PATCH-16; it briefly lived at `/app` inside this repo). The website links to it with `VITE_APP_URL`. See `03-architecture.md`. Where this document says "app.maa42.com", that can be the app's address later: change `VITE_APP_URL`.
> 2. **Beta positioning:** the app is promoted as **"Open the app · Beta"** with a "Get early access" secondary CTA (assumption D1).
> 3. **Design direction** = the owner's Xenon-style template, re-skinned (see `02-design-direction.md`). Section 9 of this file (design starting point) is superseded by it.
> 4. **Logo:** use the traced official logo `brand/logo-mark.svg`; logo colours are teal `#0C6E79` / coral `#F36C58`.
> 5. **Build plan:** the page list in §5 is implemented through `docs/patches/`. Decisions D1–D12 are tracked in `05-decisions.md` with current assumptions.
> 6. The §2 findings about the app (fake SOS number, demo data, claim wording) are scheduled in **PATCH-06**.

---

# Maa42 — Website Blueprint

> **Purpose of this file:** the single source of truth for building the Maa42 marketing website. Everything about *what* the site contains, *how many pages*, *what each page says and does*, and *what's needed before launch* is here. Visual design (layout, illustration style, motion) is left to you.
>
> **Built from:** the LinkedIn company page (linkedin.com/company/maa42) and a full read of the GitHub repo (`shaikh-dotcom/Maa42`: React 19 + Vite + Tailwind v4 + Firebase + Express/Groq + MaterniBot proxy).
>
> **Status of copy:** all copy in this file is a *draft grounded in your real product*. Items marked ⚠️ need your confirmation before they go public (usually a claim I can't verify from the repo).

---

## Table of contents

1. [What I found (facts the site must be built on)](#1-what-i-found)
2. [⚠️ Things to fix or decide before building](#2-things-to-fix-or-decide-before-building)
3. [Brand, positioning & voice](#3-brand-positioning--voice)
4. [Audience & goals](#4-audience--goals)
5. [Sitemap & page count](#5-sitemap--page-count)
6. [Global elements (on every page)](#6-global-elements)
7. [Page-by-page specification](#7-page-by-page-specification)
8. [Feature inventory (what the product really does)](#8-feature-inventory)
9. [Design system starting point](#9-design-system-starting-point)
10. [Tech & architecture recommendation](#10-tech--architecture-recommendation)
11. [SEO, analytics, performance, accessibility](#11-seo-analytics-performance-accessibility)
12. [Legal, privacy & health-claims guardrails](#12-legal-privacy--health-claims-guardrails)
13. [Assets checklist](#13-assets-checklist)
14. [Build order / milestones](#14-build-order--milestones)
15. [Appendix: copy bank, FAQ draft, content data model](#15-appendix)

---

## 1. What I found

### 1.1 Company facts (LinkedIn)

| Field | Value |
|---|---|
| Name | **Maa42** (product branded **MedSophia Maa42**) |
| Tagline | *AI-assisted care for the moments mothers need it most.* |
| Industry | Hospitals and Health Care |
| HQ | Dhaka, Bangladesh (Dhaka 1311) |
| Founded | 2025 |
| Type / size | Privately held · 2–10 employees · 9 associated members |
| Website | maa42.com |
| Followers | 133 (at time of screenshot) |
| Named people on page | Emon Chowdhury (Co-Founder & CEO), Arib Labib (Engineering student / programmer / VLSI), Rafia Antara (Founder & Co-Founder, researcher) |

**Official "About" text (use this as the factual backbone of the About page):**

> Maa42 is building AI-assisted care continuity for mothers through pregnancy and postpartum. We help mothers track symptoms, understand danger signs, receive culturally localized guidance, and know when to seek human medical support. Our focus is not diagnosis but safer, clearer, and more accessible maternal support beyond hospital visits.

The **"not diagnosis"** line is the most important sentence in the whole project. It shapes tone, claims, legal copy and UI. See §12.

### 1.2 Product facts (repo)

The repo is a **working PWA** with seven in-app screens. The website's job is to explain and sell that product — not to re-build it.

| App screen | What it is | Real or demo? |
|---|---|---|
| **Landing** | In-app intro, "Get Started / Sign In" | Real (but contains placeholder testimonial) |
| **Home** | Baby-growth slideshow (weeks 4–28 artwork, growth table to week 40), postpartum recovery hero, daily affirmations, hydration tracker, Quick Logs (kick count, mood), resource articles, "Ask Sophia" box | Real |
| **Sophia** | AI companion chat. Stage-aware (knows week/trimester or postpartum day). Returns empathy + triage level + step-by-step relief + doctor reminder. Powered by an LLM via `/api/chat`, with safe canned fallbacks | Real |
| **Tracker** | 42-day postpartum (or 40-week pregnancy) progress ring, milestone text, energy + lochia/Braxton-Hicks sliders, guided breathing (4s in / 4s hold / 4s out / 2s rest), curated audio & care tracks | Real |
| **Care Circle** | Care team list, one-tap SOS/triage, manual vitals log (BP, weight change, symptoms), **AI clinical summary** → shareable PDF "telehealth summary", partner "love tap" | Real feature, **demo data** (see §2) |
| **Messages** | Friend requests, find people by name or short **Maa42 ID** (e.g. `MAA-4F82`), 1:1 direct messages, delete-for-everyone, blocking, notifications | Real |
| **MaterniBot** | Companion device dashboard: live heart rate, SpO₂, room temp & humidity; reminders (medicine, water, vitamin, appointment, general); symptom log with red-flag detection; pregnancy-profile sync; **languages: English, Bangla, Japanese** | Real software; hardware status ⚠️ |

**Other real capabilities:** email/password auth with password reset; installable PWA (manifest + service worker, shell-only cache by design so health data is never stale); Firestore security rules that keep health data private to the user, make care-team and vitals logs private, and make vitals logs append-only; public profiles contain **no health data**; SOS modal with contraction timer + 5-1-1 rule + warning-sign list; kick counter ("10 kicks in 2 hours" standard).

**Stack (for §10):** React 19, Vite 6, Tailwind CSS 4, motion (Framer Motion), lucide-react icons, Firebase (Auth + Firestore), Express server, Groq (`llama-3.3-70b-versatile`) for Sophia & summaries, pdf-lib for PDF export, MaterniBot FastAPI backend on Render.

### 1.3 Brand assets already in the repo

- Logo: `public/logo.svg` (teal "4" + coral "2" with a dot, mother-and-child concept), favicon, PWA icons (192/512/maskable).
- Colour tokens and fonts in `src/index.css` (see §9).
- Baby-growth artwork: `public/week4/8/12/16/20/24/28` (mixed png/jpg/webp, inconsistent sizes).
- LinkedIn banner: "MedSophia **Maa42**" wordmark (teal + coral) with a faint line-art mother-and-baby in the background.

---

## 2. Things to fix or decide before building

These are the places where the repo or LinkedIn page could cause the website to **say something untrue or risky**. Resolve them first; each is cheap now and expensive after launch.

### 2.1 Placeholder / fake content in the app (do NOT copy to the website)

| Where | Problem | Website rule |
|---|---|---|
| `LandingScreen.tsx` testimonial — *"Aaliyah M., New mom to baby Leo • Day 14"* | Invented. | **No testimonials until real ones exist.** Use "early access / pilot" framing instead. |
| `data.ts` care team — *Dr. Ananya Sharma, Dr. Marcus Vance, Rohan* at *Metro Maternal Health Center* | Demo seed data. Photos hot-linked from Google AI Studio. | Never present as real doctors or partners. Use generic UI mockups with placeholder names. |
| `data.ts` audio tracks — *"Guided by Dr. Ananya Sharma, Women's PT"* | Implies a real clinician authored it. | Don't cite a clinician unless one actually reviewed/recorded it. |
| `PdfPreviewModal.tsx` — *"Metro Maternal Health Clinic – Dr. Ananya Sharma, MD"* and *"Electronically Signed & Audited by Sophia AI Clinical Engine"* | Fake clinic, and an AI "signing" a clinical document is a regulatory/credibility problem. | Show the PDF feature as "AI-drafted summary **to share with your doctor**", never "signed" or "audited". |
| `README.md` | Leftover Google AI Studio template. | Ignore. |
| Article/avatars images | Hot-linked `lh3.googleusercontent.com/aida-public/...` URLs. | Not for production; use your own licensed images. |

### 2.2 Claim-risk wording in the app

| Phrase in app | Risk | Safer website wording |
|---|---|---|
| "compassionate **clinical oversight**" (landing + manifest) | Implies a clinician actively monitors users. Contradicts "not diagnosis". | "Share updates with **your own** doctor and family" |
| "**Clinical** AI" / "clinical guidance" / "Clinical Action Plan" | Reads as medical-device territory. | "Supportive guidance", "symptom awareness", "when to seek care" |
| "**24/7 OB Triage Hotline**" in SOS | 🚨 `SosModal.tsx` hard-codes a **placeholder US number** (`1-800-555-MAA42`, `+18005556224` — a fictional 555 number) with a comment to replace it "before shipping". Also, the demo contraction records (10:14 AM etc.) are seeded. For a Bangladesh audience this button must not dial a US number. **Fix in the app and decide the real emergency contact (e.g. national emergency number / your own line) before the website mentions SOS at all.** | Describe it as "one-tap call to **your** chosen emergency/triage contact" unless you operate a real line. |
| "Your health data is securely encrypted & private" (sign-in) | Needs to be true and specific. Firestore encrypts at rest and rules restrict access, but say exactly what you do. | Match your Privacy page; list processors (Firebase, LLM provider, hosting). |
| "ACOG Standard: 10 kicks in 2 hours" | Cites an authority. | Keep only if you're sure of the source; otherwise "commonly recommended". |
| Solfeggio-style frequencies (174/216/285/396 Hz) on audio tracks | Pseudo-scientific if framed as healing. | Don't make physiological claims about the tones. |

### 2.3 Decisions only you can make (answer these in the table)

| # | Question | Why it matters | Your answer |
|---|---|---|---|
| D1 | Is the app **publicly available** now, or invite/waitlist only? | Decides whether the primary CTA is "Open app" or "Join waitlist". | |
| D2 | App URL? (suggest `app.maa42.com`; marketing on `maa42.com`) | Cross-links, PWA scope, SEO separation. | |
| D3 | Is **MaterniBot a physical device** (with a sensor board) or software-only? Is it for sale / pilot / prototype? | Determines whether `/product/maternibot` shows hardware, pricing, or "coming soon". | |
| D4 | Do you have **any clinical partner, advisor or reviewing doctor**? Real names OK to publish? | Biggest trust lever; can't be faked. | |
| D5 | Target market: **Bangladesh first** or global? | Language (Bangla), currency, emergency numbers, legal pages. | |
| D6 | Languages at launch: English only, or **English + বাংলা**? | Doubles copy work; huge for local trust. The bot already supports `bn`. | |
| D7 | Is Sophia's **language model vendor** (Groq / Llama) to be named publicly? | Privacy policy must disclose processors either way. | |
| D8 | Pricing: free, freemium, B2B (hospitals), or undecided? | Decides if a Pricing page exists. | |
| D9 | Team: which of the 9 associated members may be shown publicly, with photos? | About page. | |
| D10 | Contact email / phone / address you want public? Social links? | Footer + Contact page. | |
| D11 | Any traction or credentials to cite (pilot users, competitions, awards)? One LinkedIn profile mentions IAAC Gold / IYMC Silver — publish only with the person's consent. | Credibility section. | |
| D12 | Intended regulatory position (wellness app vs. medical device) — consult a lawyer. | Controls what the site is allowed to claim. | |

---

## 3. Brand, positioning & voice

### 3.1 Names

- **Company:** Maa42
- **Product:** MedSophia Maa42 (the app)
- **AI companion:** Sophia
- **Device companion:** MaterniBot
- **"Maa"** = "mother" (Bangla/Hindi); **"42"** = the traditional 42-day postpartum recovery window ("golden month and a half").
- Use "Maa42" for the company, "MedSophia Maa42" only where the product needs full naming (hero badge, footer legal line).

### 3.2 Positioning statement

> For mothers in pregnancy and the 42 days after birth — and the families who support them — **Maa42** is an AI-assisted care companion that helps you understand what you're feeling, spot danger signs early, and know when to see a human doctor. Unlike generic pregnancy apps, it keeps your partner and doctor in the loop, speaks your language, and is built for care *between* hospital visits.

### 3.3 Core message pillars (reuse everywhere)

1. **Care between visits.** Most of motherhood happens outside the clinic. Maa42 fills the gaps.
2. **Know the danger signs.** Clear, calm triage: low / moderate / seek care now.
3. **Your whole circle, in sync.** Partner, family, and your doctor see the same picture (with your control).
4. **Your language, your culture.** Culturally localised guidance; Bangla supported.
5. **Honest about limits.** Supportive guidance, **not diagnosis**. Always points to human care when it matters.

### 3.4 Voice & tone

| Do | Don't |
|---|---|
| Warm, steady, calm. Short sentences. | Alarmist, "scary statistics", fear-selling. |
| Plain language; explain any medical word. | Jargon ("EHR", "clinical engine"). |
| Speak to the mother ("you") *and* the family ("her partner"). | Talk about "patients". |
| Confident about what the product does; humble about what it doesn't. | Promise outcomes ("prevents complications"). |
| Culturally respectful (mention traditional recovery without exoticising). | Western-default imagery only. |

### 3.5 What Maa42 is **not** (put this on the Safety page and in the footer)

- Not a diagnosis tool.
- Not a replacement for a doctor, midwife or emergency services.
- Not an emergency service (users must call local emergency numbers).

---

## 4. Audience & goals

### 4.1 Audiences (in priority order)

| # | Audience | What they need from the site | Primary action |
|---|---|---|---|
| 1 | **Expecting & new mothers** (pregnancy → day 42) | "Is this for me? Is it safe? Is it in my language? How do I start?" | Open app / join waitlist |
| 2 | **Partners & family caregivers** | "How can I help and stay informed?" | Learn about Care Circle → share with her |
| 3 | **Clinicians, hospitals, NGOs, midwives** | "Is this credible? Can it work with our patients?" | Contact / partnership inquiry |
| 4 | **Investors, grant bodies, media, competition judges** | Story, problem, team, traction, vision | Read About; contact |
| 5 | **Future team members / collaborators** (Phase 2) | Mission, openings | Careers |

### 4.2 Business goals

1. Get mothers/families into the app (signups / PWA installs).
2. Build **trust** fast (safety, privacy, honest limits, real people).
3. Capture **partnership leads** (clinics, NGOs).
4. Give press/investors a credible, shareable reference.

### 4.3 Conversion events to track

`cta_open_app` · `cta_join_waitlist` · `form_waitlist_submit` · `form_contact_submit` · `form_partner_submit` · `pwa_install_guide_view` · `faq_expand` · `lang_switch`

---

## 5. Sitemap & page count

### 5.1 Launch (v1): **15 pages**

```
maa42.com
│
├── /                          1  Home
├── /product                   2  Product overview ("How Maa42 works")
│   ├── /product/sophia            3  Sophia — AI companion
│   ├── /product/recovery-tracker  4  42-Day Recovery & Pregnancy Tracker
│   ├── /product/care-circle       5  Care Circle (partner, family, doctor, SOS, summaries)
│   └── /product/maternibot        6  MaterniBot — companion device
├── /safety                    7  Safety & Responsible AI
├── /about                     8  Our story, mission, team
├── /faq                       9  FAQ
├── /contact                  10  Contact · Early access · Partnerships
├── /privacy                  11  Privacy Policy
├── /terms                    12  Terms of Service
├── /medical-disclaimer       13  Medical Disclaimer
├── /thank-you                14  Form confirmation (utility)
└── /404                      15  Not found (utility)
```

| Type | Count |
|---|---|
| Marketing/content pages | 9 (Home, Product, 4 feature pages, Safety, About, FAQ) |
| Conversion page | 1 (Contact / Early access) |
| Legal | 3 |
| Utility | 2 |
| **Total** | **15** |

> If you want a *leaner* v0 to ship fast: **Home, Product (with the 4 features as sections), Safety, About, Contact, Privacy, Terms, Disclaimer, 404 = 9 pages.** The four feature sub-pages can be added later; build their sections on `/product` first so nothing is thrown away.

### 5.2 Phase 2 (after launch): +7 page types

| Page | Why |
|---|---|
| `/resources` + `/resources/[slug]` | Blog / maternal-health education. Big SEO lever. The app already has `ARTICLES` content structure to model on. |
| `/for-clinics` (or `/partners`) | Dedicated B2B page for hospitals/NGOs. |
| `/press` | Logos, boilerplate, screenshots, press contact. |
| `/careers` | Only when hiring. |
| `/bn/…` | Full Bangla mirror of all pages. |
| `/install` | PWA install guide (iPhone/Android) if installs become a goal. |
| `/changelog` | Shipping cadence = trust. |

### 5.3 Navigation model

**Header (desktop):** Logo · Product ▾ (Overview, Sophia, Recovery Tracker, Care Circle, MaterniBot) · Safety · About · FAQ · **[বাংলা | EN]** · **Open the app** (primary button) · Contact (text link)

**Header (mobile):** Logo · hamburger → full-screen menu with same items; sticky bottom CTA bar ("Open the app").

**Footer columns:** Product · Company · Support & Legal · Get in touch/social (see §6).

---

## 6. Global elements

### 6.1 Persistent across all pages

| Element | Spec |
|---|---|
| **Header** | Logo (`logo.svg`) + nav (§5.3). Sticky, shrinks on scroll. Primary CTA button always visible. |
| **Language switcher** | EN ⇄ বাংলা (if D6 = yes). Remembers choice. Sets `<html lang>`. |
| **Emergency strip (small, calm)** | Slim line under header or in footer: *"Maa42 is not an emergency service. If you think you or your baby are in danger, call your local emergency number or go to the nearest hospital now."* ⚠️ Add the correct local numbers (D5). |
| **Footer** | See 6.2. |
| **Cookie / consent banner** | Only if you add analytics/marketing cookies; use a privacy-friendly analytics tool to avoid needing a heavy banner. |
| **Back-to-top, skip-to-content link** | Accessibility basics. |
| **Floating "Open the app" chip on mobile** | Appears after first scroll; hides near footer. |

### 6.2 Footer content

- **Brand block:** logo, tagline *"AI-assisted care for the moments mothers need it most."*, short address line "Dhaka, Bangladesh".
- **Product:** Overview · Sophia · Recovery Tracker · Care Circle · MaterniBot
- **Company:** About · Safety · FAQ · Contact (Phase 2: Resources, Press, Careers)
- **Legal:** Privacy · Terms · Medical Disclaimer
- **Connect:** LinkedIn (`linkedin.com/company/maa42`), email (D10), GitHub optional (⚠️ the repo is currently public and contains the app's backend code — decide whether to link it or make it private)
- **Bottom legal line:** *"© 2026 Maa42. MedSophia Maa42 provides supportive information and is not a substitute for professional medical advice, diagnosis, or treatment."*

### 6.3 Reusable components (build once)

| Component | Used on |
|---|---|
| `Hero` (headline, subhead, 2 CTAs, visual) | Home, feature pages |
| `FeatureCard` (icon, title, 2 lines, link) | Home, Product |
| `AppScreenshotFrame` (phone mock + caption) | Home, Product, all feature pages |
| `StepList` (numbered "how it works") | Home, Product, Care Circle |
| `TriageLevels` (Low / Moderate / Seek care) visual | Home, Sophia, Safety |
| `Callout` ("What Maa42 won't do") | Safety, Sophia, Disclaimer |
| `StatBand` (only real numbers) | Home, About |
| `FAQAccordion` | FAQ, Home (top 4), feature pages (2–3 each) |
| `CTABand` (final call to action) | Every page |
| `LeadForm` (email + role dropdown + consent) | Contact, Home, Product |
| `TeamCard` | About |
| `Timeline` | About, Tracker page |

---

## 7. Page-by-page specification

Format per page: **Purpose → Sections in order → Draft copy → CTAs → SEO.**

---

### 7.1 `/` — Home

**Purpose:** In 10 seconds a mother (or her partner) understands what Maa42 is, trusts it, and takes one action. Secondary: lets a clinician or investor find credibility fast.

**Sections (in order):**

1. **Hero**
   - Badge: *MedSophia Maa42 · Pregnancy to day 42*
   - H1: **AI-assisted care for the moments mothers need it most.**
   - Sub: *Understand what you're feeling, spot danger signs early, and know when to see a doctor — through pregnancy and the 42 days after birth.*
   - CTAs: **Open the app** (primary) · *See how it works* (secondary, scrolls)
   - Visual: phone mock of Sophia chat + the 42-day ring (use real screenshots).
   - Micro-trust line: *Not a diagnosis tool. Built to guide you to human care when it matters.*
2. **The problem (short, empathetic, no scare stats)**
   - "Most of motherhood happens between appointments — at 3 AM, at home, with questions that can't wait." Three small scenarios (a cramp at week 30; day 9 postpartum fever worry; not knowing if what you feel is normal).
3. **Meet Maa42 — four pillars** (cards linking to feature pages)
   - **Sophia** — empathetic guidance for exactly where you are, day or night.
   - **42-Day Tracker** — a gentle daily roadmap through recovery.
   - **Care Circle** — partner, family and your doctor, in sync.
   - **MaterniBot** — a companion device for reminders and live readings.
4. **How it works (3 steps)**
   1. Tell us where you are (due date or postpartum day).
   2. Ask, log, and track — Sophia gives guidance for your exact stage.
   3. Share with your circle & see a doctor with a clear summary.
5. **Danger-sign clarity (the signature section)**
   - Show the three triage levels: *Routine monitoring → Talk to your doctor → Seek care now.* Short example conversation from Sophia (cramping, afterpains) showing validation → context → triage → steps → reminder to consult doctor. Use the real UI.
6. **Built for you** (culture & language)
   - Culturally localised guidance, golden-month traditions respected, **Bangla support** (and English). ⚠️ Confirm Bangla coverage across app vs. only MaterniBot.
7. **Safety & privacy strip**
   - Three icon-points: *Supportive, not diagnostic* · *Your health data stays yours* · *Always points to human care*. Link → `/safety`.
8. **Everyday wellbeing extras** (small grid; shows depth)
   - Kick counter · Mood check-ins · Hydration · Guided breathing (4-4-4-2) · Audio & reading library · Daily affirmations.
9. **Who we are (mini)**
   - 2-line story + founders' photo/names (D9) → `/about`.
10. **Early-access / waitlist form** (or app CTA) with consent checkbox.
11. **FAQ (top 4)** → `/faq`
12. **Final CTA band** + footer.

**SEO:** Title `Maa42 — AI-assisted maternal care, pregnancy to 42 days postpartum` · Meta *"Maa42 helps mothers track symptoms, understand danger signs and know when to seek a doctor — in pregnancy and the 42-day postpartum period. Supportive guidance, not diagnosis."*

---

### 7.2 `/product` — Product overview

**Purpose:** One page that explains the whole system and links to each feature in depth.

**Sections:**
1. Hero: *"One gentle space for pregnancy and the fourth trimester."*
2. **The care loop diagram** (visual): *Mother logs / asks → Sophia guides & flags → Care Circle sees updates → Doctor visit is better prepared → back to Mother.*
3. **Feature overview grid** (6 tiles): Sophia · Tracker · Care Circle · MaterniBot · Messages / community · Resources & wellbeing.
4. **Pregnancy mode vs Postpartum mode** — side-by-side. The app adapts: baby growth & kick counter (pregnancy) vs 42-day recovery & mood-first (postpartum). This is a real, differentiating behaviour.
5. **App tour:** 5–6 screenshots (Home, Sophia, Tracker, Care Circle, Messages, MaterniBot) with one-line captions.
6. **Works as an installable app (PWA):** add to home screen on phone; opens instantly; sensitive data is never served stale from cache. Link to install steps (Phase 2 `/install`, for now an inline accordion).
7. **Languages:** EN · বাংলা (· 日本語 on MaterniBot) — ⚠️ only list what's real.
8. CTA band.

**SEO:** `Product — how Maa42 supports mothers through pregnancy and postpartum`

---

### 7.3 `/product/sophia` — Sophia, AI companion

**Purpose:** Explain what Sophia does, how it stays safe, and show it.

**Sections:**
1. Hero: *"Sophia — a calm voice at 3 AM."* Sub: *Ask about cramps, feeding, sleep, swelling, mood — and get guidance matched to your exact week or postpartum day.*
2. **Live conversation demo** (scripted/animated, not a real API call on the site): user asks about cramping → Sophia replies with the structure below.
3. **Anatomy of a Sophia reply** (annotated screenshot):
   1. Warm validation of how you feel
   2. Context for *your* stage (week 24 ≠ day 12 postpartum)
   3. **Triage status** — Low · Moderate · Needs clinical attention
   4. 2–3 practical relief steps
   5. Gentle reminder to consult your doctor
4. **Stage-aware** — "Sophia knows whether you're in your 2nd trimester or on day 12 postpartum and never mixes them up."
5. **Quick questions**: *When should I call my doctor? · Safe stretches for back pain · Red-flag symptoms to watch today.*
6. **Red-flag handling:** list the kinds of symptoms Sophia always escalates (heavy bleeding, fever, severe headache with vision changes, reduced baby movement, thoughts of self-harm) — mirrors the app's logic.
7. **What Sophia won't do** (`Callout`): diagnose, prescribe, replace your doctor, or handle emergencies.
8. **Fallbacks & reliability:** if the AI is unreachable, Sophia still gives safe, stage-appropriate guidance (true: server has canned fallbacks).
9. FAQ (3) + CTA.

⚠️ Do not say "clinically validated" or "doctor-approved" unless D4/D12 allow it.

**SEO:** `Sophia — AI pregnancy & postpartum companion | Maa42`

---

### 7.4 `/product/recovery-tracker` — 42-Day Recovery & Pregnancy Tracker

**Purpose:** Explain the 42-day concept — this is the brand's heart — and the tracker.

**Sections:**
1. Hero: *"Forty-two days. One gentle roadmap."*
2. **Why 42 days?** Short, respectful explainer of the traditional postpartum window across South Asian and other cultures, and how modern care frames the "fourth trimester". (Write carefully; cite sources; ⚠️ have a clinician review.)
3. **The progress ring** (screenshot) — day X of 42, % complete, days remaining, milestone message.
4. **Milestone timeline (interactive/scroll)** using the app's own stages:
   - Days 1–7: earliest healing — rest as much as you can.
   - Days 8–14: bleeding and soreness typically start easing.
   - Days 15–28: energy gradually returns; gentle movement can help.
   - Days 29–42: approaching the end of the traditional window; healing may continue beyond it.
5. **Daily check-in:** energy slider + lochia (postpartum) or Braxton-Hicks (pregnancy).
6. **Pregnancy side:** 40-week journey, trimester progress, baby-size-by-week ("size of a lime / avocado / eggplant…") with the week artwork.
7. **Mood check-ins** (5 states: Calm & Peaceful, Joyful & Connected, Tired, Anxious/Sensitive, Overwhelmed) — with the line "Feeling overwhelmed is common — and worth telling someone." Link to support guidance. ⚠️ Include a postpartum-mental-health note and local helpline (D5).
8. **Guided breathing** (4-4-4-2 pattern animation — you can embed a *real* small demo of the BreathingVisualizer).
9. **Recovery library:** audio & reading (pelvic-floor breathwork, sleep calm, warm nourishing foods, diastasis-safe posture, trimester articles). ⚠️ Fix authorship claims (§2.1).
10. Kick counter, hydration, affirmations as "small daily habits".
11. FAQ + CTA.

**SEO:** `42-day postpartum recovery tracker & pregnancy week-by-week | Maa42`

---

### 7.5 `/product/care-circle` — Care Circle

**Purpose:** Show how partner, family and doctor stay aligned — and how the doctor visit improves.

**Sections:**
1. Hero: *"Everyone who cares for you, on the same page."*
2. **Who's in your circle:** partner/primary caregiver, family helpers, OB-GYN, specialist (use *illustrated placeholder people*, not the seeded doctor photos).
3. **One-tap SOS / triage access** — contraction timer, the 5-1-1 rule, warning-sign list, call your chosen contact. ⚠️ Clarify what the call button actually dials (§2.2).
4. **Log vitals in 10 seconds:** blood pressure, weight change, symptoms. *(Honest note: these are entered by the mother; MaterniBot's sensors don't measure BP/weight.)*
5. **AI-drafted summary for your doctor:** turns your logs into clean bullet points → preview → export as PDF to share. Emphasise *you* decide who sees it; it only uses what you actually logged (the server is explicitly built not to invent values).
6. **Partner features:** shared alerts and appointments, "Love Tap" (a warm nudge notification), message & call shortcuts.
7. **Community & messaging:** find other mothers by name or your **Maa42 ID**, send friend requests, 1:1 chat, block anyone, delete messages for everyone. Safety note: only name and ID are discoverable; **no health data is ever public.**
8. **Privacy by design box:** care team and vitals logs are private to you; vitals logs can't be edited or deleted after saving (an audit-friendly design); public profile holds no health data.
9. FAQ (e.g. "Who can see my data?") + CTA.

**SEO:** `Care Circle — keep your partner & doctor in sync | Maa42`

---

### 7.6 `/product/maternibot` — MaterniBot

**Purpose:** Introduce the companion device/dashboard clearly and honestly.

⚠️ **Depends on D3.** Three versions of this page:

| If MaterniBot is… | Page shows |
|---|---|
| A real device in pilot | Device photo, specs, how to join pilot, pricing/“contact us”. |
| A prototype | "Prototype in development", demo video, "Join the waitlist". |
| Software-only | Rename to "MaterniBot companion", drop hardware language. |

**Sections (assuming device/prototype):**
1. Hero: *"MaterniBot — a quiet companion for the room you rest in."*
2. **What it does:** live readings (heart rate, SpO₂, room temperature, humidity) · spoken/visual **reminders** (medicine with name/dose/frequency, water, vitamins, appointments, general) · **symptom log** that flags red-flag entries · **speaks your language** (English, Bangla, Japanese in current code).
3. **Syncs with the app:** pregnancy week & due date stay matched between the app and the bot.
4. **Dashboard preview** (screenshot): "Connected to your desktop companion", live reading tiles, reminders list.
5. **Reliability notes:** shows a friendly "waking up" state rather than failing; clear online/offline status. *(Internal note: the backend wakes from a cold start in up to ~2 minutes on the current free hosting — fine for a prototype, set expectations on-site or upgrade hosting before public launch.)*
6. **What the readings mean (and don't):** wellbeing context only, not a medical-grade measurement. ⚠️ Don't claim medical accuracy without validation.
7. Tech/hardware specs (if applicable) + CTA "Join the MaterniBot waitlist".

**SEO:** `MaterniBot — maternal care companion device | Maa42`

---

### 7.7 `/safety` — Safety & Responsible AI

**Purpose:** Convert skeptics. This page is what makes a health product credible. Link to it from the hero, footer, and every feature page.

**Sections:**
1. Hero: *"Supportive care, honest limits."*
2. **Our promise (4 bullets):**
   - We support — **we don't diagnose.**
   - We always point you to human care when it matters.
   - We never invent your health data.
   - You control who sees your information.
3. **How Sophia is designed to behave** (plain-language): stage-aware; triage levels; empathy first; clear red-flag escalation; gentle reminders to consult a doctor; fallback guidance when AI is offline.
4. **When to seek care immediately** (reference list, mirrored from the app): heavy bleeding (soaking a pad in an hour); severe headache with vision changes; sudden severe swelling; persistent sharp abdominal pain; reduced or stopped baby movement; gush/trickle of fluid; postpartum fever above 38 °C / 100.4 °F; wound redness/discharge; thoughts of harming yourself or your baby. ⚠️ Clinician-review this list before publishing.
5. **Limits of AI** (`Callout`): can be wrong, can't examine you, isn't an emergency service.
6. **Data & privacy summary** with link to full Privacy Policy: what's stored, where, who processes it (Firebase auth/database, AI model provider, hosting), access rules.
7. **Human oversight** — ⚠️ only if D4 is real: who reviews content/clinical logic.
8. **Report a concern** — email/form for safety issues. (Hugely trust-building.)
9. CTA.

**SEO:** `Safety & responsible AI — how Maa42 protects mothers | Maa42`

---

### 7.8 `/about` — Our story, mission, team

**Purpose:** Humanise the company and justify why it should be trusted.

**Sections:**
1. Hero: *"Built in Dhaka, for mothers everywhere."*
2. **Mission** (use LinkedIn About text, lightly edited).
3. **Why we started** — the founding story in 150–250 words. ⚠️ Needs the founders' real story (D9/D11). A maternal-health gap *in Bangladesh* is a powerful, specific hook.
4. **What we believe** (4 values): Care continuity · Cultural respect · Honesty about limits · Privacy first.
5. **Team** (`TeamCard`): Emon Chowdhury — Co-Founder & CEO · Rafia Antara — Co-Founder · Arib Labib — Engineering/Programming · others (D9). Photo, role, 1-line bio, LinkedIn link. Each person must consent.
6. **Timeline:** 2025 founded → product milestones (app, Sophia, Care Circle, MaterniBot) → next. ⚠️ fill real dates.
7. **Recognition / traction** (only verified; D11).
8. **Advisors & partners** (only if real; D4).
9. **Press kit link** (Phase 2) · **Join us / contact**.

**SEO:** `About Maa42 — AI-assisted maternal care from Dhaka`

---

### 7.9 `/faq` — FAQ

**Purpose:** Answer objections; capture long-tail search; reduce support load. Group with anchor links and an accordion. Draft Q&A is in the **Appendix §15.2**.

Groups: *Getting started · Safety & medical · Privacy & data · Sophia · MaterniBot · Care Circle & community · Pricing & access · Technical (install, languages)*

Mark up with **FAQPage schema**.

---

### 7.10 `/contact` — Contact · Early access · Partnerships

**Purpose:** The conversion + lead-capture page.

**Layout:** Three tabs/cards (the form changes with selection):

| Tab | Fields | Goes to |
|---|---|---|
| **Get early access** (mothers/families) | Name (optional), email, "I am: expecting / new mother / partner / family", country, language, consent checkbox | Waitlist list |
| **Partner with us** (clinics, NGOs, funders) | Name, organisation, role, email, message, consent | Partnerships inbox |
| **General / press / safety concern** | Name, email, topic dropdown, message, consent | Support inbox |

Also show: email, location (Dhaka), social links, expected reply time, and a **visible "not for emergencies" note**.

**Anti-spam:** honeypot + rate limit (or hCaptcha/Turnstile). **No health details in any form** — add the line *"Please don't send medical details here."*

---

### 7.11 Legal pages — `/privacy`, `/terms`, `/medical-disclaimer`

See §12 for required contents. Each: plain-language summary at top, "last updated" date, version history, table of contents.

---

### 7.12 `/thank-you` and `/404`

- **Thank-you:** confirm submission, what happens next, link back to Product & Safety. (Fire conversion events here.)
- **404:** warm tone, search/links to Home, Product, Contact. e.g. *"Let's get you back on track."*

---

## 8. Feature inventory

Master list of what the product genuinely does (from the repo) and where each item is shown on the website. Use it as a checklist so nothing real is missed and nothing invented sneaks in.

| # | Feature | One-line website description | Shown on | Status |
|---|---|---|---|---|
| 1 | Email sign-up / sign-in, password reset | "Create your account in a minute." | Home, FAQ | Live |
| 2 | Onboarding by due date or postpartum day | "Tell us where you are." | Home (How it works) | Live |
| 3 | Pregnancy mode (weeks, trimesters) | "Week-by-week, matched to your pregnancy." | Tracker | Live |
| 4 | Postpartum mode (42-day recovery) | "Your 42-day roadmap." | Tracker, Home | Live |
| 5 | Baby growth slideshow (size-by-week art, weeks 4–28; growth data to 40) | "See your baby's size and milestones." | Tracker, Product | Live (art only to wk 28) |
| 6 | Daily affirmations (pregnancy + postpartum sets) | "A kind word each day." | Home, Tracker | Live |
| 7 | Hydration tracker (8 glasses) | "Small daily habits." | Home, Tracker | Live (not persisted — local state) |
| 8 | Kick counter (10 kicks / 2 h) | "Count movements, save sessions." | Tracker | Live |
| 9 | Mood logger (5 states) | "Check in with how you feel." | Tracker | Live |
| 10 | Energy + lochia / Braxton-Hicks daily sliders | "Quick daily check-in." | Tracker | Live |
| 11 | Guided breathing visualiser (4-4-4-2) | "One-minute calm." | Tracker | Live |
| 12 | Audio & reading library (4 tracks, 2 articles) | "Recovery & wellness library." | Tracker, Product | Live — content needs review (§2) |
| 13 | **Sophia** AI chat, stage-aware, triage levels, relief steps | "Guidance for exactly where you are." | Sophia, Home | Live |
| 14 | Safe fallback replies if AI is down | "Always responds safely." | Sophia, Safety | Live |
| 15 | SOS modal: contraction timer, 5-1-1 rule, warning signs, call | "One-tap urgent help." | Care Circle, Safety | Live — hotline ⚠️ |
| 16 | Care team list (call / message) | "Your circle in one place." | Care Circle | Live (demo seed) |
| 17 | Vitals log (BP, weight change, symptoms) — append-only | "Log in seconds." | Care Circle | Live |
| 18 | AI clinical **summary** from logs (never invents values) | "A clear summary for your doctor." | Care Circle | Live — rename wording |
| 19 | PDF export / preview of summary | "Share as a PDF." | Care Circle | Live — remove "signed/audited" wording |
| 20 | Partner "Love Tap" | "A warm nudge for your partner." | Care Circle | Live |
| 21 | Find people by name / Maa42 ID, friend requests | "Connect with other mothers." | Care Circle / Messages | Live |
| 22 | 1:1 messaging, delete-for-everyone, blocking | "Private conversations." | Care Circle / Messages | Live |
| 23 | In-app notifications (requests, accepts, messages) | "Stay in the loop." | Messages | Live |
| 24 | MaterniBot dashboard: heart rate, SpO₂, temp, humidity | "Live readings." | MaterniBot | Live (hardware ⚠️) |
| 25 | MaterniBot reminders (5 categories) | "Never miss a dose or a sip." | MaterniBot | Live |
| 26 | MaterniBot symptom log with red-flag | "Log it, flag it." | MaterniBot | Live |
| 27 | MaterniBot profile sync + language (EN/BN/JA) | "Speaks your language." | MaterniBot | Live |
| 28 | Installable PWA, shell-only offline cache | "Install like an app." | Product, FAQ | Live |
| 29 | Firestore rules: private health data, no health data in public profiles | "Private by design." | Safety, Privacy | Live |

---

## 9. Design system starting point

You said you'll design it yourself — this section only gives **brand-consistent starting values** from the repo so the website matches the app, plus guardrails. Override freely.

### 9.1 Colour (from `src/index.css`)

| Role | Hex | Notes |
|---|---|---|
| Logo teal | `#136B73` | Logo "4" |
| Logo coral | `#F06853` | Logo "2" |
| Primary (deep teal) | `#004349` | Headlines, primary buttons |
| Primary container | `#0d5c63` | Hover / panels |
| Primary fixed (soft aqua) | `#abeef6` | Badges, highlights |
| Secondary (terracotta) | `#a43d23` | Accents |
| Secondary container (coral) | `#ff8162` | Warm highlights |
| Tertiary (warm brown) | `#5f2f00` | Sparingly |
| Surface (warm ivory) | `#fcf9f4` | Page background |
| Surface low / container | `#f6f3ee` / `#f0ede9` | Cards |
| Text | `#1c1c19` | Body |
| Text muted | `#3f484a` | Secondary |
| Outline | `#6f797a` / `#bfc8c9` | Borders |
| Error | `#ba1a1a` | Reserve for "seek care" states |

**Triage colour mapping (suggestion):** Low = soft teal/green · Moderate = warm amber · Seek care now = clear red + icon + text (never colour alone).

⚠️ Check contrast: coral `#ff8162` on white fails AA for body text — use it for graphics/large type only, and `#a43d23` for coloured text.

### 9.2 Typography

- **Plus Jakarta Sans** (headline + body), **Public Sans** fallback — already loaded in the app. 
- Bangla needs a matching font (e.g. *Hind Siliguri* or *Noto Sans Bengali*) if D6 = yes; test line-height (Bangla needs more).
- Suggested scale: H1 44–56 / H2 32–36 / H3 22–24 / body 17–18 / small 14. 

### 9.3 Look & feel (consistent with the app)

- Warm ivory background, large rounded corners (≈ 24–32 px), soft shadows, generous whitespace.
- Gentle "breathing" motion (slow pulses/floats); never flashy. Respect `prefers-reduced-motion`.
- Icons: lucide-react (already used) for visual consistency.
- Imagery: real mothers/families from South Asia (licensed or commissioned); line-art mother-and-child (matches the LinkedIn banner); **real app screenshots in phone frames**. Avoid stock-photo clichés and generic Western-only imagery.
- Tone of visuals: calm, nurturing, modern — not clinical-sterile, not baby-pink cliché.

### 9.4 Responsive & device priorities

**Mobile-first.** Most mothers will view this on a phone (Android, mid-range, variable data). Breakpoints: 360 / 768 / 1024 / 1280. Sticky bottom CTA on mobile. Tap targets ≥ 44 px. Test on a low-end Android and slow 3G.

---

## 10. Tech & architecture recommendation

### 10.1 Separate the marketing site from the app

| | Marketing site | App (existing repo) |
|---|---|---|
| Domain | `maa42.com` | `app.maa42.com` (D2) |
| Goal | SEO, trust, conversion | Authenticated product |
| Rendering | **Static / SSG** | SPA (current) |
| Repo | New repo `maa42-website` | Existing `Maa42` repo |

Reasons: the app is a client-rendered SPA behind login with a service worker scoped to `/`; putting marketing pages inside it would hurt SEO and complicate the PWA scope. Keep marketing static and fast.

### 10.2 Stack options (pick one)

| Option | Good for | Notes |
|---|---|---|
| **Astro + Tailwind v4** | Fastest content site, near-zero JS, great SEO | Best fit if the site is mostly content. Embed small React islands (breathing demo, chat demo). |
| **Next.js (App Router) + Tailwind v4** | If you expect a blog/CMS, i18n routing, more interactivity | You already know React; best i18n story for `/bn`. |
| Vite + React (same as app) | Maximum code reuse | Weak SEO unless pre-rendered; not recommended. |

**My recommendation:** Astro or Next.js + **Tailwind v4 reusing the app's tokens** + `motion` for the few animations + `lucide-react`.

### 10.3 Suggested project structure

```
maa42-website/
├─ src/
│  ├─ pages/ (or app/)
│  │   ├─ index                    → /
│  │   ├─ product/index, sophia, recovery-tracker, care-circle, maternibot
│  │   ├─ safety, about, faq, contact, thank-you, 404
│  │   └─ privacy, terms, medical-disclaimer
│  ├─ components/ (Hero, FeatureCard, TriageLevels, FAQAccordion, LeadForm, …)
│  ├─ content/                    ← copy lives here, not in components
│  │   ├─ en/ (home.json|md, faq.json, team.json, …)
│  │   └─ bn/
│  ├─ styles/tokens.css           ← copy the @theme block from the app
│  └─ lib/ (analytics, forms, seo)
├─ public/ (logo.svg, favicon, og-images, screenshots/, fonts/)
└─ README.md
```

### 10.4 Forms & backend

| Need | Suggestion |
|---|---|
| Waitlist / contact | A form service (Formspree, Basin, Web3Forms) **or** a small serverless function writing to Firestore (separate collection, write-only rules) or to an email provider. Avoid exposing keys in the client. |
| Spam | Honeypot + Cloudflare Turnstile. |
| Email | Transactional confirmation to the user (optional) + notification to the team inbox. |
| Data | Store the minimum: email, role, country, language, consent timestamp. **No health data.** |

### 10.5 Hosting & ops

- Host static site on Vercel / Netlify / Cloudflare Pages (free tiers fine). 
- Put **Cloudflare** or the host's CDN in front; enforce HTTPS; set security headers (CSP, X-Content-Type-Options, Referrer-Policy).
- Environments: preview per pull request + production.
- Analytics: Plausible / Umami / GA4 with consent. 
- Uptime monitor for `maa42.com` and `app.maa42.com`.
- Error tracking (Sentry) optional.

### 10.6 Content management

- v1: Markdown/JSON files in the repo (simple, versioned).
- v2 (blog): Markdown + frontmatter, or a headless CMS (Sanity, Decap) once non-developers need to edit.

### 10.7 i18n (if D6 = yes)

- Locale routes: `/` (en) and `/bn/…`. `hreflang` tags. Language switcher keeps the current page.
- Keep **all copy in `content/<locale>`**; no hard-coded strings in components.
- Have a **native Bangla speaker and a clinician** review health copy — machine translation is not acceptable for safety content.

---

## 11. SEO, analytics, performance, accessibility

### 11.1 SEO

| Item | Plan |
|---|---|
| Titles / meta | Unique per page (drafts in §7). Titles ≤ 60 chars, descriptions ≤ 155. |
| Structured data | `Organization` (home), `WebSite`, `FAQPage` (FAQ + feature pages), `SoftwareApplication` (product), `Article` (blog, Phase 2). Avoid `MedicalWebPage`/`MedicalCondition` claims unless clinician-reviewed. |
| Open Graph / Twitter | 1200×630 per page, logo + headline on ivory background. The app's current `og:image` is a relative `/logo.svg` (won't work on social) — use absolute PNG/JPG URLs on the new site. |
| Sitemap & robots | Auto-generate `sitemap.xml`; `robots.txt`; canonical URLs. |
| Search Console / Bing | Verify both domains. |
| Local | Google Business Profile for Dhaka (optional); consistent NAP with LinkedIn. |

**Target keyword themes** (verify with a tool before use): *postpartum recovery 42 days · pregnancy symptoms when to call doctor · maternal health app Bangladesh · pregnancy tracker Bangla · fourth trimester care · postpartum danger signs · AI pregnancy companion.*

### 11.2 Performance targets

LCP < 2.5 s · INP < 200 ms · CLS < 0.1 on mobile 4G; page weight < 1 MB excluding video; images AVIF/WebP with explicit dimensions; self-host fonts (subset, `font-display: swap`); no layout shift from the hero animation.

### 11.3 Accessibility (WCAG 2.2 AA)

- Semantic landmarks, one `<h1>` per page, visible focus, keyboard-complete nav.
- Colour contrast checks (see §9.1). Never convey triage level by colour alone.
- Alt text for every meaningful image; captions/transcripts for any video/audio.
- `prefers-reduced-motion` honoured; no auto-playing audio.
- **Do not copy `user-scalable=no` / `maximum-scale=1` from the app's viewport tag** — it blocks pinch-zoom and is an accessibility failure. (Worth fixing in the app too.)
- Plain-language reading level (~grade 8) for all health copy.

### 11.4 Analytics dashboard (what to watch)

Visits by source · CTA click-through · waitlist conversion rate · scroll depth on `/safety` and `/product/sophia` · FAQ expands · language split · device split.

---

## 12. Legal, privacy & health-claims guardrails

> I'm not a lawyer — have counsel review before launch, especially because this touches health data and AI.

### 12.1 Privacy Policy must cover
- Who you are (legal entity, Dhaka address, contact).
- Data collected on the **website** (forms, analytics) vs. in the **app** (account, pregnancy/postpartum stage, logs, messages).
- **Sensitive health data** handling; purpose limitation; retention & deletion; how a user deletes their account and data. (Note: the repo's Firestore rules currently forbid deleting the user doc and any vitals log — you'll need a real deletion process to honour a deletion promise.)
- **Processors:** Firebase/Google (auth, database), the AI provider that receives chat text (Groq, per the repo), hosting (e.g. Render for MaterniBot), analytics, email.
- International transfers; children's data (the app is for adults — state minimum age).
- User rights; cookie policy; contact for data requests.
- Check applicable local law for Bangladesh and the laws of any country where you market (e.g. GDPR if serving the EU/UK).

### 12.2 Terms of Service must cover
Eligibility · account responsibility · acceptable use (community messaging: harassment, blocking) · AI-generated content limitations · no medical advice · limitation of liability · IP · changes to terms · governing law.

### 12.3 Medical Disclaimer (also shown as short form in footer & Sophia pages)
- Supportive information only; **not diagnosis, treatment, or a substitute for professional advice.**
- Not for emergencies — call local emergency services.
- AI can make mistakes; verify with a clinician.
- MaterniBot readings are not medical-grade. ⚠️ confirm.
- Always consult a qualified provider about pregnancy and postpartum concerns.

### 12.4 Claims checklist (run before publishing any sentence)
- [ ] Can I prove it? (If not, remove it.)
- [ ] Does it imply diagnosis, treatment or prevention? (Remove.)
- [ ] Does it imply a real doctor/clinic is involved? (Only if true and consented.)
- [ ] Does it promise an outcome ("safer pregnancies")? (Reword to *support*.)
- [ ] Does it use a statistic? (Source + date next to it.)
- [ ] Is any testimonial real, consented and dated? (No fakes.)

---

## 13. Assets checklist

| Asset | Status | Notes |
|---|---|---|
| Logo SVG, favicon, PWA icons | ✅ in repo | Also export PNG 512, monochrome, reversed versions |
| Wordmark "MedSophia Maa42" (teal + coral) | 🟡 on LinkedIn banner only | Get the source file |
| Real app screenshots (phone frames), 6–8 | ❌ | Capture with **clean demo data**, not the seeded doctors |
| Short screen recording of Sophia (≈15 s) | ❌ | Optional hero loop |
| MaterniBot photos / render / demo video | ❌ | Depends on D3 |
| Team photos (consistent style) | ❌ | D9 |
| Founder story text | ❌ | D9/D11 |
| Illustrations (mother-and-child line art, 42-day motif) | 🟡 | Match LinkedIn banner style |
| Licensed/commissioned photography (South Asian mothers/families) | ❌ | Avoid hot-linked Google AI images |
| Baby-growth artwork (weeks 4–28) | ✅ in repo | Mixed formats/sizes; normalise; weeks 32–40 missing |
| OG images (1200×630) per page | ❌ | Generate |
| Bangla translations | ❌ | D6; native + clinician review |
| Legal documents (3) | ❌ | Counsel review |
| Real FAQ answers (§15.2 drafts) | 🟡 | Confirm each |
| Contact email, social links | ❌ | D10 |
| Fonts (Plus Jakarta Sans + Bangla) | ✅ / ❌ | Self-host |

---

## 14. Build order / milestones

| Phase | What | Output |
|---|---|---|
| **0. Decisions** (½ week) | Answer D1–D12; fix claim risks in §2; gather assets | Green light to build |
| **1. Foundations** (2–3 days) | Repo, tokens, fonts, layout, header/footer, language scaffolding, analytics, deploy pipeline | Empty shell live on staging |
| **2. Core pages** (1 week) | Home, Product, Safety, About, Contact (with working form) | v0 shippable |
| **3. Feature pages** (3–4 days) | Sophia, Recovery Tracker, Care Circle, MaterniBot | Full product story |
| **4. Trust & legal** (2–3 days) | FAQ, Privacy, Terms, Disclaimer, 404, thank-you; counsel review | Launch-ready |
| **5. Polish** (2–3 days) | Motion, a11y audit, performance, SEO schema, OG images, cross-device QA | Quality bar |
| **6. Bangla** (if D6) | Translate + review + QA | `/bn` live |
| **7. Launch** | DNS, redirects, Search Console, announce on LinkedIn | 🚀 |
| **8. After launch** | Blog, For-Clinics, Press, Install guide, Changelog | Phase 2 pages |

**Definition of done (per page):** copy approved · claims checklist passed · mobile + desktop checked · a11y checks pass · Lighthouse ≥ 90 (mobile) · meta/OG/schema in place · analytics events firing.

---

## 15. Appendix

### 15.1 Copy bank (reusable lines)

**Taglines**
- AI-assisted care for the moments mothers need it most. *(official)*
- Forty-two days. One gentle roadmap.
- A calm voice at 3 AM.
- Care between hospital visits.
- Everyone who cares for you, on the same page.
- Supportive care, honest limits.

**One-liners**
- *Short:* Maa42 is an AI-assisted care companion for pregnancy and the 42 days after birth.
- *Medium:* Maa42 helps mothers track symptoms, understand danger signs, and know when to see a doctor — with guidance in their own language.
- *Boilerplate (press):* Maa42 is a Dhaka-based startup, founded in 2025, building AI-assisted care continuity for mothers through pregnancy and postpartum. Its app, MedSophia Maa42, combines an AI companion (Sophia), a 42-day recovery tracker, a Care Circle for partners and doctors, and a companion device (MaterniBot). Maa42 provides supportive guidance, not diagnosis.

**CTA labels:** Open the app · Join early access · See how it works · Meet Sophia · Read our safety promise · Talk to us · Partner with us

**Microcopy**
- Form consent: *"I agree to be contacted about Maa42 and understand my details are handled as described in the Privacy Policy."*
- Under forms: *"Please don't share medical details here."*
- Empty state (404): *"We couldn't find that page — let's get you back on track."*

### 15.2 FAQ draft (confirm every answer)

**Getting started**
1. *What is Maa42?* — An AI-assisted care companion that supports mothers from pregnancy through the 42 days after birth, helping you track symptoms, understand danger signs and know when to seek a doctor.
2. *Who is it for?* — Expecting and new mothers, and the partners and family who support them.
3. *Is it free?* — ⚠️ D8.
4. *How do I start?* — Create an account, enter your due date or postpartum day, and Sophia tailors guidance to your stage.
5. *Do I need to install anything?* — No. It runs in your browser and can be added to your home screen like an app.

**Safety & medical**
6. *Is Maa42 a doctor?* — No. It offers supportive guidance, not diagnosis, and points you to human care when needed.
7. *What if I have an emergency?* — Call your local emergency number or go to the nearest hospital. Maa42 is not an emergency service.
8. *Can I trust Sophia's answers?* — Sophia is designed to be careful and flag warning signs, but AI can make mistakes. Use it as support, and check with your doctor for anything that worries you.
9. *Why 42 days?* — Many cultures observe a recovery period of about six weeks after birth; we structure support around it.

**Privacy**
10. *Who can see my health information?* — Only you, plus the people you choose to share summaries with. Your public profile contains only your name and Maa42 ID.
11. *Where is my data stored and who processes it?* — ⚠️ List real processors (see §12.1).
12. *Can I delete my data?* — ⚠️ Provide a real process.

**Sophia & features**
13. *What languages are supported?* — ⚠️ Confirm for app vs. MaterniBot.
14. *Does Sophia remember my stage?* — Yes; it uses your week or postpartum day to tailor replies.
15. *What is the clinical summary?* — A tidy summary of what *you* logged (BP, weight change, symptoms) that you can share with your doctor. It never adds numbers you didn't enter.

**MaterniBot**
16. *What is MaterniBot?* — ⚠️ D3.
17. *Are the readings medical-grade?* — ⚠️ Likely "no" — wellbeing context only.

**Care Circle & community**
18. *How do I connect with other mothers?* — Search by name or Maa42 ID and send a request; you can block anyone at any time.
19. *Can my partner use it?* — Yes, via Care Circle sharing.

### 15.3 Content data model (if you store copy as JSON/Markdown)

```jsonc
// content/en/home.json (example shape)
{
  "seo": { "title": "", "description": "", "ogImage": "" },
  "hero": { "badge": "", "h1": "", "sub": "", "primaryCta": {"label":"", "href":""}, "secondaryCta": {"label":"", "href":""}, "trustLine": "" },
  "problem": { "title": "", "scenarios": [ {"title":"", "text":""} ] },
  "pillars": [ { "icon":"bot", "title":"", "text":"", "href":"/product/sophia" } ],
  "steps": [ { "n":1, "title":"", "text":"" } ],
  "triage": { "levels": [ {"id":"low","label":"","text":""}, {"id":"moderate","label":"","text":""}, {"id":"urgent","label":"","text":""} ] },
  "faqTop": ["faq.q1","faq.q6","faq.q7","faq.q10"],
  "cta": { "title":"", "sub":"", "button":{"label":"","href":""} }
}
```

```jsonc
// content/en/team.json
[ { "name":"Emon Chowdhury", "role":"Co-Founder & CEO", "bio":"", "photo":"", "linkedin":"" } ]
```

### 15.4 Repo → website content map (where to look when writing)

| Need | File |
|---|---|
| Brand colours & fonts | `src/index.css` |
| Logo | `public/logo.svg`, `src/components/Maa42Logo.tsx` |
| Hero/landing copy & pillars | `src/components/LandingScreen.tsx` |
| Sophia behaviour, triage logic, red flags | `server.ts` (`/api/chat`), `src/components/SophiaScreen.tsx` |
| 42-day milestones, mood, breathing | `src/components/TrackerScreen.tsx`, `MoodModal.tsx`, `BreathingVisualizer.tsx` |
| Baby-growth table & affirmations | `src/components/HomeScreen.tsx` |
| Care Circle, vitals, summary | `src/components/CareCircleScreen.tsx`, `server.ts` (`/api/clinical-summary`), `PdfPreviewModal.tsx` |
| SOS content | `src/components/SosModal.tsx` |
| Messaging/community | `src/hooks/useFriends.ts`, `useMessages.ts`, `FindPeopleModal.tsx` |
| MaterniBot | `src/components/BotScreen.tsx`, `server.ts` (`/api/bot/*`), `useMaterniBotWake.ts` |
| Privacy model | `firestore.rules` |
| PWA | `public/manifest.json`, `public/sw.js` |

---

**End of blueprint.** When you're ready, hand this file back to me (or any developer) with your D1–D12 answers and chosen stack, and the site can be built page by page following §14.
