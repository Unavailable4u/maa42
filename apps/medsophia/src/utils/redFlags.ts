// CLINICIAN_REVIEW: phrases and wording need clinician review. English only.
// Keyword matching cannot catch everything. It errs towards flagging ("no bleeding" is flagged too).
export type RedFlag = "selfHarm" | "medical";

const SELF_HARM = [
  /suicid/,
  /self[- ]?harm/,
  /(kill|hurt|harm|cut)(ing)? (myself|my ?self|my baby|the baby)/,
  /(end|ending|take|taking) my (own )?life/,
  /(want|wanna|wish)( to| i could)? (die|disappear)/,
  /wish i (was|were) dead/,
  /(don't|dont|do not) want to (live|be alive|be here|wake up)/,
  /better off without me/,
  /can('t|not| not)? go on/,
];

const MEDICAL = [
  /bleed|blood|clots?\b/,
  /fever|chills|temperature/,
  /severe|unbearable|worst/,
  /leak|water(s)? (has |have )?(broke|broken)|gush/,
  /blurr?(y|ed)|vision|seeing spots/,
  /(can't|cant|cannot|hard to|struggling to|difficult\w*|trouble) breath|short(ness)? of breath|breathless/,
  /chest pain|seizure|convuls|faint|passed out|unconscious/,
  /swell\w*.*(face|hands)|(face|hands).*swell/,
  /(baby|he|she).{0,40}(not|n't|stopped|less|hardly|barely).{0,20}(mov|kick)/,
  /(no|fewer|less|reduced|decreased) (baby )?(kick|movement)/,
  /(kick|mov)(s|es|ing|ement|ements)? (less|stopped|slowed|reduced)/,
];

export function detectRedFlag(message: string): RedFlag | null {
  const text = message.toLowerCase().replace(/’/g, "'").replace(/\s+/g, " ");
  if (SELF_HARM.some((p) => p.test(text))) return "selfHarm";
  return MEDICAL.some((p) => p.test(text)) ? "medical" : null;
}

export const URGENT_REPLY: Record<RedFlag, string> = {
  selfHarm:
    "I'm really glad you told me. You deserve help right now, from a person. Please call your local emergency number or go to the nearest hospital. Tell someone near you and ask them to stay with you. I'm an AI and I can't contact anyone for you.",
  medical:
    "What you describe can need urgent care. Please call your doctor or your local emergency number, or go to the nearest hospital now. Don't wait for this chat. Maa42 has not alerted anyone.",
};
