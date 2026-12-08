import { CareMember, AudioTrack, ArticleItem } from "./types";

// Files in public/ are served under the Vite base (/app/), so never hard-code a leading "/".
const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  logo: `${BASE}logo.svg`,
  emblem: `${BASE}logo.svg`,
  signInLogo: `${BASE}logo.svg`,
  signUpLogo: `${BASE}logo.svg`,
  article1: `${BASE}week24.png`,
  article2: `${BASE}week28.jpg`,
};

// Used only to seed a brand-new user's Firestore `careTeam` subcollection
// once (see useCareTeam.ts). After that, the live collection is the source
// of truth — editing/removing a member here has no effect on existing users.
export const DEFAULT_CARE_TEAM: CareMember[] = [];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: "track-1",
    title: "Gentle Pelvic Floor Reset & Breathwork",
    category: "Audio Therapy",
    duration: "8 mins",
    speaker: "Guided relaxation",
    description:
      "Gentle restorative diaphragmatic breathing tailored to decompress the pelvic sling.",
    colorClass: "bg-secondary-container text-on-secondary-container",
    frequency: 174,
  },
  {
    id: "track-2",
    title: "Fourth Trimester Sleep & Nervous System Calm",
    category: "Mindfulness",
    duration: "12 mins",
    speaker: "Deep relaxation for interrupted nights",
    description:
      "Soothing delta-wave pacing designed to calm hyper-vigilance during late pregnancy and newborn nights.",
    colorClass: "bg-primary-fixed text-on-primary-fixed-variant",
    frequency: 216,
  },
  {
    id: "track-3",
    title: "Warm Iron-Rich Soups for Postpartum Qi",
    category: "Nutrition & Vitality",
    duration: "6 mins",
    speaker: "Ayurvedic postpartum recovery wisdom",
    description:
      "Traditional golden month broths, sesame seeds, and warm digestive nourishment guidance.",
    colorClass: "bg-tertiary-fixed text-on-tertiary-fixed",
    frequency: 285,
  },
  {
    id: "track-4",
    title: "Diastasis Recti Safe Postures",
    category: "Core Rehab",
    duration: "10 mins",
    speaker: "Protecting your abdominal wall while lifting baby",
    description:
      "Step-by-step biomechanics for log-rolling out of bed and carrying your infant without intra-abdominal pressure.",
    colorClass: "bg-secondary-fixed text-on-secondary-fixed",
    frequency: 396,
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "art-1",
    category: "Trimester Guide",
    title: "Third Trimester Shift & Preparation",
    snippet:
      "What to expect as you enter the final stretch of your beautiful journey.",
    fullContent:
      "As you transition into the final stretch of your pregnancy, your body undergoes significant hormonal and musculoskeletal shifts. Relaxin softens your pelvic ligaments in preparation for labor, which can manifest as mild pelvic pressure or sacroiliac joint tenderness. Prioritize side-sleeping with supportive pillows, hydrate consistently with electrolyte-rich water, and practice perineal relaxation techniques. Remember that rest is productive preparation.",
    readTime: "4 min read",
    imageUrl: ASSETS.article1,
    alt: "Expectant mother reading a pregnancy journal on a cozy cream-colored sofa in a sunlit room",
  },
  {
    id: "art-2",
    category: "Baby Dev",
    title: "Baby Development: Sensory Awakening",
    snippet:
      "Discover how your little one is reacting to light, sound, and your voice every day.",
    fullContent:
      "At Week 24, your baby weighs approximately 600 grams (about the size of an ear of corn or large ripe mango) and measures 30 cm from crown to heel. Their inner ear structures (the cochlea and vestibular system) are now fully developed! Baby can clearly perceive the cadence of your voice, the rhythm of your heartbeat, and even sudden external music. Talking softly or singing to your belly creates early neural pathways of comfort and attachment.",
    readTime: "3 min read",
    imageUrl: ASSETS.article2,
    alt: "Gentle ultrasound scan glowing softly on a clinical monitor with warm lighting",
  },
];
