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
| D9 | Team shown | **Owner-supplied list (PATCH-17, 2026-12-10):** Emon Chowdhury — Co-Founder & Chief Executive Officer; Jannatul Ferdous — Co-Founder & Chief Technology Officer; S.M. Shuaib Islam Sayad — Co-Founder & Lead Hardware Engineer. Replaces the LinkedIn-based list (Rafia Antara, Arib Labib removed from the page). Photos/bios still need `consentRef` + `verifiedOn`; people without a photo show a blank placeholder (Jannatul for now). | decided (owner, PATCH-17); Shuaib consented himself, Emon's and Jannatul's own consent still to be recorded |
| D10 | Public contact | Email **mdemonchawdhury72@gmail.com** (`config.email`), shown in footer, contact page, Safety "report a concern" and the Organization schema. Form + LinkedIn stay. | decided (owner, PATCH-17) |
| D11 | Traction / awards | **None shown.** Gated `recognition` content stays empty. | assumed |
| D12 | Regulatory position | **Wellness / information app, not a medical device.** Needs counsel review before launch. | open |

When an owner answers, update this table and the relevant `content/*` file only (both languages; see docs/translation-review.md).
