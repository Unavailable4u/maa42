// POST /api/leads (PATCH-10, docs/03-architecture.md §6): validate, honeypot, size limit, per-IP rate limit, then hand
// the lead to a LeadStore. Only the fields listed here are ever stored. No health data fields.
// The website mirrors these rules in apps/web/src/content/contact.ts. Change both together.
import express from 'express';

export type LeadType = 'waitlist' | 'partner' | 'general';

export interface Lead {
  type: LeadType;
  receivedAt: string;
  consent: { given: true; version: string };
  fields: Record<string, string | boolean>;
}

export interface LeadStore {
  save(lead: Lead): Promise<void>;
}

// Bump when the consent sentence on the website changes (content/contact.ts).
export const CONSENT_VERSION = '2026-12-08';

type Rule =
  | { kind: 'text'; max: number; optional?: boolean; multiline?: boolean }
  | { kind: 'email' }
  | { kind: 'choice'; options: readonly string[] }
  | { kind: 'flag' };

const name: Rule = { kind: 'text', max: 100 };
const email: Rule = { kind: 'email' };
const message: Rule = { kind: 'text', max: 2000, multiline: true };

const SCHEMAS: Record<LeadType, Record<string, Rule>> = {
  waitlist: {
    name: { kind: 'text', max: 100, optional: true },
    email,
    role: { kind: 'choice', options: ['expecting', 'new_mother', 'partner', 'family'] },
    country: { kind: 'text', max: 60 },
    language: { kind: 'choice', options: ['en', 'bn', 'other'] },
    maternibot: { kind: 'flag' },
  },
  partner: {
    name,
    organisation: { kind: 'text', max: 150 },
    role: { kind: 'text', max: 100 },
    email,
    message,
  },
  general: {
    name,
    email,
    topic: { kind: 'choice', options: ['general', 'press', 'safety'] },
    message,
  },
};

export const HONEYPOT_FIELD = 'leave_blank';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Control characters. Tab and newline survive only in multi-line fields.
// Matching control characters is the whole point of this pattern, so the lint rule against it does not apply.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B-\u001F\u007F]/g;

export type Parsed = { status: 'ok'; lead: Lead } | { status: 'spam' } | { status: 'invalid'; fields: string[] };

export function parseLead(body: unknown, now = new Date()): Parsed {
  const input = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (input[HONEYPOT_FIELD]) return { status: 'spam' };

  const type = input.type;
  if (type !== 'waitlist' && type !== 'partner' && type !== 'general') {
    return { status: 'invalid', fields: ['type'] };
  }

  const fields: Record<string, string | boolean> = {};
  const invalid: string[] = [];

  for (const [key, rule] of Object.entries(SCHEMAS[type])) {
    const raw = input[key];
    if (rule.kind === 'flag') {
      fields[key] = raw === true;
      continue;
    }
    if (raw !== undefined && typeof raw !== 'string') {
      invalid.push(key);
      continue;
    }
    let value = (typeof raw === 'string' ? raw : '').replace(CONTROL, '');
    if (!(rule.kind === 'text' && rule.multiline)) value = value.replace(/[\t\n]+/g, ' ');
    value = value.trim();

    if (!value) {
      if (!(rule.kind === 'text' && rule.optional)) invalid.push(key);
      continue;
    }
    const ok =
      rule.kind === 'email'
        ? value.length <= 254 && EMAIL.test(value)
        : rule.kind === 'choice'
          ? rule.options.includes(value)
          : value.length <= rule.max;
    if (ok) fields[key] = value;
    else invalid.push(key);
  }

  if (input.consent !== true) invalid.push('consent');
  if (invalid.length) return { status: 'invalid', fields: invalid };

  return {
    status: 'ok',
    lead: { type, receivedAt: now.toISOString(), consent: { given: true, version: CONSENT_VERSION }, fields },
  };
}

// In-memory sliding window. Counts reset on restart and are not shared between server instances.
export function createRateLimiter({ limit = 5, windowMs = 10 * 60_000, maxKeys = 10_000, now = Date.now } = {}) {
  const hits = new Map<string, number[]>();
  return function allow(key: string): boolean {
    const time = now();
    const recent = (hits.get(key) ?? []).filter((t) => time - t < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(time);
    hits.delete(key); // re-insert, so the Map stays ordered from least to most recently seen
    hits.set(key, recent);
    if (hits.size > maxKeys) hits.delete(hits.keys().next().value as string);
    return allowed;
  };
}

export function webhookStore(url: string, timeoutMs = 8000): LeadStore {
  return {
    async save(lead) {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) throw new Error(`webhook answered ${res.status}`);
    },
  };
}

// Development only: prints the payload so it can be checked by eye.
export const consoleStore: LeadStore = {
  async save(lead) {
    console.log('[leads] dev store:', JSON.stringify(lead));
  },
};

// null = nowhere to put leads. Production never falls back to the console: the message would be lost and personal
// details would land in server logs, so the endpoint says it failed instead.
export function createLeadStore(env: NodeJS.ProcessEnv): LeadStore | null {
  const url = env.LEADS_WEBHOOK_URL?.trim();
  if (url) return webhookStore(url);
  return env.NODE_ENV === 'production' ? null : consoleStore;
}

const GENERIC = 'We could not send this. Please try again later.';

export function leadsRouter(store: LeadStore | null, allow = createRateLimiter()): express.Router {
  const router = express.Router();

  router.post(
    '/',
    (req, res, next) => {
      res.set('Cache-Control', 'no-store');
      // Counted before parsing, so rejected requests use up the allowance too.
      if (!allow(req.ip ?? 'unknown')) return void res.status(429).json({ error: GENERIC });
      // JSON only: another website cannot send this from a visitor's browser without a CORS preflight.
      if (!req.is('application/json')) return void res.status(415).json({ error: GENERIC });
      next();
    },
    express.json({ limit: '16kb' }),
    async (req, res) => {
      const parsed = parseLead(req.body);
      // Bots that fill the hidden field get the same answer as everyone else, and nothing is stored.
      if (parsed.status === 'spam') return void res.json({ ok: true });
      if (parsed.status === 'invalid') return void res.status(400).json({ error: GENERIC });
      if (!store) return void res.status(503).json({ error: GENERIC });
      try {
        await store.save(parsed.lead);
        res.json({ ok: true });
      } catch (err) {
        // Never log the lead or the webhook URL (it may carry a token).
        console.error('[leads] store failed:', err instanceof Error ? err.name : 'unknown error');
        res.status(502).json({ error: GENERIC });
      }
    },
  );

  // Bad JSON or an oversized body. Generic answer, and the body is not logged.
  router.use((err: { status?: number }, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    res.status(err?.status === 413 ? 413 : 400).json({ error: GENERIC });
  });

  return router;
}
