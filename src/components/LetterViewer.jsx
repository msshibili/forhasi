import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ExternalLink, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { loadPdfDocument } from '../utils/pdfUtils';

/**
 * Renders one page of the local PDF directly onto a crisp, high-DPI canvas
 * so every device (iPhone, Android, tablet, desktop) displays the exact
 * uploaded PDF with no separate PDF viewer toolbar.
 */
function DirectPdfPage({ pdfDoc, pageNumber, containerWidth, instant }) {
  const canvasRef = useRef(null);
  const [pageError, setPageError] = useState(false);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current || !containerWidth) return;

    let cancelled = false;
    let activeRenderTask = null;

    const drawPage = async () => {
      try {
        setPageError(false);
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const cssScale = Math.max(240, containerWidth) / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        const canvas = canvasRef.current;
        const viewport = page.getViewport({ scale: cssScale * dpr });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(containerWidth)}px`;
        canvas.style.height = `${Math.floor(baseViewport.height * cssScale)}px`;

        const context = canvas.getContext('2d', { alpha: false });
        context.fillStyle = '#fffdf9';
        context.fillRect(0, 0, canvas.width, canvas.height);

        activeRenderTask = page.render({
          canvasContext: context,
          viewport,
        });

        await activeRenderTask.promise;
      } catch (err) {
        if (err?.name === 'RenderingCancelledException') return;
        if (!cancelled) setPageError(true);
      }
    };

    drawPage();

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        activeRenderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, containerWidth]);

  if (pageError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#e6cbd3] bg-[#fdf6f7] p-8 text-center text-sm text-[#8a4d5f]">
        <AlertCircle className="mb-2 h-5 w-5" />
        <p>Could not render page {pageNumber}.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={instant ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full overflow-hidden rounded-[0.85rem] bg-[#fffdf9] shadow-[0_14px_34px_-16px_rgba(102,65,81,0.22)] ring-1 ring-[#e6d5c5]/70 sm:rounded-[1rem]"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Letter page ${pageNumber}`}
        className="block h-auto w-full"
      />
    </motion.div>
  );
}

/**
 * SCREEN 4: Letter Presentation
 * Showcases the local PDF directly as uploaded — no upload button, no separate
 * PDF viewer toolbar or mode switcher. Replace the PDF locally inside
 * public/letters/ and update letterConfig.letter.pdfUrl if you change the filename.
 */
export default function LetterViewer({ config, onContinue, onFoldBack }) {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef(null);

  const [pdfDoc, setPdfDoc] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [containerWidth, setContainerWidth] = useState(660);

  // Measure available width so PDF pages stay sharp and fit every screen cleanly
  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const updateWidth = () => {
      const next = Math.floor(node.clientWidth);
      if (next > 0) setContainerWidth(next);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Load the configured local PDF directly
  useEffect(() => {
    if (!config.pdfUrl) {
      setIsLoading(false);
      setLoadError(true);
      return;
    }

    let cancelled = false;
    let loadedDoc = null;

    const fetchPdf = async () => {
      try {
        setIsLoading(true);
        setLoadError(false);
        loadedDoc = await loadPdfDocument(config.pdfUrl);
        if (cancelled) {
          loadedDoc.destroy();
          return;
        }
        setPdfDoc(loadedDoc);
        setPageCount(loadedDoc.numPages);
      } catch {
        if (!cancelled) {
          setPdfDoc(null);
          setPageCount(0);
          setLoadError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPdf();

    return () => {
      cancelled = true;
      if (loadedDoc) {
        loadedDoc.destroy();
      }
    };
  }, [config.pdfUrl]);

  return (
    <motion.section
      key="letter-screen"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -14, transition: { duration: 0.4 } }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100svh] w-full flex-col items-center px-3.5 pb-20 pt-20 sm:px-6 sm:pt-24"
      aria-labelledby="letter-heading"
    >
      {/* Subtle header above the letter */}
      <div className="mb-6 flex w-full max-w-[48rem] items-center justify-between gap-3">
        <button
          type="button"
          onClick={onFoldBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/70 bg-[#fffdf9]/65 px-3.5 py-1.5 font-display text-sm text-[#7a5b68] backdrop-blur-sm transition-colors hover:bg-white/90 hover:text-[#a6596b]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Fold Back</span>
        </button>

        {config.paperEyebrow && (
          <p className="font-display text-xs uppercase tracking-[0.22em] text-[#9b7483] sm:text-sm">
            {config.paperEyebrow}
          </p>
        )}

        <div className="w-[4.5rem] sm:w-[5.25rem]" aria-hidden="true" />
      </div>

      {/* Dreamy frame showcasing the direct local PDF pages */}
      <article
        className="letter-sheet relative w-full max-w-[48rem] overflow-hidden rounded-[1.5rem] p-3 sm:rounded-[2rem] sm:p-6 md:p-8"
        aria-busy={isLoading}
      >
        <h2 id="letter-heading" className="sr-only">
          Your Surprise Letter
        </h2>

        <div ref={frameRef} className="relative z-10 w-full">
          {isLoading && (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
              <Heart
                className="h-8 w-8 animate-pulse text-[#b5687a]"
                fill="#d99aaa"
                strokeWidth={1.5}
              />
              <p className="font-display text-lg italic text-[#7a5b68]">
                Unfolding your letter...
              </p>
            </div>
          )}

          {!isLoading && loadError && (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-[#e6cbd3] bg-[#fdf6f7]/80 px-6 py-12 text-center text-[#6e4c58]">
              <AlertCircle className="h-8 w-8 text-[#b5687a]" />
              <p className="font-display text-xl">
                We couldn&apos;t open the letter PDF right here.
              </p>
              {config.pdfUrl && (
                <a
                  href={config.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dreamy-button inline-flex items-center gap-2 rounded-full px-7 py-2.5 font-display text-base font-medium"
                >
                  <span>Open Letter</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          {!isLoading && !loadError && pdfDoc && pageCount > 0 && (
            <div className="flex flex-col gap-5 sm:gap-7">
              {Array.from({ length: pageCount }, (_, idx) => (
                <DirectPdfPage
                  key={idx + 1}
                  pdfDoc={pdfDoc}
                  pageNumber={idx + 1}
                  containerWidth={containerWidth}
                  instant={Boolean(prefersReducedMotion)}
                />
              ))}
            </div>
          )}
        </div>
      </article>

      {/* Continue to Final Surprise */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65 }}
        className="mt-10 flex flex-col items-center text-center"
      >
        <button
          type="button"
          onClick={onContinue}
          className="dreamy-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-9 py-3.5 font-display text-lg font-medium tracking-[0.06em] sm:px-10 sm:py-4 sm:text-xl"
        >
          <Sparkles className="h-4 w-4 text-[#fff3e8]" />
          <span>{config.continueButtonLabel}</span>
        </button>
      </motion.div>
    </motion.section>
  );
}
