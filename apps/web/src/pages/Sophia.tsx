import { Block, Hero, List } from '@/components/product/blocks';
import { EarlyAccess, Faq } from '@/components/home/Closing';
import { Card } from '@/components/ui/Card';
import { sections } from '@/content/home';
import { sophiaFaq } from '@/content/faq';
import { site } from '@/content/site';
import { sophia as s } from '@/content/sophia';
import { Seo } from '@/lib/seo';

export default function Sophia() {
  return (
    <>
      <Seo {...site.seo.pages['/product/sophia']} />
      <Hero {...s.hero} />
      <Block id="demo" title={s.demo.title}>
        <Card tone="ivory" className="mx-auto max-w-2xl">
          <p className="mb-4 text-sm font-semibold text-coral-700">{s.demo.tag}</p>
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl bg-teal-900 p-4 text-white">{s.demo.question}</p>
          <ol className="mt-4 space-y-3">
            {s.demo.parts.map((part) => (
              <li key={part.label} className="rounded-2xl bg-white p-4">
                <strong className="block text-sm text-teal-900">{part.label}</strong>
                {part.text}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink-600">{s.demo.note}</p>
        </Card>
      </Block>
      <Block id="stage" title={s.stage.title}>
        <p className="max-w-2xl">{s.stage.text}</p>
      </Block>
      <Block id="flags" title={s.redFlags.title}>
        <p className="mb-4 font-semibold">{`${s.redFlags.intro} ${site.emergency.body}`}</p>
        <List items={s.redFlags.items} />
      </Block>
      <Block id="wont" title={s.wont.title}>
        <List items={s.wont.items} />
      </Block>
      <Block id="fallback" title={s.fallback.title}>
        <p className="max-w-2xl">{s.fallback.text}</p>
      </Block>
      <Faq {...sections.faq} items={sophiaFaq} />
      <EarlyAccess {...sections.cta} />
    </>
  );
}
