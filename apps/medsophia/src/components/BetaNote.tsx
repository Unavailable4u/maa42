/** Beta label, limits of the app, and the feedback / deletion link (hidden until configured). */
export function BetaNote() {
  const url = (import.meta.env.VITE_FEEDBACK_URL ?? '').trim();
  const link = 'inline-flex min-h-11 items-center underline font-semibold';
  return (
    <aside className="mb-4 rounded-2xl border border-surface-container bg-surface-container-low p-3 text-xs text-on-surface">
      <p>
        <strong>Beta.</strong> Supportive information, not a diagnosis. Not an emergency service. In danger, call your
        local emergency number or go to the nearest hospital now.
      </p>
      {url && (
        <p className="flex gap-4">
          <a className={link} href={url} target="_blank" rel="noopener noreferrer">Send feedback</a>
          <a className={link} href={url} target="_blank" rel="noopener noreferrer">Request data deletion</a>
        </p>
      )}
    </aside>
  );
}
