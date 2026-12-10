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

const source = 'Team list supplied by the project owner on 2026-12-10 (replaces the LinkedIn-based list in docs/05-decisions.md D9)';

export const team: TeamMember[] = [
  {
    name: 'Emon Chowdhury',
    role: 'Co-Founder & Chief Executive Officer',
    source,
    photo: '/team/emon-chowdhury.webp',
    consentRef:
      'Photo supplied by S.M. Shuaib Islam Sayad (co-founder) for the About page, 2026-12-10. Emon\'s own confirmation still to be recorded.',
    verifiedOn: '2026-12-10',
  },
  // No photo yet: blank placeholder, as requested. Add `photo`, `consentRef` and `verifiedOn` when the real image arrives.
  { name: 'Jannatul Ferdous', role: 'Co-Founder & Chief Technology Officer', source },
  {
    name: 'S.M. Shuaib Islam Sayad',
    role: 'Co-Founder & Lead Hardware Engineer',
    source,
    photo: '/team/shuaib-islam.webp',
    consentRef: 'Photo and name supplied by S.M. Shuaib Islam Sayad himself for the About page, 2026-12-10.',
    verifiedOn: '2026-12-10',
  },
];
