// The shape of one language's copy. English is the source: Bangla must provide exactly the same shape, so a missing
// string is a type error. scripts/check-i18n.mjs also compares the two (links, ids, numbers, list lengths).
import type { dictionary } from './en';

export type Dictionary = typeof dictionary;
