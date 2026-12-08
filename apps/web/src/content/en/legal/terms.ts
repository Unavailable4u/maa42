// Terms of Service draft (docs/01-blueprint.md §12.2). Feature statements must match the app.
import type { LegalDoc } from '.';

export const terms: LegalDoc = {
  title: 'Terms of Service',
  summary: [
    'Maa42 is in beta, so things can change or stop working.',
    'It gives supportive information. It is not a doctor or an emergency service.',
    'The AI can be wrong.',
    'Be respectful when you message other people.',
  ],
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      blocks: [
        {
          type: 'p',
          text: 'These terms cover the Maa42 website and the MedSophia Maa42 app, provided by [Legal entity name]. By using them, you agree to these terms.',
        },
      ],
    },
    {
      id: 'eligibility',
      title: 'Who can use Maa42',
      blocks: [{ type: 'p', text: 'Minimum age, and consent for anyone under 18: [Age and parental consent rule]' }],
    },
    {
      id: 'beta',
      title: 'Beta service',
      blocks: [
        {
          type: 'list',
          items: [
            'Features may change, fail or be removed.',
            'Some things you see in the app are not saved yet.',
            'MaterniBot is a prototype.',
            'The app is free during the beta.',
          ],
        },
      ],
    },
    {
      id: 'account',
      title: 'Your account',
      blocks: [
        {
          type: 'list',
          items: [
            'Give accurate details and keep your password private.',
            'Keep your week or day up to date. The app does not move it forward by itself yet.',
            'Tell us if you think someone else is using your account.',
          ],
        },
      ],
    },
    {
      id: 'medical',
      title: 'No medical advice',
      blocks: [
        {
          type: 'p',
          text: 'Maa42 does not diagnose or treat, and it is not a substitute for a qualified health professional. It is not an emergency service. It does not call or alert anyone for you.',
        },
        { type: 'link', label: 'Read the Medical Disclaimer', to: '/medical-disclaimer' },
      ],
    },
    {
      id: 'ai',
      title: 'Limits of the AI',
      blocks: [
        {
          type: 'list',
          items: [
            'Sophia’s replies and your summaries are drafted by AI. They can be wrong or incomplete.',
            'The check for urgent words works in English only and can miss things.',
            'Read a summary and correct any mistake before you rely on it or share it.',
          ],
        },
      ],
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable use',
      blocks: [
        { type: 'p', text: 'When you use Maa42, and above all when you message other people, do not:' },
        {
          type: 'list',
          items: [
            'harass, bully, threaten or insult anyone',
            'pretend to be someone else, or claim to be a health professional when you are not',
            'share another person’s private information without permission',
            'send spam, sell things or post anything unlawful',
            'try to reach other people’s data, or damage or overload the service',
          ],
        },
        {
          type: 'p',
          text: 'You can block anyone. The app has no report button yet, so tell us about a problem through the contact page.',
        },
        { type: 'link', label: 'Report a concern', to: '/contact' },
      ],
    },
    {
      id: 'your-content',
      title: 'What you add',
      blocks: [
        { type: 'p', text: 'What you add stays yours. You are responsible for the messages you send.' },
        {
          type: 'p',
          text: 'Permission Maa42 needs to store and process what you add: [Content licence wording]',
        },
      ],
    },
    {
      id: 'ownership',
      title: 'Our name and materials',
      blocks: [
        {
          type: 'p',
          text: 'Ownership of the Maa42 name, logo, website and app, and what you may do with them: [Intellectual property wording]',
        },
      ],
    },
    {
      id: 'ending',
      title: 'Ending your use',
      blocks: [
        { type: 'p', text: 'You can stop using Maa42 at any time and ask us to delete your data.' },
        { type: 'p', text: 'When Maa42 may limit or close an account: [Suspension and closure rules]' },
        { type: 'link', label: 'How deletion works', to: '/privacy#deletion' },
      ],
    },
    {
      id: 'liability',
      title: 'Liability',
      blocks: [{ type: 'p', text: '[Limitation of liability wording from counsel]' }],
    },
    {
      id: 'law',
      title: 'Governing law',
      blocks: [{ type: 'p', text: 'Law that applies and where disputes are heard: [Governing law and courts]' }],
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      blocks: [
        {
          type: 'p',
          text: 'We will change the version and date on this page when the terms change. How we tell you about important changes: [Notice of changes]',
        },
        { type: 'p', text: 'Contact for questions about these terms: [Legal contact email]' },
      ],
    },
  ],
  history: [{ version: '0.1', date: '2026-12-08', dateLabel: '8 December 2026', note: 'First draft for counsel.' }],
};
