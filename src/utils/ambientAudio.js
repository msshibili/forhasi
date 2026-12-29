/**
 * Ultra-gentle Web Audio API ambient fallback used only if the local MP3 file
 * is missing or cannot be decoded by the browser.
 * Completely original, royalty-free soft chords.
 */
export function createAmbientFallback() {
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let running = false;

  const chords = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [233.08, 293.66, 349.23, 440.0], // Bbmaj7
    [196.0, 261.63, 329.63, 392.0],  // C/G
  ];
  let chordIndex = 0;

  function playChord() {
    if (!ctx || !masterGain || !running) return;

    const now = ctx.currentTime;
    const notes = chords[chordIndex % chords.length];
    chordIndex += 1;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.12 + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now + idx * 0.12);
      osc.stop(now + 5.4);
    });
  }

  return {
    async start(volume = 0.22) {
      if (running) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctx) {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(Math.max(0.01, volume * 0.65), ctx.currentTime);
        masterGain.connect(ctx.destination);
      }

      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      running = true;
      playChord();
      loopTimer = window.setInterval(playChord, 4600);
    },

    pause() {
      running = false;
      if (loopTimer) {
        window.clearInterval(loopTimer);
        loopTimer = null;
      }
      if (ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    },

    setVolume(volume) {
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, volume * 0.65), ctx.currentTime, 0.12);
      }
    },

    destroy() {
      this.pause();
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        masterGain = null;
      }
    },
  };
}
