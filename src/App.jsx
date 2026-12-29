import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import AmbientLayer from './components/AmbientLayer';
import LoadingScreen from './components/LoadingScreen';
import MusicPlayer from './components/MusicPlayer';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionUnlock from './components/QuestionUnlock';
import Envelope from './components/Envelope';
import LetterViewer from './components/LetterViewer';
import FinalSurprise from './components/FinalSurprise';
import { letterConfig } from './data/letterConfig';

const SCREENS = ['welcome', 'question', 'envelope', 'letter', 'final'];
const SCREEN_LABELS = {
  welcome: 'Welcome',
  question: 'Secret Question',
  envelope: 'Sealed Envelope',
  letter: 'Your Letter',
  final: 'Final Surprise',
};

export default function App() {
  const musicPlayerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(Boolean(letterConfig.effects.showLoadingScreen));
  const [screen, setScreen] = useState('welcome');
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    document.title = letterConfig.pageTitle;
  }, []);

  useEffect(() => {
    if (!letterConfig.effects.showLoadingScreen) {
      setIsLoading(false);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 220 : letterConfig.effects.loadingDurationMs;
    const timer = window.setTimeout(() => setIsLoading(false), duration);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const handleStart = async () => {
    if (letterConfig.audio.startOnFirstInteraction) {
      musicPlayerRef.current?.startIfIdle();
    }
    setScreen('question');
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
    setScreen('envelope');
  };

  const handleStepClick = (target) => {
    if (target === 'welcome' || target === 'question') {
      setScreen(target);
      return;
    }
    if (isUnlocked) {
      setScreen(target);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] w-full overflow-x-clip">
        <AmbientLayer
          enableParticles={letterConfig.effects.enableParticles}
          enableCustomCursor={letterConfig.effects.enableCustomCursor}
        />

        {/* Soft Loading Screen */}
        <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

        {/* Continuous Soft Background Music with Pause / Resume Control */}
        <MusicPlayer
          ref={musicPlayerRef}
          src={letterConfig.audio.src}
          defaultVolume={letterConfig.audio.defaultVolume}
          label={letterConfig.audio.label}
        />

        {/* Main Continuous Gift Experience */}
        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {screen === 'welcome' && (
              <WelcomeScreen
                key="welcome"
                config={letterConfig.welcome}
                onStart={handleStart}
              />
            )}

            {screen === 'question' && (
              <QuestionUnlock
                key="question"
                config={letterConfig.question}
                onUnlock={handleUnlock}
                onBack={() => setScreen('welcome')}
              />
            )}

            {screen === 'envelope' && (
              <Envelope
                key="envelope"
                config={letterConfig.envelope}
                onOpenComplete={() => setScreen('letter')}
              />
            )}

            {screen === 'letter' && (
              <LetterViewer
                key="letter"
                config={letterConfig.letter}
                onContinue={() => setScreen('final')}
                onFoldBack={() => setScreen('envelope')}
              />
            )}

            {screen === 'final' && (
              <FinalSurprise
                key="final"
                config={letterConfig.finalSurprise}
                onReadAgain={() => setScreen('letter')}
                onRestart={() => setScreen('welcome')}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Discreet minimal progress dots at the bottom */}
        {!isLoading && (
          <nav
            aria-label="Surprise journey progress"
            className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-[#fffdf9]/65 px-3 py-1.5 backdrop-blur-md"
          >
            {SCREENS.map((id) => {
              const isActive = screen === id;
              const isLocked = !isUnlocked && (id === 'envelope' || id === 'letter' || id === 'final');

              return (
                <button
                  key={id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleStepClick(id)}
                  aria-label={
                    isLocked ? `${SCREEN_LABELS[id]} (locked)` : `Go to ${SCREEN_LABELS[id]}`
                  }
                  aria-current={isActive ? 'step' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-[#b5687a]'
                      : isLocked
                      ? 'w-2 cursor-not-allowed bg-[#dcc8ce]/65'
                      : 'w-2 cursor-pointer bg-[#cfa6b2] hover:bg-[#b5687a]'
                  }`}
                />
              );
            })}
          </nav>
        )}
      </div>
    </MotionConfig>
  );
}
