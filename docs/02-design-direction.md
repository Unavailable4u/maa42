# 02 — Design direction: "Xenon-inspired", re-skinned for Maa42

**Source:** the owner's template (`reference/`). We borrow its *structure and feel*, not its content.
**One-line brief:** a confident, modern, rounded, high-contrast layout — *dark hero panel → airy light sections → bento cards* — in **deep teal + coral** (from the logo), with warm, human, culturally relevant content instead of fintech cues.

## 1. What the template does (anatomy)
| # | Section (reference crop) | Signature moves |
|---|---|---|
| 1 | **Hero** (`xenon-01`) | Dark panel inset from the viewport edges with a **large rounded bottom**; nav lives inside it; two-line **light-weight headline with ONE bold word** + small accent glyph; short sub-copy; **pill CTA with a split arrow chip**; right side: cut-out person on a **rounded accent-colour card** with faint geometric shapes behind; **three benefit bullets joined by a thin vertical line with dots**; bottom-left award badge, bottom-right "12M active users" avatar-stack chip. |
| 2 | **Tabbed product section** (`xenon-02`) | Centered H2 with an **inline icon chip** and an **underlined accent word**; centered intro; **3 pill tabs** (active = outlined in accent); below: white content card (title, text, tick-list benefits, CTA) beside a large rounded photo. |
| 3 | **Bento features** (`xenon-03`) | One big white rounded panel containing **asymmetric cards**: text+photo, mini-UI illustration (gauge), a small **dark card** (privacy/security icon), a photo card. |
| 4 | **Social impact + testimonials** (`xenon-04`) | Eyebrow + H2 with underlined accent word; rating summary on the right; **horizontal card carousel** with big quote glyph, avatar, rating; prev/next arrows; "See all" outline button. |
| 5 | **Awards banner** (`xenon-05`) | Slim **dark rounded banner** with laurel icon and badge logos. |
| 6 | **Stories** (`xenon-06`) | Heading + outline button; **large video card with play button** + smaller story card. |
| M | **Mobile** (`xenon-07`) | Everything stacks; hamburger; hero keeps the dotted-line bullets; tabs scroll horizontally; cards full-width. |

## 2. Mapping to Maa42 (what we build)
| Template element | Maa42 version | Notes |
|---|---|---|
| Near-black hero | **`teal-950`** deep teal panel, `--radius-hero` rounded bottom | Faint geometric/line-art mother-and-child motif behind (matches the LinkedIn banner). |
| Green accent | **Coral** (`coral-400/500`) for buttons, chips, underlines, ring progress | On light backgrounds coral is for **graphics/large text only**; coloured *text* uses `coral-700`. |
| Headline "Unlock Your **Business** Potential" | "AI-assisted care for the **moments** mothers need it most." | Light (300) weight + one ExtraBold word. |
| Cut-out woman on green card | **Phone mockup rendered in React** (real Sophia chat + 42-day ring) on a coral rounded card. Real photography can replace later. | Never use stock-photo faces from the template. |
| 3 bullets with dotted line | "Understand what you feel" → "Spot danger signs early" → "Know when to see a doctor" | Keep the connected-line motif. |
| Award badge (bottom-left) | **"Built in Dhaka · Founded 2025"** chip (true, from LinkedIn). Awards only when real (gated). | |
| "12M active users" chip | **"Pregnancy → Day 42"** chip. A user count only if a real number exists (gated). | No avatar stacks of fake people. |
| "Financial Freedom with Xenon" + 3 tabs | "Care between visits, with **Maa42**" + 4 tabs: **Sophia · 42-Day Tracker · Care Circle · MaterniBot** | Each tab: title, 2 lines, 3 tick benefits, CTA → feature page; right = app UI panel. |
| Bento (approval gauge, privacy card…) | Cards: **Stage-aware guidance**, **Clear danger signs** (3-level triage gauge, the "gauge" analogue), **Private by design** (dark card with lock icon), **Speaks your language** (বাংলা / English), **Share with your circle** | |
| Social-impact testimonials + Trustpilot | **"Moments Maa42 is made for"** — a scenario carousel (3 AM cramp, day-9 fever worry, partner wanting to help), clearly labelled *scenario*, **not** testimonials. Real, consented testimonials appear only via gated `testimonials` content. | No star ratings / Trustpilot / review counts. |
| Awards & Recognition banner | **"Our safety promise"** dark banner with 3 principle badges (Supportive, not diagnostic · Private by design · Always points to human care). Switches to real recognition only if gated content exists. | Same visual, honest content. |
| Real Stories video cards | Gated "Stories" section; until real, replaced by the **early-access CTA band**. | |
| Footer | Deep-teal footer, 4 columns (blueprint §6.2) + emergency/disclaimer line. | |

## 3. Visual system
- **Colour:** tokens in `apps/web/src/styles/tokens.css` (teal 950/900/800/600/300/200/50, coral 500/400/300/200/700, ivory 50/100/200, ink 900/600). Page background `ivory-50`; cards white or `ivory-100`; hero/footer `teal-950`.
- **Type:** Plus Jakarta Sans variable (self-hosted). H1 56–72 desktop / 40–44 mobile, weight **300** with **800** on the accent word; H2 36–44; body 17–18 / 1.6. Bangla fallback: Hind Siliguri.
- **Signature components** (built in PATCH-01): `SectionHeading` (props: `eyebrow`, `children`, `bold`, `accent`; accent = coral underline), `PillButton` (+ arrow chip), `Tabs` (pill), `IconChip`, `Card`/`BentoCard`, `StatChip`, `DottedList` (connected bullets), `Carousel` (scroll-snap + arrows), `PhoneFrame`, `TriageGauge`.
- **Shape:** card radius 28px, hero radius 48px, pills fully round; soft teal shadow (`--shadow-soft`); generous whitespace; 1280px max content width.
- **Motion:** fade-up on enter (≤ 400 ms), ring/line "draw" in hero, tab content cross-fade. Everything disabled under `prefers-reduced-motion`.
- **Imagery:** (1) real app UI in `PhoneFrame` (React components, not screenshots, where possible), (2) line-art mother-and-child motif, (3) later: commissioned photography of South Asian mothers/families. Until then use `<ImagePlaceholder label="…">`. Never hot-link images.
- **Icons:** lucide-react, 1.75 stroke.

## 4. Responsive behaviour
- ≥1024: two-column hero, tabs row, 12-col bento. 768: bento 2-col. <768: single column; hero order = headline → CTA → phone card → bullets → chips; tabs become a horizontally scrollable snap row; carousel swipes; **sticky bottom "Open the app · Beta" bar** appears after first scroll and hides near the footer; hamburger opens a full-screen sheet (focus-trapped).

## 5. Do / Don't
**Do:** keep one idea per section; show *real product UI*; let the three triage levels be the hero of trust; keep copy short and kind.
**Don't:** copy Xenon's photos/text/logo; use fintech language ("loan", "credit"); show ratings/awards/user counts that aren't real; use coral for small text on white; auto-play audio/video; put clinical imagery that could frighten.
