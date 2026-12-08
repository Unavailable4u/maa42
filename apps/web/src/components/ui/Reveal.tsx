import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Seconds. Use small steps (0.05–0.1) to stagger siblings. */
  delay?: number;
  /** Start offset in px (default 16). */
  y?: number;
  className?: string;
};

/**
 * Fade-up when scrolled into view (≤ 400 ms, once). With `prefers-reduced-motion` it renders a plain <div>: no
 * transform, no opacity change, content visible immediately.
 * NOTE for PATCH-13 (prerender): the motion branch starts at opacity 0, so prerendered HTML is hidden until hydration.
 */
export function Reveal({ children, delay = 0, y = 16, className }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
