/**
 * Central configuration for your dreamy surprise letter.
 *
 * Replace the sample values below with your own personal details.
 * No personal details have been invented here — everything is a gentle,
 * ready-to-edit placeholder.
 *
 * NOTE ON SECURITY:
 * The question/answer unlock runs purely in the browser (client-side).
 * Anyone who inspects the page source or JS bundle could find the answer.
 * Treat it strictly as a playful, romantic surprise gate — never for
 * sensitive secrets or real security.
 */

export const letterConfig = {
  // Browser tab title
  pageTitle: 'Something Special Awaits You',

  // SCREEN 1: Welcome
  welcome: {
    eyebrow: 'A Private Digital Gift For Mine',
    heading: 'Dear Hasi, Something Special Awaits You',
    subtitle: 'A little surprise has been waiting for you...',
    buttonLabel: 'Discover Your Surprise',
  },

  // SCREEN 2: Special Question Unlock
  // Comparison automatically ignores letter case and extra spaces.
  question: {
    heading: 'Before We Begin...',
    prompt: 'Enter the secret word to open your surprise.',
    placeholder: 'Type your secret word...',
    buttonLabel: 'Unlock My Surprise',
    // You can supply one or more accepted answers (case- and space-insensitive)
    acceptedAnswers: ['hasims'],
    // Set to '' (empty string) to hide the hint line
    hint: '',
    // Gentle animated messages shown when an answer doesn't match
    wrongAnswerMessages: [
      'Not quite yet, take a soft breath and try again...',
      'Almost there — listen closely to your heart and have another guess.',
      'Close, little dreamer. Give it one more gentle try.',
    ],
    successMessage: 'You unlocked it. Welcome in...',
    // Transparent note clarifying client-side checking is playful only
    securityNote: 'Just a playful little lock for a surprise — not real security.',
  },

  // SCREEN 3: Sealed Envelope
  envelope: {
    heading: 'A Letter, Written Just for You',
    subtitle: 'Tap the wax seal or press the button below when you are ready.',
    buttonLabel: 'Open My Letter',
    recipientLabel: 'For Someone Very Special',
  },

  // SCREEN 4: Letter Presentation (Direct Local PDF Display)
  // Place your PDF inside public/letters/ and update `pdfUrl` below.
  // The website showcases your uploaded local PDF directly with no upload button
  // and no separate PDF viewer toolbar.
  letter: {
    // Subtle label shown above the letter
    paperEyebrow: 'Kept Safe for This Moment',

    // Path to your local PDF inside /public (served from /letters/sample-letter.pdf)
    pdfUrl: '/letters/sample-letter.pdf',

    continueButtonLabel: 'One Last Little Surprise',
  },

  // SCREEN 5: Final Surprise
  finalSurprise: {
    eyebrow: 'Forever Kept in Soft Light',
    heading: 'One Last Little Surprise...',
    message:
      'No matter how ordinary a day might seem, I hope this little digital envelope reminded you how deeply appreciated you are. May your days stay gentle, your heart stay warm, and your sky stay full of quiet stars.',
    subMessage: '',
    signature: 'By Beloved Bestie',
    replayLetterLabel: 'Read Letter Again',
    restartLabel: 'Start From Beginning',
  },

  // Background Music (soft, royalty-free local audio)
  audio: {
    src: '/audio/soft-music.mp3',
    // Keep volume gentle and unobtrusive (0.0 to 1.0)
    defaultVolume: 0.22,
    label: 'Soft Ambient Music',
    // Plays continuously when on the website (auto-starts on load, or on first
    // tap/click/key press if the browser blocks initial autoplay)
    startOnFirstInteraction: true,
  },

  // Subtle decorative preferences
  effects: {
    showLoadingScreen: true,
    loadingDurationMs: 1150,
    enableParticles: true,
    enableCustomCursor: true, // Automatically disabled on touch devices & reduced motion
  },
};
