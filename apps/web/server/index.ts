// The website's own small server (PATCH-16). It does two things:
//   POST /api/leads  → the contact / early-access forms (see leads.ts)
//   everything else  → the prerendered marketing site in apps/web/dist (production only)
// The MedSophia app is NOT served from here. It lives in its own repo and its own deploy; the website only links to it
// (config.appUrl, set with VITE_APP_URL).
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createLeadStore, leadsRouter } from './leads';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Behind a reverse proxy (Render, nginx…), set TRUST_PROXY_HOPS so the rate limit sees each visitor's IP, not the proxy's.
const proxyHops = Number(process.env.TRUST_PROXY_HOPS);
if (Number.isInteger(proxyHops) && proxyHops > 0) app.set('trust proxy', proxyHops);

const leadStore = createLeadStore(process.env);
if (!leadStore) console.warn('WARNING: LEADS_WEBHOOK_URL is not set. The website forms will report an error.');
app.use('/api/leads', leadsRouter(leadStore));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Maa42 website' });
});

// Unknown /api routes answer with JSON, never with an HTML page.
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Vite content-hashes everything in assets/, so it can be cached forever. HTML, robots.txt and sitemap.xml must
// revalidate so a new deploy is picked up.
function cacheHeaders(dist: string) {
  return (res: express.Response, filePath: string) => {
    const hashed = path.relative(dist, filePath).split(path.sep)[0] === 'assets';
    res.setHeader('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : 'no-cache');
  };
}

// Serves the prerendered site (scripts/prerender.mjs): every page is its own file,
// /safety → dist/safety/index.html, /bn/safety → dist/bn/safety/index.html. The browser then hydrates the page.
// An address with no page gets the prerendered 404 page with a real 404 status (not the home page with a 200).
function servePrerendered(dist: string): express.Router {
  const router = express.Router();
  router.use(
    express.static(dist, {
      index: false,
      redirect: false, // "/safety" must not be sent to "/safety/"
      setHeaders: cacheHeaders(dist),
    }),
  );
  router.get('*', (req, res) => {
    // A missing *file* (it has an extension, e.g. a stale hashed asset after a deploy) is a real 404.
    if (path.extname(req.path)) {
      return res.status(404).type('text/plain').send('Not found');
    }
    // One address per page: "/safety/" → "/safety" (the canonical URL has no trailing slash).
    if (req.path.length > 1 && req.path.endsWith('/')) {
      return res.redirect(301, req.path.replace(/\/+$/, '') + req.url.slice(req.path.length));
    }
    res.setHeader('Cache-Control', 'no-cache');

    let pagePath: string;
    try {
      pagePath = decodeURIComponent(req.path);
    } catch {
      pagePath = '\0'; // malformed escape: no such page
    }
    const page = path.join(dist, pagePath, 'index.html');
    if (page.startsWith(dist + path.sep) && fs.existsSync(page)) {
      return res.sendFile(page);
    }

    // Bangla has its own 404 page when Bangla is in the build; otherwise "/bn/…" is an unknown English address.
    const bangla = fs.existsSync(path.join(dist, 'bn', '404.html')) && /^\/bn(\/|$)/.test(req.path);
    const notFound = path.join(dist, bangla ? 'bn' : '', '404.html');
    if (fs.existsSync(notFound)) return res.status(404).sendFile(notFound);
    res.status(404).type('text/plain').send('Not found');
  });
  return router;
}

if (process.env.NODE_ENV === 'production') {
  // This file is bundled to apps/web/dist-server/server.cjs (npm run build), outside dist/, so the bundle and its
  // source map are never served.
  const webDist = path.resolve(__dirname, '..', 'dist');
  if (!fs.existsSync(path.join(webDist, 'index.html'))) {
    console.warn(`WARNING: website build not found at ${webDist}. Run "npm run build" from the repo root.`);
  }
  app.use(servePrerendered(webDist));
}
// In development Vite serves the pages (npm run dev:web) and proxies /api here (see vite.config.ts).

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Maa42 website server running on port ${PORT}`);
});
