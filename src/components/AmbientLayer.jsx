import { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

function PetalSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C8.2 5.4 5 10.1 5 14.5C5 18.8 8.1 22 12 22C15.9 22 19 18.8 19 14.5C19 10.1 15.8 5.4 12 2Z" />
    </svg>
  );
}

function StarSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5L14.3 9.2L22 11.5L14.3 13.8L12 21.5L9.7 13.8L2 11.5L9.7 9.2L12 1.5Z" />
    </svg>
  );
}

/**
 * Ambient dreamy background with drifting petals, twinkling stars, soft aurora
 * glows, and an optional desktop-only glowing cursor follower.
 */
export default function AmbientLayer({ enableParticles = true, enableCustomCursor = true }) {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const haloX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.45 });
  const haloY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.45 });
  const dotX = useSpring(pointerX, { stiffness: 520, damping: 32, mass: 0.2 });
  const dotY = useSpring(pointerY, { stiffness: 520, damping: 32, mass: 0.2 });

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const sync = () => {
      setIsDesktopPointer(pointerQuery.matches);
      setIsMobile(mobileQuery.matches);
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    mobileQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      mobileQuery.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enableCustomCursor || !isDesktopPointer || prefersReducedMotion) return;

    const onMove = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setCursorVisible(true);

      const target = event.target;
      if (target instanceof Element) {
        setIsHoveringInteractive(Boolean(target.closest('button, a, input, label, [role="button"]')));
      }
    };

    const onLeave = () => setCursorVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enableCustomCursor, isDesktopPointer, prefersReducedMotion, pointerX, pointerY]);

  const petals = useMemo(() => {
    const count = isMobile ? 6 : 12;
    return Array.from({ length: count }, (_, i) => ({
      id: `petal-${i}`,
      left: `${(i * 8.9 + 5) % 96}%`,
      size: 11 + ((i * 5) % 10),
      duration: `${16 + ((i * 3.7) % 12)}s`,
      delay: `-${(i * 2.4) % 18}s`,
      drift: `${i % 2 === 0 ? 34 : -30}px`,
      rotate: `${i % 2 === 0 ? 150 : -140}deg`,
      opacity: 0.24 + (i % 3) * 0.08,
      color: i % 3 === 0 ? '#f2c5d0' : i % 3 === 1 ? '#e2d2ee' : '#f7dce0',
    }));
  }, [isMobile]);

  const stars = useMemo(() => {
    const count = isMobile ? 10 : 18;
    return Array.from({ length: count }, (_, i) => ({
      id: `star-${i}`,
      left: `${(i * 13.7 + 7) % 95}%`,
      top: `${(i * 19.3 + 9) % 92}%`,
      size: 6 + ((i * 3) % 9),
      duration: `${3.6 + (i % 5) * 0.8}s`,
      delay: `${(i * 0.7) % 4.2}s`,
      color: i % 3 === 0 ? '#d8b98e' : i % 3 === 1 ? '#d79ead' : '#c7b5db',
    }));
  }, [isMobile]);

  return (
    <>
      {/* Dreamy floating ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Soft aurora orbs */}
        <div
          className="animate-aurora absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full blur-3xl md:h-[38rem] md:w-[38rem]"
          style={{
            background: 'radial-gradient(circle, rgba(244, 205, 216, 0.55) 0%, rgba(244, 205, 216, 0) 72%)',
          }}
        />
        <div
          className="animate-aurora-slow absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full blur-3xl md:h-[36rem] md:w-[36rem]"
          style={{
            background: 'radial-gradient(circle, rgba(220, 205, 238, 0.52) 0%, rgba(220, 205, 238, 0) 72%)',
          }}
        />
        <div
          className="animate-aurora absolute -bottom-28 left-1/3 h-[24rem] w-[24rem] rounded-full blur-3xl md:h-[34rem] md:w-[34rem]"
          style={{
            background: 'radial-gradient(circle, rgba(245, 224, 208, 0.5) 0%, rgba(245, 224, 208, 0) 72%)',
          }}
        />

        {/* Delicate paper grain texture */}
        <div className="paper-grain absolute inset-0 opacity-75" />

        {enableParticles && (
          <>
            {/* Twinkling tiny stars */}
            {stars.map((star) => (
              <span
                key={star.id}
                className="particle-twinkle absolute"
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  color: star.color,
                  opacity: prefersReducedMotion ? 0.35 : undefined,
                  '--t-duration': star.duration,
                  '--t-delay': star.delay,
                }}
              >
                <StarSvg className="h-full w-full" />
              </span>
            ))}

            {/* Gentle drifting petals (hidden when reduced motion is preferred) */}
            {!prefersReducedMotion &&
              petals.map((petal) => (
                <span
                  key={petal.id}
                  className="particle-float absolute top-0"
                  style={{
                    left: petal.left,
                    width: petal.size,
                    height: petal.size,
                    color: petal.color,
                    '--p-duration': petal.duration,
                    '--p-delay': petal.delay,
                    '--p-drift': petal.drift,
                    '--p-rotate': petal.rotate,
                    '--p-opacity': petal.opacity,
                  }}
                >
                  <PetalSvg className="h-full w-full drop-shadow-[0_1px_2px_rgba(166,89,107,0.12)]" />
                </span>
              ))}
          </>
        )}
      </div>

      {/* Desktop-only custom animated glowing cursor */}
      {enableCustomCursor && isDesktopPointer && !prefersReducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
          <motion.div
            className="absolute -left-5 -top-5 h-10 w-10 rounded-full border border-[#c98291]/40 bg-[#f7dde2]/20 backdrop-blur-[1px]"
            style={{ x: haloX, y: haloY }}
            animate={{
              opacity: cursorVisible ? 1 : 0,
              scale: isHoveringInteractive ? 1.45 : 1,
            }}
            transition={{ duration: 0.22 }}
          />
          <motion.div
            className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#c98291]/75 shadow-[0_0_12px_rgba(201,130,145,0.75)]"
            style={{ x: dotX, y: dotY }}
            animate={{
              opacity: cursorVisible ? 1 : 0,
              scale: isHoveringInteractive ? 0.65 : 1,
            }}
            transition={{ duration: 0.16 }}
          />
        </div>
      )}
    </>
  );
}
