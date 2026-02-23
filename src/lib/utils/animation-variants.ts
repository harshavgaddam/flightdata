import type { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 200, damping: 20 },
  },
};

export const slideInRight: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: '0%',
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  exit: { x: '100%', transition: { duration: 0.2 } },
};

export const cabinTransition: Variants = {
  enter: { x: 50, opacity: 0 },
  center: { x: 0, opacity: 1, transition: { duration: 0.3 } },
  exit: { x: -50, opacity: 0, transition: { duration: 0.2 } },
};
