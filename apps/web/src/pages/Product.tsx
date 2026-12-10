import { Link } from 'react-router-dom';
import { Block, Hero, List } from '@/components/product/blocks';
import { EarlyAccess } from '@/components/home/Closing';
import { AppScreen, type AppScreenId } from '@/components/ui/AppChrome';
import { Card } from '@/components/ui/Card';
import { Carousel } from '@/components/ui/Carousel';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { useI18n } from '@/lib/i18n';
import { JsonLd, Seo } from '@/lib/seo';
import { softwareApplicationSchema } from '@/lib/structured-data';

// Which app screen each `tour.screens` entry shows (same order as content/*/product.ts). Presentation, not copy.
const tourTabs: readonly AppScreenId[] = ['home', 'sophia', 'tracker', 'circle', 'messages', 'bot'];

export default function Product() {
  const { locale, content, num } = useI18n();
  const { site, sections, product: p } = content;
  return (
    <>
      <Seo {...site.seo.pages['/product']} />
      <JsonLd data={softwareApplicationSchema(locale, content)} />
      <Hero {...p.hero} />
      <Block id="loop" title={p.loop.title}>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <svg aria-hidden viewBox="0 0 200 200" className="mx-auto w-56 fill-teal-900">
            <circle
              cx="100"
              cy="100"
              r="75"
              fill="none"
              strokeWidth="4"
              strokeDasharray="8 8"
              className="stroke-teal-600"
            />
            {[
              [100, 25],
              [175, 100],
              [100, 175],
              [25, 100],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="22" />
                <text x={x} y={y + 6} textAnchor="middle" className="fill-white text-lg font-bold">
                  {num(i + 1)}
                </text>
              </g>
            ))}
          </svg>
          <ol className="localized-list list-decimal space-y-4 pl-6 text-lead">
            {p.loop.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </Block>
      <Block id="inside" title={p.features.title}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.items.map((f) => (
            <Card as="li" key={f.title}>
              <h3 className="font-bold text-teal-900">
                {f.to ? (
                  <Link to={f.to} className="inline-flex min-h-11 items-center underline">
                    {f.title}
                  </Link>
                ) : (
                  f.title
                )}
              </h3>
              <p className="mt-2 text-ink-600">{f.text}</p>
            </Card>
          ))}
        </ul>
      </Block>
      <Block id="modes" title={p.modes.title}>
        <div className="grid gap-4 md:grid-cols-2">
          {p.modes.items.map((m) => (
            <Card key={m.title} tone="ivory">
              <h3 className="mb-3 text-xl font-bold text-teal-900">{m.title}</h3>
              <List items={m.points} />
            </Card>
          ))}
        </div>
      </Block>
      <Block id="tour" title={p.tour.title}>
        <Carousel label={p.tour.title}>
          {p.tour.screens.map((s, i) => (
            <figure key={s.name}>
              <PhoneFrame className="w-72">
                <AppScreen tab={tourTabs[i] ?? 'home'} className="space-y-3 text-sm">
                  {s.lines.map((l) => (
                    <p key={l} className="rounded-2xl border border-ivory-200 bg-ivory-100 p-3">
                      {l}
                    </p>
                  ))}
                </AppScreen>
              </PhoneFrame>
              <figcaption className="mt-3 text-center text-sm text-ink-600">{`${p.tour.tag}: ${s.name}`}</figcaption>
            </figure>
          ))}
        </Carousel>
      </Block>
      <Block id="install" title={p.install.title}>
        <p className="mb-4">{p.install.text}</p>
        <details>
          <summary className="min-h-11 cursor-pointer font-semibold text-teal-900">{p.install.title}</summary>
          <List items={p.install.steps} />
        </details>
        <p className="mt-6 text-ink-600">{p.languages}</p>
      </Block>
      <EarlyAccess {...sections.cta} />
    </>
  );
}
