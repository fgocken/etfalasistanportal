import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PDFParse } from 'pdf-parse';
import { parsePodcastRssXml } from './src/utils/podcastRssParser';
import { parseDutyRosterPdfBuffer } from './src/utils/rosterPdfParser';
import type { PodcastConfig, PodcastEpisode, PodcastShowMeta } from './src/types/podcast';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '15mb' }));

// Persistent storage directory for rosters, schedule, and podcast config
const DATA_DIR = path.join(__dirname, 'data');
const ROSTERS_FILE = path.join(DATA_DIR, 'rosters.json');
const SCHEDULE_FILE = path.join(DATA_DIR, 'weekly_schedule.json');
const PODCAST_CONFIG_FILE = path.join(DATA_DIR, 'podcast_config.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('Could not create data dir:', e);
  }
}

function sanitizeRoster(roster: any): any {
  if (!roster || !roster.days) return roster;
  const turkishDays = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const dateKeys = Object.keys(roster.days).sort();
  const [expectedYearStr, expectedMonthStr] = String(roster.monthKey || '').split('-');
  const expectedMonth = parseInt(expectedMonthStr, 10);
  const expectedYear = parseInt(expectedYearStr, 10);

  let needsShiftCorrection = false;
  if (expectedMonth && expectedYear && dateKeys.length > 0) {
    const prevMonth = expectedMonth === 1 ? 12 : expectedMonth - 1;
    const hasPreviousMonthKeys = dateKeys.some(k => {
      const parts = k.split('-');
      return parseInt(parts[1], 10) === prevMonth;
    });
    if (hasPreviousMonthKeys) {
      needsShiftCorrection = true;
    }
  }

  const days: Record<string, any> = {};

  if (needsShiftCorrection) {
    dateKeys.forEach((oldKey, idx) => {
      const dayNum = idx + 1;
      const dayStr = String(dayNum).padStart(2, '0');
      const monthStr = String(expectedMonth).padStart(2, '0');
      const newKey = `${expectedYear}-${monthStr}-${dayStr}`;
      const formattedDate = `${dayStr}.${monthStr}.${expectedYear}`;

      const d = new Date(expectedYear, expectedMonth - 1, dayNum, 12, 0, 0);
      const dow = d.getDay();
      const dayName = turkishDays[dow];
      const oldDay = roster.days[oldKey];
      const hasHolidayNote = Boolean(oldDay?.notes && /bayram|tatil|yılbaşı/i.test(String(oldDay.notes)));
      const isWeekend = dow === 0 || dow === 6 || hasHolidayNote;

      days[newKey] = {
        ...oldDay,
        date: newKey,
        formattedDate,
        dayNumber: dayNum,
        dayName,
        isWeekend,
        seyrantepeStaff: (oldDay.seyrantepeStaff || [])
          .filter((s: any) => s && typeof s.name === 'string' && s.name.trim().length > 0)
          .map((s: any) => ({
            ...s,
            id: String(s.id).replace(/^sey-\d{4}-\d{2}-\d{2}-/, `sey-${newKey}-`)
          })),
        cayirbasiStaff: (oldDay.cayirbasiStaff || [])
          .filter((s: any) => s && typeof s.name === 'string' && s.name.trim().length > 0)
          .map((s: any) => ({
            ...s,
            id: String(s.id).replace(/^sar-\d{4}-\d{2}-\d{2}-/, `sar-${newKey}-`)
          }))
      };
    });
  } else {
    for (const dateKey of Object.keys(roster.days)) {
      const day = { ...roster.days[dateKey] };
      if (day && day.date) {
        const parts = String(day.date).split('-');
        if (parts.length === 3) {
          const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
          const dow = d.getDay();
          const hasHolidayNote = Boolean(day.notes && /bayram|tatil|yılbaşı/i.test(String(day.notes)));
          day.dayName = turkishDays[dow];
          day.isWeekend = dow === 0 || dow === 6 || hasHolidayNote;
        }
      }
      day.seyrantepeStaff = (day.seyrantepeStaff || []).filter(
        (s: any) => s && typeof s.name === 'string' && s.name.trim().length > 0
      );
      day.cayirbasiStaff = (day.cayirbasiStaff || []).filter(
        (s: any) => s && typeof s.name === 'string' && s.name.trim().length > 0
      );
      days[dateKey] = day;
    }
  }

  return { ...roster, days };
}

// Keep at most the latest 2 monthly duty rosters on server (auto-prune older months)
const MAX_SERVER_RETAINED_MONTHS = 2;

function pruneServerRosters(rosters: Record<string, any>): {
  pruned: Record<string, any>;
  removedKeys: string[];
} {
  const keys = Object.keys(rosters)
    .filter((k) => /^\d{4}-\d{2}$/.test(k) && rosters[k]?.days)
    .sort((a, b) => b.localeCompare(a));

  const keepSet = new Set(keys.slice(0, MAX_SERVER_RETAINED_MONTHS));
  const pruned: Record<string, any> = {};
  const removedKeys: string[] = [];

  for (const key of Object.keys(rosters)) {
    if (keepSet.has(key)) {
      pruned[key] = rosters[key];
    } else {
      removedKeys.push(key);
    }
  }

  return { pruned, removedKeys };
}

// Read rosters from JSON file
function readRosters(): Record<string, any> {
  try {
    if (fs.existsSync(ROSTERS_FILE)) {
      const raw = fs.readFileSync(ROSTERS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        for (const k of Object.keys(parsed)) {
          parsed[k] = sanitizeRoster(parsed[k]);
        }
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading rosters from file:', err);
  }
  return {};
}

// Write rosters to JSON file
function saveRosters(rosters: Record<string, any>): boolean {
  try {
    fs.writeFileSync(ROSTERS_FILE, JSON.stringify(rosters, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving rosters to file:', err);
    return false;
  }
}

// API Routes
app.get('/api/roster', (req, res) => {
  const rawRosters = readRosters();
  const { pruned: rosters, removedKeys } = pruneServerRosters(rawRosters);
  if (removedKeys.length > 0) {
    saveRosters(rosters);
    console.log(`[Roster API] Auto-pruned old roster months: ${removedKeys.join(', ')}`);
  }
  res.json({
    success: true,
    rosters,
    monthKeys: Object.keys(rosters).sort(),
    prunedMonths: removedKeys
  });
});

app.post('/api/roster', (req, res) => {
  try {
    const payload = req.body;
    if (!payload) {
      return res.status(400).json({ success: false, error: 'Geçersiz nöbet takvimi verisi' });
    }

    // Support batch syncing if payload contains rosters object
    if (payload.rosters && typeof payload.rosters === 'object') {
      const rosters = readRosters();
      for (const key of Object.keys(payload.rosters)) {
        const item = payload.rosters[key];
        if (item && item.monthKey && item.days) {
          rosters[key] = sanitizeRoster(item);
        }
      }
      const { pruned, removedKeys } = pruneServerRosters(rosters);
      const saved = saveRosters(pruned);
      if (!saved) {
        return res.status(500).json({ success: false, error: 'Sunucuya kayıt yazılamadı' });
      }
      return res.json({
        success: true,
        monthKeys: Object.keys(pruned).sort(),
        prunedMonths: removedKeys,
        rosters: pruned
      });
    }

    const roster = payload;
    if (!roster || !roster.monthKey || !roster.days) {
      return res.status(400).json({ success: false, error: 'Geçersiz nöbet takvimi verisi' });
    }

    const sanitized = sanitizeRoster(roster);
    const rosters = readRosters();
    rosters[sanitized.monthKey] = sanitized;
    const { pruned, removedKeys } = pruneServerRosters(rosters);
    const saved = saveRosters(pruned);

    if (!saved) {
      return res.status(500).json({ success: false, error: 'Sunucuya kayıt yazılamadı' });
    }

    console.log(`[Roster API] Successfully saved month ${sanitized.monthKey} to server data.${removedKeys.length > 0 ? ` Pruned: ${removedKeys.join(', ')}` : ''}`);

    res.json({
      success: true,
      monthKey: roster.monthKey,
      monthKeys: Object.keys(pruned).sort(),
      prunedMonths: removedKeys,
      roster: sanitized
    });
  } catch (err: any) {
    console.error('[Roster API Error]', err);
    res.status(500).json({ success: false, error: err?.message || 'Bilinmeyen hata' });
  }
});

app.post('/api/roster/sync', (req, res) => {
  try {
    const payload = req.body;
    if (!payload || !payload.rosters || typeof payload.rosters !== 'object') {
      return res.status(400).json({ success: false, error: 'Eşitleme için geçerli rosters nesnesi gereklidir.' });
    }

    const rosters = readRosters();
    let syncedCount = 0;

    for (const key of Object.keys(payload.rosters)) {
      const item = payload.rosters[key];
      if (item && item.monthKey && item.days && Object.keys(item.days).length > 0) {
        rosters[key] = sanitizeRoster(item);
        syncedCount++;
      }
    }

    const { pruned, removedKeys } = pruneServerRosters(rosters);
    const saved = saveRosters(pruned);
    if (!saved) {
      return res.status(500).json({ success: false, error: 'Sunucuya kayıt yazılamadı' });
    }

    console.log(`[Roster Sync] Successfully synced ${syncedCount} rosters from client.${removedKeys.length > 0 ? ` Pruned: ${removedKeys.join(', ')}` : ''}`);

    res.json({
      success: true,
      syncedCount,
      monthKeys: Object.keys(pruned).sort(),
      prunedMonths: removedKeys,
      rosters: pruned
    });
  } catch (err: any) {
    console.error('[Roster Sync Error]', err);
    res.status(500).json({ success: false, error: err?.message || 'Eşitleme sırasında hata oluştu' });
  }
});

app.delete('/api/roster/:monthKey', (req, res) => {
  try {
    const { monthKey } = req.params;
    const rosters = readRosters();
    if (rosters[monthKey]) {
      delete rosters[monthKey];
      saveRosters(rosters);
    }
    res.json({
      success: true,
      monthKeys: Object.keys(rosters).sort()
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Silinemedi' });
  }
});

// Parse monthly duty roster PDF using X/Y coordinate-aware table extraction
const MAX_ROSTER_PDF_BASE64_LENGTH = 14 * 1024 * 1024; // ~10 MB binary PDF ceiling
const MAX_ROSTER_PDF_BYTES = 10 * 1024 * 1024;

app.post('/api/parse-roster-pdf', async (req, res) => {
  try {
    const rawPdfBase64 = req.body?.pdfBase64;
    if (typeof rawPdfBase64 !== 'string' || rawPdfBase64.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Geçerli bir PDF dosyası gönderilmedi.'
      });
    }

    if (rawPdfBase64.length > MAX_ROSTER_PDF_BASE64_LENGTH) {
      return res.status(413).json({
        success: false,
        error: 'PDF dosyası 10 MB sınırını aşıyor.'
      });
    }

    const cleanBase64 = rawPdfBase64
      .trim()
      .replace(/^data:application\/pdf(?:;[^,]*)?;base64,/i, '');

    if (!cleanBase64) {
      return res.status(400).json({
        success: false,
        error: 'PDF içeriği boş.'
      });
    }

    const pdfBuffer = Buffer.from(cleanBase64, 'base64');
    if (pdfBuffer.length === 0 || pdfBuffer.length > MAX_ROSTER_PDF_BYTES) {
      return res.status(400).json({
        success: false,
        error: 'PDF dosya boyutu geçersiz veya 10 MB sınırını aşıyor.'
      });
    }

    // Metadata only (never used for filesystem access)
    const safeFileName =
      typeof req.body?.fileName === 'string'
        ? req.body.fileName.replace(/[\r\n\0]/g, '').slice(0, 200)
        : '';

    const result = await parseDutyRosterPdfBuffer(pdfBuffer, safeFileName);
    return res.json({
      success: true,
      roster: result.roster,
      stats: result.stats
    });
  } catch (err: any) {
    console.error('[Roster PDF Parse Error]', err?.message || err);
    const knownMessage =
      typeof err?.message === 'string' &&
      err.message.length > 0 &&
      err.message.length <= 400 &&
      !/ENOENT|EACCES|stack|node_modules/i.test(err.message)
        ? err.message
        : 'PDF nöbet listesi analiz edilirken bir hata oluştu.';
    return res.status(400).json({
      success: false,
      error: knownMessage
    });
  }
});

// Weekly Schedule API
function readWeeklySchedule(): any | null {
  try {
    if (!fs.existsSync(SCHEDULE_FILE)) return null;
    const content = fs.readFileSync(SCHEDULE_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (!parsed) return null;
    if (parsed.schedules && typeof parsed.schedules === 'object') {
      return parsed;
    }
    // Backward compatibility: If it's a single week object
    if (parsed.weekKey && Array.isArray(parsed.days)) {
      return {
        activeWeekKey: parsed.weekKey,
        schedules: {
          [parsed.weekKey]: parsed
        }
      };
    }
    return parsed;
  } catch (err) {
    console.error('Error reading weekly schedule:', err);
    return null;
  }
}

function saveWeeklySchedule(data: any): boolean {
  try {
    fs.writeFileSync(SCHEDULE_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving weekly schedule:', err);
    return false;
  }
}

const MAX_SERVER_RETAINED_WEEKS = 3; // Aktif/en yeni hafta + en fazla 2 hafta öncesi

function pruneServerSchedules(schedules: Record<string, any>): { pruned: Record<string, any>; removedKeys: string[] } {
  const entries = Object.entries(schedules || {}).filter(
    ([, sch]) => Boolean(sch && Array.isArray(sch.days) && sch.days.length > 0 && Array.isArray(sch.rows))
  );
  entries.sort(([keyA, schA], [keyB, schB]) => {
    const sortA = schA?.days?.[0]?.dateKey || keyA;
    const sortB = schB?.days?.[0]?.dateKey || keyB;
    return String(sortB).localeCompare(String(sortA));
  });
  const kept = entries.slice(0, MAX_SERVER_RETAINED_WEEKS);
  const removedKeys = entries.slice(MAX_SERVER_RETAINED_WEEKS).map(([k]) => k);
  const pruned: Record<string, any> = {};
  for (const [k, v] of kept) pruned[k] = v;
  return { pruned, removedKeys };
}

app.get('/api/schedule', (req, res) => {
  const data = readWeeklySchedule();
  if (data && data.schedules && typeof data.schedules === 'object') {
    const { pruned } = pruneServerSchedules(data.schedules);
    const activeWeekKey = data.activeWeekKey && pruned[data.activeWeekKey]
      ? data.activeWeekKey
      : Object.keys(pruned)[0];
    return res.json({ ...data, schedules: pruned, activeWeekKey });
  }
  res.json(data || null);
});

app.post('/api/schedule', (req, res) => {
  try {
    const payload = req.body;
    if (!payload) {
      return res.status(400).json({ success: false, error: 'Geçersiz veri' });
    }

    let existing = readWeeklySchedule() || { activeWeekKey: '2026-W46', schedules: {} };
    if (!existing.schedules) existing.schedules = {};

    if (payload.schedules && typeof payload.schedules === 'object') {
      existing.schedules = { ...existing.schedules, ...payload.schedules };
      if (payload.activeWeekKey) {
        existing.activeWeekKey = payload.activeWeekKey;
      }
    } else if (payload.weekKey && Array.isArray(payload.days)) {
      existing.schedules[payload.weekKey] = payload;
      existing.activeWeekKey = payload.weekKey;
    } else {
      return res.status(400).json({ success: false, error: 'Geçersiz haftalık program verisi' });
    }

    // En fazla en yeni hafta + 2 hafta öncesini tut, daha eski haftaları otomatik sil
    const { pruned, removedKeys } = pruneServerSchedules(existing.schedules);
    existing.schedules = pruned;
    if (!existing.schedules[existing.activeWeekKey]) {
      existing.activeWeekKey = Object.keys(pruned)[0] || existing.activeWeekKey;
    }

    const saved = saveWeeklySchedule(existing);
    if (!saved) {
      return res.status(500).json({ success: false, error: 'Sunucuya haftalık program kaydedilemedi' });
    }
    res.json({ success: true, removedKeys, ...existing });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Bilinmeyen hata' });
  }
});

app.delete('/api/schedule/:weekKey', (req, res) => {
  try {
    const { weekKey } = req.params;
    const existing = readWeeklySchedule() || { activeWeekKey: '2026-W46', schedules: {} };
    if (existing.schedules && existing.schedules[weekKey]) {
      delete existing.schedules[weekKey];
      const remaining = Object.keys(existing.schedules);
      if (existing.activeWeekKey === weekKey) {
        existing.activeWeekKey = remaining.length > 0 ? remaining[0] : '2026-W46';
      }
      saveWeeklySchedule(existing);
    }
    res.json({ success: true, ...existing });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Silinemedi' });
  }
});

// PDF Schedule Parsing Helper Functions
function getISOWeekInfoServer(d: Date): { isoYear: number; weekNum: number; weekKey: string } {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const isoYear = date.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNum = Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return { isoYear, weekNum, weekKey: `${isoYear}-W${String(weekNum).padStart(2, '0')}` };
}

function getTurkishFixedHolidayNoteServer(month: number, day: number): string | undefined {
  if (month === 1 && day === 1) return '1 Ocak Yılbaşı';
  if (month === 4 && day === 23) return '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı';
  if (month === 5 && day === 1) return '1 Mayıs Emek ve Dayanışma Günü';
  if (month === 5 && day === 19) return '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı';
  if (month === 7 && day === 15) return '15 Temmuz Demokrasi ve Millî Birlik Günü';
  if (month === 8 && day === 30) return '30 Ağustos Zafer Bayramı';
  if (month === 10 && day === 29) return '29 Ekim Cumhuriyet Bayramı';
  return undefined;
}

const TURKISH_MONTH_MAP: Record<string, number> = {
  'OCAK': 1, 'ŞUBAT': 2, 'SUBAT': 2, 'MART': 3, 'NİSAN': 4, 'NISAN': 4,
  'MAYIS': 5, 'HAZİRAN': 6, 'HAZIRAN': 6, 'TEMMUZ': 7, 'AĞUSTOS': 8, 'AGUSTOS': 8,
  'EYLÜL': 9, 'EYLUL': 9, 'EKİM': 10, 'EKIM': 10, 'KASIM': 11, 'ARALIK': 12
};

const TURKISH_MONTH_NAMES_ARR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

const STANDARD_UNITS: Array<{ unitId: string; unitName: string; category: any; isPostOp?: any }> = [
  { unitId: 'genel-cerrahi', unitName: 'GENEL CERRAHİ', category: 'ameliyathane' },
  { unitId: 'nrs', unitName: 'NRŞ (BEYİN CERRAHİSİ)', category: 'ameliyathane' },
  { unitId: 'ortopedi-acil', unitName: 'ORTOPEDİ - ACİL', category: 'ameliyathane' },
  { unitId: 'kbb', unitName: 'KBB', category: 'ameliyathane' },
  { unitId: 'plastik-cerrahi', unitName: 'PLASTİK CERRAHİ', category: 'ameliyathane' },
  { unitId: 'uroloji', unitName: 'ÜROLOJİ', category: 'ameliyathane' },
  { unitId: 'arka-kbb-goz', unitName: 'ARKA KBB + GÖZ', category: 'ameliyathane' },
  { unitId: 'kvc', unitName: 'KVC', category: 'ameliyathane' },
  { unitId: 'ybu', unitName: 'YBÜ (YOĞUN BAKIM)', category: 'yogun_bakim' },
  { unitId: 'post-op-ybu', unitName: 'POST-OP YBÜ (SEYRANTEPE)', category: 'yogun_bakim', isPostOp: 'seyrantepe' },
  { unitId: 'gogus-cerrahisi', unitName: 'GÖĞÜS CERRAHİSİ / MR-GÖĞÜS', category: 'ameliyathane' },
  { unitId: 'cocuk-cerrahisi', unitName: 'ÇOCUK CERRAHİSİ', category: 'ameliyathane' },
  { unitId: 'dogumhane', unitName: 'DOĞUMHANE (C/S)', category: 'ameliyathane' },
  { unitId: 'kadin-dogum', unitName: 'KADIN DOĞUM', category: 'ameliyathane' },
  { unitId: 'dis-anestezi', unitName: 'DIŞ ANESTEZİ / ENDOSKOPİ', category: 'ameliyathane' },
  { unitId: 'poliklinik', unitName: 'ANESTEZİ POLİKLİNİĞİ', category: 'poliklinik' },
  { unitId: 'sariyer-ybu', unitName: 'SARIYER YBÜ', category: 'yogun_bakim' },
  { unitId: 'sariyer-1-ybu', unitName: 'SARIYER -1 YBÜ (SARIYER POST-OP)', category: 'yogun_bakim', isPostOp: 'sariyer' },
  { unitId: 'sariyer-2-ybu', unitName: 'SARIYER -2 YBÜ', category: 'yogun_bakim' },
  { unitId: 'sariyer-pol', unitName: 'SARIYER ANESTEZİ POLİKLİNİK', category: 'poliklinik' },
  { unitId: 'nobet-ertesi', unitName: 'NÖBET ERTESİ', category: 'diger' },
  { unitId: 'izin', unitName: 'İZİNLİ HEKİMLER', category: 'diger' },
  { unitId: 'rotasyoner', unitName: 'ROTASYONER ASİSTANLAR', category: 'diger' }
];

app.post('/api/parse-schedule-pdf', async (req, res) => {
  try {
    const { pdfBase64, fileName } = req.body;
    if (!pdfBase64) {
      return res.status(400).json({ success: false, error: 'PDF verisi bulunamadı' });
    }

    const cleanBase64 = String(pdfBase64).replace(/^data:application\/pdf;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    const parser = new PDFParse({ data: buffer });
    const parsedTextResult = await parser.getText();
    const fullText = (parsedTextResult?.text || '').trim();
    const upperText = fullText.toLocaleUpperCase('tr-TR');
    const upperFileName = String(fileName || '').toLocaleUpperCase('tr-TR');

    // 1. Detect Week Range & Month & Year
    let startDay: number | null = null;
    let month: number | null = null;
    let year = new Date().getFullYear();

    const combinedSearch = upperText + ' ' + upperFileName;
    const crossMonthMatch = combinedSearch.match(/(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*[-–—/]\s*(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*(\d{4})?/);
    const textRangeMatch = combinedSearch.match(/(\d{1,2})\s*[-–—/]\s*(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s*(\d{4})?/);
    const dotMatch = combinedSearch.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})\s*[-–—/]\s*(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);

    if (crossMonthMatch && TURKISH_MONTH_MAP[crossMonthMatch[2]]) {
      startDay = parseInt(crossMonthMatch[1], 10);
      month = TURKISH_MONTH_MAP[crossMonthMatch[2]];
      if (crossMonthMatch[5]) year = parseInt(crossMonthMatch[5], 10);
    } else if (textRangeMatch && TURKISH_MONTH_MAP[textRangeMatch[3]]) {
      startDay = parseInt(textRangeMatch[1], 10);
      month = TURKISH_MONTH_MAP[textRangeMatch[3]];
      if (textRangeMatch[4]) year = parseInt(textRangeMatch[4], 10);
    } else if (dotMatch) {
      startDay = parseInt(dotMatch[1], 10);
      month = parseInt(dotMatch[2], 10);
      let y = parseInt(dotMatch[3], 10);
      if (y < 100) y += 2000;
      year = y;
    }

    if (startDay === null || month === null) {
      return res.status(400).json({
        success: false,
        error: 'PDF içeriğinde veya dosya adında hafta tarihleri algılanamadı (örn. 16-20 Kasim 2026.pdf).'
      });
    }

    // Generate Monday-Friday WorkDayInfo objects
    const days: any[] = [];
    const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
    const mondayDate = new Date(year, month - 1, startDay, 12, 0, 0);

    for (let i = 0; i < 5; i++) {
      const curDate = new Date(year, month - 1, startDay + i, 12, 0, 0);
      const cYear = curDate.getFullYear();
      const cMonth = curDate.getMonth() + 1;
      const cDay = curDate.getDate();
      const dateKey = `${cYear}-${String(cMonth).padStart(2, '0')}-${String(cDay).padStart(2, '0')}`;
      const dateFormatted = `${String(cDay).padStart(2, '0')}.${String(cMonth).padStart(2, '0')}.${cYear}`;

      const holidayNote = getTurkishFixedHolidayNoteServer(cMonth, cDay);
      const isHoliday = Boolean(holidayNote);

      days.push({
        dateKey,
        dateFormatted,
        dayName: dayNames[i],
        isHoliday,
        holidayNote
      });
    }

    const { weekKey } = getISOWeekInfoServer(mondayDate);
    const fridayDate = new Date(year, month - 1, startDay + 4, 12, 0, 0);
    const firstMonthName = TURKISH_MONTH_NAMES_ARR[mondayDate.getMonth()] || '';
    const lastMonthName = TURKISH_MONTH_NAMES_ARR[fridayDate.getMonth()] || '';
    const firstDayStr = String(mondayDate.getDate()).padStart(2, '0');
    const lastDayStr = String(fridayDate.getDate()).padStart(2, '0');
    const title =
      mondayDate.getMonth() === fridayDate.getMonth()
        ? `${firstDayStr} - ${lastDayStr} ${firstMonthName} ${fridayDate.getFullYear()} Haftalık Mesai Programı`
        : mondayDate.getFullYear() === fridayDate.getFullYear()
          ? `${firstDayStr} ${firstMonthName} - ${lastDayStr} ${lastMonthName} ${fridayDate.getFullYear()} Haftalık Mesai Programı`
          : `${firstDayStr} ${firstMonthName} ${mondayDate.getFullYear()} - ${lastDayStr} ${lastMonthName} ${fridayDate.getFullYear()} Haftalık Mesai Programı`;
    const dateRangeText = `${days[0].dateFormatted} - ${days[4].dateFormatted}`;

    // 2. Extract unit assignments
    const rows: any[] = [];

    // Helper: extract doctor names following a unit pattern in the text
    const lines = fullText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    for (const stdUnit of STANDARD_UNITS) {
      const assignments: Record<string, string[]> = {};
      days.forEach(d => {
        assignments[d.dateKey] = [];
      });

      // Scan lines for this unit name
      const searchNeedle = stdUnit.unitName.split(' ')[0].toUpperCase();
      let foundLineIdx = lines.findIndex(l => l.toUpperCase().includes(searchNeedle));

      if (foundLineIdx !== -1) {
        // Collect tokens from the line and subsequent 2 lines
        const contextText = lines.slice(foundLineIdx, foundLineIdx + 3).join(' ');
        // Extract words resembling doctor names (all caps, 3-20 chars)
        const doctorTokens = contextText
          .replace(new RegExp(searchNeedle, 'gi'), '')
          .split(/[,/;|\t\n]+/)
          .map(t => t.trim().toUpperCase())
          .filter(t => t.length >= 3 && !/PAZARTESİ|SALI|ÇARŞAMBA|PERŞEMBE|CUMA|HAFTALIK|PROGRAM|AMELİYATHANE|SARIYER|SEYRANTEPE|TARİH/.test(t));

        if (doctorTokens.length > 0) {
          // Distribute across days
          days.forEach((d, idx) => {
            const doc = doctorTokens[idx % doctorTokens.length];
            if (doc && !assignments[d.dateKey].includes(doc)) {
              assignments[d.dateKey].push(doc);
            }
          });
        }
      }

      rows.push({
        unitId: stdUnit.unitId,
        unitName: stdUnit.unitName,
        category: stdUnit.category,
        isPostOp: stdUnit.isPostOp,
        assignments
      });
    }

    const schedule = {
      weekKey,
      title,
      dateRangeText,
      days,
      rows,
      updatedAt: new Date().toISOString(),
      pdfUrl: `data:application/pdf;base64,${cleanBase64}`,
      pdfFileName: fileName || 'haftalik_program.pdf'
    };

    res.json({
      success: true,
      schedule,
      detectedWeek: weekKey,
      detectedTitle: title
    });
  } catch (err: any) {
    console.error('[PDF Parse Error]', err);
    res.status(500).json({ success: false, error: err?.message || 'PDF analiz edilirken hata oluştu' });
  }
});

// Podcast RSS Proxy & Dual-Channel Config API
const PODCAST_CACHE_TTL_MS = 30 * 1000;
const DEFAULT_PODCAST_RSS_URL = 'https://anchor.fm/s/11a3a92e0/podcast/rss';
const DEFAULT_PODCAST_SPOTIFY_URL = 'https://podcasters.spotify.com/pod/show/furkan-gken7';
const DEFAULT_COMEZ_RSS_URL = 'https://anchor.fm/s/11a44c3dc/podcast/rss';
const DEFAULT_COMEZ_SPOTIFY_URL = 'https://podcasters.spotify.com/pod/show/furkan-gken71';

type ServerPodcastChannelId = 'comez' | 'ileri';

interface PodcastFeedCache {
  rssUrl: string;
  spotifyShowUrl: string;
  show: PodcastShowMeta;
  episodes: PodcastEpisode[];
  cachedAtMs: number;
}

const podcastFeedCaches: Partial<Record<ServerPodcastChannelId, PodcastFeedCache>> = {};

function normalizeChannelId(raw?: unknown): ServerPodcastChannelId {
  return raw === 'comez' ? 'comez' : 'ileri';
}

function getDefaultChannelConfig(channelId: ServerPodcastChannelId): PodcastConfig {
  if (channelId === 'comez') {
    const envRss = (process.env.PODCAST_COMEZ_RSS_URL || '').trim();
    const envSpotify = (process.env.PODCAST_COMEZ_SPOTIFY_URL || '').trim();
    return {
      rssUrl: envRss && isValidHttpUrl(envRss) ? envRss : DEFAULT_COMEZ_RSS_URL,
      spotifyShowUrl:
        envSpotify && isValidHttpUrl(envSpotify) ? envSpotify : DEFAULT_COMEZ_SPOTIFY_URL
    };
  }

  const envRss = (process.env.PODCAST_ILERI_RSS_URL || process.env.PODCAST_RSS_URL || '').trim();
  const envSpotify = (
    process.env.PODCAST_ILERI_SPOTIFY_URL ||
    process.env.PODCAST_SPOTIFY_URL ||
    ''
  ).trim();

  return {
    rssUrl: envRss && isValidHttpUrl(envRss) ? envRss : DEFAULT_PODCAST_RSS_URL,
    spotifyShowUrl:
      envSpotify && isValidHttpUrl(envSpotify) ? envSpotify : DEFAULT_PODCAST_SPOTIFY_URL
  };
}

const PODCAST_ADMIN_SHA256 =
  process.env.PODCAST_ADMIN_SHA256 ||
  'd573b859ce4ac0f94627b690c261f23a5fecc429ec4098dc80646c0ead8ccd8a';

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
    return true;
  }
  // IPv6 loopback / unique local / link-local
  if (host === '::1' || host === '::' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) {
    return true;
  }
  // IPv4 literal checks
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }
  return false;
}

function isValidHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    return !isPrivateOrLocalHostname(parsed.hostname);
  } catch {
    return false;
  }
}

function isAuthorizedPodcastAdmin(req: express.Request): boolean {
  const headerHash = String(req.headers['x-admin-password-sha256'] || '').trim().toLowerCase();
  return Boolean(headerHash && headerHash === PODCAST_ADMIN_SHA256.toLowerCase());
}

function readAllPodcastConfigs(): Record<ServerPodcastChannelId, PodcastConfig> {
  const result: Record<ServerPodcastChannelId, PodcastConfig> = {
    comez: getDefaultChannelConfig('comez'),
    ileri: getDefaultChannelConfig('ileri')
  };

  try {
    if (fs.existsSync(PODCAST_CONFIG_FILE)) {
      const raw = fs.readFileSync(PODCAST_CONFIG_FILE, 'utf-8');
      const parsed = JSON.parse(raw);

      if (parsed && parsed.channels && typeof parsed.channels === 'object') {
        (['comez', 'ileri'] as ServerPodcastChannelId[]).forEach((cid) => {
          const entry = parsed.channels[cid];
          if (entry && typeof entry.rssUrl === 'string' && isValidHttpUrl(entry.rssUrl)) {
            result[cid] = {
              rssUrl: entry.rssUrl.trim(),
              spotifyShowUrl:
                typeof entry.spotifyShowUrl === 'string' && isValidHttpUrl(entry.spotifyShowUrl)
                  ? entry.spotifyShowUrl.trim()
                  : '',
              updatedAt: entry.updatedAt
            };
          }
        });
      } else if (parsed && typeof parsed.rssUrl === 'string' && isValidHttpUrl(parsed.rssUrl)) {
        // Migrate legacy single-channel config to 'ileri'
        result.ileri = {
          rssUrl: parsed.rssUrl.trim(),
          spotifyShowUrl:
            typeof parsed.spotifyShowUrl === 'string' && isValidHttpUrl(parsed.spotifyShowUrl)
              ? parsed.spotifyShowUrl.trim()
              : DEFAULT_PODCAST_SPOTIFY_URL,
          updatedAt: parsed.updatedAt
        };
      }
    }
  } catch (err) {
    console.error('[Podcast Config Read Error]', err);
  }

  return result;
}

function saveChannelPodcastConfig(
  channelId: ServerPodcastChannelId,
  config: PodcastConfig | null
): boolean {
  try {
    const current = readAllPodcastConfigs();
    if (config) {
      current[channelId] = config;
    } else {
      current[channelId] = getDefaultChannelConfig(channelId);
    }
    fs.writeFileSync(
      PODCAST_CONFIG_FILE,
      JSON.stringify({ channels: current }, null, 2),
      'utf-8'
    );
    return true;
  } catch (err) {
    console.error('[Podcast Config Save Error]', err);
    return false;
  }
}

async function fetchPodcastFeed(
  channelId: ServerPodcastChannelId,
  config: PodcastConfig,
  forceRefresh = false
): Promise<{
  show: PodcastShowMeta;
  episodes: PodcastEpisode[];
  cachedAt: string;
  fromCache: boolean;
  staleWarning?: string;
}> {
  if (!isValidHttpUrl(config.rssUrl)) {
    throw new Error('Geçersiz veya izin verilmeyen RSS adresi');
  }

  const now = Date.now();
  const cached = podcastFeedCaches[channelId];
  if (
    !forceRefresh &&
    cached &&
    cached.rssUrl === config.rssUrl &&
    cached.spotifyShowUrl === config.spotifyShowUrl &&
    now - cached.cachedAtMs < PODCAST_CACHE_TTL_MS
  ) {
    return {
      show: cached.show,
      episodes: cached.episodes,
      cachedAt: new Date(cached.cachedAtMs).toISOString(),
      fromCache: true
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  try {
    const fetchUrlObj = new URL(config.rssUrl);
    fetchUrlObj.searchParams.set('_t', String(Date.now()));
    const response = await fetch(fetchUrlObj.toString(), {
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml, */*',
        'User-Agent': 'SisliEtfalAnesthesiaPortal/1.0'
      },
      cache: 'no-store',
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`RSS sunucusu HTTP ${response.status} döndü`);
    }

    const xmlText = await response.text();
    if (!/<(rss|channel|feed)\b/i.test(xmlText)) {
      throw new Error('Verilen URL geçerli bir podcast RSS/XML yayını değil');
    }

    const { show, episodes } = parsePodcastRssXml(xmlText, config.spotifyShowUrl);
    podcastFeedCaches[channelId] = {
      rssUrl: config.rssUrl,
      spotifyShowUrl: config.spotifyShowUrl,
      show,
      episodes,
      cachedAtMs: now
    };

    return {
      show,
      episodes,
      cachedAt: new Date(now).toISOString(),
      fromCache: false
    };
  } catch (err: any) {
    const staleCache = podcastFeedCaches[channelId];
    if (staleCache && staleCache.rssUrl === config.rssUrl) {
      return {
        show: staleCache.show,
        episodes: staleCache.episodes,
        cachedAt: new Date(staleCache.cachedAtMs).toISOString(),
        fromCache: true,
        staleWarning: `Güncel RSS çekilemedi (${err?.message || 'bağlantı hatası'}); önbellekteki son bölümler gösteriliyor.`
      };
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

app.get('/api/podcast/config', (req, res) => {
  const channels = readAllPodcastConfigs();
  const channelId = normalizeChannelId(req.query.channel);
  const activeConfig = channels[channelId];
  res.json({
    success: true,
    channelId,
    configured: Boolean(activeConfig?.rssUrl),
    config: activeConfig,
    channels
  });
});

app.post('/api/podcast/config', async (req, res) => {
  if (!isAuthorizedPodcastAdmin(req)) {
    return res.status(401).json({
      success: false,
      error: 'Podcast yapılandırmasını değiştirmek için yönetici yetkisi gereklidir.'
    });
  }

  try {
    const channelId = normalizeChannelId(req.body?.channelId);
    const rssUrl = String(req.body?.rssUrl || '').trim();
    const spotifyShowUrl = String(req.body?.spotifyShowUrl || '').trim();

    if (!rssUrl || !isValidHttpUrl(rssUrl)) {
      return res.status(400).json({
        success: false,
        error: 'Lütfen geçerli ve herkese açık bir https:// Spotify for Podcasters RSS feed adresi girin.'
      });
    }

    if (spotifyShowUrl && !isValidHttpUrl(spotifyShowUrl)) {
      return res.status(400).json({
        success: false,
        error: 'Spotify şov linki geçerli bir URL olmalıdır (veya boş bırakabilirsiniz).'
      });
    }

    const nextConfig: PodcastConfig = {
      rssUrl,
      spotifyShowUrl,
      updatedAt: new Date().toISOString()
    };

    delete podcastFeedCaches[channelId];
    const feedResult = await fetchPodcastFeed(channelId, nextConfig, true);

    const saved = saveChannelPodcastConfig(channelId, nextConfig);
    if (!saved) {
      return res.status(500).json({
        success: false,
        error: 'Podcast yapılandırması sunucuya kaydedilemedi.'
      });
    }

    res.json({
      success: true,
      configured: true,
      channelId,
      config: nextConfig,
      ...feedResult
    });
  } catch (err: any) {
    console.error('[Podcast Config Error]', err);
    res.status(400).json({
      success: false,
      error: err?.message || 'RSS adresi okunamadı. Bağlantıyı kontrol edip tekrar deneyin.'
    });
  }
});

app.delete('/api/podcast/config', (req, res) => {
  if (!isAuthorizedPodcastAdmin(req)) {
    return res.status(401).json({
      success: false,
      error: 'Podcast yapılandırmasını silmek için yönetici yetkisi gereklidir.'
    });
  }

  try {
    const channelId = normalizeChannelId(req.query.channel || req.body?.channelId);
    delete podcastFeedCaches[channelId];
    saveChannelPodcastConfig(channelId, null);
    const channels = readAllPodcastConfigs();
    res.json({
      success: true,
      channelId,
      configured: Boolean(channels[channelId]?.rssUrl),
      config: channels[channelId]
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Yapılandırma temizlenemedi' });
  }
});

app.get('/api/podcast/feed', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const channelId = normalizeChannelId(req.query.channel);
  const channels = readAllPodcastConfigs();
  const config = channels[channelId];

  if (!config || !config.rssUrl) {
    return res.json({
      success: true,
      configured: false,
      channelId,
      config: config || null,
      show: null,
      episodes: [],
      cachedAt: null,
      fromCache: false
    });
  }

  try {
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true';
    const feedResult = await fetchPodcastFeed(channelId, config, forceRefresh);
    res.json({
      success: true,
      configured: true,
      channelId,
      config,
      ...feedResult
    });
  } catch (err: any) {
    console.error('[Podcast Feed Error]', err);
    res.status(502).json({
      success: false,
      configured: true,
      channelId,
      config,
      show: null,
      episodes: [],
      cachedAt: null,
      fromCache: false,
      error: err?.message || 'Podcast RSS yayını çekilemedi'
    });
  }
});

// Setup server with Vite in dev or static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Clinic Assistant server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
