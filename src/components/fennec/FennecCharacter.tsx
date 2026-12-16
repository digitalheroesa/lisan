import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FennecAgeMode, FennecMotion } from '../../data/fennec/phraseTypes';
import { getFennecMotionProps } from './FennecAnimations';
import { useFennecAudioStatus } from '../../services/fennecAudioGuard';

interface FennecCharacterProps {
  motionState: FennecMotion;
  ageMode: FennecAgeMode;
  onClick?: () => void;
  title?: string;
}

export const FennecCharacter: React.FC<FennecCharacterProps> = ({
  motionState,
  ageMode,
  onClick,
  title = 'مرافق التعلّم الفنك',
}) => {
  const reducedMotion = useReducedMotion();
  const { isLoading, isSpeaking } = useFennecAudioStatus();
  const motionProps = getFennecMotionProps(motionState, ageMode, reducedMotion);

  const isSuccess = motionState === 'success' || motionState === 'retry_success';
  const isListening = motionState === 'listening';
  const isFunny = motionState === 'funny';
  const isHint = motionState === 'hint';
  const isError = motionState === 'error';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      animate={motionProps.animate}
      whileHover={reducedMotion ? undefined : { scale: 1.05 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center border shadow-xl cursor-pointer transition-colors select-none ${
        isSuccess
          ? 'bg-[#17130a] border-emerald-400/70 shadow-emerald-950/50'
          : isListening
          ? 'bg-[#1a150b] border-[#c5a059] shadow-[#c5a059]/20'
          : isFunny
          ? 'bg-[#181209] border-amber-400/70'
          : 'bg-[#14110b] border-[#c5a059]/55 hover:border-[#c5a059]'
      }`}
    >
      {/* Subtle listening pulse ring */}
      {isListening && !reducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.15, 0.55] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-2xl border-2 border-[#c5a059]"
        />
      )}

      {/* Custom SVG Algerian Fennec Fox */}
      <svg
        viewBox="0 0 80 80"
        className="w-12 h-12 sm:w-14 sm:h-14 overflow-visible"
        aria-hidden="true"
      >
        {/* Left Giant Fennec Ear */}
        <motion.g
          style={{ transformOrigin: '27px 34px' }}
          animate={motionProps.leftEar}
        >
          <path
            d="M28 34 L10 9 C9 6 12 4 15 6 L34 23 Z"
            fill="#d9a554"
            stroke="#8f682b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M27 31 L14 12 L31 24 Z"
            fill="#f2c6a0"
          />
        </motion.g>

        {/* Right Giant Fennec Ear */}
        <motion.g
          style={{ transformOrigin: '53px 34px' }}
          animate={motionProps.rightEar}
        >
          <path
            d="M52 34 L70 9 C71 6 68 4 65 6 L46 23 Z"
            fill="#d9a554"
            stroke="#8f682b"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M53 31 L66 12 L49 24 Z"
            fill="#f2c6a0"
          />
        </motion.g>

        {/* Head Base */}
        <path
          d="M22 40 C22 28 30 22 40 22 C50 22 58 28 58 40 C58 53 49 62 40 64 C31 62 22 53 22 40 Z"
          fill="#e2b163"
          stroke="#8f682b"
          strokeWidth="1.6"
        />

        {/* Soft Cream Cheeks & Chin Mask */}
        <path
          d="M23 43 C25 54 33 61 40 63 C47 61 55 54 57 43 C52 40 46 43 40 46 C34 43 28 40 23 43 Z"
          fill="#f8ead1"
        />

        {/* Subtle Forehead Diamond Accent */}
        <path
          d="M40 25 L42.5 29 L40 32 L37.5 29 Z"
          fill="#c58b3b"
          opacity="0.7"
        />

        {/* Eyes & Eyebrows per motion state */}
        {isSuccess ? (
          <>
            {/* Joyful crescent eyes */}
            <path
              d="M28.5 39 Q32 34.5 35.5 39"
              fill="none"
              stroke="#24190e"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M44.5 39 Q48 34.5 51.5 39"
              fill="none"
              stroke="#24190e"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Rosy happy cheeks */}
            <ellipse cx="27" cy="45" rx="3" ry="1.7" fill="#e58d7c" opacity="0.75" />
            <ellipse cx="53" cy="45" rx="3" ry="1.7" fill="#e58d7c" opacity="0.75" />
          </>
        ) : isFunny ? (
          <>
            {/* Playful wink left eye + bright right eye */}
            <path
              d="M28.5 39 Q32 36 35.5 39"
              fill="none"
              stroke="#24190e"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="48" cy="38.5" r="3.4" fill="#24190e" />
            <circle cx="49" cy="37.2" r="1.2" fill="#ffffff" />
            <ellipse cx="27" cy="45" rx="2.8" ry="1.6" fill="#e58d7c" opacity="0.6" />
          </>
        ) : (
          <>
            {/* Expressive dark eyes */}
            <circle cx="32" cy="38.5" r={isListening ? 3.8 : 3.3} fill="#24190e" />
            <circle cx="48" cy="38.5" r={isListening ? 3.8 : 3.3} fill="#24190e" />
            <circle cx="33.1" cy="37.2" r="1.2" fill="#ffffff" />
            <circle cx="49.1" cy="37.2" r="1.2" fill="#ffffff" />

            {/* Soft empathetic brows on error / raised brow on hint */}
            {isError && (
              <>
                <path d="M28 33 Q32 31.5 35 33.5" fill="none" stroke="#6c4b1e" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M45 33.5 Q48 31.5 52 33" fill="none" stroke="#6c4b1e" strokeWidth="1.6" strokeLinecap="round" />
              </>
            )}
            {isHint && (
              <>
                <path d="M28 33 Q32 30 35.5 32.5" fill="none" stroke="#6c4b1e" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M45 33.5 L51.5 33.5" fill="none" stroke="#6c4b1e" strokeWidth="1.6" strokeLinecap="round" />
              </>
            )}
          </>
        )}

        {/* Cute Dark Nose */}
        <path
          d="M37.5 47.5 Q40 46 42.5 47.5 Q41.5 50.8 40 51.2 Q38.5 50.8 37.5 47.5 Z"
          fill="#24190e"
        />

        {/* Mouth Expression */}
        {isSuccess ? (
          <path
            d="M35.5 53.2 Q40 57.5 44.5 53.2"
            fill="none"
            stroke="#24190e"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : isFunny ? (
          <path
            d="M36 53.5 Q40.5 56.5 44.5 52.2"
            fill="none"
            stroke="#24190e"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : isError ? (
          <path
            d="M37 54.5 Q40 53.2 43 54.5"
            fill="none"
            stroke="#24190e"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M36.8 53.5 Q40 55.6 43.2 53.5"
            fill="none"
            stroke="#24190e"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        )}

        {/* Sparkle badge for hint / success */}
        {(isSuccess || isHint) && (
          <path
            d="M66 19 L67.6 22.8 L71.4 24.4 L67.6 26 L66 29.8 L64.4 26 L60.6 24.4 L64.4 22.8 Z"
            fill="#f5cf6e"
          />
        )}
      </svg>

      {/* Small bottom badge */}
      <span className="absolute -bottom-1.5 px-1.5 py-0.5 rounded-md bg-[#0d0d0d] border border-[#c5a059]/45 text-[9px] font-serif font-bold text-[#e5d2a7] leading-none">
        {isListening
          ? 'أستمع...'
          : isLoading
          ? 'تحميل...'
          : isSpeaking
          ? 'يتحدث...'
          : 'الفنك'}
      </span>
    </motion.button>
  );
};
