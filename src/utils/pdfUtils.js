import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Bundle the pdf.js worker locally with Vite so PDF rendering works offline too
GlobalWorkerOptions.workerSrc = workerSrc;

/**
 * Loads a local PDF document directly from a URL (e.g. /letters/sample-letter.pdf).
 */
export async function loadPdfDocument(url) {
  const loadingTask = getDocument({ url });
  return loadingTask.promise;
}

/**
 * Renders a single PDF page directly onto a crisp, responsive high-DPI canvas,
 * preserving the exact uploaded PDF layout, fonts, colors, images, and spacing.
 */
export async function renderPdfPageToCanvas(pdfDoc, pageNumber, canvas, targetWidth) {
  const page = await pdfDoc.getPage(pageNumber);
  const baseViewport = page.getViewport({ scale: 1 });
  const safeTargetWidth = Math.max(240, targetWidth || baseViewport.width);
  const cssScale = safeTargetWidth / baseViewport.width;
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

  const viewport = page.getViewport({ scale: cssScale * dpr });
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  canvas.style.width = `${Math.floor(safeTargetWidth)}px`;
  canvas.style.height = `${Math.floor(baseViewport.height * cssScale)}px`;

  const context = canvas.getContext('2d', { alpha: false });
  context.fillStyle = '#fffdf9';
  context.fillRect(0, 0, canvas.width, canvas.height);

  const renderTask = page.render({
    canvasContext: context,
    viewport,
  });

  await renderTask.promise;
  return renderTask;
}
