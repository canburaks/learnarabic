/**
 * Motion tokens (mirrors docs/DESIGN.md → "Motion"). Components must use these
 * instead of inline numbers so timing stays consistent site-wide.
 */
export const Duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.35,
  slow: 0.6,
  glyphStroke: 1.6,
  glyphFill: 0.5,
} as const;

export const Ease = {
  standard: [0.2, 0, 0, 1] as const,
  emphasized: [0.3, 0, 0, 1.1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const Spring = {
  gentle: { type: "spring", stiffness: 220, damping: 26 } as const,
  snappy: { type: "spring", stiffness: 420, damping: 30 } as const,
  bouncy: { type: "spring", stiffness: 360, damping: 16 } as const,
};

export const Stagger = {
  tight: 0.03,
  base: 0.06,
  loose: 0.12,
} as const;

/**
 * Wrong-answer shake. Keyframes cannot run on a spring (motion only springs between
 * two values), so pass `Shake.transition` as the per-property transition for `x`.
 */
export const Shake = {
  x: [0, -6, 6, -4, 4, 0],
  // Custom ease-in-out (the element moves while on screen): web-design MOTION-002/003.
  transition: { type: "tween", duration: 0.4, ease: [0.45, 0, 0.55, 1] } as const,
};
