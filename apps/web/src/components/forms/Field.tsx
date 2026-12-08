import { CircleAlert } from 'lucide-react';
import { cx } from '@/components/ui/cx';
import type { FieldSpec } from '@/lib/forms';
import { useContent } from '@/lib/i18n';

// scroll-mb keeps a focused control clear of the fixed bottom bar on small screens.
const control =
  'mt-1 block min-h-12 w-full scroll-mb-28 rounded-2xl border bg-white px-4 py-3 text-ink-900 aria-invalid:border-2 aria-invalid:border-triage-high-accent';

export function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-sm font-semibold text-triage-high-text">
      <CircleAlert aria-hidden size={18} className="mt-0.5 shrink-0" />
      {children}
    </p>
  );
}

export function CheckField({
  id,
  name,
  label,
  checked,
  required,
  error,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  required?: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 size-5 shrink-0 scroll-mb-28 accent-teal-600"
        />
        <span>{label}</span>
      </label>
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

type Props = {
  id: string;
  field: FieldSpec;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export function Field({ id, field, value, error, onChange }: Props) {
  const { contact } = useContent();
  const describedBy = cx(field.hint && `${id}-hint`, error && `${id}-error`) || undefined;
  const shared = {
    id,
    name: field.name,
    value,
    required: !field.optional,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: cx(control, !error && 'border-ink-600'),
  };

  return (
    <div>
      <label htmlFor={id} className="font-semibold text-teal-900">
        {field.label}
        {field.optional && <span className="font-normal text-ink-600"> {contact.common.optional}</span>}
      </label>
      {field.type === 'select' ? (
        <select {...shared} onChange={(e) => onChange(e.target.value)}>
          <option value="">{contact.common.choose}</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...shared} rows={5} maxLength={field.maxLength} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...shared}
          type={field.type}
          maxLength={field.maxLength}
          autoComplete={field.autoComplete}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {field.hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-600">
          {field.hint}
        </p>
      )}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}
