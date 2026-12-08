// All Bangla copy. Same shape as content/en (content/types.ts). Review status: ./review.ts.
//
// Conventions for translators:
// - Product names stay in Latin letters: Maa42, Sophia, Care Circle, MaterniBot.
// - The app is in English, so names of app buttons and screens stay in English, inside quotes.
// - Example screens on this site are translated for reading, and are labelled as translated.
import type { Dictionary } from '../types';
import { about } from './about';
import { careCircle } from './careCircle';
import { contact, thankYou } from './contact';
import { careCircleFaq, faq, faqPage, maternibotFaq, sophiaFaq, trackerFaq } from './faq';
import { home, sections } from './home';
import { legal } from './legal';
import { disclaimer } from './legal/disclaimer';
import { privacy } from './legal/privacy';
import { terms } from './legal/terms';
import { maternibot } from './maternibot';
import { product } from './product';
import { recognition } from './recognition';
import { safety } from './safety';
import { site } from './site';
import { sophia } from './sophia';
import { stories } from './stories';
import { team } from './team';
import { testimonials } from './testimonials';
import { tracker } from './tracker';
import { ui } from './ui';

export const dictionary: Dictionary = {
  site,
  ui,
  home,
  sections,
  product,
  sophia,
  tracker,
  careCircle,
  maternibot,
  safety,
  about,
  faq,
  sophiaFaq,
  trackerFaq,
  careCircleFaq,
  maternibotFaq,
  faqPage,
  contact,
  thankYou,
  legal,
  privacy,
  terms,
  disclaimer,
  team,
  testimonials,
  recognition,
  stories,
};
