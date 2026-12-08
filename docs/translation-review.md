# Bangla translation review (PATCH-12)

The Bangla copy in `apps/web/src/content/bn/` is a **machine-written draft**. Nobody has reviewed it. A production build leaves it out until every section is signed off.

## Who has to read what
- **Every section:** a native Bangla speaker.
- **Sections with `health: true`:** a clinician as well (docs/04 §7).
- **`privacy`, `terms`, `disclaimer` and the consent sentence in `contact`:** counsel too (D12). The build gate does **not** check this, so confirm it before you sign these off.

## How to read it
- Locally: `npm run dev:web`, then open `http://localhost:5173/bn`.
- To share with reviewers: `VITE_BN_PREVIEW=true npm run build:web`, then host `apps/web/dist` somewhere private. Pages show a "draft translation" label and are `noindex`, but anyone with the address can read them. **Never publish this build.** Do not set `VITE_BN_PREVIEW` on the production host.
- Compare each file with the English file of the same name in `content/en/`.

## What to check
- Meaning matches the English: nothing added, dropped or made stronger (docs/04 rules apply in Bangla too).
- Safety and emergency sentences are plain and cannot be misread.
- The words suit mothers and families in Bangladesh, not only formal written Bangla.
- Brand names stay in Latin letters. App button names stay in English, because the app is in English.
- Sentences the draft **added** to the English. Keep, change or remove them:
  - the app is in English (home badge; Product, Sophia, Recovery Tracker and Care Circle pages; Sophia search description)
  - the urgent-word check does not catch Bangla or Banglish (`safety.ts`)
  - the team quote is translated from English (`about.ts`)
  - example screens are labelled as translated examples

## How to sign off
In `apps/web/src/content/bn/review.ts`, replace `draft(...)` for that section:

```ts
sophia: {
  needsReview: false,
  health: true,
  nativeSpeaker: { name: 'Full name', date: 'YYYY-MM-DD' },
  clinician: { name: 'Full name', date: 'YYYY-MM-DD' },
},
```

Only add a name with that person's permission. The file is in the repository.

Bangla goes live with the next production build after the **last** section is signed off: `/bn`, the language switcher and the `hreflang` tags appear together. The build log lists what is still waiting.

## When text changes later
Change both languages in the same commit and set that section back to `draft(...)`.

**Nothing detects a stale translation.** `npm run lint` only checks that the two languages have the same structure, links, numbers and placeholders. If the English meaning changes and the Bangla stays, the build still passes.
