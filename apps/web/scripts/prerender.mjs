// Build-time prerender (PATCH-13). Runs after `vite build` (client) and `vite build --ssr` (server entry):
//   1. renders every page in every available language to static HTML, using the client's own dist/index.html as the template
//   2. writes sitemap.xml and robots.txt
//   3. removes the server bundle again
// Why a script and not vite-react-ssg: the site already has its own router set-up (language prefix as the router basename,
// per-language dictionaries, a translation review gate that decides at build time which languages exist). A ~200-line
// script on top of React's own `renderToPipeableStream` keeps all of that as it is, adds no dependency, and the Express server
// serves the files as plain static HTML. Pages are hydrated in the browser (src/main.tsx).
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { Writable } from 'node:stream';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderToPipeableStream } from 'react-dom/server';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

/** Render a React tree to a string, waiting for lazy pages (Suspense) to load. Any rendering error fails the build. */
function renderToHtml(tree) {
  return new Promise((resolve, reject) => {
    let html = '';
    let failure = null;
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString();
        done();
      },
    });
    sink.on('finish', () => (failure ? reject(failure) : resolve(html)));
    const stream = renderToPipeableStream(tree, {
      // Never split a page into streamed segments: React would put a large Suspense boundary in a hidden <div> at the end of
      // the HTML and swap it in with a script. The page must be in the HTML in reading order.
      progressiveChunkSize: Infinity,
      onAllReady() {
        stream.pipe(sink);
      },
      onShellError: reject,
      onError(error) {
        failure ??= error;
      },
    });
  });
}

/**
 * React 19 writes the tags a page asks for (<title>, <meta>, <link>) in front of the page markup. Move them into <head>.
 * Only these three kinds of tag can be at the very start of the output.
 */
function splitHead(html) {
  const tag = /<(?:link|meta)\b[^>]*\/?>|<title>[^<]*<\/title>/y;
  let end = 0;
  for (let match = tag.exec(html); match; match = tag.exec(html)) end = tag.lastIndex;
  return { head: html.slice(0, end), body: html.slice(end) };
}

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const attr = (tag, name) => new RegExp(`\\b${name}="([^"]*)"`, 'i').exec(tag)?.[1];
const unescape = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

// ── inputs ────────────────────────────────────────────────────────────────────────────────────────────────────────
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(path.join(dist, '.vite', 'manifest.json'), 'utf8'));
const assets = await readdir(path.join(dist, 'assets'));
const { targets, createTree, site } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

if (!template.includes('<div id="root"></div>'))
  throw new Error('dist/index.html has no empty <div id="root"></div> to render into.');

// Files the template already loads: they need no extra hint.
const alreadyLoaded = new Set([...template.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]));

/** The chunk of a source file plus the chunks it imports, as URLs. */
function chunkUrls(sourceKey, seen = new Set()) {
  const entry = manifest[sourceKey];
  if (!entry || seen.has(sourceKey)) return [];
  seen.add(sourceKey);
  return [`/${entry.file}`, ...(entry.imports ?? []).flatMap((key) => chunkUrls(key, seen))];
}

/** Hint the browser about what this page needs next, so it is requested together with the main bundle. */
function resourceHints(target) {
  const urls = new Set();
  const lazyKey = site.pageChunks[target.path];
  if (target.kind === 'page' && lazyKey) chunkUrls(lazyKey).forEach((u) => urls.add(u));
  if (target.locale === 'bn') chunkUrls('src/content/bn/index.ts').forEach((u) => urls.add(u));
  const hints = [...urls]
    .filter((u) => u.endsWith('.js') && !alreadyLoaded.has(u))
    .map((u) => `<link rel="modulepreload" crossorigin href="${u}">`);

  // The body font of the language (Latin variable font; Bangla gets its own file), so text is not painted in a fallback first.
  const fontFile = (prefix) => assets.find((f) => f.startsWith(prefix) && f.endsWith('.woff2'));
  const fonts = [fontFile('plus-jakarta-sans-latin-wght-normal-')];
  if (target.locale === 'bn') fonts.push(fontFile('hind-siliguri-bengali-400-normal-'));
  for (const font of fonts) {
    if (font) hints.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${font}">`);
  }
  return hints.join('');
}

// ── render ────────────────────────────────────────────────────────────────────────────────────────────────────────
const pages = [];
for (const target of targets()) {
  const { head, body } = splitHead(await renderToHtml(await createTree(target)));

  const problems = [];
  if ((head.match(/<title>/g) ?? []).length !== 1) problems.push('needs exactly one <title>');
  if (!/<meta name="description"/.test(head)) problems.push('has no meta description');
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push('needs exactly one <h1>');
  if (/<template id="B:|<div hidden id="S:|\$RC\(/.test(body))
    problems.push('was streamed in pieces (hidden segments)');
  if (problems.length) throw new Error(`Prerender ${target.url}: ${problems.join(', ')}.`);

  // The 404 page is shown at whatever URL was not found, so the browser renders it fresh instead of hydrating it. Its head
  // tags are marked, and src/main.tsx removes them just before it renders, so they are not doubled.
  const clientRendered = target.kind === 'not-found';
  const rootAttrs = clientRendered ? ' data-render="client"' : '';
  const headTags = clientRendered ? head.replace(/<(title|meta|link)\b/g, '<$1 data-prerendered') : head;
  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${target.locale}"`)
    .replace('</head>', `${headTags}${resourceHints(target)}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root"${rootAttrs}>${body}</div>`);

  const file = path.join(dist, target.file);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  pages.push({ target, head });
}

// Internal pages that are not prerendered (the design kit): the plain shell, never indexed. The browser renders it.
await mkdir(path.join(dist, '_design'), { recursive: true });
await writeFile(
  path.join(dist, '_design', 'index.html'),
  template
    .replace('</head>', '<title>Design kit</title><meta name="robots" content="noindex, nofollow"></head>')
    .replace('<div id="root"></div>', '<div id="root" data-render="client"></div>'),
);

// ── sitemap.xml and robots.txt ────────────────────────────────────────────────────────────────────────────────────
// Built from what was just rendered, so the sitemap can never disagree with the pages: a page is listed when it is a real
// page and does not say noindex; its URL and its language alternates are the ones in its own <head>.
const indexable = pages.filter(
  ({ target, head }) => target.kind === 'page' && !/<meta name="robots" content="[^"]*noindex/.test(head),
);
const urlsOf = (head) => ({
  canonical: unescape(attr(/<link rel="canonical"[^>]*>/.exec(head)?.[0] ?? '', 'href') ?? ''),
  alternates: [...head.matchAll(/<link rel="alternate"[^>]*>/g)].map((m) => ({
    lang: attr(m[0], 'hreflang'),
    href: unescape(attr(m[0], 'href') ?? ''),
  })),
});

const entries = indexable.map(({ target, head }) => {
  const { canonical, alternates } = urlsOf(head);
  if (!canonical) throw new Error(`Prerender ${target.url}: indexable page without a canonical URL.`);
  const links = alternates
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${escapeAttr(a.lang)}" href="${escapeAttr(a.href)}"/>`)
    .join('\n');
  return `  <url>\n    <loc>${escapeAttr(canonical)}</loc>${links ? `\n${links}` : ''}\n  </url>`;
});

await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
);

await writeFile(
  path.join(dist, 'robots.txt'),
  [
    '# Maa42 website. The API is not for search engines. (The app is a separate site with its own robots rules.)',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /_design',
    '',
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n'),
);

// ── clean up ──────────────────────────────────────────────────────────────────────────────────────────────────────
await rm(ssrDir, { recursive: true, force: true });
await rm(path.join(dist, '.vite'), { recursive: true, force: true });

console.log(
  `\n[prerender] ${pages.length} pages written (${site.locales.map((l) => l.code).join(', ')}), ${indexable.length} in sitemap.xml, robots.txt written.\n`,
);
