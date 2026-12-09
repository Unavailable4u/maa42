import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { PillButton } from '@/components/ui/PillButton';
import type { LeadFormContent } from '@/content/en/contact';
import { useI18n } from '@/lib/i18n';
import { sendLead, trackFormSubmit, validate, type ErrorKey, type Values } from '@/lib/forms';
import { ContactLinks } from './ContactLinks';
import { CheckField, ErrorText, Field } from './Field';

// Must match HONEYPOT_FIELD in apps/web/server/leads.ts. Not a name browsers would autofill.
const HONEYPOT = 'leave_blank';

export function LeadForm({ form }: { form: LeadFormContent }) {
  const uid = useId();
  const navigate = useNavigate();
  const { content, path } = useI18n();
  const { contact } = content;
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, ErrorKey>>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<'rateLimited' | 'failed' | null>(null);
  const busy = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const set = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const message = (name: string) => (errors[name] ? contact.errors[errors[name]] : undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const formElement = event.currentTarget;
    const found = validate(form.fields, values);
    // Render the messages first, so the focused field is already described by its error.
    flushSync(() => {
      setErrors(found);
      setFailure(null);
    });
    const first = Object.keys(found)[0];
    if (first) {
      formElement.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    busy.current = true;
    setSending(true);
    const honeypot = new FormData(formElement).get(HONEYPOT);
    const result = await sendLead(form.type, { ...values, [HONEYPOT]: String(honeypot ?? '') });
    busy.current = false;
    if (result === 'ok') trackFormSubmit(form.type);
    // The visitor may have left the page while we were waiting: do not pull them back.
    if (!mounted.current) return;
    setSending(false);
    // The form type travels in history state, never in the URL.
    if (result === 'ok') navigate('/thank-you', { state: { type: form.type } });
    else setFailure(result);
  }

  return (
    <Card tone="ivory">
      <h2 id={`${uid}-title`} className="text-2xl font-bold text-teal-900">
        {form.title}
      </h2>
      <p className="mt-2 text-ink-600">{form.intro}</p>
      <p className="mt-4 font-semibold text-coral-700">{contact.common.noMedical}</p>

      <form noValidate onSubmit={onSubmit} aria-labelledby={`${uid}-title`} className="mt-6 space-y-5">
        {form.fields.map((field) =>
          field.type === 'checkbox' ? (
            <CheckField
              key={field.name}
              id={`${uid}-${field.name}`}
              name={field.name}
              label={field.label}
              checked={values[field.name] === true}
              onChange={(v) => set(field.name, v)}
            />
          ) : (
            <Field
              key={field.name}
              id={`${uid}-${field.name}`}
              field={field}
              value={String(values[field.name] ?? '')}
              error={message(field.name)}
              onChange={(v) => set(field.name, v)}
            />
          ),
        )}

        {/* Honeypot: off screen and out of the tab order and accessibility tree. Only bots fill it. */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor={`${uid}-${HONEYPOT}`}>{contact.common.honeypot}</label>
          <input id={`${uid}-${HONEYPOT}`} name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <CheckField
          id={`${uid}-consent`}
          name="consent"
          label={contact.common.consent}
          checked={values.consent === true}
          required
          error={message('consent')}
          onChange={(v) => set('consent', v)}
        />
        {/* A new tab, so reading the policy does not lose what has been typed. Outside the label on purpose. */}
        <a
          href={path(contact.common.privacyLink.to)}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-teal-600 underline underline-offset-4"
        >
          {contact.common.privacyLink.label}
        </a>

        <div role="alert">
          {Object.keys(errors).length > 0 && <ErrorText id={`${uid}-summary`}>{contact.errors.summary}</ErrorText>}
          {failure && (
            <>
              <ErrorText id={`${uid}-failure`}>{contact.errors[failure]}</ErrorText>
              <p className="mt-2 text-sm">{contact.errors.otherWay}</p>
              <ContactLinks />
            </>
          )}
        </div>

        {/* aria-disabled, not disabled: the button keeps focus while sending. */}
        <PillButton type="submit" aria-disabled={sending} className="scroll-mb-28">
          {sending ? contact.common.sending : form.submit}
        </PillButton>
      </form>
    </Card>
  );
}
