# PATCH-17 — Phone mock-ups match the real app, public email, team list

**Status:** `review`  ·  **Branch:** `patch/17-app-visuals-and-contact`  ·  **Size:** M  ·  **Depends on:** PATCH-16

## Goal
The website's phone pictures should look like the real MedSophia app (`shaikh-dotcom/Maa42`), the owner's contact email should be public (D10), and the About page should show the owner's team list (D9).

## Scope (you may touch)
`apps/web/**` (components, pages, content en + bn, `scripts/check-i18n.mjs`, `public/team/`), docs.

## What changed
1. `components/ui/AppChrome.tsx` (new): the app's header (logo, title and stage, bell, SOS, profile) and its 7-tab bottom bar (Home, Sophia, Tracker, MaterniBot, Resources, Messages, Care Circle). Tab names and screen titles live in `config.appNav` / `config.appTitles` (the app is in English, so they are not translated).
2. Hero phone is now the app's Sophia screen (Sophia card, chat bubbles, triage pill, numbered steps). The 42-day ring is removed from it (the real Sophia screen has none), in English and Bangla.
3. MaterniBot page preview is now the app's dashboard: connection banner, "Pregnancy Profile Sync", "Live Readings" (empty state), "Reminders". New strings added in English and Bangla.
4. Feature tabs and the product tour use the same header and tab bar. Their example lines are unchanged.
5. `config.email` set (D10). Footer, contact page, Safety button and Organization schema use it.
6. Team (D9): Emon Chowdhury, Jannatul Ferdous, S.M. Shuaib Islam Sayad, with the roles the owner gave. Rafia Antara and Arib Labib are no longer listed. Shuaib and Emon have photos (`public/team/*.webp`, 800 px square). Jannatul, and anyone else without a photo, gets a blank placeholder card.
7. `check-i18n.mjs`: "Sync to Bot" and the new names are allowed as identical text; `consentRef` must match the English file.

## Left out on purpose
The app's own "Online 24/7", "Verified by Care Team" and "Clinically verified" wording (docs/04 claims rules). Voice, distress detection, auto call/SMS and GPS: not built (see open-questions).

## Acceptance criteria
- [x] `npm run lint`, `npm test`, `npm run build` pass
- [x] Email appears in the prerendered footer, contact, Safety pages and the Organization JSON-LD
- [x] Hero, MaterniBot and About mock-ups checked in a browser at desktop width
- [ ] Owner: record Emon's and Jannatul's own consent (D9); Shuaib consented himself; add Jannatul's photo when it arrives
- [ ] Owner: native Bangla review of the new strings (`home`, `maternibot`, `team`, `about` stay `draft`)

## Verify
```bash
npm ci && npm run lint && npm test && npm run build
npm start   # open /, /product/maternibot, /product, /about, /contact
```
