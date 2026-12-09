# Open decisions (D1–D12) and what we assume until answered
Agents: build to the **assumption** column, keep the choice behind config/content so it is cheap to change, and never invent an answer.

| # | Decision | Assumption used now | Status |
|---|---|---|---|
| D1 | App public or invite-only? | **Public beta with early access.** Primary CTA “Open the app · Beta”; secondary “Get early access”. | assumed |
| D2 | App URL | **Its own address** (now https://medsophia-maa42.onrender.com/). The website only links to it, through `VITE_APP_URL`. | decided (owner, PATCH-16; replaces "same domain `/app`") |
| D3 | MaterniBot = device? | Treat as **prototype / waitlist**; no price, no hardware specs. Copy variant switch in `content/en/maternibot.ts` (and `content/bn/maternibot.ts`). | assumed |
| D4 | Clinical partner / reviewer | **None claimed.** No doctor names, no “reviewed by”. Safety lists marked “pending clinician review”. | assumed |
| D5 | Market | **Bangladesh first.** Emergency wording generic until local numbers confirmed. | assumed |
| D6 | Languages | English at launch; **i18n-ready**; Bangla in PATCH-12. | assumed |
| D7 | Name the LLM vendor? | Do not name it on marketing pages; list processors in Privacy. | assumed |
| D8 | Pricing | **Free during beta**; no pricing page. | assumed |
| D9 | Team shown | Names/roles from LinkedIn only (Emon Chowdhury — Co-Founder & CEO; Rafia Antara — Co-Founder; Arib Labib — Engineering), **photos/bios gated until consent**. | assumed |
| D10 | Public contact | Email **empty**; contact via form + LinkedIn until provided. | open |
| D11 | Traction / awards | **None shown.** Gated `recognition` content stays empty. | assumed |
| D12 | Regulatory position | **Wellness / information app, not a medical device.** Needs counsel review before launch. | open |

When an owner answers, update this table and the relevant `content/*` file only (both languages; see docs/translation-review.md).
