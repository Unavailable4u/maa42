# Maa42 Website

Marketing website for **Maa42** (“AI-assisted care for the moments mothers need it most.”). This repo is **the website only**.
The **MedSophia Maa42 app** is a separate project with its own repo and its own deploy; the website links to it.

```
maa42-website/
├─ apps/
│  └─ web/          ← the website (Vite + React 19 + TS + Tailwind v4), prerendered, + a small Node server (forms, serving)
│     ├─ src/       the site
│     └─ server/    index.ts (serves the built site + /api/health) · leads.ts (POST /api/leads) · tests
├─ brand/           ← official logo (traced to SVG), PNG exports, brand notes
├─ docs/            ← blueprint, design direction, architecture, claims rules, decisions, patches/ (the build plan)
├─ render.yaml      ← optional: deploy the website on Render as one Node service
├─ AGENTS.md        rules every coding agent must follow (CLAUDE.md points here)
└─ package.json     npm workspaces
```

| | Repo | Address |
|---|---|---|
| Website | this repo | https://maa42.com (when launched) |
| App | `shaikh-dotcom/Maa42` | https://medsophia-maa42.onrender.com/ |

The website finds the app through one setting, `VITE_APP_URL` (default: the address above). Change it, rebuild, done.

## Quickstart

```bash
nvm use            # Node 20+
npm install
npm run dev        # website on :5173 + forms server on :3000 (Vite forwards /api to it)
npm run dev:web    # website only → http://localhost:5173
npm run dev:server # forms server only → :3000 (prints each lead to the console unless LEADS_WEBHOOK_URL is set)
npm run build      # website + prerendered HTML, sitemap.xml, robots.txt → then the server bundle
npm start          # serves the built site and /api/* on :3000 (run npm run build first)
npm test           # forms server tests
npm run test:e2e   # Playwright + axe against the built site (npm run build first; npx playwright install chromium once)
npm run lint       # type-checks + ESLint (incl. jsx-a11y & react-hooks) + translation check
npm run format     # Prettier (config: .prettierrc; docs/ and brand/ are ignored)
```

Configuration is in `.env.example` (copy what you need to `apps/web/.env`; never commit it). The website needs **no secrets**.
In production, set `LEADS_WEBHOOK_URL`, or the contact and early-access forms report an error on purpose.

### Deploying the website

`render.yaml` describes one Render web service: build `npm ci && npm run build`, start `npm start`, health check `/api/health`.
Set `LEADS_WEBHOOK_URL` (and `VITE_SITE_URL` once the domain is known) in the Render dashboard. The app is deployed from its own repo.

### End-to-end and accessibility tests

`npm run test:e2e` (after `npm run build`) starts the real server and runs `apps/web/e2e/` in Chromium on a desktop and a 360 px phone profile:
all routes, navigation, forms (through `/api/leads` into a stub webhook), keyboard, axe-core on every route and state, layout at 320–1280 px,
a throttled low-end profile, and an automated claims check. Results and what is **not** covered: `docs/qa-report.md`.
Bangla is left out of production builds, so check it with `VITE_BN_PREVIEW=true npm run build && npm run test:e2e`.
The suite uses ports 3100 and 3199 (`E2E_PORT`, `E2E_WEBHOOK_PORT` change them).

### CI

`.github/workflows/ci.yml` runs on every pull request (and pushes to `main`) with Node 20: `npm ci` → `npm run lint` → `npm test` → `npm run build` → `npm run test:e2e` (a failing run uploads the Playwright report).
PRs use `.github/pull_request_template.md`, which embeds the Definition of done from `AGENTS.md`.

## How to work (patch by patch)

1. `git init && git add -A && git commit -m "chore: starter"`
2. Open `docs/patches/README.md` → pick the next `todo` patch in `docs/patches/STATUS.md` (start with **PATCH-00**).
3. Create the branch named in the patch, then give your AI agent the **“Agent prompt”** at the bottom of that patch file.
4. Review the diff against the patch’s **Acceptance criteria**, merge, mark it `done` in `STATUS.md`, next patch.

Patches are ordered so that every merge leaves the site working. Don't skip ahead: later patches assume earlier ones.

## Status

- ✅ Website pages, English and Bangla (Bangla stays out of builds until reviewed), SEO, prerendering, forms: see `docs/patches/STATUS.md`.
- ✅ PATCH-16: this repo is the website only; the app is linked, not bundled.
- ⚠️ The app's launch blockers (fake SOS number, demo doctors, claim wording…) were fixed in PATCH-06 on a copy of the app that no longer lives here.
  Make sure those fixes are merged into the app repo **before** the website promotes the app.
