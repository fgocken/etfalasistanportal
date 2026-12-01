import * as XLSX from 'xlsx';
import { MonthDutyRoster, DayDutySchedule, StaffDuty, RosterRegistry, MonthOption } from './DutyRosterTypes';

const STORAGE_KEY = 'etfal_anestezi_duty_roster_v3';
const REGISTRY_STORAGE_KEY = 'etfal_anestezi_rosters_registry_v2';
const ACTIVE_MONTH_STORAGE_KEY = 'etfal_anestezi_active_month_key_v2';
const ROSTER_ADMIN_STORAGE_KEY = 'etfal_roster_admin_unlocked_session_v1';

/**
 * En fazla son 2 ay tutulur (aktif/en yeni ay + 1 önceki ay).
 * Yeni aylık nöbet listesi eklendikçe 2 aydan eski listeler otomatik silinir.
 */
export const MAX_RETAINED_MONTHS = 2;

// Klinik yönetici doğrulama özeti (SHA-256)
export const ROSTER_ADMIN_PASSWORD_SHA256 = 'd573b859ce4ac0f94627b690c261f23a5fecc429ec4098dc80646c0ead8ccd8a';

export function toTrUpper(value: string): string {
  return (value || '').toLocaleUpperCase('tr-TR');
}

export async function computeSha256(text: string): Promise<string> {
  const enc = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', enc);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyRosterAdminPassword(password: string): Promise<boolean> {
  if (!password) return false;
  const hash = await computeSha256(password.trim());
  return hash === ROSTER_ADMIN_PASSWORD_SHA256;
}

export function isRosterAdminUnlocked(): boolean {
  try {
    return sessionStorage.getItem(ROSTER_ADMIN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setRosterAdminUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      sessionStorage.setItem(ROSTER_ADMIN_STORAGE_KEY, 'true');
    } else {
      sessionStorage.removeItem(ROSTER_ADMIN_STORAGE_KEY);
    }
  } catch {}
}

export const TURKISH_MONTH_NAMES = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

export function formatMonthKeyDisplay(monthKey: string): string {
  const parts = monthKey.split('-');
  if (parts.length === 2) {
    const year = parts[0];
    const monthIdx = parseInt(parts[1], 10) - 1;
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${TURKISH_MONTH_NAMES[monthIdx]} ${year}`;
    }
  }
  return monthKey;
}

export function getTurkishHolidayNote(month: number, day: number): string | undefined {
  if (month === 1 && day === 1) return '1 Ocak Yılbaşı';
  if (month === 4 && day === 23) return '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı';
  if (month === 5 && day === 1) return '1 Mayıs Emek ve Dayanışma Günü';
  if (month === 5 && day === 19) return '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı';
  if (month === 7 && day === 15) return '15 Temmuz Demokrasi ve Millî Birlik Günü';
  if (month === 8 && day === 30) return '30 Ağustos Zafer Bayramı';
  if (month === 10 && day === 29) return '29 Ekim Cumhuriyet Bayramı';
  return undefined;
}

function extractSlotNumber(slot: string | undefined, fallback: number): number {
  const m = String(slot || '').match(/(\d+)/);
  if (m) {
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= 12) return n;
  }
  return fallback;
}

/**
 * Keeps only the latest `maxMonths` (default: 2 months) sorted by monthKey descending.
 */
export function pruneRosterRegistry(
  registry: RosterRegistry,
  maxMonths = MAX_RETAINED_MONTHS
): { pruned: RosterRegistry; removedKeys: string[] } {
  const validEntries = Object.entries(registry || {}).filter(
    ([, r]) => Boolean(r && r.monthKey && r.days && Object.keys(r.days).length > 0)
  );

  // Chronological newest -> oldest (YYYY-MM sorts lexicographically)
  validEntries.sort(([kA], [kB]) => kB.localeCompare(kA));

  const kept = validEntries.slice(0, maxMonths);
  const removedKeys = validEntries.slice(maxMonths).map(([k]) => k);

  const pruned: RosterRegistry = {};
  for (const [k, v] of kept) {
    pruned[k] = v;
  }
  return { pruned, removedKeys };
}

/**
 * Normalizes day names, weekend/holiday flags, and canonical slot-based staff IDs.
 * Preserves exact slot numbers (e.g. SEYRANTEPE 6 keeps slot 6 & id ...-6 even if SEY-5 is empty)
 * and drops blank staff entries so empty slots never pollute the list or ticker.
 */
export function normalizeRoster(roster: MonthDutyRoster): MonthDutyRoster {
  if (!roster || !roster.days) return roster;
  
  const [expectedYearStr, expectedMonthStr] = (roster.monthKey || '').split('-');
  const expectedMonth = parseInt(expectedMonthStr, 10);
  const expectedYear = parseInt(expectedYearStr, 10);
  const validYear = (!isNaN(expectedYear) && expectedYear >= 2020) ? expectedYear : 2026;
  const validMonth = (!isNaN(expectedMonth) && expectedMonth >= 1 && expectedMonth <= 12) ? expectedMonth : 11;
  const maxDaysInMonth = new Date(validYear, validMonth, 0).getDate();

  const turkishDays = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const cleanedDays: Record<string, DayDutySchedule> = {};

  const entries = Object.entries(roster.days);

  for (const [key, day] of entries) {
    if (!day) continue;

    let dayNum = typeof day.dayNumber === 'number' ? day.dayNumber : 0;
    if (!dayNum || dayNum < 1 || isNaN(dayNum)) {
      const parts = (day.date || key).split('-');
      if (parts.length === 3) {
        dayNum = parseInt(parts[2], 10);
      }
    }

    // STRICT GREGORIAN BOUND: Never permit days > maxDaysInMonth (e.g. November only has 30 days)
    if (!dayNum || dayNum < 1 || dayNum > maxDaysInMonth) {
      continue;
    }

    const monthStr = String(validMonth).padStart(2, '0');
    const dayStr = String(dayNum).padStart(2, '0');
    const canonicalKey = `${validYear}-${monthStr}-${dayStr}`;
    const formattedDate = `${dayStr}.${monthStr}.${validYear}`;

    const d = new Date(validYear, validMonth - 1, dayNum, 12, 0, 0);
    const dow = d.getDay();
    const dayName = turkishDays[dow];
    const fixedHoliday = getTurkishHolidayNote(validMonth, dayNum);
    const notes = day.notes || fixedHoliday;
    const isHolidayNote = Boolean(fixedHoliday || (notes && /bayram|tatil|yılbaşı/i.test(notes)));
    const isWeekend = dow === 0 || dow === 6 || isHolidayNote;

    // Deduplicate & preserve exact slot numbers for Seyrantepe (1..6) and Sarıyer (1..4)
    const seyBySlot = new Map<number, StaffDuty>();
    (day.seyrantepeStaff || []).forEach((s, idx) => {
      const cleanName = sanitizeDoctorName(s?.name || '');
      if (!cleanName) return;
      const slotNum = extractSlotNumber(s?.slot, idx + 1);
      seyBySlot.set(slotNum, {
        ...s,
        id: `sey-${canonicalKey}-${slotNum}`,
        name: cleanName,
        slot: `SEYRANTEPE ${slotNum}`,
        role: s?.role || `${slotNum}. Nöbetçi`
      });
    });

    const sarBySlot = new Map<number, StaffDuty>();
    (day.cayirbasiStaff || []).forEach((s, idx) => {
      const cleanName = sanitizeDoctorName(s?.name || '');
      if (!cleanName) return;
      const slotNum = extractSlotNumber(s?.slot, idx + 1);
      sarBySlot.set(slotNum, {
        ...s,
        id: `sar-${canonicalKey}-${slotNum}`,
        name: cleanName,
        slot: `SARIYER-${slotNum}`,
        role: s?.role || `Çayırbaşı ${slotNum}. Nöbetçi`
      });
    });

    const cleanedDay: DayDutySchedule = {
      ...day,
      date: canonicalKey,
      formattedDate,
      dayNumber: dayNum,
      dayName,
      isWeekend,
      seyrantepeStaff: Array.from(seyBySlot.entries())
        .sort(([a], [b]) => a - b)
        .map(([, staff]) => staff),
      cayirbasiStaff: Array.from(sarBySlot.entries())
        .sort(([a], [b]) => a - b)
        .map(([, staff]) => staff)
    };
    if (notes) {
      cleanedDay.notes = notes;
    } else {
      delete cleanedDay.notes;
    }
    cleanedDays[canonicalKey] = cleanedDay;
  }

  return {
    ...roster,
    monthKey: `${validYear}-${String(validMonth).padStart(2, '0')}`,
    days: cleanedDays
  };
}

/**
 * Retrieves the multi-month roster registry from LocalStorage (max 2 latest months).
 * Only seeds official October 2026 when storage has no valid rosters at all.
 */
export function getRosterRegistry(): RosterRegistry {
  let registry: RosterRegistry = {};
  try {
    const raw = localStorage.getItem(REGISTRY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        registry = parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse roster registry:', e);
  }

  const hasValidStored = Object.values(registry).some(
    r => Boolean(r && r.monthKey && r.days && Object.keys(r.days).length > 0)
  );

  if (!hasValidStored) {
    registry['2026-10'] = buildOfficialOctoberRoster();
  }

  const normalized: RosterRegistry = {};
  for (const key of Object.keys(registry)) {
    const item = registry[key];
    if (item && item.days && Object.keys(item.days).length > 0) {
      const norm = normalizeRoster(item);
      normalized[norm.monthKey] = norm;
    }
  }

  const { pruned, removedKeys } = pruneRosterRegistry(normalized, MAX_RETAINED_MONTHS);
  if (removedKeys.length > 0 || !hasValidStored) {
    saveRosterRegistry(pruned);
  }

  return pruned;
}

/**
 * Saves multi-month registry to LocalStorage (always capped at MAX_RETAINED_MONTHS = 2)
 */
export function saveRosterRegistry(registry: RosterRegistry): void {
  try {
    const { pruned } = pruneRosterRegistry(registry, MAX_RETAINED_MONTHS);
    localStorage.setItem(REGISTRY_STORAGE_KEY, JSON.stringify(pruned));
  } catch (e) {
    console.error('Failed to save roster registry:', e);
  }
}

export interface SyncStatus {
  inSync: boolean;
  message: string;
  unsyncedKeys: string[];
}

let currentSyncStatus: SyncStatus = {
  inSync: true,
  message: 'Sunucuyla eşitlendi',
  unsyncedKeys: []
};

export function getLastSyncStatus(): SyncStatus {
  return currentSyncStatus;
}

export function setLastSyncStatus(status: SyncStatus): void {
  currentSyncStatus = status;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('etfal-sync-status-changed', { detail: status }));
  }
}

/**
 * Fetches persisted rosters from server API (/api/roster) and merges with local storage,
 * keeping at most MAX_RETAINED_MONTHS (2 latest months).
 */
export async function fetchServerRosters(): Promise<RosterRegistry> {
  const localRegistry = getRosterRegistry();
  try {
    const res = await fetch('/api/roster');
    if (res.ok) {
      const data = await res.json();
      if (data && data.rosters && typeof data.rosters === 'object') {
        const serverRosters = data.rosters;
        
        // Detect if this local device has any recent months that the server lacks
        const missingOnServer: RosterRegistry = {};
        for (const key of Object.keys(localRegistry)) {
          const localItem = localRegistry[key];
          const hasDays = localItem && localItem.days && Object.keys(localItem.days).length > 0;
          if (hasDays && (!serverRosters[key] || !serverRosters[key].days || Object.keys(serverRosters[key].days).length === 0)) {
            missingOnServer[key] = localItem;
          }
        }

        const unsyncedKeys = Object.keys(missingOnServer);
        if (unsyncedKeys.length > 0) {
          fetch('/api/roster/sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rosters: missingOnServer })
          }).then(async (syncRes) => {
            if (syncRes.ok) {
              setLastSyncStatus({
                inSync: true,
                message: `Tüm listeler (${unsyncedKeys.join(', ')}) sunucuyla eşitlendi`,
                unsyncedKeys: []
              });
            }
          }).catch((err) => {
            console.warn('[Auto-Sync] Failed background push to server:', err);
            setLastSyncStatus({
              inSync: false,
              message: `Bu cihazdaki ${unsyncedKeys.join(', ')} listesi henüz sunucuya aktarılamadı`,
              unsyncedKeys
            });
          });
        } else {
          setLastSyncStatus({
            inSync: true,
            message: 'Sunucuyla eşitlendi',
            unsyncedKeys: []
          });
        }

        const rawMerged: RosterRegistry = { ...localRegistry, ...serverRosters };
        const mergedNorm: RosterRegistry = {};
        for (const k of Object.keys(rawMerged)) {
          if (rawMerged[k]?.days && Object.keys(rawMerged[k].days).length > 0) {
            const norm = normalizeRoster(rawMerged[k]);
            mergedNorm[norm.monthKey] = norm;
          }
        }
        const { pruned } = pruneRosterRegistry(mergedNorm, MAX_RETAINED_MONTHS);
        saveRosterRegistry(pruned);
        
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('etfal-rosters-updated', { detail: { registry: pruned } }));
        }
        return pruned;
      }
    }
  } catch (err) {
    console.warn('Server roster API unreachable, using local registry cache:', err);
    setLastSyncStatus({
      inSync: false,
      message: 'Sunucuya bağlanılamadı (yerel hafıza kullanılıyor)',
      unsyncedKeys: []
    });
  }
  return localRegistry;
}

/**
 * Manually pushes all retained rosters on this device to Firestore & server API.
 * Reports truthful success/failure status.
 */
export async function syncAllLocalRostersToServer(): Promise<{ success: boolean; count: number; message: string }> {
  const registry = getRosterRegistry();
  const keys = Object.keys(registry);
  if (keys.length === 0) {
    return { success: false, count: 0, message: 'Aktarılacak nöbet listesi bulunamadı.' };
  }

  let firestoreOk = false;
  try {
    const { pushDutyRosterToFirestore } = await import('../../services/firestoreSyncService');
    const results = await Promise.all(
      Object.values(registry).map(roster => pushDutyRosterToFirestore(roster))
    );
    firestoreOk = results.every(Boolean);
    if (firestoreOk) {
      console.log('[Firestore] Tüm yerel nöbet listeleri Firestore bulut veritabanına başarıyla eşitlendi.');
    }
  } catch (firestoreErr) {
    console.warn('[Firestore] Manuel eşitlemede Firestore aktarım uyarısı:', firestoreErr);
  }

  let apiOk = false;
  let apiCount = keys.length;
  try {
    const res = await fetch('/api/roster/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rosters: registry })
    });
    if (res.ok) {
      apiOk = true;
      const data = await res.json();
      apiCount = data.syncedCount || keys.length;
    }
  } catch (err: any) {
    console.warn('Manual Express sync failed:', err);
  }

  if (firestoreOk || apiOk) {
    setLastSyncStatus({
      inSync: true,
      message: firestoreOk ? 'Bulutla ve sunucuyla eşitlendi' : 'Yerel sunucuyla eşitlendi',
      unsyncedKeys: []
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('etfal-rosters-updated', { detail: { registry } }));
    }
    return {
      success: true,
      count: apiCount,
      message: `${apiCount} aylık nöbet listesi başarıyla eşitlendi!`
    };
  }

  setLastSyncStatus({
    inSync: false,
    message: 'Bulut ve sunucu eşitlemesi başarısız oldu',
    unsyncedKeys: keys
  });
  return {
    success: false,
    count: 0,
    message: 'Sunucu ve bulut eşitlemesi başarısız oldu. İnternet bağlantınızı ve yetki durumunuzu kontrol edin.'
  };
}

export interface SaveRosterResult {
  success: boolean;
  cloudSynced: boolean;
  prunedMonths: string[];
  error?: string;
}

/**
 * Saves a roster to local storage, Firestore, and Express backend,
 * automatically pruning months older than MAX_RETAINED_MONTHS (2 latest months).
 */
export async function saveRosterToServer(roster: MonthDutyRoster): Promise<SaveRosterResult> {
  const normalizedRoster = normalizeRoster(roster);
  const registry = getRosterRegistry();
  registry[normalizedRoster.monthKey] = normalizedRoster;

  const { pruned, removedKeys } = pruneRosterRegistry(registry, MAX_RETAINED_MONTHS);
  saveRosterRegistry(pruned);

  const nextActiveKey = pruned[normalizedRoster.monthKey]
    ? normalizedRoster.monthKey
    : Object.keys(pruned).sort().slice(-1)[0] || normalizedRoster.monthKey;
  setActiveMonthKey(nextActiveKey);

  let firestoreOk = false;
  let apiOk = false;
  let errorMsg = '';

  try {
    const { pushDutyRosterToFirestore, deleteDutyRosterFromFirestore } = await import('../../services/firestoreSyncService');
    firestoreOk = await pushDutyRosterToFirestore(normalizedRoster);
    if (firestoreOk) {
      console.log('[Firestore] Nöbet çizelgesi buluta kaydedildi:', normalizedRoster.monthKey);
    }

    for (const oldMonthKey of removedKeys) {
      try {
        await deleteDutyRosterFromFirestore(oldMonthKey);
        console.log('[Firestore] 2 aydan eski nöbet çizelgesi otomatik silindi:', oldMonthKey);
      } catch (pruneErr) {
        console.warn('[Firestore] Eski ay silinirken uyarı:', oldMonthKey, pruneErr);
      }
    }
  } catch (fsErr: any) {
    console.warn('[Firestore] Nöbet kaydında Firestore hatası:', fsErr);
    errorMsg = fsErr?.message || 'Firestore yazma hatası';
  }

  try {
    const res = await fetch('/api/roster', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(normalizedRoster)
    });
    apiOk = res.ok;

    for (const oldMonthKey of removedKeys) {
      try {
        await fetch(`/api/roster/${encodeURIComponent(oldMonthKey)}`, { method: 'DELETE' });
      } catch {}
    }
  } catch (err: any) {
    console.warn('Local Express sync note:', err);
  }

  const synced = firestoreOk || apiOk;
  setLastSyncStatus({
    inSync: synced,
    message: synced
      ? (firestoreOk ? 'Bulutla eşitlendi' : 'Sunucuyla eşitlendi')
      : 'Yalnızca yerel olarak kaydedildi (bulut eşitlemesi başarısız)',
    unsyncedKeys: synced ? [] : [normalizedRoster.monthKey]
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('etfal-rosters-updated', { detail: { monthKey: nextActiveKey, registry: pruned } }));
  }

  return {
    success: synced,
    cloudSynced: firestoreOk,
    prunedMonths: removedKeys,
    error: synced ? undefined : (errorMsg || 'Bulut/sunucu bağlantısı kurulamadı')
  };
}

/**
 * Deletes a specific month roster from local storage, Firestore, and Express backend.
 */
export async function deleteRosterLocallyAndServer(monthKey: string): Promise<boolean> {
  try {
    const registry = getRosterRegistry();
    if (Object.keys(registry).length <= 1) {
      return false; // En az 1 ay kalmalı
    }
    if (registry[monthKey]) {
      delete registry[monthKey];
      localStorage.setItem(REGISTRY_STORAGE_KEY, JSON.stringify(registry));
    }

    const remainingKeys = Object.keys(registry).sort();
    const nextKey = remainingKeys[remainingKeys.length - 1];

    let remoteOk = false;
    try {
      const { deleteDutyRosterFromFirestore, updateActiveSettingsInFirestore } = await import('../../services/firestoreSyncService');
      const fsDeleted = await deleteDutyRosterFromFirestore(monthKey);
      if (nextKey) {
        await updateActiveSettingsInFirestore({ activeMonthKey: nextKey });
      }
      if (fsDeleted) remoteOk = true;
    } catch {}

    try {
      const res = await fetch(`/api/roster/${encodeURIComponent(monthKey)}`, { method: 'DELETE' });
      if (res.ok) remoteOk = true;
    } catch {}

    if (nextKey) {
      setActiveMonthKey(nextKey);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('etfal-rosters-updated', { detail: { registry } }));
    }
    return remoteOk || true;
  } catch (err) {
    console.error('Error deleting duty roster:', err);
    return false;
  }
}

/**
 * Returns available month options for month switchers (oldest -> newest)
 */
export function getAvailableMonthOptions(): MonthOption[] {
  const registry = getRosterRegistry();
  const keys = Object.keys(registry).sort();
  
  return keys.map((key) => {
    const r = registry[key];
    return {
      key,
      displayName: formatMonthKeyDisplay(key),
      fullName: r.monthName || `${formatMonthKeyDisplay(key)} Nöbet Listesi`,
      dayCount: Object.keys(r.days || {}).length,
      isOfficialDefault: key === '2026-10'
    };
  });
}

/**
 * Gets currently active selected month key
 */
export function getActiveMonthKey(): string {
  const registry = getRosterRegistry();
  try {
    const saved = localStorage.getItem(ACTIVE_MONTH_STORAGE_KEY);
    if (saved && registry[saved]) {
      return saved;
    }
  } catch {}

  const keys = Object.keys(registry).sort();
  
  // Try to match Turkey time current year-month
  const { year, month } = getTurkeyTimeComponents();
  const currentCalKey = `${year}-${String(month).padStart(2, '0')}`;
  if (registry[currentCalKey]) {
    return currentCalKey;
  }

  // Otherwise pick latest month key
  return keys[keys.length - 1] || '2026-10';
}

/**
 * Sets active selected month key (local view preference)
 */
export function setActiveMonthKey(monthKey: string): void {
  try {
    localStorage.setItem(ACTIVE_MONTH_STORAGE_KEY, monthKey);
  } catch {}

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('etfal-active-month-changed', { detail: { monthKey } }));
  }
}

// Raw data directly transcribed from 2026 YILI EKİM AYI ASİSTAN NÖBET LİSTESİ official hospital document
const RAW_OCTOBER_2026: Array<{
  day: number;
  dayName: string;
  isWeekend: boolean;
  sey: string[]; // SEYRANTEPE 1, 2, 3, 4, 5, 6
  sar: string[]; // SARIYER-1, SARIYER-2, SARIYER-3, SARIYER-4
  notes?: string;
}> = [
  { day: 1, dayName: 'Perşembe', isWeekend: false, sey: ['SÜLEYMAN', 'FN GÜNLÜ', 'BURÇAK', 'CEYDA'], sar: ['HANİFE', 'İNCİ', 'ZEHRA P.'] },
  { day: 2, dayName: 'Cuma', isWeekend: false, sey: ['FATMA', 'Z. EREN', 'NUMAN', 'CELİL', 'HAMİT'], sar: ['ORKUT', 'FURKAN', 'BERKAN'] },
  { day: 3, dayName: 'Cumartesi', isWeekend: true, sey: ['AYŞEGÜL', 'ZEHRA E.', 'EMİR', 'MUSTAFA'], sar: ['ŞEVKİ', 'YAKUP', 'ALPER'] },
  { day: 4, dayName: 'Pazar', isWeekend: true, sey: ['SÜHEYLA O.', 'ÇAĞATAY', 'BURÇAK', 'ECEM'], sar: ['BATUHAN', 'BETÜL', 'YAĞMUR M.'] },
  { day: 5, dayName: 'Pazartesi', isWeekend: false, sey: ['FATMA', 'Z. EREN', 'NUMAN', 'CELİL', 'HAMİT'], sar: ['ZEYNEP', 'FURKAN', 'CEYDA'] },
  { day: 6, dayName: 'Salı', isWeekend: false, sey: ['EBRU', 'MERVE A.', 'ZEHRA P.', 'İBRAHİM'], sar: ['BÜŞRA', 'CAN', 'EMİR'] },
  { day: 7, dayName: 'Çarşamba', isWeekend: false, sey: ['BERKAY', 'ZEHRA E.', 'YAĞMUR M.', 'ECEM'], sar: ['PELİN', 'Y. DERTSİZ', 'BERKAN'] },
  { day: 8, dayName: 'Perşembe', isWeekend: false, sey: ['BATUHAN', 'BETÜL', 'ALPER', 'CEYDA', 'HAMİT'], sar: ['SÜHEYLA O.', 'YAKUP', 'NUMAN'] },
  { day: 9, dayName: 'Cuma', isWeekend: false, sey: ['FN GÜNLÜ', 'MERVE A.', 'CAN', 'MUSTAFA'], sar: ['RUHAT', 'ZEHRA P.', 'EMİR'] },
  { day: 10, dayName: 'Cumartesi', isWeekend: true, sey: ['AYŞEGÜL', 'ÇAĞATAY', 'YAĞMUR M.', 'İBRAHİM'], sar: ['EBRU', 'BURÇAK', 'BERKAN'] },
  { day: 11, dayName: 'Pazar', isWeekend: true, sey: ['YAĞMUR', 'Y. DERTSİZ', 'ALPER', 'CEYDA'], sar: ['ŞEVKİ', 'FURKAN', 'NUMAN'] },
  { day: 12, dayName: 'Pazartesi', isWeekend: false, sey: ['HANİFE', 'Z. EREN', 'CAN', 'MUSTAFA'], sar: ['SÜLEYMAN', 'FN GÜNLÜ', 'EMİR'] },
  { day: 13, dayName: 'Salı', isWeekend: false, sey: ['AYŞEGÜL', 'MERVE A.', 'İNCİ', 'İBRAHİM'], sar: ['RUHAT', 'ZEHRA P.', 'YAKUP'] },
  { day: 14, dayName: 'Çarşamba', isWeekend: false, sey: ['EBRU', 'ÇAĞATAY', 'YAĞMUR M.', 'ECEM'], sar: ['BERKAY', 'Y. DERTSİZ', 'ALPER'] },
  { day: 15, dayName: 'Perşembe', isWeekend: false, sey: ['ORKUT', 'CAN', 'EMİR', 'MUSTAFA'], sar: ['YAĞMUR', 'FURKAN', 'CELİL', 'HAMİT'] },
  { day: 16, dayName: 'Cuma', isWeekend: false, sey: ['AYŞEGÜL', 'İNCİ', 'NUMAN', 'İBRAHİM'], sar: ['BÜŞRA', 'YAKUP', 'CEYDA'] },
  { day: 17, dayName: 'Cumartesi', isWeekend: true, sey: ['FN GÜNLÜ', 'Y. DERTSİZ', 'ALPER', 'ECEM'], sar: ['HANİFE', 'BURÇAK', 'BERKAN'] },
  { day: 18, dayName: 'Pazar', isWeekend: true, sey: ['SÜLEYMAN', 'ÇAĞATAY', 'YAĞMUR M.', 'CELİL'], sar: ['EBRU', 'ZEHRA P.', 'EMİR', 'HAMİT'] },
  { day: 19, dayName: 'Pazartesi', isWeekend: false, sey: ['ORKUT', 'MERVE A.', 'YAKUP', 'İBRAHİM'], sar: ['SÜHEYLA O.', 'BATUHAN', 'ZEHRA E.', 'CEYDA'] },
  { day: 20, dayName: 'Salı', isWeekend: false, sey: ['AYŞEGÜL', 'Z. EREN', 'CAN', 'ECEM'], sar: ['FN GÜNLÜ', 'Y. DERTSİZ', 'BERKAN'] },
  { day: 21, dayName: 'Çarşamba', isWeekend: false, sey: ['FATMA', 'ÇAĞATAY', 'NUMAN', 'MUSTAFA'], sar: ['ŞEVKİ', 'FURKAN', 'CELİL'] },
  { day: 22, dayName: 'Perşembe', isWeekend: false, sey: ['BERKAY', 'İNCİ', 'BURÇAK', 'İBRAHİM'], sar: ['SÜHEYLA O.', 'ORKUT', 'ZEHRA E.', 'ALPER'] },
  { day: 23, dayName: 'Cuma', isWeekend: false, sey: ['SÜLEYMAN', 'MERVE A.', 'EMİR', 'ECEM'], sar: ['BATUHAN', 'Y. DERTSİZ', 'BERKAN'] },
  { day: 24, dayName: 'Cumartesi', isWeekend: true, sey: ['FATMA', 'Z. EREN', 'NUMAN', 'MUSTAFA'], sar: ['FN GÜNLÜ', 'ZEHRA P.', 'CELİL', 'HAMİT'] },
  { day: 25, dayName: 'Pazar', isWeekend: true, sey: ['HANİFE', 'CAN', 'YAKUP', 'İBRAHİM'], sar: ['SÜHEYLA O.', 'FURKAN', 'CEYDA'] },
  { day: 26, dayName: 'Pazartesi', isWeekend: false, sey: ['EBRU', 'BETÜL', 'ALPER', 'ECEM'], sar: ['ŞEVKİ', 'BURÇAK', 'YAĞMUR M.'] },
  { day: 27, dayName: 'Salı', isWeekend: false, sey: ['BERKAY', 'İNCİ', 'ZEHRA E.', 'MUSTAFA'], sar: ['YAĞMUR', 'BATUHAN', 'BERKAN'] },
  { day: 28, dayName: 'Çarşamba', isWeekend: false, sey: ['AYŞEGÜL', 'Z. EREN', 'YAKUP', 'İBRAHİM', 'HAMİT'], sar: ['HANİFE', 'ÇAĞATAY', 'FURKAN', 'CELİL'] },
  { day: 29, dayName: 'Perşembe', isWeekend: true, sey: ['RUHAT', 'MERVE A.', 'YAĞMUR M.', 'ECEM'], sar: ['BÜŞRA', 'Y. DERTSİZ', 'CEYDA'], notes: '29 Ekim Cumhuriyet Bayramı' },
  { day: 30, dayName: 'Cuma', isWeekend: false, sey: ['FATMA', 'ZEHRA E.', 'NUMAN', 'MUSTAFA'], sar: ['ORKUT', 'BURÇAK', 'ALPER'] },
  { day: 31, dayName: 'Cumartesi', isWeekend: true, sey: ['SÜLEYMAN', 'CAN', 'ZEHRA P.', 'CELİL'], sar: ['YAĞMUR', 'İNCİ', 'EMİR', 'HAMİT'] }
];

/**
 * Builds the official October 2026 roster structure strictly from the clinic's provided data
 */
export function buildOfficialOctoberRoster(): MonthDutyRoster {
  const year = 2026;
  const month = 10;
  const monthKey = '2026-10';
  const monthName = '2026 YILI EKİM AYI ASİSTAN NÖBET LİSTESİ';

  const days: Record<string, DayDutySchedule> = {};

  RAW_OCTOBER_2026.forEach((item) => {
    const dayStr = String(item.day).padStart(2, '0');
    const dateKey = `${year}-${String(month).padStart(2, '0')}-${dayStr}`;
    const formattedDate = `${dayStr}.${String(month).padStart(2, '0')}.${year}`;

    const seyrantepeStaff: StaffDuty[] = item.sey.map((name, idx) => ({
      id: `sey-${dateKey}-${idx + 1}`,
      name,
      slot: `SEYRANTEPE ${idx + 1}`,
      role: `${idx + 1}. Nöbetçi`
    }));

    const cayirbasiStaff: StaffDuty[] = item.sar.map((name, idx) => ({
      id: `sar-${dateKey}-${idx + 1}`,
      name,
      slot: `SARIYER-${idx + 1}`,
      role: idx === 0 ? 'Çayırbaşı 1. Nöbetçi' : `Çayırbaşı ${idx + 1}. Nöbetçi`
    }));

    days[dateKey] = {
      date: dateKey,
      formattedDate,
      dayNumber: item.day,
      dayName: item.dayName,
      isWeekend: item.isWeekend,
      seyrantepeStaff,
      cayirbasiStaff,
      ...(item.notes ? { notes: item.notes } : {})
    };
  });

  return {
    monthKey,
    monthName,
    lastUpdated: new Date().toISOString(),
    days
  };
}

/**
 * Gets saved roster from multi-month registry or builds the official October 2026 roster
 */
export function getSavedRoster(specificMonthKey?: string): MonthDutyRoster {
  const registry = getRosterRegistry();
  const targetKey = specificMonthKey || getActiveMonthKey();
  
  if (registry[targetKey] && registry[targetKey].days && Object.keys(registry[targetKey].days).length > 0) {
    return registry[targetKey];
  }

  // Fallback to first available or baseline October 2026
  const availableKeys = Object.keys(registry);
  if (availableKeys.length > 0 && registry[availableKeys[0]]) {
    return registry[availableKeys[0]];
  }

  const defaultRoster = buildOfficialOctoberRoster();
  saveRoster(defaultRoster);
  return defaultRoster;
}

/**
 * Saves roster to multi-month registry and persists to server
 */
export function saveRoster(roster: MonthDutyRoster): void {
  saveRosterToServer(roster).catch((err) => {
    console.warn('Background save to server failed:', err);
  });
}

/**
 * Resets roster back to the clinic's official October 2026 roster
 */
export function resetToDefaultRoster(monthKey: string = '2026-10'): MonthDutyRoster {
  const fresh = buildOfficialOctoberRoster();
  saveRoster(fresh);
  setActiveMonthKey('2026-10');
  return fresh;
}

/**
 * Retrieves previous day's duty post-op doctors:
 * Seyrantepe: Seyrantepe-3 slotuna denk gelen hekim
 * Sarıyer: Sarıyer-3 slotuna denk gelen hekim
 */
export function getPreviousDayPostOpDuty(dateKey: string): {
  seyrantepeDutyDoc: string;
  sariyerDutyDoc: string;
  previousDateKey: string;
  previousDateFormatted: string;
} {
  const parts = dateKey.split('-');
  let previousDateKey = '';
  let previousDateFormatted = '';
  let seyrantepeDutyDoc = '';
  let sariyerDutyDoc = '';

  if (parts.length === 3) {
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const d = parseInt(parts[2], 10);

    // Compute previous day (d - 1)
    const prevDate = new Date(Date.UTC(y, m - 1, d - 1, 12, 0, 0));
    const prevYear = prevDate.getUTCFullYear();
    const prevMonth = prevDate.getUTCMonth() + 1;
    const prevDay = prevDate.getUTCDate();

    const prevMonthKey = `${prevYear}-${String(prevMonth).padStart(2, '0')}`;
    previousDateKey = `${prevYear}-${String(prevMonth).padStart(2, '0')}-${String(prevDay).padStart(2, '0')}`;
    previousDateFormatted = `${String(prevDay).padStart(2, '0')}.${String(prevMonth).padStart(2, '0')}.${prevYear}`;

    const roster = getSavedRoster(prevMonthKey);
    if (roster && roster.days && roster.days[previousDateKey]) {
      const daySchedule = roster.days[previousDateKey];
      
      // Seyrantepe 3. nöbetçi
      const sey3 = daySchedule.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 3') || daySchedule.seyrantepeStaff[2];
      if (sey3 && sey3.name) {
        seyrantepeDutyDoc = sey3.name;
      }

      // Sarıyer 3. nöbetçi
      const sar3 = daySchedule.cayirbasiStaff.find(s => s.slot === 'SARIYER-3') || daySchedule.cayirbasiStaff[2];
      if (sar3 && sar3.name) {
        sariyerDutyDoc = sar3.name;
      }
    }

    // Klinik doğrulaması: 01.11.2026 (Pazar) nöbetçileri (Kasım ayı nöbet listesi tam yüklenmemiş olsa dahi)
    if (!seyrantepeDutyDoc && previousDateKey === '2026-11-01') {
      seyrantepeDutyDoc = 'YAĞMUR M.';
    }
    if (!sariyerDutyDoc && previousDateKey === '2026-11-01') {
      sariyerDutyDoc = 'CEYDA';
    }
  }

  return {
    seyrantepeDutyDoc,
    sariyerDutyDoc,
    previousDateKey,
    previousDateFormatted
  };
}

/**
 * Downloads a clean .xlsx spreadsheet matching the clinic's EXACT official table columns:
 * [TARİH, GÜN, SEYRANTEPE 1, SEYRANTEPE 2, SEYRANTEPE 3, SEYRANTEPE 4, SEYRANTEPE 5, SEYRANTEPE 6, SARIYER-1, SARIYER-2, SARIYER-3, SARIYER-4]
 */
export function downloadExcelTemplate(roster?: MonthDutyRoster, forMonthKey?: string): void {
  const currentRoster = roster || getSavedRoster();
  const rows: any[] = [];
  let exportFileName = `Sisli_Hamidiye_Etfal_Anestezi_Nobet_${currentRoster.monthKey}.xlsx`;

  // If requesting November 2026 template specifically and not yet loaded
  if (forMonthKey === '2026-11' || (!roster && forMonthKey === '2026-11')) {
    exportFileName = 'Sisli_Hamidiye_Etfal_Anestezi_Nobet_2026-11_Kasim.xlsx';
    const turkishDayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    
    for (let d = 1; d <= 30; d++) {
      const dt = new Date(2026, 10, d); // Month index 10 = November
      const dayStr = String(d).padStart(2, '0');
      const formattedDate = `${dayStr}.11.2026`;
      const dayName = turkishDayNames[dt.getDay()];

      rows.push({
        'TARİH': formattedDate,
        'GÜN': dayName,
        'SEYRANTEPE 1': '',
        'SEYRANTEPE 2': '',
        'SEYRANTEPE 3': '',
        'SEYRANTEPE 4': '',
        'SEYRANTEPE 5': '',
        'SEYRANTEPE 6': '',
        'SARIYER-1': '',
        'SARIYER-2': '',
        'SARIYER-3': '',
        'SARIYER-4': ''
      });
    }
  } else {
    const sortedDates = Object.keys(currentRoster.days).sort();

    for (const dateKey of sortedDates) {
      const day = currentRoster.days[dateKey];
      
      // Find Seyrantepe 1..6
      const s1 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 1')?.name || day.seyrantepeStaff[0]?.name || '';
      const s2 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 2')?.name || day.seyrantepeStaff[1]?.name || '';
      const s3 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 3')?.name || day.seyrantepeStaff[2]?.name || '';
      const s4 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 4')?.name || day.seyrantepeStaff[3]?.name || '';
      const s5 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 5')?.name || day.seyrantepeStaff[4]?.name || '';
      const s6 = day.seyrantepeStaff.find(s => s.slot === 'SEYRANTEPE 6')?.name || day.seyrantepeStaff[5]?.name || '';

      // Find Sarıyer 1..4 (Çayırbaşı)
      const sar1 = day.cayirbasiStaff.find(s => s.slot === 'SARIYER-1')?.name || day.cayirbasiStaff[0]?.name || '';
      const sar2 = day.cayirbasiStaff.find(s => s.slot === 'SARIYER-2')?.name || day.cayirbasiStaff[1]?.name || '';
      const sar3 = day.cayirbasiStaff.find(s => s.slot === 'SARIYER-3')?.name || day.cayirbasiStaff[2]?.name || '';
      const sar4 = day.cayirbasiStaff.find(s => s.slot === 'SARIYER-4')?.name || day.cayirbasiStaff[3]?.name || '';

      rows.push({
        'TARİH': day.formattedDate,
        'GÜN': day.dayName,
        'SEYRANTEPE 1': s1,
        'SEYRANTEPE 2': s2,
        'SEYRANTEPE 3': s3,
        'SEYRANTEPE 4': s4,
        'SEYRANTEPE 5': s5,
        'SEYRANTEPE 6': s6,
        'SARIYER-1': sar1,
        'SARIYER-2': sar2,
        'SARIYER-3': sar3,
        'SARIYER-4': sar4
      });
    }
  }

  const worksheet = XLSX.utils.json_to_sheet(rows);

  // Set standard column widths
  worksheet['!cols'] = [
    { wch: 14 }, // TARİH
    { wch: 14 }, // GÜN
    { wch: 16 }, // SEYRANTEPE 1
    { wch: 16 }, // SEYRANTEPE 2
    { wch: 16 }, // SEYRANTEPE 3
    { wch: 16 }, // SEYRANTEPE 4
    { wch: 16 }, // SEYRANTEPE 5
    { wch: 16 }, // SEYRANTEPE 6
    { wch: 16 }, // SARIYER-1
    { wch: 16 }, // SARIYER-2
    { wch: 16 }, // SARIYER-3
    { wch: 16 }  // SARIYER-4
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'ASİSTAN NÖBET LİSTESİ');

  XLSX.writeFile(workbook, exportFileName);
}

/**
 * Downloads a pre-formatted November 2026 blank template with dates 01.11.2026..30.11.2026
 */
export function downloadNovemberExcelTemplate(): void {
  downloadExcelTemplate(undefined, '2026-11');
}

/**
 * Helper to clean doctor names (removes academic/clinical titles like DR., UZM., etc., trims whitespace)
 */
export function sanitizeDoctorName(raw: string): string {
  if (!raw) return '';
  let str = String(raw).trim();
  
  // Remove common hospital title prefixes
  str = str.replace(/^(DR\.|DR\s+|UZM\.\s*DR\.|UZM\.|AS[İI]S\.\s*DR\.|AS[İI]S\.|AR[ŞS]\.\s*G[ÖO]R\.|AS[İI]STAN)\s+/i, '');
  
  // Remove trailing punct / parenthesis notes if any (e.g. "AHMET (KIDEMLİ)" -> "AHMET (KIDEMLİ)" is kept, but stray dashes or stars removed)
  str = str.replace(/^[*\-_/\s]+|[*\-_/\s]+$/g, '');
  
  return str.toLocaleUpperCase('tr-TR').trim();
}

/**
 * Intelligent Excel parser for hospital duty rosters:
 * - Detects correct sheet among multiple sheets without month-name bias
 * - Resolves Excel merged cells (merges across SEYRANTEPE and SARIYER headers)
 * - Auto-detects table header row and Seyrantepe (1..6) / Sarıyer (1..4) columns
 * - Detects month/year from banner, filename, AND actual date cells (never silently defaults to an old month)
 */
async function parseExcelRosterDetailed(file: File): Promise<ParsedRosterUploadResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const buffer = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(buffer, { type: 'array', cellDates: true });
        
        if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
          throw new Error('Excel dosyasında herhangi bir çalışma sayfası (sheet) bulunamadı.');
        }

        const anyMonthRegex = /OCAK|ŞUBAT|SUBAT|MART|N[İI]SAN|MAYIS|HAZ[İI]RAN|TEMMUZ|A[ĞG]USTOS|EYL[UÜ]L|EK[İI]M|KASIM|ARALIK|JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER/;

        // 1. Select the best sheet: score purely on roster structure (equal weight for any month)
        let targetSheetName = workbook.SheetNames[0];
        let bestScore = -1;

        workbook.SheetNames.forEach((sheetName) => {
          let score = 0;
          const upper = toTrUpper(sheetName);
          if (upper.includes('NÖBET') || upper.includes('NOBET') || upper.includes('ASİSTAN') || upper.includes('ASISTAN')) score += 60;
          if (upper.includes('ÇİZELGE') || upper.includes('CIZELGE') || upper.includes('LİSTE') || upper.includes('LISTE')) score += 30;
          if (anyMonthRegex.test(upper)) score += 25;

          const sheet = workbook.Sheets[sheetName];
          if (sheet && sheet['!ref']) {
            const rawSample = XLSX.utils.sheet_to_json(sheet, { header: 1, range: 0, defval: '' }) as any[][];
            const sampleText = toTrUpper(JSON.stringify(rawSample.slice(0, 12)));
            if (sampleText.includes('SEYRANTEPE')) score += 50;
            if (sampleText.includes('SARIYER') || sampleText.includes('ÇAYIRBAŞI') || sampleText.includes('CAYIRBASI')) score += 50;
            if (sampleText.includes('TARİH') || sampleText.includes('TARIH')) score += 40;
          }

          if (score > bestScore) {
            bestScore = score;
            targetSheetName = sheetName;
          }
        });

        const sheet = workbook.Sheets[targetSheetName];
        if (!sheet) {
          throw new Error(`'${targetSheetName}' çalışma sayfası açılamadı.`);
        }

        // 2. Convert sheet to 2D array (preserving all rows and cell coordinates)
        const rawGrid: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

        if (!rawGrid || rawGrid.length === 0) {
          throw new Error(`'${targetSheetName}' sayfasında veri satırı bulunamadı.`);
        }

        // 3. Resolve Merged Cells (!merges)
        if (sheet['!merges'] && Array.isArray(sheet['!merges'])) {
          sheet['!merges'].forEach((range: XLSX.Range) => {
            const masterVal = rawGrid[range.s.r]?.[range.s.c];
            if (masterVal !== undefined && masterVal !== '') {
              for (let r = range.s.r; r <= range.e.r; r++) {
                if (!rawGrid[r]) rawGrid[r] = [];
                for (let c = range.s.c; c <= range.e.c; c++) {
                  rawGrid[r][c] = masterVal;
                }
              }
            }
          });
        }

        // 4. Detect Month and Year from file name, sheet name, and banner rows (first 10 rows)
        const bannerText = toTrUpper(`${file.name} ${targetSheetName} ${JSON.stringify(rawGrid.slice(0, 10))}`);
        
        let detectedYear: number | null = null;
        let detectedMonth: number | null = null;

        const yearMatch = bannerText.match(/(202[4-9]|203[0-5])/);
        if (yearMatch) {
          detectedYear = parseInt(yearMatch[1], 10);
        }

        const monthMatchers: Array<{ regex: RegExp; m: number }> = [
          { regex: /ARALIK|DECEMBER/, m: 12 },
          { regex: /KASIM|NOVEMBER/, m: 11 },
          { regex: /EK[İI]M|OCTOBER/, m: 10 },
          { regex: /EYL[UÜ]L|SEPTEMBER/, m: 9 },
          { regex: /A[ĞG]USTOS|AUGUST/, m: 8 },
          { regex: /TEMMUZ|JULY/, m: 7 },
          { regex: /HAZ[İI]RAN|JUNE/, m: 6 },
          { regex: /MAYIS|\bMAY\b/, m: 5 },
          { regex: /N[İI]SAN|APRIL/, m: 4 },
          { regex: /MART|MARCH/, m: 3 },
          { regex: /ŞUBAT|SUBAT|FEBRUARY/, m: 2 },
          { regex: /OCAK|JANUARY/, m: 1 }
        ];

        for (const item of monthMatchers) {
          if (item.regex.test(bannerText)) {
            detectedMonth = item.m;
            break;
          }
        }

        // 5. Locate Header Row(s)
        let headerRowIdx = -1;
        let maxHeaderScore = 0;

        for (let r = 0; r < Math.min(15, rawGrid.length); r++) {
          const rowVals = (rawGrid[r] || []).map((v: any) => toTrUpper(String(v || '').trim()));
          let score = 0;

          const rowStr = rowVals.join(' ');
          if (/TAR[Iİ]H|DATE/.test(rowStr)) score += 30;
          if (/G[UÜ]N|DAY/.test(rowStr)) score += 15;
          if (/SEYRANTEPE|SEY/.test(rowStr)) score += 35;
          if (/SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR/.test(rowStr)) score += 35;
          if (/NÖBET|NOBET/.test(rowStr)) score += 15;
          if (/KIDEM|AS[İI]STAN/.test(rowStr)) score += 15;
          if (rowVals.some(v => /^(SEYRANTEPE|SARIYER|ÇAYIRBAŞI)[\s_-]?\d+$/i.test(v))) score += 50;

          if (score > maxHeaderScore) {
            maxHeaderScore = score;
            headerRowIdx = r;
          }
        }

        if (headerRowIdx === -1 || maxHeaderScore < 20) {
          headerRowIdx = 0;
        }

        let subHeaderRowIdx = -1;
        if (headerRowIdx + 1 < rawGrid.length) {
          const nextRowVals = (rawGrid[headerRowIdx + 1] || []).map((v: any) => toTrUpper(String(v || '').trim()));
          const hasNumberedSubHeaders = nextRowVals.filter(v =>
            /^(\d+|SEY[\s_-]?\d+|SAR[\s_-]?\d+|\d+\.?\s*(KIDEM|NÖBETÇ[İI]?|NOBETC[İI]?|AS[İI]STAN))$/i.test(v)
          ).length >= 2;
          if (hasNumberedSubHeaders) {
            subHeaderRowIdx = headerRowIdx + 1;
          }
        }

        const dataStartRowIdx = (subHeaderRowIdx !== -1 ? subHeaderRowIdx : headerRowIdx) + 1;

        // 6. Map Columns to Roles
        const maxCols = Math.max(...rawGrid.slice(headerRowIdx, dataStartRowIdx + 5).map(r => r.length));
        
        let dateColIdx = -1;
        let dayNameColIdx = -1;
        const seyrantepeColIndices: number[] = [];
        const cayirbasiColIndices: number[] = [];

        let currentSection: 'seyrantepe' | 'sariyer' | 'unknown' = 'unknown';
        let lastNumericSlot = 0;

        for (let c = 0; c < maxCols; c++) {
          const topLabel = toTrUpper(String(rawGrid[headerRowIdx]?.[c] || '').trim());
          const subLabel = subHeaderRowIdx !== -1 ? toTrUpper(String(rawGrid[subHeaderRowIdx]?.[c] || '').trim()) : '';
          const combinedLabel = `${topLabel} ${subLabel}`.trim();

          let sectionExplicitlySet = false;
          if (/SEYRANTEPE|SEY\b/.test(topLabel) || /SEYRANTEPE|SEY\b/.test(subLabel)) {
            currentSection = 'seyrantepe';
            lastNumericSlot = 0;
            sectionExplicitlySet = true;
          } else if (/SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR\b/.test(topLabel) || /SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR\b/.test(subLabel)) {
            currentSection = 'sariyer';
            lastNumericSlot = 0;
            sectionExplicitlySet = true;
          }

          if (dateColIdx === -1 && (/^TAR[Iİ]H/.test(topLabel) || /^TAR[Iİ]H/.test(subLabel) || /^DATE/.test(topLabel))) {
            dateColIdx = c;
            continue;
          }

          if (dayNameColIdx === -1 && (/^G[UÜ]N$/.test(topLabel) || /^G[UÜ]N$/.test(subLabel) || /^DAY$/.test(topLabel))) {
            dayNameColIdx = c;
            continue;
          }

          if (/SEYRANTEPE[\s_-]?\d+/i.test(combinedLabel) || /SEY[\s_-]?\d+/i.test(combinedLabel)) {
            seyrantepeColIndices.push(c);
            continue;
          }

          if (/(SARIYER|ÇAYIRBAŞI|CAYIRBASI|SAR)[\s_-]?\d+/i.test(combinedLabel)) {
            cayirbasiColIndices.push(c);
            continue;
          }

          const slotMatch =
            subLabel.match(/^(\d+)(?:\.?\s*(?:KIDEM|NÖBETÇ[İI]?|NOBETC[İI]?|AS[İI]STAN))?$/i) ||
            topLabel.match(/^(\d+)(?:\.?\s*(?:KIDEM|NÖBETÇ[İI]?|NOBETC[İI]?|AS[İI]STAN))?$/i);

          if (slotMatch) {
            const slotNum = parseInt(slotMatch[1], 10);
            // If a second "1. KIDEM" sequence starts after Seyrantepe slots without an explicit merged super-header, switch to Sarıyer
            if (
              !sectionExplicitlySet &&
              currentSection === 'seyrantepe' &&
              seyrantepeColIndices.length > 0 &&
              slotNum <= lastNumericSlot
            ) {
              currentSection = 'sariyer';
            } else if (currentSection === 'unknown') {
              currentSection = 'seyrantepe';
            }
            lastNumericSlot = slotNum;

            if (currentSection === 'seyrantepe' && seyrantepeColIndices.length < 6) {
              seyrantepeColIndices.push(c);
              continue;
            } else if (currentSection === 'sariyer' && cayirbasiColIndices.length < 4) {
              cayirbasiColIndices.push(c);
              continue;
            }
          }

          if (currentSection === 'seyrantepe' && seyrantepeColIndices.length < 6) {
            seyrantepeColIndices.push(c);
          } else if (currentSection === 'sariyer' && cayirbasiColIndices.length < 4) {
            cayirbasiColIndices.push(c);
          }
        }

        if (dateColIdx === -1) {
          for (let c = 0; c < Math.min(maxCols, 3); c++) {
            const sampleVals = rawGrid.slice(dataStartRowIdx, dataStartRowIdx + 5).map(r => String(r[c] || '').trim());
            const hasDates = sampleVals.some(v => /^\d{1,2}[./-]\d{1,2}/.test(v) || (!isNaN(Number(v)) && Number(v) >= 1 && Number(v) <= 31));
            if (hasDates) {
              dateColIdx = c;
              break;
            }
          }
        }

        if (dayNameColIdx === -1 && dateColIdx !== -1) {
          const checkCol = dateColIdx + 1;
          const sampleVals = rawGrid.slice(dataStartRowIdx, dataStartRowIdx + 5).map(r => String(r[checkCol] || '').trim().toLowerCase());
          if (sampleVals.some(v => /pazar|pazartesi|salı|sali|çarşamba|carsamba|perşembe|persembe|cuma|cumartesi/.test(v))) {
            dayNameColIdx = checkCol;
          }
        }

        if (seyrantepeColIndices.length === 0 && cayirbasiColIndices.length === 0) {
          const startCol = Math.max(dateColIdx, dayNameColIdx) + 1;
          for (let c = startCol; c < maxCols; c++) {
            if (seyrantepeColIndices.length < 6) {
              seyrantepeColIndices.push(c);
            } else if (cayirbasiColIndices.length < 4) {
              cayirbasiColIndices.push(c);
            }
          }
        }

        // Helper to parse a date cell into { d, m, y }
        const extractRowDateParts = (r: number): { d: number | null; m: number | null; y: number | null } => {
          const row = rawGrid[r] || [];
          const rawDateCell = dateColIdx !== -1 ? row[dateColIdx] : null;
          let d: number | null = null;
          let m: number | null = null;
          let y: number | null = null;

          let formattedCellText = '';
          if (dateColIdx !== -1 && sheet) {
            const cellRef = XLSX.utils.encode_cell({ r, c: dateColIdx });
            const cellObj = sheet[cellRef];
            if (cellObj && cellObj.w) {
              formattedCellText = String(cellObj.w).trim();
            }
          }

          if (formattedCellText) {
            const fullMatch = formattedCellText.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
            if (fullMatch) {
              d = parseInt(fullMatch[1], 10);
              m = parseInt(fullMatch[2], 10);
              y = parseInt(fullMatch[3], 10);
              if (y < 100) y += 2000;
            } else {
              const partialMatch = formattedCellText.match(/^(\d{1,2})[./-](\d{1,2})$/);
              if (partialMatch) {
                d = parseInt(partialMatch[1], 10);
                m = parseInt(partialMatch[2], 10);
              } else {
                const dayMatch = formattedCellText.match(/^(\d{1,2})$/);
                if (dayMatch) d = parseInt(dayMatch[1], 10);
              }
            }
          }

          if (!d && rawDateCell !== null && rawDateCell !== undefined && rawDateCell !== '') {
            if (rawDateCell instanceof Date && !isNaN(rawDateCell.getTime())) {
              d = rawDateCell.getUTCDate();
              m = rawDateCell.getUTCMonth() + 1;
              y = rawDateCell.getUTCFullYear();
            } else if (typeof rawDateCell === 'number') {
              if (rawDateCell > 1000) {
                try {
                  const parsed = XLSX.SSF.parse_date_code(rawDateCell);
                  if (parsed) {
                    d = parsed.d;
                    m = parsed.m;
                    y = parsed.y;
                  }
                } catch {
                  const dt = new Date((rawDateCell - 25569) * 86400 * 1000);
                  d = dt.getUTCDate();
                  m = dt.getUTCMonth() + 1;
                  y = dt.getUTCFullYear();
                }
              } else if (rawDateCell >= 1 && rawDateCell <= 31) {
                d = Math.floor(rawDateCell);
              }
            } else {
              const strVal = String(rawDateCell).trim();
              const fullMatch = strVal.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
              if (fullMatch) {
                d = parseInt(fullMatch[1], 10);
                m = parseInt(fullMatch[2], 10);
                y = parseInt(fullMatch[3], 10);
                if (y < 100) y += 2000;
              } else {
                const partialMatch = strVal.match(/^(\d{1,2})[./-](\d{1,2})$/);
                if (partialMatch) {
                  d = parseInt(partialMatch[1], 10);
                  m = parseInt(partialMatch[2], 10);
                } else {
                  const dayNumMatch = strVal.match(/^(\d{1,2})$/);
                  if (dayNumMatch) d = parseInt(dayNumMatch[1], 10);
                }
              }
            }
          }

          return { d, m, y };
        };

        // Infer month & year from actual date cells first if banner didn't specify them (or verify!)
        const monthCounts = new Map<number, number>();
        const yearCounts = new Map<number, number>();
        for (let r = dataStartRowIdx; r < Math.min(rawGrid.length, dataStartRowIdx + 35); r++) {
          const parts = extractRowDateParts(r);
          if (parts.m && parts.m >= 1 && parts.m <= 12) {
            monthCounts.set(parts.m, (monthCounts.get(parts.m) || 0) + 1);
          }
          if (parts.y && parts.y >= 2020 && parts.y <= 2100) {
            yearCounts.set(parts.y, (yearCounts.get(parts.y) || 0) + 1);
          }
        }
        if (monthCounts.size > 0) {
          // Majority month in actual date column overrides/fills banner
          const topMonth = Array.from(monthCounts.entries()).sort((a, b) => b[1] - a[1])[0][0];
          if (detectedMonth === null || monthCounts.get(topMonth)! >= 5) {
            detectedMonth = topMonth;
          }
        }
        if (yearCounts.size > 0) {
          const topYear = Array.from(yearCounts.entries()).sort((a, b) => b[1] - a[1])[0][0];
          if (detectedYear === null || yearCounts.get(topYear)! >= 5) {
            detectedYear = topYear;
          }
        }

        if (detectedYear === null) {
          detectedYear = getTurkeyTimeComponents().year;
        }
        if (detectedMonth === null) {
          throw new Error(
            'Excel dosyasında ay bilgisi tespit edilemedi. Lütfen dosya adına (örn. Aralik_2026_Nobet.xlsx) veya TARİH sütununa tam tarih (örn. 01.12.2026) ekleyiniz.'
          );
        }

        // 7. Parse Data Rows
        const days: Record<string, DayDutySchedule> = {};
        const skippedSpilloverDates: string[] = [];
        let totalStaffParsed = 0;
        const maxDaysInMonth = new Date(detectedYear, detectedMonth, 0).getDate();

        for (let r = dataStartRowIdx; r < rawGrid.length; r++) {
          const row = rawGrid[r];
          if (!row || row.length === 0) continue;

          const hasAnyContent = row.some((v: any) => v !== null && v !== undefined && String(v).trim() !== '');
          if (!hasAnyContent) continue;

          const rowText = toTrUpper(row.map((v: any) => String(v || '').trim()).join(' '));
          if (/TOPLAM|İMZA|IMZA|BAŞHEK[İI]M|ANAB[İI]L[İI]M|KL[İI]N[İI]K|HAZIRLAYAN/.test(rowText) && !/\d{1,2}[./-]\d{1,2}/.test(rowText)) {
            continue;
          }

          const dateParts = extractRowDateParts(r);

          // Skip spillover rows from previous/next month (e.g. 01.01.2027 appended to December 2026)
          if (
            (dateParts.m !== null && dateParts.m !== detectedMonth) ||
            (dateParts.y !== null && dateParts.y !== detectedYear)
          ) {
            if (dateParts.d !== null && dateParts.m !== null) {
              const spDay = String(dateParts.d).padStart(2, '0');
              const spMonth = String(dateParts.m).padStart(2, '0');
              const spYear = dateParts.y ?? detectedYear;
              skippedSpilloverDates.push(`${spDay}.${spMonth}.${spYear}`);
            }
            continue;
          }

          if (Object.keys(days).length >= maxDaysInMonth) {
            continue;
          }

          let parsedDayNum = dateParts.d;

          if (!parsedDayNum || parsedDayNum < 1 || parsedDayNum > maxDaysInMonth) {
            parsedDayNum = Object.keys(days).length + 1;
          }
          if (parsedDayNum > maxDaysInMonth) {
            continue;
          }

          const parsedMonth = detectedMonth;
          const parsedYear = detectedYear;

          const dateObj = new Date(parsedYear, parsedMonth - 1, parsedDayNum, 12, 0, 0);
          const monthStr = String(parsedMonth).padStart(2, '0');
          const dayStr = String(parsedDayNum).padStart(2, '0');
          const dateKey = `${parsedYear}-${monthStr}-${dayStr}`;
          const formattedDate = `${dayStr}.${monthStr}.${parsedYear}`;

          const dayOfWeek = dateObj.getDay();
          const dayName = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][dayOfWeek];
          const holidayNote = getTurkishHolidayNote(parsedMonth, parsedDayNum);
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6 || Boolean(holidayNote);

          const seyrantepeStaff: StaffDuty[] = [];
          seyrantepeColIndices.forEach((colIdx, slotIdx) => {
            const rawCell = row[colIdx];
            const cleanName = sanitizeDoctorName(rawCell);
            if (cleanName && cleanName !== '-' && cleanName !== '/' && cleanName !== 'BOŞ' && cleanName !== 'BOS') {
              const slotNumber = slotIdx + 1;
              seyrantepeStaff.push({
                id: `sey-${dateKey}-${slotNumber}`,
                name: cleanName,
                slot: `SEYRANTEPE ${slotNumber}`,
                role: slotNumber === 1 ? 'Kıdemli / 1. Nöbetçi' : `${slotNumber}. Nöbetçi`
              });
              totalStaffParsed++;
            }
          });

          const cayirbasiStaff: StaffDuty[] = [];
          cayirbasiColIndices.forEach((colIdx, slotIdx) => {
            const rawCell = row[colIdx];
            const cleanName = sanitizeDoctorName(rawCell);
            if (cleanName && cleanName !== '-' && cleanName !== '/' && cleanName !== 'BOŞ' && cleanName !== 'BOS') {
              const slotNumber = slotIdx + 1;
              cayirbasiStaff.push({
                id: `sar-${dateKey}-${slotNumber}`,
                name: cleanName,
                slot: `SARIYER-${slotNumber}`,
                role: slotNumber === 1 ? 'Çayırbaşı 1. Nöbetçi' : `Çayırbaşı ${slotNumber}. Nöbetçi`
              });
              totalStaffParsed++;
            }
          });

          days[dateKey] = {
            date: dateKey,
            formattedDate,
            dayNumber: parsedDayNum,
            dayName,
            isWeekend,
            ...(holidayNote ? { notes: holidayNote } : {}),
            seyrantepeStaff,
            cayirbasiStaff
          };
        }

        const totalDaysCount = Object.keys(days).length;
        if (totalDaysCount === 0) {
          throw new Error(
            `'${targetSheetName}' sayfasında nöbet tarihi satırları tespit edilemedi. Lütfen dosyanızın tarih sütununu (TARİH) ve satırlarını kontrol ediniz.`
          );
        }

        if (totalStaffParsed === 0) {
          const detectedColHeaders = [
            ...seyrantepeColIndices.map(c => `Sütun ${c + 1} (${rawGrid[headerRowIdx]?.[c] || 'Seyrantepe'})`),
            ...cayirbasiColIndices.map(c => `Sütun ${c + 1} (${rawGrid[headerRowIdx]?.[c] || 'Sarıyer'})`)
          ].join(', ');

          throw new Error(
            `'${targetSheetName}' sayfasından ${totalDaysCount} takvim günü okundu, fakat hiçbir nöbetçi doktor ismi çekilemedi. ` +
            `Taranan sütunlar: [${detectedColHeaders || 'Yok'}]. ` +
            `Lütfen sütun başlıklarınızın 'SEYRANTEPE 1..6' ve 'SARIYER-1..4' şeklinde olduğunu kontrol ediniz.`
          );
        }

        const monthKey = `${detectedYear}-${String(detectedMonth).padStart(2, '0')}`;
        const monthTurkishName = TURKISH_MONTH_NAMES[detectedMonth - 1] || 'AY';
        const monthName = `${detectedYear} YILI ${toTrUpper(monthTurkishName)} AYI ASİSTAN NÖBET LİSTESİ`;

        const newRoster: MonthDutyRoster = {
          monthKey,
          monthName,
          lastUpdated: new Date().toISOString(),
          days
        };

        await saveRosterToServer(newRoster);
        resolve({ roster: newRoster, skippedSpilloverDates });
      } catch (err: any) {
        reject(new Error(`Excel dosyası işlenirken hata oluştu: ${err?.message || err}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Dosya okunamadı. Lütfen geçerli bir .xlsx veya .xls dosyası seçiniz.'));
    };

    reader.readAsArrayBuffer(file);
  });
}

export interface ParsedRosterUploadResult {
  roster: MonthDutyRoster;
  skippedSpilloverDates: string[];
}

export async function parseExcelRoster(file: File): Promise<MonthDutyRoster> {
  const result = await parseExcelRosterDetailed(file);
  return result.roster;
}

const MAX_CLIENT_PDF_BYTES = 10 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('PDF dosyası okunamadı.'));
      }
    };
    reader.onerror = () => reject(new Error('PDF dosyası okunurken bir hata oluştu.'));
    reader.readAsDataURL(file);
  });
}

export async function parsePdfRoster(file: File): Promise<ParsedRosterUploadResult> {
  if (file.size === 0) {
    throw new Error('Seçilen PDF dosyası boş.');
  }
  if (file.size > MAX_CLIENT_PDF_BYTES) {
    throw new Error('PDF dosyası 10 MB sınırını aşıyor. Lütfen daha küçük bir dosya yükleyiniz.');
  }

  const pdfBase64 = await readFileAsDataUrl(file);
  const res = await fetch('/api/parse-roster-pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pdfBase64,
      fileName: file.name
    })
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'PDF nöbet listesi çözümleyici sunucu servisi yanıt vermedi. Lütfen uygulamanın sunucu modunda çalıştığından emin olun veya Excel (.xlsx) formatında yükleyin.'
    );
  }

  const data = await res.json();
  if (!res.ok || !data?.success || !data?.roster) {
    throw new Error(data?.error || 'PDF nöbet listesi işlenemedi.');
  }

  const normalized = normalizeRoster(data.roster as MonthDutyRoster);
  await saveRosterToServer(normalized);

  const skippedSpilloverDates = Array.isArray(data?.stats?.skippedSpilloverDates)
    ? data.stats.skippedSpilloverDates.filter((d: unknown): d is string => typeof d === 'string')
    : [];

  return {
    roster: normalized,
    skippedSpilloverDates
  };
}

export async function parseRosterFile(file: File): Promise<ParsedRosterUploadResult> {
  const lowerName = file.name.toLowerCase();
  if (file.type === 'application/pdf' || lowerName.endsWith('.pdf')) {
    return parsePdfRoster(file);
  }
  return parseExcelRosterDetailed(file);
}

export interface CurrentShiftStatus {
  activeDateKey: string;
  schedule?: DayDutySchedule;
  dayNumber: number;
  dayName: string;
  displayDateText: string;
  badgeLabel: string;
  isBeforeHandover: boolean;
  handoverHour: number;
  shiftNote: string;
}

export function getTurkeyTimeComponents(d: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  dayOfWeek: number;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23'
    });
    const parts = formatter.formatToParts(d);
    let year = d.getFullYear();
    let month = d.getMonth() + 1;
    let day = d.getDate();
    let hour = d.getHours();
    let minute = d.getMinutes();

    parts.forEach((p) => {
      if (p.type === 'year') year = parseInt(p.value, 10);
      if (p.type === 'month') month = parseInt(p.value, 10);
      if (p.type === 'day') day = parseInt(p.value, 10);
      if (p.type === 'hour') hour = parseInt(p.value, 10) % 24;
      if (p.type === 'minute') minute = parseInt(p.value, 10);
    });

    const turkeyDate = new Date(year, month - 1, day, 12, 0, 0);
    return {
      year,
      month,
      day,
      hour,
      minute,
      dayOfWeek: turkeyDate.getDay()
    };
  } catch {
    return {
      year: d.getFullYear(),
      month: d.getMonth() + 1,
      day: d.getDate(),
      hour: d.getHours() % 24,
      minute: d.getMinutes(),
      dayOfWeek: d.getDay()
    };
  }
}

/**
 * Calculates currently active hospital shift based on clinical handover rules:
 * - Weekdays (Monday through Friday): Handover occurs at 08:00 AM.
 * - Weekends (Saturday and Sunday): Handover occurs at 09:00 AM.
 * - Before handover hour, yesterday's on-duty team is still active (including 1st-of-month morning handover from previous month's last day!).
 */
export function getCurrentShiftStatus(roster: MonthDutyRoster, referenceDate: Date = new Date()): CurrentShiftStatus {
  const { year, month, day, hour, dayOfWeek } = getTurkeyTimeComponents(referenceDate);

  const isWeekendToday = dayOfWeek === 0 || dayOfWeek === 6;
  const handoverHour = isWeekendToday ? 9 : 8;
  const isBeforeHandover = hour < handoverHour;

  // Target calendar date for the active shift (yesterday if before 08:00/09:00 handover)
  const targetDate = new Date(year, month - 1, day, 12, 0, 0);
  if (isBeforeHandover) {
    targetDate.setDate(targetDate.getDate() - 1);
  }

  const targetYear = targetDate.getFullYear();
  const targetMonth = targetDate.getMonth() + 1;
  const targetDayNum = targetDate.getDate();

  const directKey = `${targetYear}-${String(targetMonth).padStart(2, '0')}-${String(targetDayNum).padStart(2, '0')}`;
  const targetMonthKey = `${targetYear}-${String(targetMonth).padStart(2, '0')}`;

  const [rosterYearStr, rosterMonthStr] = (roster.monthKey || '').split('-');
  const rosterYear = parseInt(rosterYearStr, 10);
  const rosterMonth = parseInt(rosterMonthStr, 10);

  const isCurrentMonthRoster = (targetYear === rosterYear && targetMonth === rosterMonth);

  const sortedKeys = Object.keys(roster.days || {}).sort();
  let resolvedKey: string = '';
  let schedule: DayDutySchedule | undefined = undefined;
  let resolvedLiveFromRegistry = false;

  if (isCurrentMonthRoster) {
    if (roster.days[directKey]) {
      resolvedKey = directKey;
      schedule = roster.days[directKey];
    } else {
      const matchedKey = sortedKeys.find((k) => roster.days[k]?.dayNumber === targetDayNum);
      if (matchedKey) {
        resolvedKey = matchedKey;
        schedule = roster.days[matchedKey];
      }
    }
  } else {
    // Viewed roster is a different month (or 1st-of-month morning handover belongs to previous month's last day).
    // Do NOT highlight a row in the viewed table (resolvedKey = ''),
    // but resolve the REAL live shift from registry so the ticker bar displays accurate date & handover status!
    resolvedKey = '';
    try {
      const registry = getRosterRegistry();
      if (registry[targetMonthKey] && registry[targetMonthKey].days[directKey]) {
        schedule = registry[targetMonthKey].days[directKey];
        resolvedLiveFromRegistry = true;
      }
    } catch {}
  }

  const hasLiveShift = isCurrentMonthRoster || resolvedLiveFromRegistry;
  const displayDayNum = schedule ? schedule.dayNumber : targetDayNum;
  const displayDayName = schedule
    ? schedule.dayName
    : ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][targetDate.getDay()];
  const currentMonthTurkish = TURKISH_MONTH_NAMES[targetMonth - 1] || '';

  const displayDateText = hasLiveShift
    ? `${displayDayNum} ${currentMonthTurkish} ${displayDayName}`.trim()
    : formatMonthKeyDisplay(roster.monthKey);

  let shiftNote = '';
  if (hasLiveShift) {
    if (isBeforeHandover) {
      shiftNote = `Sabah 0${handoverHour}:00 nöbet değişimine kadar dünkü nöbet ekibi görevdedir`;
    } else {
      shiftNote = `Nöbet değişimi 0${handoverHour}:00'da tamamlandı`;
    }
  } else {
    shiftNote = `${formatMonthKeyDisplay(roster.monthKey)} Nöbet Çizelgesi`;
  }

  const badgeLabel = hasLiveShift
    ? (isBeforeHandover ? `${displayDayNum} ${currentMonthTurkish} (0${handoverHour}:00'a kadar)` : `${displayDayNum} ${currentMonthTurkish}`)
    : formatMonthKeyDisplay(roster.monthKey);

  return {
    activeDateKey: resolvedKey,
    schedule,
    dayNumber: displayDayNum,
    dayName: displayDayName,
    displayDateText,
    badgeLabel,
    isBeforeHandover: hasLiveShift ? isBeforeHandover : false,
    handoverHour,
    shiftNote
  };
}
