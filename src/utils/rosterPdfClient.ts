import {
  assertValidPdfBytes,
  buildRosterFromPdfRows,
  extractPageRowsFromTextContent,
  type PdfVisualRow,
  type RosterPdfParseResult
} from './rosterPdfCore';

let pdfjsConfigured = false;

async function loadPdfJs() {
  const [pdfjs, workerModule] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')
  ]);

  if (!pdfjsConfigured) {
    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
    pdfjsConfigured = true;
  }

  return pdfjs;
}

export async function parseDutyRosterPdfFile(file: File): Promise<RosterPdfParseResult> {
  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  assertValidPdfBytes(bytes);

  const { getDocument } = await loadPdfJs();
  const loadingTask = getDocument({ data: bytes });
  const allRows: PdfVisualRow[] = [];

  try {
    const doc = await loadingTask.promise;
    const numPages = Number(doc?.numPages || 0);
    if (numPages <= 0) {
      throw new Error('PDF dosyasında okunabilir sayfa bulunamadı.');
    }

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      const page = await doc.getPage(pageNum);
      const textContent = await page.getTextContent();
      allRows.push(...extractPageRowsFromTextContent(textContent, pageNum));
      page.cleanup?.();
    }

    await doc.destroy?.();
  } finally {
    try {
      await loadingTask.destroy();
    } catch {}
  }

  return buildRosterFromPdfRows(allRows, file.name);
}
