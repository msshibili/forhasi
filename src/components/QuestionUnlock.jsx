import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Heart, KeyRound, Sparkles } from 'lucide-react';

/**
 * Normalizes input so comparison ignores case differences and extra spaces.
 */
function normalizeAnswer(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * SCREEN 2: Special Question Unlock
 * Playful client-side question card with gentle animated feedback.
 */
export default function QuestionUnlock({ config, onUnlock, onBack }) {
  const prefersReducedMotion = useReducedMotion();
  const [answer, setAnswer] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'success'

  const acceptedSet = useMemo(() => {
    const raw = Array.isArray(config.acceptedAnswers)
      ? config.acceptedAnswers
      : [config.acceptedAnswers];
    return new Set(raw.map(normalizeAnswer).filter(Boolean));
  }, [config.acceptedAnswers]);

  const errorMessage = useMemo(() => {
    const messages = config.wrongAnswerMessages?.length
      ? config.wrongAnswerMessages
      : ['Not quite yet — take a soft breath and try again.'];
    return messages[Math.max(0, (attempts - 1) % messages.length)];
  }, [attempts, config.wrongAnswerMessages]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === 'success') return;

    const cleaned = normalizeAnswer(answer);
    if (cleaned && acceptedSet.has(cleaned)) {
      setStatus('success');
      window.setTimeout(() => {
        onUnlock();
      }, prefersReducedMotion ? 220 : 950);
    } else {
      setAttempts((count) => count + 1);
      setShakeKey((k) => k + 1);
      setStatus('error');
    }
  };

  return (
    <motion.section
      key="question-screen"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16, transition: { duration: 0.42 } }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full items-center justify-center px-5 py-16 sm:px-8"
      aria-labelledby="question-heading"
    >
      <div className="w-full max-w-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-sm tracking-wide text-[#7e5e6b] transition-colors hover:bg-white/55 hover:text-[#a6596b]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <motion.div
          key={shakeKey}
          animate={
            status === 'error' && !prefersReducedMotion
              ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.48, ease: 'easeInOut' }}
          className="dreamy-card relative overflow-hidden rounded-[2rem] px-7 py-10 text-center sm:px-11 sm:py-12"
        >
          <div
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#c8a87e]/22"
            aria-hidden="true"
          />

          <div className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#edd0d7] bg-[#fff8f9]/95 text-[#b5687a] shadow-[0_8px_20px_-8px_rgba(181,104,122,0.3)]">
            {status === 'success' ? (
              <Heart className="h-5 w-5 fill-[#c98291] text-[#b5687a]" />
            ) : (
              <KeyRound className="h-5 w-5" strokeWidth={1.6} />
            )}
          </div>

          <h2
            id="question-heading"
            className="relative font-handwriting text-[2.45rem] leading-[1.18] text-[#6d3e50] sm:text-[3.1rem]"
          >
            {config.heading}
          </h2>

          <p className="relative mx-auto mt-3 max-w-md font-display text-[1.15rem] leading-relaxed text-[#5c404b] sm:text-[1.28rem]">
            {config.prompt}
          </p>

          <form onSubmit={handleSubmit} className="relative mt-7 flex flex-col gap-4" noValidate>
            <label htmlFor="secret-answer-input" className="sr-only">
              Your answer
            </label>
            <input
              id="secret-answer-input"
              type="text"
              value={answer}
              onChange={(event) => {
                setAnswer(event.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder={config.placeholder}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              disabled={status === 'success'}
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'question-feedback' : undefined}
              className="w-full rounded-full border border-[#e3c7cf] bg-[#fffdf9]/92 px-5 py-3.5 text-center font-body text-base text-[#4a333d] placeholder-[#b196a1] shadow-[inset_0_2px_6px_rgba(111,70,88,0.06)] transition-all focus:border-[#c98291] focus:bg-white focus:shadow-[0_0_0_4px_rgba(201,130,145,0.16)] disabled:opacity-75"
            />

            <button
              type="submit"
              disabled={status === 'success'}
              className="dreamy-button inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-lg font-medium tracking-[0.06em] disabled:cursor-default disabled:opacity-90"
            >
              {status === 'success' ? (
                <>
                  <Sparkles className="h-4 w-4 text-[#fff3e8]" />
                  <span>Unlocked</span>
                </>
              ) : (
                <span>{config.buttonLabel}</span>
              )}
            </button>
          </form>

          <div className="relative mt-4 min-h-[2.2rem]" aria-live="polite" id="question-feedback">
            <AnimatePresence mode="wait">
              {status === 'error' && (
                <motion.p
                  key={`error-${attempts}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="font-display text-base italic text-[#a35668]"
                >
                  {errorMessage}
                </motion.p>
              )}

              {status === 'success' && (
                <motion.p
                  key="success-msg"
                  initial={{ opacity: 0, scale: 0.94, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 font-display text-lg italic text-[#8a4d60]"
                >
                  <Sparkles className="h-4 w-4 text-[#c8a87e]" />
                  <span>{config.successMessage}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {config.hint && (
            <p className="relative mt-2 rounded-2xl bg-[#f7e7eb]/55 px-4 py-2 text-xs leading-relaxed text-[#7c5c69]">
              {config.hint}
            </p>
          )}

          {config.securityNote && (
            <p className="relative mt-4 text-[11px] leading-relaxed text-[#9e818c]">
              {config.securityNote}
            </p>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
