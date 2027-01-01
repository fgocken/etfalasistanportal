import { PDFParse } from 'pdf-parse';
import {
  assertValidPdfBytes,
  buildRosterFromPdfRows,
  extractPageRowsFromTextContent,
  type PdfVisualRow,
  type RosterPdfParseResult,
  type RosterPdfParseStats
} from './rosterPdfCore';

export type { RosterPdfParseResult, RosterPdfParseStats };

export async function parseDutyRosterPdfBuffer(
  buffer: Buffer,
  fileName = ''
): Promise<RosterPdfParseResult> {
  assertValidPdfBytes(buffer);

  const parser = new PDFParse({ data: buffer });
  const allRows: PdfVisualRow[] = [];

  try {
    const doc = await (parser as any).load();
    const numPages: number = Number(doc?.numPages || 0);
    if (numPages <= 0) {
      throw new Error('PDF dosyasında okunabilir sayfa bulunamadı.');
    }

    for (let pageNum = 1; pageNum <= numPages; pageNum++) {
      const page = await doc.getPage(pageNum);
      const textContent = await page.getTextContent();
      allRows.push(...extractPageRowsFromTextContent(textContent, pageNum));
    }
  } finally {
    try {
      await parser.destroy();
    } catch {}
  }

  return buildRosterFromPdfRows(allRows, fileName);
}
