# How the patch workflow works

A **patch** is one self-contained piece of work (a page, a system, a fix) small enough for an AI coding agent to finish and for you to review in one sitting. Each patch file contains: goal, what to read, allowed scope, out-of-scope, numbered steps, acceptance criteria, verify commands and a **copy-paste agent prompt**.

## Run a patch (10 minutes of your time)
1. Check `STATUS.md` → take the next `todo` whose dependencies are `done`.
2. `git checkout -b patch/NN-slug` (name is in the patch file).
3. Open your agent (Claude Code, Cursor, Codex…) at the repo root and paste the **Agent prompt** from the bottom of the patch file.
4. When it finishes: run `npm run lint && npm run build`, open `npm run dev:web` (and `dev:app` if the app was touched) and walk through the **Acceptance criteria**.
5. Ask for fixes in the same branch, merge, set the status to `done`.

## Rules of thumb
- **One patch per agent session.** Fresh context = fewer mistakes.
- If the agent asks an owner question (a ⚠️ / D-number), answer it in `docs/05-decisions.md` — don't let it guess.
- Reject any PR that adds fake testimonials, numbers, awards, doctors or claims (see `docs/04-content-and-claims.md`).
- Design review = compare with `docs/reference/` crops side by side, but remember: *inspired by, not copied from*.
- Want to design differently? Edit `docs/02-design-direction.md` **first**, then run patches 01/04/05 again — the agents follow that file.

## Patch map
| Phase | Patches | Result |
|---|---|---|
| Foundation | 00 bootstrap · 01 design system · 02 layout shell | Tooling, components, header/footer |
| The product (main focus) | 03 integrate app at `/app` (superseded by 16) · 06 app launch blockers | The app is honest and safe |
| Home | 04 hero · 05 sections | The Xenon-style home page |
| Pages | 07 product hub + Sophia · 08 tracker/care circle/MaterniBot · 09 safety/about/FAQ · 10 contact · 11 legal | Full sitemap |
| Quality | 12 Bangla · 13 SEO/prerender/analytics · 14 a11y & QA | Findable, fast, accessible |
| Ship | 15 deploy & launch · 16 website only, app in its own repo | Live |

## Writing a new patch
Copy any existing patch file, keep the same headings, add it to `STATUS.md`, and (if it builds a page) to `apps/web/src/routes.ts`.
