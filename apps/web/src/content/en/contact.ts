// Contact and thank-you copy (docs/01-blueprint.md §7.10, §7.12). Claims rules: docs/04-content-and-claims.md.
// Field names, limits and choices mirror apps/web/server/leads.ts. Change both together.
// Never add a field that asks for health details.
import type { FieldSpec, LeadType } from '@/lib/forms';

const name: FieldSpec = { name: 'name', label: 'Name', type: 'text', maxLength: 100, autoComplete: 'name' };
const email: FieldSpec = { name: 'email', label: 'Email', type: 'email', maxLength: 254, autoComplete: 'email' };
const message: FieldSpec = {
  name: 'message',
  label: 'Message',
  type: 'textarea',
  maxLength: 2000,
  hint: 'Up to 2,000 characters.',
};

export type LeadFormContent = {
  type: LeadType;
  tab: string;
  title: string;
  intro: string;
  submit: string;
  fields: FieldSpec[];
};

const forms: LeadFormContent[] = [
  {
    type: 'waitlist',
    tab: 'Early access',
    title: 'Get early access',
    intro: 'For mothers and families. Maa42 is in beta. Leave your details if you would like to hear from us about it.',
    submit: 'Ask for early access',
    fields: [
      { ...name, optional: true },
      email,
      {
        name: 'role',
        label: 'I am',
        type: 'select',
        options: [
          { value: 'expecting', label: 'Expecting' },
          { value: 'new_mother', label: 'A new mother' },
          { value: 'partner', label: 'A partner' },
          { value: 'family', label: 'A family member' },
        ],
      },
      { name: 'country', label: 'Country', type: 'text', maxLength: 60, autoComplete: 'country-name' },
      {
        name: 'language',
        label: 'Preferred language',
        type: 'select',
        options: [
          { value: 'en', label: 'English' },
          { value: 'bn', label: 'বাংলা (Bangla)' },
          { value: 'other', label: 'Another language' },
        ],
      },
      { name: 'maternibot', label: 'Also add me to the MaterniBot waitlist', type: 'checkbox', optional: true },
    ],
  },
  {
    type: 'partner',
    tab: 'Partner with us',
    title: 'Partner with us',
    intro: 'For clinics, NGOs and funders.',
    submit: 'Send enquiry',
    fields: [
      name,
      { name: 'organisation', label: 'Organisation', type: 'text', maxLength: 150, autoComplete: 'organization' },
      { name: 'role', label: 'Your role', type: 'text', maxLength: 100, autoComplete: 'organization-title' },
      email,
      message,
    ],
  },
  {
    type: 'general',
    tab: 'General, press or safety',
    title: 'General, press or safety concern',
    intro: 'Ask a question, make a press enquiry or tell us about something that seems wrong or unsafe.',
    submit: 'Send message',
    fields: [
      name,
      email,
      {
        name: 'topic',
        label: 'Topic',
        type: 'select',
        options: [
          { value: 'general', label: 'General question' },
          { value: 'press', label: 'Press' },
          { value: 'safety', label: 'Safety concern' },
        ],
      },
      message,
    ],
  },
];

export const contact = {
  title: 'Contact and early access',
  intro: 'Join early access, ask about a partnership or send us a message.',
  notEmergency: 'These forms are not for emergencies and are not watched around the clock.',
  tabsLabel: 'Type of enquiry',
  forms,

  common: {
    noMedical: 'Please don’t share medical details here.',
    // Bump CONSENT_VERSION in apps/web/server/leads.ts when this sentence or the final Privacy Policy changes.
    consent:
      'I agree that Maa42 may keep these details and contact me about this request, as the Privacy Policy describes.',
    privacyLink: { label: 'Read the Privacy Policy (opens in a new tab)', to: '/privacy' },
    optional: '(optional)',
    choose: 'Choose one',
    sending: 'Sending…',
    honeypot: 'Leave this field empty',
  },

  errors: {
    summary: 'Please check the highlighted fields.',
    required: 'Enter your answer.',
    select: 'Choose an option.',
    email: 'Enter an email address, like name@example.com.',
    tooLong: 'This is too long.',
    consent: 'Tick the box so we can contact you.',
    rateLimited: 'Too many tries. Please wait a few minutes and send again.',
    failed: 'We could not send this. Your answers are still here, so you can try again.',
    otherWay: 'Or reach us here:',
  },

  details: {
    title: 'Other ways to reach us',
    emailLabel: 'Email',
    linkedinLabel: 'Maa42 on LinkedIn',
    newTab: '(opens in a new tab)',
    locationLabel: 'Location',
    replyTimeLabel: 'Reply time',
    /** Fill in only with a reply time the team has agreed to. Hidden while empty. */
    replyTime: '',
  },
};

export const thankYou = {
  title: 'Thank you',
  // Shown only right after a successful send.
  sent: {
    waitlist: 'Your early access request was sent.',
    partner: 'Your partnership enquiry was sent.',
    general: 'Your message was sent.',
  } satisfies Record<LeadType, string>,
  // Shown when the page is opened directly.
  direct: 'This page confirms a form after you send it.',
  next: 'What happens next: your details go to the Maa42 team. We have not set a reply time yet.',
  links: [
    { label: 'See the product', to: '/product' },
    { label: 'Read about safety', to: '/safety' },
  ],
};
