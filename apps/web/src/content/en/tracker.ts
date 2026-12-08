// 42-day tracker page copy. Must match apps/medsophia (TrackerScreen.tsx, HomeScreen.tsx, MoodModal.tsx,
// KickCounterModal.tsx, BreathingVisualizer.tsx, hooks/useAuth.ts). Re-check this page when they change.
// Claims rules: docs/04-content-and-claims.md. Nothing here may promise an outcome or imply a diagnosis.
export const tracker = {
  hero: {
    title: '42 days. One gentle roadmap.',
    text: 'See where you are in the 42 days after birth, or in the 40 weeks before it. The app is in beta and gives supportive information, not a diagnosis.',
  },

  // CLINICIAN_REVIEW: this explainer is pending clinician review (docs/04 §4). It cites no sources yet, so add no
  // numbers or health claims without one, and show no "reviewed by" claim until docs/clinical-review.md records a review.
  why: {
    title: 'Why 42 days?',
    paragraphs: [
      'In many families, including across South Asia, the weeks after a birth are a traditional time of rest and help from others.',
      'Maa42 uses 42 days, which is six weeks, as a gentle frame for that first stretch. You may also hear it called the fourth trimester.',
      'It is a guide, not a deadline. Everyone heals at their own pace, and healing can continue after day 42.',
    ],
  },

  // Source: TrackerScreen.tsx (ring, "N Days Remaining", milestone line). The example day matches the Sophia page.
  ring: {
    title: 'Your place in the window',
    text: 'The ring shows your day out of 42, how many days are left and a short milestone note. During pregnancy it counts weeks out of 40.',
    tag: 'Example screen',
    label: 'Illustrative example of the 42-day ring in the Maa42 app: day 9 of 42, with 33 days remaining.',
    day: 9,
    total: 42,
    dayLabel: (day: string) => `Day ${day}`,
    ofLabel: (total: string) => `of ${total}`,
    remaining: (days: string) => `${days} days remaining`,
    milestoneLabel: 'Milestone',
    // CLINICIAN_REVIEW: the app's own milestone line for days 8–14.
    milestone: 'Lochia is typically lightening. Gentle walking can begin as tolerated.',
  },

  // Source: HomeScreen.tsx getRecoveryInfo (day bands 1–7, 8–14, 15–28, 29–42).
  // CLINICIAN_REVIEW: stage notes are copied from the app and are pending clinician review.
  stages: {
    title: 'Four stages through the 42 days',
    text: 'The app follows four stages, each with a short, gentle note. If anything worries you at any stage, talk to your own doctor.',
    items: [
      {
        title: 'Days 1–7',
        description: 'Your body is beginning the earliest stages of healing. Rest as much as you can.',
      },
      {
        title: 'Days 8–14',
        description:
          'Bleeding and soreness typically start easing around now, though everyone heals at their own pace.',
      },
      {
        title: 'Days 15–28',
        description: 'Energy often starts returning gradually. Gentle movement can help, but do not rush it.',
      },
      {
        title: 'Days 29–42',
        description:
          'You are approaching the end of the traditional 42-day window. Many people still feel healing continue beyond it.',
      },
    ],
  },

  // Source: TrackerScreen.tsx. The slider values shown are the app's own starting values. The "Update Daily Log" button
  // does not save anything today, so this page says so (see docs/open-questions.md).
  checkIn: {
    title: 'A daily check-in',
    text: 'Two sliders help you notice how you feel today: your energy, and bleeding after birth.',
    tag: 'Example screen',
    label:
      'Illustrative example of the daily check-in in the Maa42 app: an energy slider set to 6 out of 10 and a bleeding slider set to light spotting.',
    sliders: [
      { name: 'Energy levels', value: 'Moderate (6/10)', fill: 56, options: ['Low', 'Moderate', 'High'] },
      {
        name: 'Lochia / Bleeding',
        value: 'Light spotting',
        fill: 33,
        options: ['None', 'Light spotting', 'Moderate flow', 'Consult doctor'],
      },
    ],
    pregnancy:
      'During pregnancy the second slider is Contractions / Tightness: none, occasional (Braxton Hicks), frequent, or consult your doctor.',
    limit: 'In this beta the daily check-in is not saved. Mood check-ins and baby kick sessions are.',
  },

  // Sources: TrackerScreen.tsx (40 weeks), HomeScreen.tsx (trimester bands, WEEK_GROWTH_TABLE size labels only).
  // CLINICIAN_REVIEW: trimester bands and size comparisons are copied from the app and are approximate.
  pregnancy: {
    title: 'Before birth: 40 weeks',
    text: 'During pregnancy the ring counts weeks out of 40. The app also shows which trimester you are in and a baby-size comparison for your week.',
    trimesters: [
      { name: 'First trimester', weeks: 'Weeks 1–13' },
      { name: 'Second trimester', weeks: 'Weeks 14–27' },
      { name: 'Third trimester', weeks: 'Weeks 28–40' },
    ],
    sizeTitle: 'Baby size by week',
    sizeNote: 'Rough comparisons from the app, not measurements.',
    sizes: [
      { week: 4, size: 'poppy seed' },
      { week: 8, size: 'raspberry' },
      { week: 12, size: 'lime' },
      { week: 16, size: 'avocado' },
      { week: 20, size: 'banana' },
      { week: 24, size: 'ear of corn' },
      { week: 28, size: 'eggplant' },
      { week: 32, size: 'squash' },
      { week: 36, size: 'papaya' },
      { week: 40, size: 'small pumpkin' },
    ],
    weekWord: 'Week',
  },

  // Source: MoodModal.tsx (five moods) and hooks/useAuth.ts logMood (saved to the user's own profile document).
  // D5: no verified local helpline yet, so the support note stays generic. Never invent a number.
  mood: {
    title: 'Mood check-ins',
    text: 'Choose how you feel, add what your body feels like and write a note if you want to. Mood check-ins are saved to your private profile.',
    moods: ['Calm & Peaceful', 'Joyful & Connected', 'Tired / Fatigued', 'Anxious / Sensitive', 'Overwhelmed'],
    noteTitle: 'Feeling overwhelmed is common, and worth telling someone.',
    noteText:
      'Talk to a person you trust or to your own doctor. If you have thoughts of harming yourself or your baby, get help now: call your local emergency number or go to the nearest hospital.',
  },

  // Source: BreathingVisualizer.tsx. The app's timings are 4 s in, 4 s hold, 4 s out and 2 s rest (labelled "4-4-4").
  // Relaxation only: no health benefits are claimed.
  breathing: {
    title: 'Guided breathing',
    text: 'A slow rhythm for a few quiet minutes. This is a small working version of the one in the app.',
    safety: 'For relaxation only. Stop if you feel dizzy or unwell.',
    start: 'Start breathing guide',
    pause: 'Pause',
    ready: 'Ready',
    idle: 'Sit comfortably with relaxed shoulders, then press start.',
    cycles: 'Cycles completed',
    seconds: 'sec',
    phases: [
      { name: 'Breathe in', seconds: 4, instruction: 'Breathe in slowly.', scale: 1.3 },
      { name: 'Hold', seconds: 4, instruction: 'Hold gently, without straining.', scale: 1.3 },
      { name: 'Breathe out', seconds: 4, instruction: 'Breathe out slowly.', scale: 0.9 },
      { name: 'Rest', seconds: 2, instruction: 'Rest and soften.', scale: 1 },
    ],
  },

  // Sources: KickCounterModal.tsx + useAuth.ts logKickSession (saved); HomeScreen.tsx hydration (local state only, starts
  // at 6 of 8) and affirmations (tap to cycle). The app's kick counter text cites "ACOG", which we do not repeat.
  // "Baby moving less" follows SosModal.tsx's warning signs and the Sophia page's red-flag list.
  habits: {
    title: 'Small daily habits',
    items: [
      {
        title: 'Baby kick counter',
        text: 'During pregnancy, tap each time you feel your baby move while a timer runs, then save the session. If your baby is moving less than usual, get medical care and do not wait for the counter.',
      },
      {
        title: 'Hydration',
        text: 'A simple glass counter you tap as you drink water. In this beta it is not saved between visits.',
      },
      {
        title: 'Affirmations',
        text: 'A short, kind line to start the day. Tap it to see another.',
        examples: [
          'Asking for help is a sign of strength, not weakness.',
          'Taking time to rest and breathe is an act of deep love for myself and my little one.',
        ],
      },
    ],
  },
};

export type BreathingContent = typeof tracker.breathing;
