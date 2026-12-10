import { Linkedin, User } from 'lucide-react';
import { EarlyAccess } from '@/components/home/Closing';
import { Awards } from '@/components/home/Gated';
import { Block, Hero } from '@/components/product/blocks';
import { Card } from '@/components/ui/Card';
import { config } from '@/content/config';
import type { TeamMember } from '@/content/en/team';
import { useContent } from '@/lib/i18n';
import { Seo } from '@/lib/seo';

function TeamCard({ member }: { member: TeamMember }) {
  const { about: a } = useContent();
  // Photo and bio are gated: both need recorded consent (docs/04 §3, decision D9).
  const consented = Boolean(member.consentRef && member.verifiedOn);
  return (
    <Card as="li" tone="ivory">
      {consented && member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          width={800}
          height={800}
          loading="lazy"
          className="mb-4 aspect-square w-full rounded-2xl object-cover"
        />
      ) : (
        // No photo yet (or no recorded consent): a blank, clearly-empty square, never a stock face.
        <div
          role="img"
          aria-label={a.team.photoPending(member.name)}
          className="mb-4 grid aspect-square w-full place-items-center rounded-2xl bg-ivory-200 text-ink-600"
        >
          <User aria-hidden size={48} strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-xl font-bold text-teal-900">{member.name}</h3>
      <p className="mt-1 font-semibold text-coral-700">{member.role}</p>
      {consented && member.bio && <p className="mt-2 text-ink-600">{member.bio}</p>}
      {consented && member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={a.team.linkedinLabel(member.name)}
          className="mt-3 inline-flex size-11 items-center justify-center rounded-full bg-white text-teal-600"
        >
          <Linkedin aria-hidden size={20} strokeWidth={1.75} />
        </a>
      )}
    </Card>
  );
}

// The founders' story. Empty in production ⇒ nothing renders; in development a marked box says what is missing.
function Story() {
  const { about: a } = useContent();
  const { title, paragraphs, placeholder } = a.story;
  if (!paragraphs.length && !placeholder) return null;
  return (
    <Block id="story" title={title}>
      {paragraphs.length ? (
        <div className="max-w-2xl space-y-4">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : (
        <p className="max-w-2xl rounded-card border-2 border-dashed border-coral-700 p-6 text-coral-700">
          {placeholder}
        </p>
      )}
    </Block>
  );
}

export default function About() {
  const { site, about: a, recognition, team } = useContent();
  return (
    <>
      <Seo {...site.seo.pages['/about']} />
      <Hero {...a.hero} />

      <Block id="mission" title={a.mission.title}>
        <figure className="max-w-3xl">
          <blockquote cite={config.social.linkedin} className="border-l-4 border-coral-500 pl-5 text-lead">
            {a.mission.quote}
          </blockquote>
          <figcaption className="mt-3 pl-6 text-sm text-ink-600">{a.mission.attribution}</figcaption>
        </figure>
        <p className="mt-6 max-w-2xl text-ink-600">{a.mission.note}</p>
      </Block>

      <Story />

      <Block id="values" title={a.values.title}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.items.map((v) => (
            <Card as="li" key={v.title}>
              <h3 className="text-xl font-bold text-teal-900">{v.title}</h3>
              <p className="mt-2 text-ink-600">{v.text}</p>
            </Card>
          ))}
        </ul>
      </Block>

      {team.length > 0 && (
        <Block id="team" title={a.team.title}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </ul>
        </Block>
      )}

      {a.timeline.items.length > 0 && (
        <Block id="timeline" title={a.timeline.title}>
          <ol className="max-w-2xl space-y-4 border-l-2 border-teal-600 pl-6">
            {a.timeline.items.map((item) => (
              <li key={item.text}>
                <strong className="block text-teal-900">{item.date}</strong>
                {item.text}
              </li>
            ))}
          </ol>
        </Block>
      )}

      <Awards title={a.recognition.title} items={recognition} />

      {a.advisors.items.length > 0 && (
        <Block id="advisors" title={a.advisors.title}>
          <ul className="grid gap-4 md:grid-cols-3">
            {a.advisors.items.map((person) => (
              <Card as="li" key={person.name}>
                <h3 className="font-bold text-teal-900">{person.name}</h3>
                <p className="mt-2 text-ink-600">{person.role}</p>
              </Card>
            ))}
          </ul>
        </Block>
      )}

      <EarlyAccess {...a.contact} />
    </>
  );
}
