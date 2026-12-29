import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

/**
 * SCREEN 1: Welcome
 * Dreamy introduction with handwritten display heading, soft subtitle,
 * and gentle shimmering CTA button.
 */
export default function WelcomeScreen({ config, onStart }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16, transition: { duration: 0.45 } }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full items-center justify-center px-5 py-16 sm:px-8"
      aria-labelledby="welcome-heading"
    >
      <div className="dreamy-card relative mx-auto flex w-full max-w-2xl flex-col items-center overflow-hidden rounded-[2rem] px-7 py-14 text-center sm:rounded-[2.5rem] sm:px-14 sm:py-20">
        {/* Subtle inner hairline border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#c8a87e]/25 sm:inset-4 sm:rounded-[2rem]"
          aria-hidden="true"
        />

        {/* Delicate floating heart & sparkles emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative mb-6 flex items-center justify-center gap-3 text-[#c8a87e]"
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#c8a87e]/70 sm:w-14" />
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [-2, 2, -2] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e9c8d0]/80 bg-[#fff8f9]/90 shadow-[0_8px_20px_-8px_rgba(181,104,122,0.3)]"
          >
            <Heart className="h-4 w-4 text-[#b5687a]" fill="#d99aaa" strokeWidth={1.6} />
          </motion.span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#c8a87e]/70 sm:w-14" />
        </motion.div>

        {config.eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mb-3 font-display text-xs font-medium uppercase tracking-[0.26em] text-[#9b7382] sm:text-sm"
          >
            {config.eyebrow}
          </motion.p>
        )}

        <motion.h1
          id="welcome-heading"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="font-handwriting text-[2.85rem] leading-[1.15] text-[#6d3e50] drop-shadow-[0_2px_10px_rgba(201,130,145,0.16)] sm:text-[4rem] md:text-[4.5rem]"
        >
          {config.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mt-4 max-w-md font-display text-lg italic leading-relaxed text-[#755864] sm:text-[1.35rem]"
        >
          {config.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.56 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onStart}
            className="dreamy-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-lg font-medium tracking-[0.06em] sm:px-10 sm:py-4 sm:text-xl"
          >
            <Sparkles className="h-4 w-4 text-[#fff3e8]" strokeWidth={1.8} />
            <span>{config.buttonLabel}</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
