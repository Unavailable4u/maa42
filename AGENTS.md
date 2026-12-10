# AGENTS.md — rules for any coding agent working in this repo

You are building the **Maa42 website** (`apps/web`: the site, plus a small Node server for the forms). The MedSophia app is a **separate repo** (`shaikh-dotcom/Maa42`); this repo only links to it. Maa42 is a **maternal-health** product for pregnancy → 42 days postpartum in Bangladesh. Trust and honesty matter more than polish.
Never add yourself as author or co author. always keep the actual author as Unavailable4u <sayadssb@gmail.com>

## Before you write code
1. Read `docs/patches/STATUS.md` and the **one** patch you were asked to do (`docs/patches/PATCH-XX-*.md`).
2. Read `docs/02-design-direction.md` (look & feel), `docs/04-content-and-claims.md` (what we may say) and the sections of `docs/01-blueprint.md` the patch points to.
3. Do **only** that patch. If you find a problem outside its scope, note it under “Open questions” in your summary; do not fix it silently.

## Golden rules (non‑negotiable)
- **Never invent facts.** No fake testimonials, user counts, awards, partner logos, doctor names, clinics, statistics, press quotes. Use a labelled placeholder or a *gated* section (see content rules) instead.
- **Supportive, not diagnostic.** Never write “diagnose”, “clinical oversight”, “doctor-approved”, “clinically validated”, “prevents complications”, etc. Allowed wording is in `docs/04-content-and-claims.md`.
- **Beta label** wherever the app is promoted (“Open the app · Beta”) and a visible “Not an emergency service” line in the footer.
- **Official logo only** (`brand/logo-mark.svg`). Don't redraw or recolour it. The app's old `public/logo.svg` was a bad redraw (fixed in the app repo by PATCH-06).
- **Don't copy the Xenon template** (its photos, copy, logo, brand). It is a *layout/feel reference only*.
- **Secrets**: never commit `.env`, API keys, or tokens. Client code never touches `GROQ_API_KEY`.
- **No health data in website forms**, analytics events, URLs or logs.

## Code conventions
- TypeScript strict; React 19 function components; no `any` without a comment.
- **Tailwind v4 + tokens only**: use classes backed by `apps/web/src/styles/tokens.css`. No raw hex in components.
- **Copy lives in `apps/web/src/content/en/*` and `content/bn/*`**, not inside JSX. Change both languages together and reset the Bangla review flag (docs/translation-review.md). Settings that are not copy are in `content/config.ts`. Components receive data. Empty/absent data ⇒ the section renders nothing (gating).
- Accessibility: semantic landmarks, one `<h1>` per page, visible focus, `alt` text, ≥44px tap targets, contrast AA (coral text only `coral-700` on light), respect `prefers-reduced-motion`, never rely on colour alone (triage levels = icon + text + colour).
- Mobile‑first. Test at 360 / 768 / 1024 / 1280 px.
- Page metadata (title, description, canonical, OG) on every page (React 19 `<title>`/`<meta>` in the component, or the helper from PATCH-02).
- Icons: `lucide-react`. Motion: `motion` (subtle; always honour reduced motion).
- Don't add dependencies without a one‑line justification in the PR/summary. Prefer none.
- **No app code in this repo.** Don't copy the app in. In code comments, `apps/medsophia/…` means the root of the app repo (for example `SophiaScreen.tsx`); when the app changes, re-check the website page that names it.

## Commands
```
npm run dev | dev:web | dev:server | build | lint | test | test:e2e
```
A patch is not done unless `npm run lint`, `npm test` and `npm run build` all pass. If the patch changes pages, layout or styles, also run `npm run test:e2e` (after the build): it checks accessibility, responsive layout and the claims wording.

## Git workflow
One patch = one branch (`patch/NN-slug`) = one PR. Conventional commits (`feat:`, `fix:`, `docs:`, `chore:`). Update `docs/patches/STATUS.md` in the same PR.

## Definition of done (every patch)
- [ ] All acceptance criteria in the patch file ticked
- [ ] `npm run lint` + `npm test` + `npm run build` pass
- [ ] Mobile + desktop checked
- [ ] No invented facts; claims checklist (docs/04) passed
- [ ] STATUS.md updated; summary lists changed files, decisions made, open questions
