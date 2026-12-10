// Names, consent and links come from the English file, so a person is never listed in one language only by mistake.
// Only the role is translated. Names stay as the people write them.
import { team as english } from '../en/team';
import type { Dictionary } from '../types';

const roles: Record<string, string> = {
  'Co-Founder & Chief Executive Officer': 'সহ-প্রতিষ্ঠাতা ও প্রধান নির্বাহী কর্মকর্তা',
  'Co-Founder & Chief Technology Officer': 'সহ-প্রতিষ্ঠাতা ও প্রধান প্রযুক্তি কর্মকর্তা',
  'Co-Founder & Lead Hardware Engineer': 'সহ-প্রতিষ্ঠাতা ও লিড হার্ডওয়্যার ইঞ্জিনিয়ার',
};

// A bio is not copied across: it needs its own translation first.
export const team: Dictionary['team'] = english.map(({ bio: _bio, role, ...member }) => ({
  ...member,
  role: roles[role] ?? role,
}));
