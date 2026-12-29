import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';

/**
 * Soft loading veil with a small animated heart.
 */
export default function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fdf6f2]"
      role="status"
      aria-live="polite"
      aria-label="Preparing your surprise"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(247, 221, 226, 0.72) 0%, rgba(230, 221, 240, 0.42) 45%, rgba(253, 248, 243, 0.95) 80%)',
        }}
      />

      <motion.div
        className="relative flex items-center justify-center"
        initial={{ scale: 0.9, opacity: 0.8 }}
        animate={
          prefersReducedMotion
            ? { scale: 1, opacity: 1 }
            : { scale: [0.94, 1.12, 0.96, 1.08, 0.96], opacity: [0.85, 1, 0.9, 1, 0.9] }
        }
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute h-20 w-20 rounded-full bg-[#f2c5d0]/45 blur-xl" />
        <Heart
          className="relative h-10 w-10 text-[#b5687a] drop-shadow-[0_6px_16px_rgba(181,104,122,0.3)]"
          fill="#c98291"
          strokeWidth={1.6}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="relative mt-5 font-display text-base tracking-[0.14em] text-[#755864]"
      >
        Preparing your little surprise...
      </motion.p>
    </motion.div>
  );
}
