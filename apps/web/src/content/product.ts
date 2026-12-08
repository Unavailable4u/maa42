// Product overview copy. Describes only what the app does today (docs/04).
export const product = {
  hero: {
    title: 'One gentle space for pregnancy and the fourth trimester',
    text: 'The Maa42 app is in beta. It gives supportive information, not a diagnosis.',
  },
  loop: {
    title: 'The care loop',
    steps: [
      'You ask and log',
      'Sophia offers supportive guidance',
      'You choose what to share',
      'You arrive at your doctor’s visit prepared',
    ],
  },
  features: {
    title: 'What is inside',
    items: [
      { title: 'Sophia', text: 'AI companion for your stage.', to: '/product/sophia' },
      { title: '42-Day Tracker', text: 'A roadmap through recovery.', to: '/product/recovery-tracker' },
      { title: 'Care Circle', text: 'Care contacts and summaries.', to: '/product/care-circle' },
      { title: 'MaterniBot', text: 'A companion device, in prototype.', to: '/product/maternibot' },
      { title: 'Messages', text: 'Chat with people you connect with.' },
      { title: 'Resources and wellbeing', text: 'Reading, audio and breathing.' },
    ],
  },
  modes: {
    title: 'The app follows your stage',
    items: [
      { title: 'Pregnancy', points: ['Week-by-week view', 'Kick counter', 'Contraction timer'] },
      { title: 'After birth', points: ['Day count out of 42', 'Mood check-ins', 'Recovery logs'] },
    ],
  },
  tour: {
    title: 'A look around',
    tag: 'Illustration',
    screens: [
      { name: 'Home', lines: ['Your week or day', 'Quick logs'] },
      { name: 'Sophia', lines: ['Ask a question', 'Read the reply'] },
      { name: 'Tracker', lines: ['Day 9 of 42', 'Daily check-in'] },
      { name: 'Care Circle', lines: ['Your contacts', 'Summary for your doctor'] },
      { name: 'Messages', lines: ['Your connections', 'Conversations'] },
      { name: 'MaterniBot', lines: ['Device screen', 'Language setting'] },
    ],
  },
  install: {
    title: 'Add it to your phone',
    text: 'The app can be installed from your browser. Open it, then use the steps for your phone. Sophia needs a connection.',
    steps: [
      'Android (Chrome): open the menu and choose Install app or Add to Home screen.',
      'iPhone (Safari): tap Share, then Add to Home Screen.',
    ],
  },
  languages: 'The app is in English. The MaterniBot screen also offers a Bangla setting.',
};
