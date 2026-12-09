# Maa42 Website (monorepo starter)

Marketing website for **Maa42** (“AI-assisted care for the moments mothers need it most.”) **plus the MedSophia Maa42 app**, in one repo and one deployable site.

```
maa42-website/
├─ apps/
│  ├─ web/          ← NEW marketing site (Vite + React 19 + TS + Tailwind v4). Served at  /
│  └─ medsophia/    ← EXISTING app (frontend + Express/Groq server), imported from GitHub. Served at  /app
├─ brand/           ← official logo (traced to SVG), PNG exports, brand notes
├─ docs/
│  ├─ 01-blueprint.md          what the site contains (pages, copy, features, SEO, legal)
│  ├─ 02-design-direction.md   the Xenon-inspired look, section by section
│  ├─ 03-architecture.md       how web + app fit together, routing, PWA, deploy
│  ├─ 04-content-and-claims.md what we may / may not say (health product!)
│  ├─ 05-decisions.md          open decisions D1–D12 + current assumptions
│  ├─ reference/               the Xenon template + cropped sections
│  └─ patches/                 ← THE BUILD PLAN: 16 patches an AI agent (or you) executes one by one
├─ AGENTS.md        rules every coding agent must follow (CLAUDE.md points here)
└─ package.json     npm workspaces
```

## Quickstart

```bash
nvm use            # Node 20+
npm install        # installs both apps
npm run dev        # starts BOTH: marketing site (:5173) + MedSophia app/server (:3000)
npm run dev:web    # marketing site only → http://localhost:5173
npm run dev:app    # MedSophia app only  → http://localhost:3000   (needs apps/medsophia/.env — see .env.example there)
npm run build      # builds web (+ prerendered HTML, sitemap.xml, robots.txt) → app → server bundle (one runnable output)
npm start          # serves everything on :3000 (run npm run build first): / marketing · /app/ product · /api/* backend
npm run lint       # type-checks both + ESLint (incl. jsx-a11y & react-hooks rules) for apps/web
npm run format     # Prettier (config: .prettierrc; apps/medsophia and docs/ are ignored)
```

### Dev proxy

While developing, the web dev server (`:5173`) forwards `/app/*` and `/api/*` to the MedSophia server on `http://localhost:3000`
(configured in `apps/web/vite.config.ts`). So with `npm run dev` running, `http://localhost:5173/app/` and
`http://localhost:5173/api/health` work from the marketing site's origin, with no env vars and no CORS. This mirrors the
production layout (one domain; see `docs/03-architecture.md`). The proxy is dev-only. If the app server isn't running, those
paths return a proxy error — start it with `npm run dev:app` (or just use `npm run dev`).

### CI

`.github/workflows/ci.yml` runs on every pull request (and pushes to `main`) with Node 20: `npm ci` → `npm run lint` → `npm run build`.
PRs use `.github/pull_request_template.md`, which embeds the Definition of done from `AGENTS.md`.

> The app needs `GROQ_API_KEY` (Sophia) and Firebase config to be fully functional. The marketing site needs no secrets.

## How to work (patch by patch)

1. `git init && git add -A && git commit -m "chore: starter"`
2. Open `docs/patches/README.md` → pick the next `todo` patch in `docs/patches/STATUS.md` (start with **PATCH-00**).
3. Create the branch named in the patch, then give your AI agent the **“Agent prompt”** at the bottom of that patch file.
4. Review the diff against the patch’s **Acceptance criteria**, merge, mark it `done` in `STATUS.md`, next patch.

Patches are ordered so that every merge leaves the site working. Don't skip ahead: later patches assume earlier ones.

## Status of this starter

- ✅ Both apps install, type-check and build.
- ✅ Marketing site scaffold: tokens, fonts, routing for all 14 sitemap routes (as “Not built yet” stubs), minimal header/footer, a placeholder hero that proves the direction.
- ✅ Official logo traced to a clean SVG (`brand/logo-mark.svg`).
- ✅ The MedSophia app is mounted at `/app/` (PATCH-03). It has launch blockers (fake SOS number, demo data, claim wording…). They are fixed in **PATCH-06**. Do not publicly launch before it’s done.
