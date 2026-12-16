import type { TargetAndTransition } from 'motion/react';
import { FennecAgeMode, FennecMotion } from '../../data/fennec/phraseTypes';

export interface FennecMotionConfig {
  animate: TargetAndTransition;
  leftEar: TargetAndTransition;
  rightEar: TargetAndTransition;
}

export function getFennecMotionProps(
  motionState: FennecMotion,
  ageMode: FennecAgeMode,
  reducedMotion: boolean | null
): FennecMotionConfig {
  if (reducedMotion) {
    return {
      animate: { opacity: 1, y: 0, rotate: 0, scale: 1, transition: { duration: 0.15 } },
      leftEar: { rotate: 0, transition: { duration: 0.1 } },
      rightEar: { rotate: 0, transition: { duration: 0.1 } },
    };
  }

  const intensity = ageMode === 'kids' ? 1.2 : ageMode === 'university' ? 0.72 : 1.0;

  switch (motionState) {
    case 'listening':
      return {
        animate: {
          y: -2 * intensity,
          scale: 1.03,
          rotate: 0,
          opacity: 1,
          transition: { duration: 0.28, ease: 'easeOut' },
        },
        leftEar: {
          rotate: [0, -6, 0],
          transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' },
        },
        rightEar: {
          rotate: [0, 6, 0],
          transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' },
        },
      };

    case 'success':
      return {
        animate: {
          y: [0, -9 * intensity, 0, -4 * intensity, 0],
          scale: [1, 1.07, 1, 1.03, 1],
          rotate: [0, -3 * intensity, 3 * intensity, 0],
          opacity: 1,
          transition: { duration: 0.68, ease: 'easeOut' },
        },
        leftEar: {
          rotate: [0, -10, 4, -6, 0],
          transition: { duration: 0.65, ease: 'easeOut' },
        },
        rightEar: {
          rotate: [0, 10, -4, 6, 0],
          transition: { duration: 0.65, ease: 'easeOut' },
        },
      };

    case 'retry_success':
      return {
        animate: {
          y: [0, -11 * intensity, 0, -5 * intensity, 0],
          scale: [1, 1.09, 1, 1.04, 1],
          rotate: [0, 4 * intensity, -4 * intensity, 0],
          opacity: 1,
          transition: { duration: 0.75, ease: 'easeOut' },
        },
        leftEar: {
          rotate: [0, -12, 5, -5, 0],
          transition: { duration: 0.7, ease: 'easeOut' },
        },
        rightEar: {
          rotate: [0, 12, -5, 5, 0],
          transition: { duration: 0.7, ease: 'easeOut' },
        },
      };

    case 'error':
      return {
        animate: {
          rotate: [0, -3.5 * intensity, 3.5 * intensity, 0],
          y: [0, 2, 0],
          scale: 1,
          opacity: 1,
          transition: { duration: 0.48, ease: 'easeInOut' },
        },
        leftEar: {
          rotate: 4,
          transition: { duration: 0.3 },
        },
        rightEar: {
          rotate: -4,
          transition: { duration: 0.3 },
        },
      };

    case 'hint':
      return {
        animate: {
          rotate: [0, 4 * intensity, 2 * intensity],
          y: [0, -3, -1],
          scale: 1.02,
          opacity: 1,
          transition: { duration: 0.4, ease: 'easeOut' },
        },
        leftEar: {
          rotate: -7,
          transition: { duration: 0.35 },
        },
        rightEar: {
          rotate: 3,
          transition: { duration: 0.35 },
        },
      };

    case 'funny':
      return {
        animate: {
          rotate: [0, -8 * intensity, 8 * intensity, -5 * intensity, 0],
          y: [0, -6 * intensity, 0, -3 * intensity, 0],
          scale: [1, 1.06, 0.98, 1.03, 1],
          opacity: 1,
          transition: { duration: 0.7, ease: 'easeInOut' },
        },
        leftEar: {
          rotate: [0, -14, 6, 0],
          transition: { duration: 0.65 },
        },
        rightEar: {
          rotate: [0, 12, -8, 0],
          transition: { duration: 0.65 },
        },
      };

    case 'idle':
    default:
      return {
        animate: {
          y: [0, -2, 0],
          scale: 1,
          rotate: 0,
          opacity: 1,
          transition: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        },
        leftEar: {
          rotate: [0, -2, 0],
          transition: { duration: 4.0, repeat: Infinity, ease: 'easeInOut' },
        },
        rightEar: {
          rotate: [0, 2, 0],
          transition: { duration: 4.0, repeat: Infinity, ease: 'easeInOut' },
        },
      };
  }
}
