// Must match apps/medsophia (server.ts, SophiaScreen.tsx). Re-check this page when they change.
export const sophia = {
  hero: {
    title: 'Sophia, a calm voice at 3 AM',
    text: 'Ask about cramps, sleep or how you feel, with your week of pregnancy or day after birth in mind. In beta.',
  },
  demo: {
    title: 'An example conversation',
    tag: 'Scripted example, not live',
    // CLINICIAN_REVIEW: taken from the app's prepared reply.
    question: 'I’ve been feeling some cramping today. Is this normal on day 9?',
    parts: [
      { label: 'Validation', text: 'It is completely understandable to check on this.' },
      {
        label: 'Your stage',
        text: 'Mild cramping this early in recovery is often your uterus contracting back down (afterpains).',
      },
      { label: 'Level', text: 'Routine monitoring.' },
      { label: 'Comfort steps', text: 'A warm compress, an emptied bladder, and rest lying down.' },
      { label: 'See your doctor', text: 'For any sudden or severe change, contact your doctor.' },
    ],
    note: 'Sophia is asked to follow this shape. AI replies vary and can be wrong.',
  },
  stage: {
    title: 'Matched to your stage',
    text: 'The app sends your week or postpartum day with each question. Sophia does not use your earlier messages when answering, so include what matters each time.',
  },
  // CLINICIAN_REVIEW: warning signs pending clinician review.
  redFlags: {
    title: 'Do not wait for a chat reply',
    intro: 'Get medical care now for signs like these. Sophia may not recognise or flag them.',
    items: [
      'Heavy bleeding',
      'Fever',
      'Severe headache or vision changes',
      'Baby moving less than usual',
      'Thoughts of harming yourself or your baby',
    ],
  },
  wont: {
    title: 'What Sophia won’t do',
    items: ['Diagnose', 'Prescribe', 'Replace your doctor', 'Handle emergencies or alert anyone'],
  },
  fallback: {
    title: 'If the AI is unreachable',
    text: 'You may get a short prepared reply chosen by keywords, or a general message. It may not answer your question.',
  },
};
