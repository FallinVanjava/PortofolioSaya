import type { Transition } from "motion/react";

export const FAST_UI = 0.15;

export const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export const FAST_TRANSITION: Transition = {
  duration: FAST_UI,
  ease: EASE_OUT_EXPO,
};

export const STANDARD_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 30,
};

export const DRAWER_TRANSITION: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
};
