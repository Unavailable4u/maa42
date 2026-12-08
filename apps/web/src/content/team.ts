// Team (docs/04 §3, decision D9): names and roles are pre-filled. A photo or bio renders only once the entry also has
// `consentRef` and `verifiedOn`. Never add a person, role or credential that cannot be sourced.
export type TeamMember = {
  name: string;
  role: string;
  /** Where the name and role come from. */
  source: string;
  bio?: string;
  /** Path under apps/web/public, e.g. "/team/name.jpg". */
  photo?: string;
  linkedin?: string;
  consentRef?: string;
  verifiedOn?: string;
};

const source = 'Maa42 LinkedIn page, as recorded in docs/05-decisions.md D9';

export const team: TeamMember[] = [
  { name: 'Emon Chowdhury', role: 'Co-Founder & CEO', source },
  { name: 'Rafia Antara', role: 'Co-Founder', source },
  { name: 'Arib Labib', role: 'Engineering', source },
];
