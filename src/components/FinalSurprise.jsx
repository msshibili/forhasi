import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Heart, RotateCcw, Sparkles, Star } from 'lucide-react';

/**
 * SCREEN 5: Final Surprise
 * Gentle celebratory finale with floating hearts, soft stars, and a
 * configurable personal closing message.
 */
export default function FinalSurprise({ config, onReadAgain, onRestart }) {
  const prefersReducedMotion = useReducedMotion();

  const celebrationItems = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: `celeb-${i}`,
        left: `${6 + ((i * 7.2) % 88)}%`,
        delay: (i * 0.42) % 3.2,
        duration: 4.8 + (i % 4) * 0.9,
        size: 12 + ((i * 4) % 12),
        type: i % 3 === 0 ? 'star' : 'heart',
        color:
          i % 3 === 0
            ? 'text-[#d8b482]'
            : i % 3 === 1
            ? 'text-[#d88fa1]'
            : 'text-[#bfa6d6]',
      })),
    []
  );

  return (
    <motion.section
      key="final-screen"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-5 py-16 sm:px-8"
      aria-labelledby="final-heading"
    >
      {/* Gentle rising hearts and twinkling stars around the closing card */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          {celebrationItems.map((item) => (
            <motion.span
              key={item.id}
              initial={{ opacity: 0, y: '92vh', scale: 0.7 }}
              animate={{
                opacity: [0, 0.72, 0.65, 0],
                y: ['92vh', '52vh', '16vh', '-8vh'],
                scale: [0.7, 1.05, 0.95, 0.8],
                x: [0, item.type === 'heart' ? 18 : -16, 0],
              }}
              transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute ${item.color}`}
              style={{ left: item.left }}
            >
              {item.type === 'star' ? (
                <Star style={{ width: item.size, height: item.size }} fill="currentColor" strokeWidth={1} />
              ) : (
                <Heart style={{ width: item.size, height: item.size }} fill="currentColor" strokeWidth={1} />
              )}
            </motion.span>
          ))}
        </div>
      )}

      <div className="dreamy-card relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center overflow-hidden rounded-[2.2rem] px-7 py-14 text-center sm:px-14 sm:py-16">
        <div
          className="pointer-events-none absolute inset-3 rounded-[1.7rem] border border-[#c8a87e]/24 sm:inset-4"
          aria-hidden="true"
        />

        {/* Blooming glowing heart emblem */}
        <div className="relative mb-7 flex h-24 w-24 items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.25, 1], opacity: [0.35, 0.6, 0.35] }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f6c8d3] to-[#dfd0ee] blur-xl"
          />
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/90 bg-gradient-to-br from-[#fff9fa] to-[#f8e6ec] shadow-[0_14px_30px_-10px_rgba(181,104,122,0.4)]"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="h-8 w-8 text-[#b5687a]" fill="#cf8697" strokeWidth={1.4} />
            </motion.span>
          </motion.div>
          <Sparkles
            aria-hidden="true"
            className="absolute right-0 top-1 h-5 w-5 text-[#c8a87e]"
            strokeWidth={1.5}
          />
          <Sparkles
            aria-hidden="true"
            className="absolute bottom-2 left-0 h-4 w-4 text-[#bfa6d6]"
            strokeWidth={1.5}
          />
        </div>

        {config.eyebrow && (
          <p className="mb-3 font-display text-xs uppercase tracking-[0.26em] text-[#9b7483] sm:text-sm">
            {config.eyebrow}
          </p>
        )}

        <h2
          id="final-heading"
          className="font-handwriting text-[2.75rem] leading-[1.15] text-[#6d3e50] sm:text-[3.75rem]"
        >
          {config.heading}
        </h2>

        <p className="mt-6 max-w-lg font-body text-[1.03rem] leading-[1.9] text-[#553b46] sm:text-[1.1rem]">
          {config.message}
        </p>

        {config.signature && (
          <p className="mt-7 font-script text-[1.75rem] text-[#8d4c61] sm:text-[2.1rem]">
            {config.signature}
          </p>
        )}

        {config.subMessage && (
          <p className="mt-4 rounded-full bg-[#f7e8ec]/60 px-4 py-1.5 text-[11px] text-[#876874]">
            {config.subMessage}
          </p>
        )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReadAgain}
            className="dreamy-button inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 font-display text-base font-medium tracking-[0.05em] sm:text-lg"
          >
            <BookOpen className="h-4 w-4 text-[#fff3e8]" />
            <span>{config.replayLetterLabel}</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e3c7cf] bg-white/80 px-6 py-3 font-display text-base font-medium text-[#75495a] transition-colors hover:bg-[#fff4f6] hover:text-[#a6596b] sm:text-lg"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{config.restartLabel}</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
