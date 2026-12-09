// Field names, limits and choice values must stay identical to content/en/contact.ts (and apps/web/server/leads.ts).
import type { FieldSpec } from '../../lib/forms';
import type { Dictionary } from '../types';

const name: FieldSpec = { name: 'name', label: 'নাম', type: 'text', maxLength: 100, autoComplete: 'name' };
const email: FieldSpec = { name: 'email', label: 'ইমেইল', type: 'email', maxLength: 254, autoComplete: 'email' };
const message: FieldSpec = {
  name: 'message',
  label: 'বার্তা',
  type: 'textarea',
  maxLength: 2000,
  hint: 'সর্বোচ্চ ২,০০০ অক্ষর।',
};

export const contact: Dictionary['contact'] = {
  title: 'যোগাযোগ ও আর্লি অ্যাক্সেস',
  intro: 'আর্লি অ্যাক্সেসে যোগ দিন, অংশীদারত্ব নিয়ে জানতে চান বা আমাদের বার্তা পাঠান।',
  notEmergency: 'এই ফর্মগুলো জরুরি অবস্থার জন্য নয় এবং সারাক্ষণ দেখা হয় না।',
  tabsLabel: 'জিজ্ঞাসার ধরন',
  forms: [
    {
      type: 'waitlist',
      tab: 'আর্লি অ্যাক্সেস',
      title: 'আর্লি অ্যাক্সেস নিন',
      intro: 'মা ও পরিবারের জন্য। Maa42 এখন বেটা পর্যায়ে। এ বিষয়ে আমাদের খবর পেতে চাইলে আপনার তথ্য দিন।',
      submit: 'আর্লি অ্যাক্সেস চাই',
      fields: [
        { ...name, optional: true },
        email,
        {
          name: 'role',
          label: 'আমি',
          type: 'select',
          options: [
            { value: 'expecting', label: 'গর্ভবতী' },
            { value: 'new_mother', label: 'নতুন মা' },
            { value: 'partner', label: 'সঙ্গী' },
            { value: 'family', label: 'পরিবারের সদস্য' },
          ],
        },
        { name: 'country', label: 'দেশ', type: 'text', maxLength: 60, autoComplete: 'country-name' },
        {
          name: 'language',
          label: 'পছন্দের ভাষা',
          type: 'select',
          options: [
            { value: 'en', label: 'English (ইংরেজি)' },
            { value: 'bn', label: 'বাংলা' },
            { value: 'other', label: 'অন্য ভাষা' },
          ],
        },
        { name: 'maternibot', label: 'MaterniBot-এর অপেক্ষা-তালিকাতেও যোগ করুন', type: 'checkbox', optional: true },
      ],
    },
    {
      type: 'partner',
      tab: 'অংশীদার হোন',
      title: 'আমাদের অংশীদার হোন',
      intro: 'ক্লিনিক, এনজিও ও অর্থদাতাদের জন্য।',
      submit: 'জিজ্ঞাসা পাঠান',
      fields: [
        name,
        { name: 'organisation', label: 'প্রতিষ্ঠান', type: 'text', maxLength: 150, autoComplete: 'organization' },
        { name: 'role', label: 'আপনার ভূমিকা', type: 'text', maxLength: 100, autoComplete: 'organization-title' },
        email,
        message,
      ],
    },
    {
      type: 'general',
      tab: 'সাধারণ, প্রেস বা নিরাপত্তা',
      title: 'সাধারণ প্রশ্ন, প্রেস বা নিরাপত্তা উদ্বেগ',
      intro: 'প্রশ্ন করুন, প্রেস-সংক্রান্ত জিজ্ঞাসা পাঠান, অথবা ভুল বা অনিরাপদ মনে হওয়া কিছু জানান।',
      submit: 'বার্তা পাঠান',
      fields: [
        name,
        email,
        {
          name: 'topic',
          label: 'বিষয়',
          type: 'select',
          options: [
            { value: 'general', label: 'সাধারণ প্রশ্ন' },
            { value: 'press', label: 'প্রেস' },
            { value: 'safety', label: 'নিরাপত্তা উদ্বেগ' },
          ],
        },
        message,
      ],
    },
  ],

  common: {
    noMedical: 'এখানে চিকিৎসার তথ্য দেবেন না।',
    consent:
      'আমি সম্মতি দিচ্ছি যে Maa42 গোপনীয়তা নীতিতে বর্ণিত নিয়মে এই তথ্য রাখতে এবং এই অনুরোধের বিষয়ে আমার সাথে যোগাযোগ করতে পারে।',
    privacyLink: { label: 'গোপনীয়তা নীতি পড়ুন (নতুন ট্যাবে খুলবে)', to: '/privacy' },
    optional: '(ঐচ্ছিক)',
    choose: 'একটি বেছে নিন',
    sending: 'পাঠানো হচ্ছে…',
    honeypot: 'এই ঘরটি ফাঁকা রাখুন',
  },

  errors: {
    summary: 'চিহ্নিত ঘরগুলো দেখে নিন।',
    required: 'আপনার উত্তর লিখুন।',
    select: 'একটি বেছে নিন।',
    email: 'name@example.com-এর মতো একটি ইমেইল ঠিকানা লিখুন।',
    tooLong: 'লেখাটি বেশি বড়।',
    consent: 'আমরা যেন যোগাযোগ করতে পারি, তাই বাক্সটিতে টিক দিন।',
    rateLimited: 'অনেকবার চেষ্টা হয়েছে। কয়েক মিনিট অপেক্ষা করে আবার পাঠান।',
    failed: 'পাঠানো গেল না। আপনার লেখা এখানেই আছে, আবার চেষ্টা করতে পারেন।',
    otherWay: 'অথবা এখানে যোগাযোগ করুন:',
  },

  details: {
    title: 'যোগাযোগের অন্য উপায়',
    emailLabel: 'ইমেইল',
    linkedinLabel: 'LinkedIn-এ Maa42',
    newTab: '(নতুন ট্যাবে খুলবে)',
    locationLabel: 'ঠিকানা',
    replyTimeLabel: 'উত্তরের সময়',
    replyTime: '',
  },
};

export const thankYou: Dictionary['thankYou'] = {
  title: 'ধন্যবাদ',
  sent: {
    waitlist: 'আপনার আর্লি অ্যাক্সেসের অনুরোধ পাঠানো হয়েছে।',
    partner: 'আপনার অংশীদারত্বের জিজ্ঞাসা পাঠানো হয়েছে।',
    general: 'আপনার বার্তা পাঠানো হয়েছে।',
  },
  direct: 'ফর্ম পাঠানোর পর এই পেজটি তা নিশ্চিত করে।',
  next: 'এরপর কী হবে: আপনার তথ্য Maa42 দলের কাছে যাবে। কবে উত্তর দেওয়া হবে, তা এখনো ঠিক করা হয়নি।',
  links: [
    { label: 'প্রোডাক্ট দেখুন', to: '/product' },
    { label: 'নিরাপত্তা নিয়ে পড়ুন', to: '/safety' },
  ],
};
