import type { Transition } from 'motion/react';

export const TRANSITIONS = {
  preloaderCurtain: {
    type: 'tween',
    duration: 1.0,
    ease: [0.65, 0, 0, 0.98],
  } satisfies Transition,

  preloaderExit: {
    type: 'tween',
    duration: 0.75,
    ease: [0.65, 0, 0, 0.98],
  } satisfies Transition,

  preloaderBrandChar: {
    type: 'spring',
    bounce: 0,
    duration: 1.0,
  } satisfies Transition,

  navMorph: {
    type: 'spring',
    bounce: 0,
    delay: 0,
    duration: 0.7,
  } satisfies Transition,

  menuBars: {
    type: 'spring',
    damping: 40,
    stiffness: 600,
    mass: 1,
  } satisfies Transition,

  buttonMagneticSweep: {
    type: 'spring',
    damping: 60,
    stiffness: 500,
    mass: 1,
  } satisfies Transition,

  underlineCollapse: {
    type: 'spring',
    bounce: 0,
    duration: 0.4,
  } satisfies Transition,

  heroBgEntrance: {
    type: 'spring',
    bounce: 0,
    delay: 2.2,
    duration: 3.0,
  } satisfies Transition,

  heroBgLoop: {
    type: 'tween',
    duration: 20,
    ease: [0, 0, 1, 1],
    repeat: Infinity,
    repeatType: 'loop',
    repeatDelay: 0,
  } satisfies Transition,

  heroTitleContainer: {
    type: 'spring',
    bounce: 0.2,
    duration: 0.4,
  } satisfies Transition,

  heroWordReveal: {
    type: 'spring',
    bounce: 0,
    duration: 0.4,
  } satisfies Transition,

  aboutCharReveal: {
    type: 'spring',
    damping: 40,
    stiffness: 120,
    mass: 1,
  } satisfies Transition,

  aboutPhotoSlide: {
    type: 'spring',
    damping: 30,
    stiffness: 120,
    mass: 1,
  } satisfies Transition,

  aboutParagraph: {
    type: 'spring',
    bounce: 0.2,
    duration: 1.5,
  } satisfies Transition,

  aboutStats: {
    type: 'spring',
    damping: 30,
    stiffness: 130,
    delay: 0.1,
  } satisfies Transition,

  sectionLeadTarget: {
    type: 'spring',
    bounce: 0.2,
    delay: 0.4,
    duration: 1.5,
  } satisfies Transition,

  cardFadeUpQ: {
    type: 'tween',
    duration: 0.6,
    ease: [0.44, 0, 0.56, 1],
  } satisfies Transition,

  cardFadeUpKr: {
    type: 'tween',
    duration: 0.5,
    ease: [0.44, 0, 0.56, 1],
  } satisfies Transition,

  servicesEnterImage: {
    type: 'spring',
    damping: 30,
    stiffness: 205,
    mass: 1,
  } satisfies Transition,

  servicesEnterList: {
    type: 'spring',
    damping: 30,
    stiffness: 205,
    mass: 1,
    delay: 0.4,
  } satisfies Transition,

  serviceRowHover: {
    type: 'tween',
    delay: 0,
    duration: 0.4,
    ease: [0.9, 0.01, 0.51, 1],
  } satisfies Transition,

  serviceRowTextAppear: {
    type: 'spring',
    damping: 60,
    delay: 0,
    mass: 1,
    stiffness: 360,
  } satisfies Transition,

  partnerCycle: {
    type: 'spring',
    bounce: 0.2,
    duration: 0.4,
  } satisfies Transition,

  detailMetaEnter: {
    type: 'spring',
    damping: 20,
    stiffness: 150,
    delay: 0.25,
  } satisfies Transition,

  detailSectionEnter: {
    type: 'spring',
    damping: 20,
    stiffness: 150,
    mass: 1,
    delay: 0.3,
  } satisfies Transition,

  detailHeroWord: {
    type: 'spring',
    bounce: 0,
    duration: 0.9,
  } satisfies Transition,

  lineSplitPrimary: {
    type: 'tween',
    delay: 0,
    duration: 0.6,
    ease: [0.44, 0, 0.23, 1.09],
  } satisfies Transition,

  lineSplitSecondary: {
    type: 'tween',
    delay: 0,
    duration: 0.4,
    ease: [0.44, 0, 0.56, 1],
  } satisfies Transition,

  upNextCard: {
    type: 'tween',
    delay: 0,
    duration: 0.5,
    ease: [0.12, 0.23, 0.5, 1],
  } satisfies Transition,

  footerEntrance: {
    type: 'spring',
    bounce: 0.1,
    delay: 0.9,
    duration: 1.1,
  } satisfies Transition,
};
