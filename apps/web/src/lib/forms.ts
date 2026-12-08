// Client side of the website forms: field types, validation, sending and the analytics hook.
// The server (apps/medsophia/leads.ts) validates again and is the one that counts.

export type LeadType = 'waitlist' | 'partner' | 'general';

export type FieldSpec = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea' | 'select' | 'checkbox';
  optional?: boolean;
  maxLength?: number;
  autoComplete?: string;
  hint?: string;
  options?: { value: string; label: string }[];
};

export type Values = Record<string, string | boolean>;
export type ErrorKey = 'required' | 'select' | 'email' | 'tooLong' | 'consent';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns one error per invalid field, in the order the fields appear. */
export function validate(fields: FieldSpec[], values: Values): Record<string, ErrorKey> {
  const errors: Record<string, ErrorKey> = {};
  for (const field of fields) {
    if (field.type === 'checkbox') continue;
    const value = String(values[field.name] ?? '').trim();
    if (!value) {
      if (!field.optional) errors[field.name] = field.type === 'select' ? 'select' : 'required';
    } else if (field.type === 'email' && !EMAIL.test(value)) {
      errors[field.name] = 'email';
    } else if (field.maxLength && value.length > field.maxLength) {
      errors[field.name] = 'tooLong';
    }
  }
  if (values.consent !== true) errors.consent = 'consent';
  return errors;
}

export type SendResult = 'ok' | 'rateLimited' | 'failed';

export async function sendLead(type: LeadType, values: Values): Promise<SendResult> {
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, type }),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.status === 429) return 'rateLimited';
    // Require the server's own "ok": a host without the API could answer 200 with a web page.
    const data: unknown = await res.json();
    return res.ok && (data as { ok?: unknown } | null)?.ok === true ? 'ok' : 'failed';
  } catch {
    return 'failed';
  }
}

const EVENTS: Record<LeadType, string> = {
  waitlist: 'form_waitlist_submit',
  partner: 'form_partner_submit',
  general: 'form_contact_submit',
};

/**
 * Analytics hook (docs/01 §4.3). Announces that a form was sent, with the event name only: never add form values.
 * Nothing listens yet; PATCH-13 connects an analytics tool with `window.addEventListener('maa42:analytics', …)`.
 */
export function trackFormSubmit(type: LeadType): void {
  window.dispatchEvent(new CustomEvent('maa42:analytics', { detail: { name: EVENTS[type] } }));
}
