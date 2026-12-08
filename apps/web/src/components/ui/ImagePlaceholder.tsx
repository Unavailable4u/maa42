import { Image } from 'lucide-react';
import { cx } from './cx';

const ratios = {
  square: 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '16/9': 'aspect-video',
  '3/4': 'aspect-[3/4]',
} as const;
const tones = {
  teal: 'bg-teal-900 text-teal-200 border-teal-600',
  coral: 'bg-coral-200 text-coral-700 border-coral-700',
  ivory: 'bg-ivory-200 text-ink-600 border-ink-600',
} as const;

type Props = {
  /** What the real image will show, e.g. "South Asian mother with her newborn". Visible and announced. */
  label: string;
  ratio?: keyof typeof ratios;
  tone?: keyof typeof tones;
  className?: string;
};

/** Honest stand-in for imagery that doesn't exist yet (no stock-photo faces, no hot-linked images). Visibly a placeholder. */
export function ImagePlaceholder({ label, ratio = '4/3', tone = 'teal', className }: Props) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={cx(
        'relative grid place-items-center overflow-hidden rounded-card border-2 border-dashed p-6 text-center',
        ratios[ratio],
        tones[tone],
        className,
      )}
    >
      <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
      <div aria-hidden className="absolute -bottom-12 -left-8 size-36 rounded-[2rem] bg-white/10" />
      <div aria-hidden className="relative flex flex-col items-center gap-2">
        <Image size={28} strokeWidth={1.75} />
        <span className="text-sm font-semibold">Placeholder · {label}</span>
      </div>
    </div>
  );
}
