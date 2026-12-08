// All English copy, as one dictionary. Components read it with useContent() (lib/i18n.tsx), never by direct import,
// so that the same component renders either language.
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

export const dictionary = {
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
