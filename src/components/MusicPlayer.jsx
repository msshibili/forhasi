import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { createAmbientFallback } from '../utils/ambientAudio';

/**
 * Continuous background music player with a discreet Pause / Resume control.
 * Attempts to play automatically as soon as the site loads, and silently
 * starts on the first user interaction if the browser blocks autoplay —
 * unless the visitor has explicitly paused it.
 */
const MusicPlayer = forwardRef(function MusicPlayer(
  { src, defaultVolume = 0.22, label = 'Soft Ambient Music' },
  ref
) {
  const audioRef = useRef(null);
  const fallbackRef = useRef(null);
  const startedRef = useRef(false);
  const useFallbackRef = useRef(false);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(defaultVolume);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    fallbackRef.current?.setVolume(volume);
  }, [volume]);

  const ensureFallbackStarted = async () => {
    if (userPausedRef.current) return false;
    try {
      if (!fallbackRef.current) {
        fallbackRef.current = createAmbientFallback();
      }
      await fallbackRef.current.start(volume);
      useFallbackRef.current = true;
      startedRef.current = true;
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  };

  const tryStart = async ({ force = false } = {}) => {
    if (userPausedRef.current && !force) return false;
    if (startedRef.current && !force) return true;

    if (force) {
      userPausedRef.current = false;
    }

    const audio = audioRef.current;
    if (useFallbackRef.current || !audio) {
      return ensureFallbackStarted();
    }

    try {
      audio.volume = volume;
      await audio.play();
      startedRef.current = true;
      setIsPlaying(true);
      return true;
    } catch (err) {
      // Autoplay blocked by browser policy — wait silently for first interaction
      if (err?.name === 'NotAllowedError') {
        return false;
      }
      // File missing or unsupported format — fall back to gentle ambient chords
      return ensureFallbackStarted();
    }
  };

  const pauseMusic = () => {
    userPausedRef.current = true;
    audioRef.current?.pause();
    fallbackRef.current?.pause();
    setIsPlaying(false);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      await tryStart({ force: true });
    }
  };

  useImperativeHandle(ref, () => ({
    startIfIdle: async () => {
      if (!userPausedRef.current && !isPlaying) {
        await tryStart();
      }
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = defaultVolume;
    }

    let cleanupListeners = () => {};

    const attachGestureFallback = () => {
      const events = ['pointerdown', 'touchstart', 'keydown', 'click'];
      const onFirstInteraction = async (event) => {
        // Don't fight the user if their very first click was the Pause/Play button
        if (event.target instanceof Element && event.target.closest('[data-music-control]')) {
          return;
        }
        const ok = await tryStart();
        if (ok) {
          cleanupListeners();
        }
      };

      events.forEach((evt) => {
        window.addEventListener(evt, onFirstInteraction, { passive: true, capture: true });
      });

      cleanupListeners = () => {
        events.forEach((evt) => {
          window.removeEventListener(evt, onFirstInteraction, { capture: true });
        });
      };
    };

    tryStart().then((started) => {
      if (!started) {
        attachGestureFallback();
      }
    });

    return () => {
      cleanupListeners();
      audioRef.current?.pause();
      fallbackRef.current?.destroy();
      fallbackRef.current = null;
      startedRef.current = false;
      useFallbackRef.current = false;
      userPausedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, defaultVolume]);

  return (
    <div
      data-music-control
      className="fixed right-4 top-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:top-6"
    >
      <audio
        ref={audioRef}
        src={src}
        loop
        autoPlay
        playsInline
        preload="auto"
        aria-hidden="true"
        onCanPlay={() => {
          if (!startedRef.current && !userPausedRef.current) {
            tryStart();
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          useFallbackRef.current = true;
        }}
      />

      <div className="flex items-center gap-2 rounded-full border border-white/80 bg-[#fffdf9]/78 px-2.5 py-1.5 shadow-[0_10px_28px_-10px_rgba(111,70,88,0.22)] backdrop-blur-md">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause background music' : 'Resume background music'}
          aria-pressed={isPlaying}
          className="group flex cursor-pointer items-center gap-2 rounded-full px-1.5 py-1 text-xs font-medium tracking-wide text-[#5d424e] transition-colors hover:text-[#a6596b]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f7dde2]/80 text-[#a6596b] transition-transform group-hover:scale-105">
            {isPlaying ? (
              <Pause className="h-3 w-3 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            )}
          </span>

          <span className="hidden items-center gap-1.5 pr-0.5 font-display text-sm sm:flex">
            {isPlaying ? (
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span className="eq-bar-1 h-2.5 w-[2px] rounded-full bg-[#b5687a]" />
                <span className="eq-bar-2 h-3 w-[2px] rounded-full bg-[#b5687a]" />
                <span className="eq-bar-3 h-2 w-[2px] rounded-full bg-[#b5687a]" />
              </span>
            ) : (
              <Music className="h-3.5 w-3.5 text-[#b5687a]" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          aria-label="Adjust music volume"
          aria-expanded={showControls}
          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#7a5d69] transition-colors hover:bg-[#f7dde2]/55 hover:text-[#a6596b]"
        >
          {volume <= 0.01 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex w-48 flex-col gap-2 rounded-2xl border border-white/80 bg-[#fffdf9]/92 px-3.5 py-3 shadow-[0_14px_32px_-12px_rgba(111,70,88,0.24)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between text-[11px] tracking-wide text-[#755864]">
              <span className="truncate">{label}</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.7"
              step="0.01"
              value={volume}
              onChange={(event) => {
                const next = Number(event.target.value);
                setVolume(next);
                if (audioRef.current) audioRef.current.volume = next;
              }}
              aria-label="Music volume"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#ead6dd] accent-[#b5687a]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default MusicPlayer;
