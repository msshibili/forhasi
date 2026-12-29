import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, MailOpen, Sparkles } from 'lucide-react';

/**
 * SCREEN 3: Sealed Envelope
 * Soft pastel blush envelope with embossed heart wax seal, gentle floating
 * motion, and a cinematic multi-stage 3D opening reveal.
 */
export default function Envelope({ config, onOpenComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'unsealing' | 'opening' | 'lifting'

  const handleOpen = () => {
    if (stage !== 'sealed') return;

    if (prefersReducedMotion) {
      setStage('opening');
      window.setTimeout(() => onOpenComplete(), 380);
      return;
    }

    setStage('unsealing');
    window.setTimeout(() => setStage('opening'), 450);
    window.setTimeout(() => setStage('lifting'), 1050);
    window.setTimeout(() => onOpenComplete(), 2150);
  };

  const isUnsealed = stage !== 'sealed';
  const isFlapOpen = stage === 'opening' || stage === 'lifting';
  const isLetterLifting = stage === 'lifting';

  return (
    <motion.section
      key="envelope-screen"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03, transition: { duration: 0.45 } }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-5 py-16 text-center sm:px-8"
      aria-labelledby="envelope-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mb-10 max-w-xl sm:mb-12"
      >
        <h2
          id="envelope-heading"
          className="font-handwriting text-[2.6rem] leading-[1.15] text-[#6d3e50] sm:text-[3.4rem]"
        >
          {config.heading}
        </h2>
        <p className="mt-3 font-display text-lg italic text-[#755864] sm:text-xl">
          {config.subtitle}
        </p>
      </motion.div>

      {/* Interactive realistic envelope */}
      <motion.div
        animate={
          !isUnsealed && !prefersReducedMotion
            ? { y: [0, -8, 0] }
            : { y: 0 }
        }
        transition={
          !isUnsealed && !prefersReducedMotion
            ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.4 }
        }
        className="relative mx-auto w-full max-w-[23rem] sm:max-w-[27rem]"
        style={{ perspective: '1200px' }}
      >
        {/* Ground shadow beneath floating envelope */}
        <motion.div
          aria-hidden="true"
          animate={
            !isUnsealed && !prefersReducedMotion
              ? { scale: [1, 0.92, 1], opacity: [0.42, 0.28, 0.42] }
              : { scale: 0.95, opacity: 0.25 }
          }
          transition={{ duration: 4.4, repeat: isUnsealed ? 0 : Infinity, ease: 'easeInOut' }}
          className="mx-auto mt-1 h-6 w-[76%] rounded-full bg-[#8e5869]/25 blur-xl"
          style={{ position: 'absolute', bottom: '-24px', left: '12%' }}
        />

        {/* Envelope body (aspect 16:10.5) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open sealed letter envelope"
          onClick={handleOpen}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              handleOpen();
            }
          }}
          className="group relative aspect-[16/10.5] w-full cursor-pointer select-none focus-visible:rounded-2xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Back interior wall */}
          <div className="envelope-lining absolute inset-0 overflow-hidden rounded-xl border border-[#dfbec8]/80 shadow-[0_26px_54px_-18px_rgba(110,60,78,0.34)]" />

          {/* Rising cream letter card nestled inside */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              isLetterLifting
                ? { y: '-56%', scale: 1.03, opacity: 1 }
                : isFlapOpen
                ? { y: '-22%', scale: 1, opacity: 1 }
                : { y: '6%', scale: 0.96, opacity: 0.96 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="letter-sheet absolute left-[6%] right-[6%] top-[10%] z-10 flex h-[84%] flex-col items-center justify-center rounded-lg border border-[#e6d1be] px-6 text-center"
          >
            <span className="font-handwriting text-2xl text-[#8d4f63] sm:text-3xl">
              {config.recipientLabel}
            </span>
            <span className="mt-3 h-px w-20 bg-[#d8b98e]/60" />
            <div className="mt-3 flex w-full max-w-[14rem] flex-col gap-1.5 opacity-45">
              <div className="h-1.5 w-full rounded-full bg-[#cdb4b8]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#cdb4b8]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#cdb4b8]" />
            </div>
          </motion.div>

          {/* Left side flap */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-xl"
            style={{
              clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
              background: 'linear-gradient(125deg, #f8e4e8 0%, #f1d3dc 100%)',
              filter: 'drop-shadow(1px 0 0 rgba(212, 174, 186, 0.5))',
            }}
          />

          {/* Right side flap */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-xl"
            style={{
              clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
              background: 'linear-gradient(235deg, #f7e2e7 0%, #efd0da 100%)',
              filter: 'drop-shadow(-1px 0 0 rgba(212, 174, 186, 0.5))',
            }}
          />

          {/* Bottom pocket flap */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-xl"
            style={{
              clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              background: 'linear-gradient(180deg, #fae8ec 0%, #f2d5de 100%)',
              boxShadow: 'inset 0 2px 6px rgba(255, 255, 255, 0.7)',
            }}
          />

          {/* Tiny crisp seam lines */}
          <svg
            viewBox="0 0 100 66"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-35"
            aria-hidden="true"
          >
            <path d="M0 66 L50 31.7 L100 66" fill="none" stroke="#c89aa9" strokeWidth="0.4" />
            <path d="M0 0 L50 34.3 L100 0" fill="none" stroke="#c89aa9" strokeWidth="0.3" />
          </svg>

          {/* Animated Top Flap (flips upward in 3D) */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ rotateX: isFlapOpen ? -175 : 0 }}
            transition={{ duration: 0.72, ease: [0.32, 0.08, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-[56%] origin-top"
            style={{
              zIndex: isFlapOpen ? 5 : 30,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Outer blush face of top flap */}
            <div
              className="absolute inset-0 rounded-t-xl"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(180deg, #fcf0f2 0%, #f3d7df 75%, #ecc9d4 100%)',
                filter: 'drop-shadow(0 6px 10px rgba(130, 72, 92, 0.16))',
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Inner lined face seen once flipped open */}
            <div
              className="envelope-lining absolute inset-0 rounded-t-xl"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
              }}
            />
          </motion.div>

          {/* Embossed Heart Wax Seal */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              isUnsealed
                ? { scale: [1, 1.15, 0.4], opacity: [1, 0.9, 0], y: -22 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-[53%] z-40 flex h-[4.4rem] w-[4.4rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full sm:h-[4.9rem] sm:w-[4.9rem]"
          >
            <div className="wax-seal relative flex h-full w-full items-center justify-center rounded-full border-2 border-[#b55e72]/60 transition-transform duration-300 group-hover:scale-105">
              {/* Embossed inner ring */}
              <div className="flex h-[74%] w-[74%] items-center justify-center rounded-full border border-[#f5cad3]/45 shadow-[inset_0_2px_4px_rgba(70,22,34,0.35)]">
                <Heart
                  className="h-6 w-6 text-[#fbe4e9] drop-shadow-[0_1px_1px_rgba(70,22,34,0.5)] sm:h-7 sm:w-7"
                  fill="#f4ccd6"
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </motion.div>

          {/* Subtle sparkle burst on unseal */}
          {stage === 'unsealing' && !prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], scale: [0.7, 1.35, 1.65] }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2 text-[#d9b485]"
            >
              <Sparkles className="h-14 w-14" strokeWidth={1.3} />
            </motion.div>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-14 sm:mt-16"
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={isUnsealed}
          className="dreamy-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-9 py-3.5 font-display text-lg font-medium tracking-[0.06em] disabled:cursor-default disabled:opacity-80 sm:px-10 sm:py-4 sm:text-xl"
        >
          <MailOpen className="h-4 w-4 text-[#fff3e8]" strokeWidth={1.8} />
          <span>{isUnsealed ? 'Opening Your Letter...' : config.buttonLabel}</span>
        </button>
      </motion.div>
    </motion.section>
  );
}
