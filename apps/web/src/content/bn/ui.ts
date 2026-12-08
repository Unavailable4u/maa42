import type { Dictionary } from '../types';

export const ui: Dictionary['ui'] = {
  homeLink: 'Maa42 হোম পেজ',
  skipToContent: 'মূল অংশে যান',
  emergencyInfo: 'জরুরি তথ্য',
  newTab: '(নতুন ট্যাবে খুলবে)',
  mainNav: 'প্রধান মেনু',
  footerNav: 'নিচের মেনু',
  mobileNav: 'মোবাইল মেনু',
  menu: 'মেনু',
  openMenu: 'মেনু খুলুন',
  closeMenu: 'মেনু বন্ধ করুন',
  openApp: 'অ্যাপ খুলুন',
  language: 'ভাষা',
  footerColumns: { product: 'প্রোডাক্ট', company: 'প্রতিষ্ঠান', legal: 'আইনি তথ্য' },
  carousel: {
    previous: 'আগেরটি',
    next: 'পরেরটি',
    slide: (index: string, total: string) => `${total}টির মধ্যে ${index} নম্বর`,
    slides: (label: string) => `${label}: স্লাইড`,
  },
  currentLevel: 'বর্তমান স্তর',
  notBuilt: 'এখনো তৈরি হয়নি',
  builtIn: 'এই পেজটি তৈরি হবে',
  seePatches: 'দেখুন',
  unreviewedTranslation: 'খসড়া অনুবাদ — এখনো যাচাই করা হয়নি',
};
