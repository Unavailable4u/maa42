# PATCH-00 — Bootstrap, tooling & CI

**Status:** `review`  ·  **Branch:** `patch/00-bootstrap`  ·  **Size:** S  ·  **Depends on:** —

## Goal
Make the repo pleasant and safe to work in: run everything with one command, format/lint consistently, CI on every PR.

## Read first
- README.md
- AGENTS.md
- docs/03-architecture.md §3

## Scope (you may touch)
- root `package.json`, `.github/`, `.prettierrc`, `.editorconfig`, `.vscode/extensions.json`
- `apps/web` eslint config only

## Out of scope
- Any UI work
- Editing `apps/medsophia` source

## Steps
1. Verify `npm install`, `npm run lint`, `npm run build` pass on a clean clone.
2. Add `concurrently` and a root `npm run dev` that starts web (5173) + app (3000).
3. Add Prettier + ESLint (flat config, react-hooks + jsx-a11y rules) for `apps/web`; add `format` script.
4. Add `.github/workflows/ci.yml` (Node 20: install, lint, build) and a PR template that embeds the AGENTS.md Definition of done.
5. Add `.vscode/extensions.json` (Tailwind IntelliSense, ESLint, Prettier).
6. Configure Vite dev proxy in `apps/web` so `/app` and `/api` forward to `http://localhost:3000` (used by PATCH-03).

## Acceptance criteria
- [x] `npm run dev` starts both apps
- [ ] CI workflow green on a PR
- [x] `npm run lint` includes ESLint a11y rules for web
- [x] Proxy configured (documented in README)
- [x] `npm run lint` and `npm run build` pass
- [x] AGENTS.md Definition of done satisfied; `STATUS.md` updated

## Verify
```bash
npm install
npm run lint
npm run build
npm run dev:web   # check the result in the browser (and dev:app for patches touching the app)
```

## Agent prompt (copy-paste)
```text
You are working in the Maa42 monorepo. Read AGENTS.md, docs/02-design-direction.md, docs/04-content-and-claims.md and docs/patches/PATCH-00-bootstrap.md.
Create branch patch/00-bootstrap and implement PATCH-00 exactly as written — nothing from other patches.
Follow the acceptance criteria, run the Verify commands, tick the boxes in the patch file, update docs/patches/STATUS.md.
Finish with a summary: files changed, decisions you made, anything you could not verify, and open questions for the owner.
```
