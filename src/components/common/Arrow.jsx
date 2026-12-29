import { ArrowRight, ArrowUpRight } from 'lucide-react';

/** Directional arrow that mirrors in RTL through the global `.arrow` rule. */
export function Arrow({ size = 16, strokeWidth = 1.6 }) {
  return <ArrowRight size={size} strokeWidth={strokeWidth} className="arrow" aria-hidden="true" />;
}

/** External-link arrow (never mirrored). */
export function ArrowUp({ size = 15, strokeWidth = 1.8 }) {
  return <ArrowUpRight size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
