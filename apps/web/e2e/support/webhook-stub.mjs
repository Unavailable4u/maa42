// A tiny stand-in for the lead webhook (LEADS_WEBHOOK_URL), used only by the e2e run (playwright.config.ts).
//   POST /lead   → keeps the lead the server forwarded
//   GET  /leads  → everything received so far, so a test can check exactly what was stored
import http from 'node:http';

const port = Number(process.env.WEBHOOK_PORT);
const leads = [];

http
  .createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    if (req.method === 'GET' && req.url === '/health') return send(200, { ok: true });
    if (req.method === 'GET' && req.url === '/leads') return send(200, leads);
    if (req.method === 'POST' && req.url === '/lead') {
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', () => {
        try {
          leads.push(JSON.parse(body));
          send(200, { ok: true });
        } catch {
          send(400, { ok: false });
        }
      });
      return;
    }
    send(404, { ok: false });
  })
  .listen(port, '127.0.0.1');
