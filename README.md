# A Dreamy Surprise Letter Website

A soft, romantic, responsive digital gift built with React, Vite, Tailwind CSS, Framer Motion, Lucide React, and `pdfjs-dist`.

## Screens Included
1. **Welcome** — Dreamy pastel backdrop, floating petals & twinkling stars, handwritten heading, and start button.
2. **Special Question Unlock** — Case- and space-insensitive personal question card with gentle animated feedback. *(Client-side checking is purely for a fun surprise, not real security.)*
3. **Sealed Envelope** — Realistic pastel blush envelope with embossed heart wax seal and a cinematic 3D opening sequence.
4. **Letter Presentation** — Showcases your local PDF directly as uploaded inside a soft cream frame (crisp high-DPI pages rendered cleanly on mobile, tablet, and desktop — no upload button and no separate PDF viewer toolbar).
5. **Final Surprise** — Floating hearts and stars with a customizable closing message and replay options.

Plus continuous soft **Background Music** (auto-starts on load — or on the first interaction if a browser blocks autoplay — with a discreet **Pause / Play** and volume control), a small animated heart **Loading Screen**, desktop-only custom cursor glow, keyboard navigation, and full `prefers-reduced-motion` support.

## Running Locally
```bash
npm install
npm run dev
```

To build for production:
```bash
npm run build
npm run preview
```

## How to Customize Your Gift
Open [`src/data/letterConfig.js`](src/data/letterConfig.js). Everything personal is kept there in one place:
- **Welcome text**: `letterConfig.welcome`
- **Secret question & accepted answers**: `letterConfig.question`
  - Configurable in `src/data/letterConfig.js` (`acceptedAnswers`, with `hint` empty by default).
  - Case and extra whitespace are ignored automatically.
- **Envelope labels**: `letterConfig.envelope`
- **Letter content & PDF settings**: `letterConfig.letter`
- **Final surprise message**: `letterConfig.finalSurprise`
- **Background music file & default volume**: `letterConfig.audio`

## How to Replace With Your Actual PDF Letter
PDF replacement is done locally only:
1. Replace `public/letters/sample-letter.pdf` with your real PDF (or add e.g. `public/letters/my-letter.pdf`).
2. If you used a different filename, update `letterConfig.letter.pdfUrl` in `src/data/letterConfig.js` (e.g. `pdfUrl: '/letters/my-letter.pdf'`).
3. The website automatically displays your exact uploaded PDF pages directly inside the letter screen on every device.

## Replacing Background Music
Place any royalty-free audio file you own/have permission to use at `public/audio/soft-music.mp3` (or update `letterConfig.audio.src`). The included track is an original soft instrumental loop generated locally.
