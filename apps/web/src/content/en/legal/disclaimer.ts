// Medical Disclaimer draft (docs/01-blueprint.md §12.3, docs/04-content-and-claims.md).
// CLINICIAN_REVIEW: a clinician should read this page too.
import { site } from '../site';
import type { LegalDoc } from '.';

export const disclaimer: LegalDoc = {
  title: 'Medical Disclaimer',
  summary: [
    'Maa42 gives supportive information, not medical advice or a diagnosis.',
    `${site.emergency.lead} ${site.emergency.body}`,
    'The AI can be wrong. Check with a qualified health professional.',
  ],
  sections: [
    {
      id: 'supportive-only',
      title: 'Supportive information only',
      blocks: [
        {
          type: 'p',
          text: 'Maa42 does not diagnose or treat any condition. Nothing in the website or app replaces advice, an examination or treatment from a qualified health professional.',
        },
      ],
    },
    {
      id: 'emergencies',
      title: 'Emergencies',
      blocks: [
        { type: 'p', text: `${site.emergency.lead} ${site.emergency.body}` },
        { type: 'p', text: 'The app does not call, message or alert anyone for you.' },
      ],
    },
    {
      id: 'ai',
      title: 'AI can make mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            'Sophia can be wrong, even when it sounds sure. It cannot examine you or your baby.',
            'The check for urgent words works in English only. No reply or missing warning means you are safe.',
            'A summary is an AI draft of what you logged. Check it before you share it.',
          ],
        },
      ],
    },
    {
      id: 'content',
      title: 'Information in Maa42',
      blocks: [
        {
          type: 'p',
          text: 'Warning-sign lists and stage information are still waiting for review by a clinician. A list can never cover everything.',
        },
        { type: 'p', text: 'Audio and breathing exercises are for relaxation only.' },
      ],
    },
    {
      id: 'maternibot',
      title: 'MaterniBot readings',
      blocks: [
        {
          type: 'p',
          text: 'MaterniBot is a prototype and its readings are not medical-grade. Do not use them to decide that you or your baby are well, or to start, change or stop any care.',
        },
      ],
    },
    {
      id: 'your-care',
      title: 'Your own care',
      blocks: [
        {
          type: 'p',
          text: 'Always ask a qualified health professional about concerns in pregnancy and after birth. Do not delay care or ignore their advice because of something you read in Maa42.',
        },
        { type: 'link', label: 'How Maa42 approaches safety', to: '/safety' },
      ],
    },
  ],
  history: [{ version: '0.1', date: '2026-12-08', dateLabel: '8 December 2026', note: 'First draft for counsel.' }],
};
