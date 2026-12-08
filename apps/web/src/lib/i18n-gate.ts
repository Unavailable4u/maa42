// The review gate for translations. Pure code with no imports, because vite.config.ts reads it at build time too.

export type SignOff = { name: string; date: string };

export type Review = {
  /** true until the file has been checked. A new or changed translation goes back to true. */
  needsReview: boolean;
  /** The file talks about health, symptoms or safety, so a clinician must sign as well (docs/04 §7). */
  health: boolean;
  nativeSpeaker: SignOff | null;
  clinician: SignOff | null;
};

const signed = (s: SignOff | null) => Boolean(s && s.name.trim() && /^\d{4}-\d{2}-\d{2}$/.test(s.date));

export function isReviewed(r: Review): boolean {
  return !r.needsReview && signed(r.nativeSpeaker) && (!r.health || signed(r.clinician));
}

/** The names of the files that still block publishing. */
export function pendingReviews(manifest: Record<string, Review>): string[] {
  return Object.keys(manifest).filter((key) => !isReviewed(manifest[key]));
}

export function allReviewed(manifest: Record<string, Review>): boolean {
  const entries = Object.values(manifest);
  return entries.length > 0 && entries.every(isReviewed);
}
