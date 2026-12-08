// আইনি পেজের লেবেল। The legal texts are translations of DRAFTS: counsel reviews both languages (decision D12).
// Square brackets mean "placeholder", exactly as in content/en/legal.
import type { Dictionary } from '../../types';

export const legal: Dictionary['legal'] = {
  labels: {
    banner: 'খসড়া — আইনজীবীর পর্যালোচনা প্রয়োজন',
    bannerText: 'এই লেখা চূড়ান্ত নয় এবং কোনো আইনজীবী এখনো দেখেননি।',
    placeholders: (_count: number, shown: string) => `এই পেজে চিহ্নিত ${shown}টি তথ্য এখনো পূরণ করা বাকি।`,
    version: 'সংস্করণ',
    updated: 'সর্বশেষ হালনাগাদ',
    summary: 'সহজ কথায়',
    contents: 'সূচিপত্র',
    history: 'সংস্করণের ইতিহাস',
  },
};
