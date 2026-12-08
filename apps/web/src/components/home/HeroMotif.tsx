import { motion, useReducedMotion } from 'motion/react';

// Abstract mother-and-child line art, drawn in on load (docs/02 §2: faint motif behind the hero).
// Purely decorative: hidden from assistive tech, never carries information, strokes stay faint so text contrast is unaffected.
const lines = [
  // mother: head, then shoulders + torso
  'M346 150a46 46 0 1 0 92 0a46 46 0 1 0 -92 0',
  'M240 560C240 400 290 292 392 270C494 292 544 400 544 560',
  // child: head, then body
  'M512 352a28 28 0 1 0 56 0a28 28 0 1 0 -56 0',
  'M470 560C474 470 500 412 540 392C580 412 606 470 610 560',
  // embracing arm
  'M312 360C370 470 500 480 560 410',
  // soft arcs behind
  'M60 560C60 300 230 120 470 120',
  'M0 560C0 250 210 40 520 40',
];

export function HeroMotif() {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMaxYMax slice"
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full max-w-5xl text-teal-900 opacity-70"
    >
      <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {lines.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.15 + i * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </g>
    </svg>
  );
}
