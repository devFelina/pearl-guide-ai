export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export function staggerDelay(index: number, step = 0.08) {
  return { transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: index * step } };
}
