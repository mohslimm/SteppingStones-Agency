// ─────────────────────────────────────────────────────────────────────────────
// Framer Motion Variants — Stepping Stones Agency
// Identical timing system as the flyer (Quiet Luxury Antigravity standard)
// ─────────────────────────────────────────────────────────────────────────────

export const DURATION = { fast: 0.15, base: 0.3, slow: 0.6, cinematic: 1.2 };
export const EASE = {
  smooth: [0.22, 1, 0.36, 1],
  snap:   [0.34, 1.56, 0.64, 1],
};

/** Page / section container — staggered children 0.08s */
export const containerVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/** Fade up — used for headings, text blocks, CTAs */
export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE.smooth },
  },
};

/** Fade + subtle scale — used for cards entering viewport */
export const fadeInScale = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASE.smooth },
  },
};

/** whileHover lift */
export const cardHover = {
  y: -6,
  transition: { duration: 0.25, ease: EASE.smooth },
};

/** Staggered list item variant (used with containerVariants) */
export const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100 },
  },
};

/** Page transition — for PageTransition.jsx with AnimatePresence */
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25, ease: 'easeOut' },
};