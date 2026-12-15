import type { Transition, Variants } from "motion/react";

export const HPAD_EASE: [number, number, number, number] = [0.2, 0.7, 0.1, 1];
export const HPAD_EASE_IO: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const editorialTransition: Transition = {
  duration: 0.9,
  ease: HPAD_EASE,
};

export const lineRevealVariants: Variants = {
  hidden: { y: "130%" },
  visible: (delay = 0) => ({
    y: "0%",
    transition: {
      duration: 1.1,
      delay,
      ease: HPAD_EASE,
    },
  }),
};

export const riseInVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      delay,
      ease: HPAD_EASE,
    },
  }),
};

export const modalScrimVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: HPAD_EASE },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.35, ease: HPAD_EASE },
  },
};

export const modalDrawerVariants: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: { duration: 0.65, ease: HPAD_EASE },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.5, ease: HPAD_EASE },
  },
};

export const modalSheetMobileVariants: Variants = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: { duration: 0.55, ease: HPAD_EASE },
  },
  exit: {
    y: "100%",
    transition: { duration: 0.4, ease: HPAD_EASE },
  },
};
