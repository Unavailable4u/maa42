// Compares the English and Bangla dictionaries. Part of `npm run lint`.
// TypeScript already reports a missing key. This catches what types cannot: a dropped list item, a changed link, id,
// number or form value, a lost [placeholder], a heading highlight that is not in its heading, untranslated sentences.
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({
  root,
  configFile: `${root}/vite.config.ts`,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

const problems = [];
const fail = (path, message) => problems.push(`${path}: ${message}`);

/** String fields that are not copy and must be identical in both languages. */
const SAME = new Set(['to', 'id', 'type', 'autoComplete', 'href', 'photo', 'linkedin', 'consentRef']);
// Names that are data only in one place: a form choice's value and a legal history version.
const DATA_PATH = /(\.options\[\d+\]\.value|\.history\[\d+\]\.version)$/;
const placeholders = (text) => (text.match(/\[[^\]]+\]/g) ?? []).length;

function compare(en, bn, path, key, parent) {
  if (typeof en !== typeof bn || Array.isArray(en) !== Array.isArray(bn) || (en === null) !== (bn === null)) {
    return fail(path, 'different kind of value');
  }
  if (Array.isArray(en)) {
    if (en.length !== bn.length) return fail(path, `English has ${en.length} items, Bangla has ${bn.length}`);
    return en.forEach((item, i) => compare(item, bn[i], `${path}[${i}]`, key, en));
  }
  if (en && typeof en === 'object') {
    const keys = Object.keys(en).sort().join();
    if (keys !== Object.keys(bn).sort().join()) fail(path, `different keys (English: ${keys})`);
    return Object.keys(en).forEach((k) => k in bn && compare(en[k], bn[k], `${path}.${k}`, k, en));
  }
  if (typeof en === 'number' || typeof en === 'boolean') {
    if (en !== bn) fail(path, `must be ${en}`);
    return;
  }
  if (typeof en !== 'string') return;

  // A form field's `name` is sent to the server. A screen or person `name` is copy.
  const fieldName = key === 'name' && parent && 'type' in parent && 'label' in parent;
  if (fieldName || SAME.has(key) || DATA_PATH.test(path)) {
    if (en !== bn) fail(path, `must stay "${en}"`);
    return;
  }
  if (en.trim() && !bn.trim()) fail(path, 'empty in Bangla');
  if (placeholders(en) !== placeholders(bn)) fail(path, 'different number of [placeholders]');
  // Two or more English words left exactly as they were. Names of people, products and companies are allowed,
  // and so are names of the app's own screens and buttons (the app is in English: docs/translation-review.md).
  const names =
    /^(Maa42.*|Emon Chowdhury|Jannatul Ferdous|S\.M\. Shuaib Islam Sayad|Care Circle|Sync to Bot|Google \(Firebase.*|Google Fonts)$/;
  if (en === bn && /[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(en) && !names.test(en) && key !== 'source') {
    fail(path, `not translated: "${en}"`);
  }
}

try {
  const [{ dictionary: en }, { dictionary: bn }, { bnReview }, { pendingReviews }] = await Promise.all(
    ['/src/content/en/index.ts', '/src/content/bn/index.ts', '/src/content/bn/review.ts', '/src/lib/i18n-gate.ts'].map(
      (file) => server.ssrLoadModule(file),
    ),
  );

  compare(en, bn, 'dictionary', '', null);

  for (const [name, heading, word] of [
    ['sections.features', 'title', 'bold'],
    ['sections.bento', 'title', 'bold'],
    ['site.notFound', 'title', 'boldWord'],
  ]) {
    const block = name.split('.').reduce((node, k) => node[k], bn);
    if (!block[heading].includes(block[word])) fail(`bn.${name}.${word}`, 'is not part of the heading');
  }

  if (problems.length) {
    console.error(`i18n check failed:\n  ${problems.join('\n  ')}`);
    process.exitCode = 1;
  } else {
    const pending = pendingReviews(bnReview);
    console.log(`i18n check passed. Bangla sections waiting for review: ${pending.length}.`);
  }
} finally {
  await server.close();
}
