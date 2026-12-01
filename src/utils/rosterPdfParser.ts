import { PDFParse } from 'pdf-parse';
import type { DayDutySchedule, MonthDutyRoster, StaffDuty } from '../components/roster/DutyRosterTypes';

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

const TURKISH_MONTH_NAMES = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

const TURKISH_DAY_NAMES = [
  'Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'
];

const MONTH_MATCHERS: Array<{ regex: RegExp; month: number }> = [
  { regex: /ARALIK|DECEMBER/, month: 12 },
  { regex: /KASIM|NOVEMBER/, month: 11 },
  { regex: /EK[İI]M|OCTOBER/, month: 10 },
  { regex: /EYL[UÜ]L|SEPTEMBER/, month: 9 },
  { regex: /A[ĞG]USTOS|AUGUST/, month: 8 },
  { regex: /TEMMUZ|JULY/, month: 7 },
  { regex: /HAZ[İI]RAN|JUNE/, month: 6 },
  { regex: /MAYIS|\bMAY\b/, month: 5 },
  { regex: /N[İI]SAN|APRIL/, month: 4 },
  { regex: /MART|MARCH/, month: 3 },
  { regex: /ŞUBAT|SUBAT|FEBRUARY/, month: 2 },
  { regex: /OCAK|JANUARY/, month: 1 }
];

function toTrUpper(value: string): string {
  return (value || '').toLocaleUpperCase('tr-TR');
}

function sanitizeDoctorName(raw: string): string {
  if (!raw) return '';
  let str = String(raw).replace(/\s+/g, ' ').trim();
  str = str.replace(
    /^(DR\.|DR\s+|UZM\.\s*DR\.|UZM\.|AS[İI]S\.\s*DR\.|AS[İI]S\.|AR[ŞS]\.\s*G[ÖO]R\.|AS[İI]STAN)\s+/i,
    ''
  );
  str = str.replace(/^[*\-_/\s]+|[*\-_/\s]+$/g, '');
  return toTrUpper(str).trim();
}

function getTurkishFixedHolidayNote(month: number, day: number): string | undefined {
  if (month === 1 && day === 1) return '1 Ocak Yılbaşı';
  if (month === 4 && day === 23) return '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı';
  if (month === 5 && day === 1) return '1 Mayıs Emek ve Dayanışma Günü';
  if (month === 5 && day === 19) return '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı';
  if (month === 7 && day === 15) return '15 Temmuz Demokrasi ve Millî Birlik Günü';
  if (month === 8 && day === 30) return '30 Ağustos Zafer Bayramı';
  if (month === 10 && day === 29) return '29 Ekim Cumhuriyet Bayramı';
  return undefined;
}

function getCurrentIstanbulYear(): number {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric'
    }).formatToParts(new Date());
    const yearPart = parts.find((p) => p.type === 'year');
    if (yearPart) {
      const parsed = parseInt(yearPart.value, 10);
      if (parsed >= 2020 && parsed <= 2100) return parsed;
    }
  } catch {}
  return new Date().getFullYear();
}

interface PdfTextToken {
  page: number;
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
  cx: number;
  right: number;
}

interface PdfVisualRow {
  page: number;
  avgY: number;
  tokens: PdfTextToken[];
}

type ColumnRole = 'date' | 'dayName' | 'seyrantepe' | 'sariyer';

interface TableColumnSpec {
  role: ColumnRole;
  slotNumber: number;
  label: string;
  cx: number;
  minX: number;
  maxX: number;
}

export interface RosterPdfParseStats {
  dayCount: number;
  seyrantepeCount: number;
  sariyerCount: number;
  skippedSpilloverDates: string[];
  detectedColumns: string[];
}

export interface RosterPdfParseResult {
  roster: MonthDutyRoster;
  stats: RosterPdfParseStats;
}

function mergeAdjacentRowTokens(sortedTokens: PdfTextToken[]): PdfTextToken[] {
  if (sortedTokens.length <= 1) return sortedTokens;
  const merged: PdfTextToken[] = [];

  for (const tok of sortedTokens) {
    const prev = merged[merged.length - 1];
    if (!prev) {
      merged.push({ ...tok });
      continue;
    }

    const gap = tok.x - prev.right;
    // Merge only tiny intra-cell spacing (split words/letters in the same cell), never across columns
    const mergeThreshold = Math.min(10, Math.max(3, prev.height * 0.45));
    if (gap >= -3 && gap <= mergeThreshold) {
      const needsSpace = gap > Math.max(1.5, prev.height * 0.14) && !prev.str.endsWith(' ') && !tok.str.startsWith(' ');
      const combinedStr = `${prev.str}${needsSpace ? ' ' : ''}${tok.str}`.replace(/\s+/g, ' ').trim();
      const newRight = Math.max(prev.right, tok.right);
      prev.str = combinedStr;
      prev.right = newRight;
      prev.width = Math.max(0, newRight - prev.x);
      prev.cx = prev.x + prev.width / 2;
      prev.height = Math.max(prev.height, tok.height);
    } else {
      merged.push({ ...tok });
    }
  }

  return merged;
}

function clusterTokensIntoRows(tokens: PdfTextToken[], page: number): PdfVisualRow[] {
  if (tokens.length === 0) return [];

  const heights = tokens.map((t) => t.height).filter((h) => h > 0).sort((a, b) => a - b);
  const medianHeight = heights.length > 0 ? heights[Math.floor(heights.length / 2)] : 12;
  const clampedHeight = Math.max(8, Math.min(24, medianHeight));
  const yTolerance = Math.max(4.5, clampedHeight * 0.45);

  const sortedByY = [...tokens].sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: PdfVisualRow[] = [];

  for (const tok of sortedByY) {
    let bestRow: PdfVisualRow | null = null;
    let bestDiff = Infinity;

    for (let i = rows.length - 1; i >= Math.max(0, rows.length - 6); i--) {
      const diff = Math.abs(tok.y - rows[i].avgY);
      if (diff <= yTolerance && diff < bestDiff) {
        bestDiff = diff;
        bestRow = rows[i];
      }
    }

    if (bestRow) {
      const prevCount = bestRow.tokens.length;
      bestRow.tokens.push(tok);
      bestRow.avgY = (bestRow.avgY * prevCount + tok.y) / (prevCount + 1);
    } else {
      rows.push({
        page,
        avgY: tok.y,
        tokens: [tok]
      });
    }
  }

  rows.sort((a, b) => b.avgY - a.avgY);
  for (const row of rows) {
    row.tokens.sort((a, b) => a.x - b.x);
    row.tokens = mergeAdjacentRowTokens(row.tokens);
  }

  return rows;
}

function parseDateToken(raw: string): { d: number | null; m: number | null; y: number | null } {
  const text = String(raw || '').trim();
  if (!text) return { d: null, m: null, y: null };

  const fullMatch = text.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/);
  if (fullMatch) {
    const d = parseInt(fullMatch[1], 10);
    const m = parseInt(fullMatch[2], 10);
    let y = parseInt(fullMatch[3], 10);
    if (y < 100) y += 2000;
    if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      return { d, m, y };
    }
  }

  const partialMatch = text.match(/^(\d{1,2})[./-](\d{1,2})$/);
  if (partialMatch) {
    const d = parseInt(partialMatch[1], 10);
    const m = parseInt(partialMatch[2], 10);
    if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      return { d, m, y: null };
    }
  }

  const dayOnly = text.match(/^(\d{1,2})$/);
  if (dayOnly) {
    const d = parseInt(dayOnly[1], 10);
    if (d >= 1 && d <= 31) {
      return { d, m: null, y: null };
    }
  }

  return { d: null, m: null, y: null };
}

function isStaffSlotHeader(upper: string): boolean {
  return (
    /^(SEYRANTEPE|SARIYER|ÇAYIRBAŞI|CAYIRBASI|SEY|SAR)[\s_-]?\d+$/i.test(upper) ||
    /^\d+\.?\s*(KIDEM|NÖBETÇ[İI]?|NOBETC[İI]?|AS[İI]STAN|HEK[İI]M|SL?OT)$/i.test(upper) ||
    /^(KIDEML[İI]|AS[İI]STAN)\s*\d*$/i.test(upper) ||
    /^\d+$/.test(upper)
  );
}

function extractLeadingOrTrailingSlotNum(upper: string): number | null {
  const m = upper.match(/(\d+)/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return n >= 1 && n <= 12 ? n : null;
}

function isGroupHeaderRow(row: PdfVisualRow): boolean {
  const joined = row.tokens.map((t) => toTrUpper(t.str)).join(' ');
  const hasSey = /SEYRANTEPE/.test(joined);
  const hasSar = /SARIYER|ÇAYIRBAŞI|CAYIRBASI/.test(joined);
  const hasNumberedCampus = row.tokens.some((t) =>
    /^(SEYRANTEPE|SARIYER|ÇAYIRBAŞI|CAYIRBASI|SEY|SAR)[\s_-]?\d+$/i.test(toTrUpper(t.str))
  );
  return (hasSey || hasSar) && !hasNumberedCampus && row.tokens.length <= 5;
}

function isSlotHeaderRow(row: PdfVisualRow): boolean {
  const uppers = row.tokens.map((t) => toTrUpper(t.str));
  const staffMatches = uppers.filter((u) => isStaffSlotHeader(u)).length;
  const hasDateCol = uppers.some((u) => /^TAR[Iİ]H|^DATE/.test(u));
  const hasDayCol = uppers.some((u) => /^G[UÜ]N$|^DAY$/.test(u));
  return staffMatches >= 2 || (hasDateCol && staffMatches >= 1) || (hasDateCol && hasDayCol && uppers.length >= 4);
}

function detectColumnsFromHeaders(rows: PdfVisualRow[]): {
  columns: TableColumnSpec[];
  headerEndRowIdx: number;
  bannerRows: PdfVisualRow[];
} {
  let groupRowIdx = -1;
  let slotRowIdx = -1;

  const scanLimit = Math.min(rows.length, 14);
  for (let i = 0; i < scanLimit; i++) {
    const row = rows[i];
    if (groupRowIdx === -1 && isGroupHeaderRow(row)) {
      // Confirm next row is a slot header row
      if (i + 1 < rows.length && isSlotHeaderRow(rows[i + 1])) {
        groupRowIdx = i;
        slotRowIdx = i + 1;
        break;
      }
    }
    if (slotRowIdx === -1 && isSlotHeaderRow(row)) {
      slotRowIdx = i;
      if (i > 0 && isGroupHeaderRow(rows[i - 1])) {
        groupRowIdx = i - 1;
      }
      break;
    }
  }

  if (slotRowIdx === -1) {
    throw new Error(
      'PDF içinde nöbet tablosu sütun başlıkları (TARİH, SEYRANTEPE / SARIYER, 1. KIDEM vb.) algılanamadı. PDF taranmış görüntü ise metin katmanı olmayabilir.'
    );
  }

  const slotRow = rows[slotRowIdx];
  const groupRow = groupRowIdx !== -1 ? rows[groupRowIdx] : null;
  const bannerEndIdx = groupRowIdx !== -1 ? groupRowIdx : slotRowIdx;
  const bannerRows = rows.slice(0, bannerEndIdx);

  // Locate campus group headers (SEYRANTEPE / SARIYER) if present in groupRow
  let seyGroupCx: number | null = null;
  let sarGroupCx: number | null = null;
  if (groupRow) {
    for (const tok of groupRow.tokens) {
      const u = toTrUpper(tok.str);
      if (/SEYRANTEPE|SEY\b/.test(u) && seyGroupCx === null) {
        seyGroupCx = tok.cx;
      } else if (/SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR\b/.test(u) && sarGroupCx === null) {
        sarGroupCx = tok.cx;
      }
    }
  }

  const rawCols: Array<{ role: ColumnRole; slotNumber: number; label: string; cx: number }> = [];
  let dateFound = false;
  let dayFound = false;
  let activeCampus: 'seyrantepe' | 'sariyer' = 'seyrantepe';
  let lastNumericSlot = 0;
  let seyCount = 0;
  let sarCount = 0;

  // Determine whether Sarıyer appears to the right of Seyrantepe
  const sarIsRight =
    seyGroupCx !== null && sarGroupCx !== null ? sarGroupCx > seyGroupCx : true;
  const groupMidpointX =
    seyGroupCx !== null && sarGroupCx !== null ? (seyGroupCx + sarGroupCx) / 2 : null;

  for (const tok of slotRow.tokens) {
    const upper = toTrUpper(tok.str).trim();
    if (!upper) continue;

    if (!dateFound && (/^TAR[Iİ]H/.test(upper) || /^DATE/.test(upper))) {
      rawCols.push({ role: 'date', slotNumber: 0, label: tok.str, cx: tok.cx });
      dateFound = true;
      continue;
    }

    if (!dayFound && (/^G[UÜ]N$/.test(upper) || /^DAY$/.test(upper))) {
      rawCols.push({ role: 'dayName', slotNumber: 0, label: tok.str, cx: tok.cx });
      dayFound = true;
      continue;
    }

    // Explicit campus prefix on the slot column itself
    if (/^(SEYRANTEPE|SEY)[\s_-]?\d*/i.test(upper)) {
      activeCampus = 'seyrantepe';
      seyCount += 1;
      const slotNum = extractLeadingOrTrailingSlotNum(upper) ?? seyCount;
      lastNumericSlot = slotNum;
      rawCols.push({ role: 'seyrantepe', slotNumber: slotNum, label: `SEYRANTEPE ${slotNum}`, cx: tok.cx });
      continue;
    }

    if (/^(SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR)[\s_-]?\d*/i.test(upper)) {
      activeCampus = 'sariyer';
      sarCount += 1;
      const slotNum = extractLeadingOrTrailingSlotNum(upper) ?? sarCount;
      lastNumericSlot = slotNum;
      rawCols.push({ role: 'sariyer', slotNumber: slotNum, label: `SARIYER-${slotNum}`, cx: tok.cx });
      continue;
    }

    // Generic sub-header like "1. KIDEM", "2. KIDEM", "1. NÖBETÇİ", "1", "2"
    if (isStaffSlotHeader(upper)) {
      const parsedNum = extractLeadingOrTrailingSlotNum(upper);

      // Detect transition from Seyrantepe to Sarıyer:
      // 1) Number reset (e.g. 1, 2, 3, 4 -> 1, 2, 3) when we already have Seyrantepe columns
      // 2) Or geometric midpoint between SEYRANTEPE and SARIYER super-headers
      if (activeCampus === 'seyrantepe' && seyCount > 0) {
        const numberReset = parsedNum !== null && parsedNum <= lastNumericSlot;
        const pastMidpoint =
          groupMidpointX !== null &&
          ((sarIsRight && tok.cx >= groupMidpointX) || (!sarIsRight && tok.cx <= groupMidpointX));

        if (numberReset || (parsedNum === null && pastMidpoint)) {
          activeCampus = 'sariyer';
        } else if (pastMidpoint && parsedNum === 1) {
          activeCampus = 'sariyer';
        }
      }

      if (activeCampus === 'seyrantepe') {
        seyCount += 1;
        const slotNum = parsedNum ?? seyCount;
        lastNumericSlot = slotNum;
        rawCols.push({
          role: 'seyrantepe',
          slotNumber: slotNum,
          label: `SEYRANTEPE ${slotNum}`,
          cx: tok.cx
        });
      } else {
        sarCount += 1;
        const slotNum = parsedNum ?? sarCount;
        lastNumericSlot = slotNum;
        rawCols.push({
          role: 'sariyer',
          slotNumber: slotNum,
          label: `SARIYER-${slotNum}`,
          cx: tok.cx
        });
      }
    }
  }

  if (seyCount === 0 && sarCount === 0) {
    throw new Error(
      'PDF başlık satırında Seyrantepe veya Sarıyer nöbetçi sütunları tespit edilemedi.'
    );
  }

  rawCols.sort((a, b) => a.cx - b.cx);

  // Build Voronoi column X boundaries from midpoints between adjacent column centers
  const columns: TableColumnSpec[] = rawCols.map((col, idx) => {
    const prev = idx > 0 ? rawCols[idx - 1] : null;
    const next = idx < rawCols.length - 1 ? rawCols[idx + 1] : null;
    const minX = prev ? (prev.cx + col.cx) / 2 : -Infinity;
    const maxX = next ? (col.cx + next.cx) / 2 : Infinity;
    return {
      ...col,
      minX,
      maxX
    };
  });

  return {
    columns,
    headerEndRowIdx: slotRowIdx,
    bannerRows
  };
}

function assignRowTokensToColumns(
  row: PdfVisualRow,
  columns: TableColumnSpec[]
): Map<TableColumnSpec, string> {
  const buckets = new Map<TableColumnSpec, PdfTextToken[]>();

  for (const tok of row.tokens) {
    let targetCol: TableColumnSpec | null = null;
    for (const col of columns) {
      if (tok.cx >= col.minX && tok.cx < col.maxX) {
        targetCol = col;
        break;
      }
    }
    if (!targetCol && columns.length > 0) {
      targetCol = columns[columns.length - 1];
    }
    if (targetCol) {
      const list = buckets.get(targetCol) || [];
      list.push(tok);
      buckets.set(targetCol, list);
    }
  }

  const result = new Map<TableColumnSpec, string>();
  for (const [col, toks] of buckets.entries()) {
    toks.sort((a, b) => a.x - b.x);
    result.set(
      col,
      toks
        .map((t) => t.str.trim())
        .filter(Boolean)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
  }
  return result;
}

export async function parseDutyRosterPdfBuffer(
  buffer: Buffer,
  fileName = ''
): Promise<RosterPdfParseResult> {
  if (!buffer || buffer.length === 0) {
    throw new Error('PDF dosyası boş görünüyor.');
  }
  if (buffer.length > MAX_PDF_BYTES) {
    throw new Error('PDF dosyası çok büyük (en fazla 10 MB desteklenir).');
  }
  if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw new Error('Geçersiz PDF dosyası. Lütfen gerçek bir .pdf dosyası seçiniz.');
  }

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
      const pageTokens: PdfTextToken[] = [];

      for (const rawItem of textContent?.items || []) {
        const str = typeof rawItem?.str === 'string' ? rawItem.str.trim() : '';
        if (!str) continue;
        const transform = Array.isArray(rawItem.transform) ? rawItem.transform : [1, 0, 0, 12, 0, 0];
        const x = Number(transform[4] || 0);
        const y = Number(transform[5] || 0);
        const width = Math.abs(Number(rawItem.width || 0));
        const height = Math.abs(Number(rawItem.height || transform[3] || 12)) || 12;
        pageTokens.push({
          page: pageNum,
          str,
          x,
          y,
          width,
          height,
          cx: x + width / 2,
          right: x + width
        });
      }

      const pageRows = clusterTokensIntoRows(pageTokens, pageNum);
      allRows.push(...pageRows);
    }
  } finally {
    try {
      await parser.destroy();
    } catch {}
  }

  if (allRows.length < 3) {
    throw new Error(
      'PDF içinde yeterli metin verisi bulunamadı. Taranmış (görüntü) PDF yerine dijital PDF veya Excel dosyası yükleyiniz.'
    );
  }

  const { columns, headerEndRowIdx, bannerRows } = detectColumnsFromHeaders(allRows);
  const dateCol = columns.find((c) => c.role === 'date') || columns[0];
  const staffColumns = columns.filter((c) => c.role === 'seyrantepe' || c.role === 'sariyer');

  // Detect banner month/year from filename + rows above table header
  const bannerText = toTrUpper(
    `${fileName} ${bannerRows.map((r) => r.tokens.map((t) => t.str).join(' ')).join(' ')}`
  );

  let detectedYear: number | null = null;
  let detectedMonth: number | null = null;

  const yearMatch = bannerText.match(/(202[4-9]|203[0-5])/);
  if (yearMatch) {
    detectedYear = parseInt(yearMatch[1], 10);
  }
  for (const matcher of MONTH_MATCHERS) {
    if (matcher.regex.test(bannerText)) {
      detectedMonth = matcher.month;
      break;
    }
  }

  // First pass over data rows: collect mapped cells and determine majority month/year
  const candidateDataRows: Array<{
    row: PdfVisualRow;
    cells: Map<TableColumnSpec, string>;
    parsedDate: { d: number | null; m: number | null; y: number | null };
  }> = [];

  const monthCounts = new Map<number, number>();
  const yearCounts = new Map<number, number>();

  for (let i = headerEndRowIdx + 1; i < allRows.length; i++) {
    const row = allRows[i];
    if (isGroupHeaderRow(row) || isSlotHeaderRow(row)) continue;

    const rowFullText = toTrUpper(row.tokens.map((t) => t.str).join(' '));
    if (
      /TOPLAM|İMZA|IMZA|BAŞHEK[İI]M|ANAB[İI]L[İI]M|HAZIRLAYAN|--\s*\d+\s*OF\s*\d+\s*--/.test(rowFullText) &&
      !/\d{1,2}[./-]\d{1,2}/.test(rowFullText)
    ) {
      continue;
    }

    const cells = assignRowTokensToColumns(row, columns);
    const rawDateText = cells.get(dateCol) || '';
    let parsedDate = parseDateToken(rawDateText);

    // Fallback: if date column didn't match, check leftmost token for an explicit DD.MM.YYYY date
    if (parsedDate.d === null && row.tokens.length > 0) {
      const leftDate = parseDateToken(row.tokens[0].str);
      if (leftDate.d !== null && leftDate.m !== null) {
        parsedDate = leftDate;
      }
    }

    if (parsedDate.d === null) {
      continue;
    }

    if (parsedDate.m !== null) {
      monthCounts.set(parsedDate.m, (monthCounts.get(parsedDate.m) || 0) + 1);
    }
    if (parsedDate.y !== null) {
      yearCounts.set(parsedDate.y, (yearCounts.get(parsedDate.y) || 0) + 1);
    }

    candidateDataRows.push({ row, cells, parsedDate });
  }

  // Majority month & year from actual date cells overrides/fills banner
  if (monthCounts.size > 0) {
    const [topMonth, topCount] = Array.from(monthCounts.entries()).sort((a, b) => b[1] - a[1])[0];
    if (detectedMonth === null || topCount >= 5) {
      detectedMonth = topMonth;
    }
  }
  if (yearCounts.size > 0) {
    const [topYear, topCount] = Array.from(yearCounts.entries()).sort((a, b) => b[1] - a[1])[0];
    if (detectedYear === null || topCount >= 5) {
      detectedYear = topYear;
    }
  }

  if (detectedYear === null) {
    detectedYear = getCurrentIstanbulYear();
  }
  if (detectedMonth === null) {
    throw new Error(
      'PDF dosyasında ay bilgisi tespit edilemedi. Lütfen başlıkta veya tarih sütununda ay bilgisinin (örn. ARALIK 2026 / 01.12.2026) yer aldığından emin olunuz.'
    );
  }

  const maxDaysInMonth = new Date(detectedYear, detectedMonth, 0).getDate();
  const days: Record<string, DayDutySchedule> = {};
  const skippedSpilloverDates: string[] = [];
  let seyrantepeCount = 0;
  let sariyerCount = 0;

  for (const { cells, parsedDate } of candidateDataRows) {
    const { d, m, y } = parsedDate;
    if (d === null || d < 1) continue;

    // Skip spillover rows from previous or next month (e.g. 01.01.2027 - 03.01.2027 at bottom of Dec 2026)
    if ((m !== null && m !== detectedMonth) || (y !== null && y !== detectedYear)) {
      const spDay = String(d).padStart(2, '0');
      const spMonth = String(m ?? detectedMonth).padStart(2, '0');
      const spYear = String(y ?? detectedYear);
      skippedSpilloverDates.push(`${spDay}.${spMonth}.${spYear}`);
      continue;
    }

    if (d > maxDaysInMonth) continue;

    const monthStr = String(detectedMonth).padStart(2, '0');
    const dayStr = String(d).padStart(2, '0');
    const dateKey = `${detectedYear}-${monthStr}-${dayStr}`;
    const formattedDate = `${dayStr}.${monthStr}.${detectedYear}`;

    const dateObj = new Date(detectedYear, detectedMonth - 1, d, 12, 0, 0);
    const dayOfWeek = dateObj.getDay();
    const dayName = TURKISH_DAY_NAMES[dayOfWeek];
    const holidayNote = getTurkishFixedHolidayNote(detectedMonth, d);
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6 || Boolean(holidayNote);

    const seyrantepeStaff: StaffDuty[] = [];
    const cayirbasiStaff: StaffDuty[] = [];

    for (const col of staffColumns) {
      const rawCell = cells.get(col) || '';
      const cleanName = sanitizeDoctorName(rawCell);
      if (!cleanName || cleanName === '-' || cleanName === '/' || cleanName === 'BOŞ' || cleanName === 'BOS') {
        continue;
      }

      if (col.role === 'seyrantepe') {
        const slotNumber = col.slotNumber;
        seyrantepeStaff.push({
          id: `sey-${dateKey}-${slotNumber}`,
          name: cleanName,
          slot: `SEYRANTEPE ${slotNumber}`,
          role: slotNumber === 1 ? 'Kıdemli / 1. Nöbetçi' : `${slotNumber}. Nöbetçi`
        });
        seyrantepeCount += 1;
      } else if (col.role === 'sariyer') {
        const slotNumber = col.slotNumber;
        cayirbasiStaff.push({
          id: `sar-${dateKey}-${slotNumber}`,
          name: cleanName,
          slot: `SARIYER-${slotNumber}`,
          role: slotNumber === 1 ? 'Çayırbaşı 1. Nöbetçi' : `Çayırbaşı ${slotNumber}. Nöbetçi`
        });
        sariyerCount += 1;
      }
    }

    days[dateKey] = {
      date: dateKey,
      formattedDate,
      dayNumber: d,
      dayName,
      isWeekend,
      ...(holidayNote ? { notes: holidayNote } : {}),
      seyrantepeStaff,
      cayirbasiStaff
    };
  }

  const dayCount = Object.keys(days).length;
  if (dayCount === 0) {
    throw new Error(
      'PDF tablosundan geçerli nöbet günü satırı çıkarılamadı. Lütfen tarih sütununun okunabilir olduğunu kontrol ediniz.'
    );
  }
  if (seyrantepeCount + sariyerCount === 0) {
    throw new Error(
      `PDF'ten ${dayCount} gün algılandı ancak nöbetçi hekim isimleri okunamadı. Sütun yapısını kontrol ediniz.`
    );
  }

  const monthKey = `${detectedYear}-${String(detectedMonth).padStart(2, '0')}`;
  const monthTurkishName = TURKISH_MONTH_NAMES[detectedMonth - 1] || 'AY';
  const monthName = `${detectedYear} YILI ${toTrUpper(monthTurkishName)} AYI ASİSTAN NÖBET LİSTESİ`;

  return {
    roster: {
      monthKey,
      monthName,
      lastUpdated: new Date().toISOString(),
      days
    },
    stats: {
      dayCount,
      seyrantepeCount,
      sariyerCount,
      skippedSpilloverDates,
      detectedColumns: columns.map((c) => c.label)
    }
  };
}
