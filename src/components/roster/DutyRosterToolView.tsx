import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  X,
  Upload,
  Download,
  Trash2,
  Check,
  AlertCircle,
  FileSpreadsheet,
  Search,
  UserCheck,
  ShieldCheck,
  Lock,
  Edit2,
  CloudCheck,
  RefreshCw,
  CalendarClock,
  Copy
} from 'lucide-react';
import { MonthDutyRoster, DayDutySchedule, MonthOption } from './DutyRosterTypes';
import {
  MAX_RETAINED_MONTHS,
  getSavedRoster,
  saveRosterToServer,
  deleteRosterLocallyAndServer,
  downloadExcelTemplate,
  parseRosterFile,
  getCurrentShiftStatus,
  fetchServerRosters,
  getAvailableMonthOptions,
  getActiveMonthKey,
  setActiveMonthKey,
  isRosterAdminUnlocked,
  syncAllLocalRostersToServer,
  getLastSyncStatus,
  toTrUpper,
  SyncStatus
} from './DutyRosterService';
import { RosterAdminAuthModal } from './RosterAdminAuthModal';
import { RosterDutyEditModal } from './RosterDutyEditModal';

interface DutyRosterToolViewProps {
  isDark: boolean;
  isModal?: boolean;
  onClose?: () => void;
  onRosterUpdated?: () => void;
}

function getSlotOrder(slotLabel: string): number {
  const match = String(slotLabel || '').match(/(\d+)\s*$/);
  return match ? parseInt(match[1], 10) : 99;
}

function isWeekendOrHolidayDay(day: DayDutySchedule): boolean {
  if (day.notes && /bayram|tatil|yılbaşı/i.test(day.notes)) {
    return true;
  }
  if (day.date) {
    const parts = day.date.split('-');
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
      const dow = d.getDay();
      return dow === 0 || dow === 6;
    }
  }
  const name = (day.dayName || '').toLowerCase().trim();
  if (
    name.includes('cumartesi') ||
    name.startsWith('c.tesi') ||
    name === 'cmt' ||
    (name.includes('pazar') && !name.includes('pazartesi')) ||
    name === 'paz'
  ) {
    return true;
  }
  return !!day.isWeekend;
}

export const DutyRosterToolView: React.FC<DutyRosterToolViewProps> = ({
  isDark,
  isModal = false,
  onClose,
  onRosterUpdated
}) => {
  const [activeMonth, setActiveMonth] = useState<string>(() => getActiveMonthKey());
  const [roster, setRoster] = useState<MonthDutyRoster>(() => getSavedRoster(getActiveMonthKey()));
  const [monthOptions, setMonthOptions] = useState<MonthOption[]>(() => getAvailableMonthOptions());
  const [selectedDateKey, setSelectedDateKey] = useState<string>('');
  const [activeShiftKey, setActiveShiftKey] = useState<string>('');

  const [searchDoctor, setSearchDoctor] = useState<string>('');
  const [copiedSearchSummary, setCopiedSearchSummary] = useState<boolean>(false);
  const [uploadLoading, setUploadLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Admin authentication state
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => isRosterAdminUnlocked());
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [showAdminAuthModal, setShowAdminAuthModal] = useState<boolean>(false);
  const [pendingAdminAction, setPendingAdminAction] = useState<'upload' | 'edit' | 'delete' | null>(null);

  // Cloud sync state
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => getLastSyncStatus());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Cell editing modal state
  const [editingCell, setEditingCell] = useState<{
    dateKey: string;
    campus: 'seyrantepe' | 'cayirbasi';
    staffId: string;
    slotLabel: string;
    campusName: string;
    currentName: string;
    dateStr: string;
    dayName: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Refs for auto-centering on today's row (supports both modal inner-scroll and full-page window-scroll)
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const todayRowRef = useRef<HTMLTableRowElement>(null);

  const scrollToToday = useCallback((smooth = true) => {
    const runScroll = () => {
      const container = tableContainerRef.current;
      const todayEl = todayRowRef.current;
      if (!todayEl) return;

      const behavior: ScrollBehavior = smooth ? 'smooth' : 'auto';

      // 1) Modal or constrained-height container with internal vertical scroll
      if (container && container.scrollHeight > container.clientHeight + 4) {
        const containerRect = container.getBoundingClientRect();
        const todayRect = todayEl.getBoundingClientRect();
        const targetTop = Math.max(
          0,
          container.scrollTop +
            (todayRect.top - containerRect.top) -
            container.clientHeight / 2 +
            todayRect.height / 2
        );
        container.scrollTo({ top: targetTop, behavior });
        return;
      }

      // 2) Full-page view (no inner vertical scroll): center today's row in viewport below 64px sticky header
      const headerOffset = 64;
      const todayRect = todayEl.getBoundingClientRect();
      const visibleHeight = Math.max(200, window.innerHeight - headerOffset);
      const targetY = Math.max(
        0,
        window.scrollY + todayRect.top - headerOffset - visibleHeight / 2 + todayRect.height / 2
      );
      window.scrollTo({ top: targetY, behavior });
    };

    const t1 = setTimeout(runScroll, 140);
    const t2 = setTimeout(runScroll, 420);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Sync with server on initial mount and register event listeners
  useEffect(() => {
    setIsAdminUnlocked(isRosterAdminUnlocked());
    fetchServerRosters().then(() => {
      const currentKey = getActiveMonthKey();
      setActiveMonth(currentKey);
      setMonthOptions(getAvailableMonthOptions());
      const freshRoster = getSavedRoster(currentKey);
      setRoster(freshRoster);
      const curShift = getCurrentShiftStatus(freshRoster);
      const keys = Object.keys(freshRoster.days).sort();
      setSelectedDateKey(
        curShift.activeDateKey && freshRoster.days[curShift.activeDateKey]
          ? curShift.activeDateKey
          : keys.length > 0
            ? keys[0]
            : ''
      );
      setActiveShiftKey(curShift.activeDateKey);
      scrollToToday(true);
    });

    const handleRostersUpdated = () => {
      const currentKey = getActiveMonthKey();
      setActiveMonth(currentKey);
      setMonthOptions(getAvailableMonthOptions());
      const updated = getSavedRoster(currentKey);
      setRoster(updated);
      const curShift = getCurrentShiftStatus(updated);
      setActiveShiftKey(curShift.activeDateKey);
    };

    const handleActiveMonthChanged = (e: Event) => {
      const customEvent = e as CustomEvent<{ monthKey?: string }>;
      const newKey = customEvent.detail?.monthKey || getActiveMonthKey();
      setActiveMonth(newKey);
      const updated = getSavedRoster(newKey);
      setRoster(updated);
      const keys = Object.keys(updated.days).sort();
      const curShift = getCurrentShiftStatus(updated);
      setActiveShiftKey(curShift.activeDateKey);
      if (curShift.activeDateKey && updated.days[curShift.activeDateKey]) {
        setSelectedDateKey(curShift.activeDateKey);
      } else if (keys.length > 0) {
        setSelectedDateKey(keys[0]);
      }
    };

    const handleSyncStatusChanged = (e: Event) => {
      const customEvent = e as CustomEvent<SyncStatus>;
      if (customEvent.detail) {
        setSyncStatus(customEvent.detail);
      } else {
        setSyncStatus(getLastSyncStatus());
      }
    };

    window.addEventListener('etfal-rosters-updated', handleRostersUpdated);
    window.addEventListener('etfal-roster-updated', handleRostersUpdated);
    window.addEventListener('etfal-active-month-changed', handleActiveMonthChanged);
    window.addEventListener('etfal-sync-status-changed', handleSyncStatusChanged);
    return () => {
      window.removeEventListener('etfal-rosters-updated', handleRostersUpdated);
      window.removeEventListener('etfal-roster-updated', handleRostersUpdated);
      window.removeEventListener('etfal-active-month-changed', handleActiveMonthChanged);
      window.removeEventListener('etfal-sync-status-changed', handleSyncStatusChanged);
    };
  }, [scrollToToday]);

  // Auto-center on today's row ONLY if today actually exists in the opened month
  const isTodayInThisMonth = Boolean(activeShiftKey && roster.days && roster.days[activeShiftKey]);
  const rosterDayCount = Object.keys(roster.days || {}).length;
  useEffect(() => {
    if (!isTodayInThisMonth) return;
    const cleanup = scrollToToday(true);
    return cleanup;
  }, [activeMonth, activeShiftKey, rosterDayCount, isTodayInThisMonth, scrollToToday]);

  // Live timer to keep current active shift up to date
  useEffect(() => {
    const checkActiveShift = () => {
      const freshStatus = getCurrentShiftStatus(roster);
      setActiveShiftKey(freshStatus.activeDateKey);
    };
    checkActiveShift();
    const interval = setInterval(checkActiveShift, 30000);
    return () => clearInterval(interval);
  }, [roster]);

  const sortedDates = useMemo(
    () =>
      Object.keys(roster.days).sort(
        (a, b) => (roster.days[a]?.dayNumber || 0) - (roster.days[b]?.dayNumber || 0)
      ),
    [roster]
  );

  const normalizedQuery = useMemo(() => toTrUpper(searchDoctor.trim()), [searchDoctor]);

  const filteredDates = useMemo(() => {
    if (!normalizedQuery) return sortedDates;
    return sortedDates.filter((dateKey) => {
      const day = roster.days[dateKey];
      const hasSey = day.seyrantepeStaff.some((s) => toTrUpper(s.name).includes(normalizedQuery));
      const hasCay = day.cayirbasiStaff.some((s) => toTrUpper(s.name).includes(normalizedQuery));
      return hasSey || hasCay;
    });
  }, [sortedDates, roster, normalizedQuery]);

  // Monthly shift summary for searched resident
  const searchStats = useMemo(() => {
    if (!normalizedQuery) return null;
    let total = 0;
    let weekday = 0;
    let weekendOrHoliday = 0;
    let seyrantepe = 0;
    let sariyer = 0;

    for (const dateKey of sortedDates) {
      const day = roster.days[dateKey];
      const isWe = isWeekendOrHolidayDay(day);
      const seyMatches = day.seyrantepeStaff.filter((s) => toTrUpper(s.name).includes(normalizedQuery)).length;
      const sarMatches = day.cayirbasiStaff.filter((s) => toTrUpper(s.name).includes(normalizedQuery)).length;
      const dayMatches = seyMatches + sarMatches;
      if (dayMatches > 0) {
        total += dayMatches;
        seyrantepe += seyMatches;
        sariyer += sarMatches;
        if (isWe) {
          weekendOrHoliday += dayMatches;
        } else {
          weekday += dayMatches;
        }
      }
    }

    return { total, weekday, weekendOrHoliday, seyrantepe, sariyer };
  }, [sortedDates, roster, normalizedQuery]);

  const handleCopySearchSummary = useCallback(async () => {
    if (!normalizedQuery || !searchStats || searchStats.total === 0) return;

    const matchedEntries: Array<{
      formattedDate: string;
      dayName: string;
      tag: string;
      slotText: string;
      doctorName: string;
    }> = [];
    const uniqueNames = new Set<string>();

    for (const dateKey of sortedDates) {
      const day = roster.days[dateKey];
      const isHoliday = Boolean(day.notes && /bayram|tatil|yılbaşı/i.test(day.notes));
      const isWe = isWeekendOrHolidayDay(day);
      const tag = isHoliday ? ' (Tatil)' : isWe ? ' (HS)' : '';

      const collectMatches = (staffList: DayDutySchedule['seyrantepeStaff'], campusLabel: string) => {
        for (const s of staffList) {
          if (toTrUpper(s.name).includes(normalizedQuery)) {
            const cleanName = s.name.trim();
            uniqueNames.add(cleanName);
            const slotNum = getSlotOrder(s.slot);
            const slotText = slotNum < 99 ? `${campusLabel} ${slotNum}` : campusLabel;
            matchedEntries.push({
              formattedDate: day.formattedDate,
              dayName: day.dayName,
              tag,
              slotText,
              doctorName: cleanName
            });
          }
        }
      };

      collectMatches(day.seyrantepeStaff, 'Seyrantepe');
      collectMatches(day.cayirbasiStaff, 'Sarıyer');
    }

    const activeMonthLabel =
      monthOptions.find((opt) => opt.key === activeMonth)?.displayName ||
      roster.monthName ||
      activeMonth;
    const multipleDoctors = uniqueNames.size > 1;
    const titleTarget = multipleDoctors
      ? normalizedQuery
      : Array.from(uniqueNames)[0] || normalizedQuery;

    const lines: string[] = [
      `${activeMonthLabel} Nöbet Dökümü — ${titleTarget}`,
      `Toplam: ${searchStats.total} nöbet (${searchStats.weekday} Hİ / ${searchStats.weekendOrHoliday} HS-Tatil | Sey: ${searchStats.seyrantepe}, Sar: ${searchStats.sariyer})`,
      ''
    ];

    for (const entry of matchedEntries) {
      const nameSuffix = multipleDoctors ? ` (${entry.doctorName})` : '';
      lines.push(`• ${entry.formattedDate} ${entry.dayName}${entry.tag} — ${entry.slotText}${nameSuffix}`);
    }

    const text = lines.join('\n');

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedSearchSummary(true);
      setTimeout(() => setCopiedSearchSummary(false), 2000);
    } catch {
      setNotification({ type: 'error', message: 'Nöbet dökümü panoya kopyalanamadı.' });
    }
  }, [normalizedQuery, searchStats, sortedDates, roster, monthOptions, activeMonth]);

  // Month selection switch
  const handleSelectMonth = (monthKey: string) => {
    setActiveMonthKey(monthKey);
    setActiveMonth(monthKey);
    const selected = getSavedRoster(monthKey);
    setRoster(selected);
    const keys = Object.keys(selected.days).sort();
    const curShift = getCurrentShiftStatus(selected);
    setActiveShiftKey(curShift.activeDateKey);
    if (curShift.activeDateKey && selected.days[curShift.activeDateKey]) {
      setSelectedDateKey(curShift.activeDateKey);
    } else if (keys.length > 0) {
      setSelectedDateKey(keys[0]);
    }
  };

  // Keyboard navigation when this tool is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const curIdx = sortedDates.indexOf(selectedDateKey);
        if (curIdx > 0) {
          setSelectedDateKey(sortedDates[curIdx - 1]);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const curIdx = sortedDates.indexOf(selectedDateKey);
        if (curIdx < sortedDates.length - 1) {
          setSelectedDateKey(sortedDates[curIdx + 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDateKey, sortedDates]);

  // Admin Trigger Handlers
  const handleRequestUpload = () => {
    if (isRosterAdminUnlocked()) {
      fileInputRef.current?.click();
    } else {
      setPendingAdminAction('upload');
      setShowAdminAuthModal(true);
    }
  };

  const handleToggleEditMode = () => {
    if (isEditMode) {
      setIsEditMode(false);
      setNotification({
        type: 'success',
        message: 'Nöbet düzenleme modu kapatıldı.'
      });
      return;
    }

    if (isRosterAdminUnlocked()) {
      setIsEditMode(true);
      setNotification({
        type: 'success',
        message: 'Nöbet düzenleme modu aktif. Değiştirmek istediğiniz hekim hücresine tıklayınız.'
      });
    } else {
      setPendingAdminAction('edit');
      setShowAdminAuthModal(true);
    }
  };

  const executeDeleteActiveMonth = async () => {
    const currentOpt = monthOptions.find((m) => m.key === activeMonth);
    const label = currentOpt?.displayName || activeMonth;

    if (monthOptions.length <= 1) {
      setNotification({
        type: 'error',
        message: 'Sistemde en az bir nöbet çizelgesi kalmalıdır; son liste silinemez.'
      });
      return;
    }

    if (!window.confirm(`${label} nöbet çizelgesini kalıcı olarak silmek istiyor musunuz?`)) {
      return;
    }

    const deleted = await deleteRosterLocallyAndServer(activeMonth);
    if (deleted) {
      const nextKey = getActiveMonthKey();
      const nextRoster = getSavedRoster(nextKey);
      setActiveMonth(nextKey);
      setRoster(nextRoster);
      setMonthOptions(getAvailableMonthOptions());
      const keys = Object.keys(nextRoster.days).sort();
      setSelectedDateKey(keys[0] || '');
      setNotification({
        type: 'success',
        message: `${label} nöbet çizelgesi silindi.`
      });
      onRosterUpdated?.();
    } else {
      setNotification({
        type: 'error',
        message: 'Liste silinemedi. Sistemde en az bir aylık çizelge bulunmalıdır.'
      });
    }
  };

  const handleRequestDeleteMonth = () => {
    if (isRosterAdminUnlocked()) {
      void executeDeleteActiveMonth();
    } else {
      setPendingAdminAction('delete');
      setShowAdminAuthModal(true);
    }
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminUnlocked(true);

    if (pendingAdminAction === 'upload') {
      setNotification({
        type: 'success',
        message: 'Admin yetkilendirmesi sağlandı. Dosya seçici açılıyor.'
      });
      setTimeout(() => fileInputRef.current?.click(), 100);
    } else if (pendingAdminAction === 'edit') {
      setIsEditMode(true);
      setNotification({
        type: 'success',
        message: 'Admin yetkilendirmesi sağlandı. Nöbet düzenleme modu aktif! Değiştirmek istediğiniz hekime tıklayınız.'
      });
    } else if (pendingAdminAction === 'delete') {
      setTimeout(() => {
        void executeDeleteActiveMonth();
      }, 80);
    }
    setPendingAdminAction(null);
  };

  const handleCellClick = (
    dateKey: string,
    campus: 'seyrantepe' | 'cayirbasi',
    staffId: string,
    slotLabel: string,
    campusName: string,
    currentName: string,
    dateStr: string,
    dayName: string
  ) => {
    // 1. Always select the clicked row without requiring password
    setSelectedDateKey(dateKey);

    // 2. Do nothing else unless edit mode is active
    if (!isEditMode) {
      return;
    }

    // 3. Open cell editor modal
    setEditingCell({
      dateKey,
      campus,
      staffId,
      slotLabel,
      campusName,
      currentName,
      dateStr,
      dayName
    });
  };

  const handleSaveCellEdit = async (newName: string) => {
    if (!editingCell) return;
    const { dateKey, campus, staffId, slotLabel, dateStr } = editingCell;
    const targetDay = roster.days[dateKey];
    if (!targetDay) return;

    const cleanName = newName.trim();
    const updateStaffList = (list: DayDutySchedule['seyrantepeStaff']) => {
      const remaining = list.filter((s) => s.slot !== slotLabel && s.id !== staffId);
      if (cleanName) {
        remaining.push({
          id: staffId,
          name: cleanName,
          slot: slotLabel,
          role: slotLabel
        });
      }
      return remaining.sort((a, b) => getSlotOrder(a.slot) - getSlotOrder(b.slot));
    };

    const updatedDay: DayDutySchedule = {
      ...targetDay,
      seyrantepeStaff:
        campus === 'seyrantepe' ? updateStaffList(targetDay.seyrantepeStaff) : [...targetDay.seyrantepeStaff],
      cayirbasiStaff:
        campus === 'cayirbasi' ? updateStaffList(targetDay.cayirbasiStaff) : [...targetDay.cayirbasiStaff]
    };

    const updatedRoster: MonthDutyRoster = {
      ...roster,
      lastUpdated: new Date().toISOString(),
      days: {
        ...roster.days,
        [dateKey]: updatedDay
      }
    };

    setRoster(updatedRoster);
    setEditingCell(null);

    const saveRes = await saveRosterToServer(updatedRoster);
    onRosterUpdated?.();

    if (saveRes.success) {
      setNotification({
        type: 'success',
        message: `${dateStr} günü ${slotLabel} için nöbetçi '${cleanName || 'BOŞ'}' olarak güncellendi ve sunucuya kaydedildi.`
      });
    } else {
      setNotification({
        type: 'error',
        message: `${dateStr} günü ${slotLabel} bu cihazda güncellendi ancak sunucuya/buluta gönderilemedi (${saveRes.error || 'bağlantı hatası'}).`
      });
    }
  };

  // Handlers
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadLoading(true);
    setNotification(null);

    try {
      const { roster: updatedRoster, skippedSpilloverDates } = await parseRosterFile(file);
      setRoster(updatedRoster);
      setActiveMonth(updatedRoster.monthKey);
      setMonthOptions(getAvailableMonthOptions());
      const keys = Object.keys(updatedRoster.days).sort();
      const curShift = getCurrentShiftStatus(updatedRoster);
      setActiveShiftKey(curShift.activeDateKey);
      if (curShift.activeDateKey && updatedRoster.days[curShift.activeDateKey]) {
        setSelectedDateKey(curShift.activeDateKey);
      } else if (keys.length > 0) {
        setSelectedDateKey(keys[0]);
      }
      const seyCount = Object.values(updatedRoster.days).reduce((acc, d) => acc + d.seyrantepeStaff.length, 0);
      const sarCount = Object.values(updatedRoster.days).reduce((acc, d) => acc + d.cayirbasiStaff.length, 0);
      const latestSync = getLastSyncStatus();
      setSyncStatus(latestSync);
      onRosterUpdated?.();

      const spilloverNote =
        skippedSpilloverDates.length > 0
          ? ` • Başka aya taşan ${skippedSpilloverDates.length} satır (${
              skippedSpilloverDates.length === 1
                ? skippedSpilloverDates[0]
                : `${skippedSpilloverDates[0]}–${skippedSpilloverDates[skippedSpilloverDates.length - 1]}`
            }) bu aya dahil edilmedi`
          : '';

      if (latestSync.inSync) {
        setNotification({
          type: 'success',
          message: `${updatedRoster.monthName} başarıyla işlendi ve sunucuya kaydedildi! (${keys.length} gün, Seyrantepe: ${seyCount}, Sarıyer: ${sarCount} nöbetçi — en fazla son ${MAX_RETAINED_MONTHS} ay saklanır${spilloverNote})`
        });
      } else {
        setNotification({
          type: 'error',
          message: `${updatedRoster.monthName} yerel olarak yüklendi (${keys.length} gün${spilloverNote}), ancak bulut/sunucu eşitlemesi yapılamadı. 'Sunucuya Eşitle' ile tekrar deneyin.`
        });
      }
    } catch (err: any) {
      setNotification({
        type: 'error',
        message: err?.message || 'Nöbet listesi dosyası işlenirken bir hata oluştu.'
      });
    } finally {
      setUploadLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDownloadTemplate = () => {
    downloadExcelTemplate(roster);
  };

  return (
    <div
      className={`rounded-2xl border shadow-sm overflow-hidden transition-colors ${
        isModal ? 'flex flex-col max-h-[94vh] shadow-2xl' : ''
      } ${isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}
    >
      {/* Top Banner */}
      <div
        className={`p-4 sm:p-5 border-b flex flex-wrap items-center justify-between gap-3 shrink-0 ${
          isDark ? 'bg-slate-800/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-teal-500/20 text-teal-400' : 'bg-teal-100 text-teal-800'
            }`}
          >
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base md:text-lg font-extrabold tracking-tight truncate py-0.5">
              Asistan Nöbet Çizelgesi
            </h2>
            {roster.monthName && (
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
                {roster.monthName}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {syncStatus.inSync ? (
            <span
              title="Bu cihazdaki tüm nöbet listeleri sunucuyla eşitlendi"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20"
            >
              <CloudCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Sunucuyla</span> Eşit
            </span>
          ) : (
            <button
              type="button"
              onClick={async () => {
                setIsSyncing(true);
                const res = await syncAllLocalRostersToServer();
                setIsSyncing(false);
                setSyncStatus(getLastSyncStatus());
                setNotification({
                  type: res.success ? 'success' : 'error',
                  message: res.message
                });
              }}
              disabled={isSyncing}
              title="Bu cihazdaki listeyi sunucuya yükleyerek diğer tüm bilgisayarlarla eşitleyin"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-lg border border-amber-500/30 hover:bg-amber-500/25 transition-all cursor-pointer animate-pulse"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>Sunucuya Eşitle</span>
            </button>
          )}

          {isAdminUnlocked && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-lg border border-teal-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Yönetici Aktif
            </span>
          )}

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div
        className={`px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2.5 shrink-0 ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-100'
        }`}
      >
        {/* Left Buttons: Excel & Edit Tools */}
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx, .xls, .csv, .pdf"
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            type="button"
            disabled={uploadLoading}
            onClick={handleRequestUpload}
            title={isAdminUnlocked ? 'Excel veya PDF nöbet listesi yükle' : 'Excel veya PDF nöbet listesi yüklemek için şifre gereklidir'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-2xs ${
              isDark ? 'bg-teal-600 hover:bg-teal-500 text-white' : 'bg-teal-700 hover:bg-teal-800 text-white'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadLoading ? 'İşleniyor...' : 'Nöbet Yükle'}</span>
            {!isAdminUnlocked && <Lock className="w-3 h-3 opacity-70 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleToggleEditMode}
            title={isEditMode ? 'Düzenleme modunu kapat' : 'Hekim nöbet değişimi yap (Admin şifresi gerektirir)'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isEditMode
                ? 'bg-amber-500 text-white border-amber-600 font-bold shadow-xs'
                : isAdminUnlocked
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300 font-bold'
                  : isDark
                    ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{isEditMode ? 'Düzenleme Aktif' : 'Nöbet Değişimi'}</span>
            {isEditMode ? (
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            ) : isAdminUnlocked ? (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            ) : (
              <Lock className="w-3 h-3 text-slate-400 ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadTemplate}
            title="Bu listenin resmi Excel tablosunu (.xlsx) indirin"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Nöbet İndir</span>
          </button>

          {monthOptions.length > 1 && (
            <button
              type="button"
              onClick={handleRequestDeleteMonth}
              title="Seçili ayın nöbet listesini sil"
              aria-label="Seçili ayı sil"
              className="p-1.5 rounded-lg border text-xs text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right: Search Filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Doktor ara (örn. İBRAHİM, FATMA)..."
              value={searchDoctor}
              onChange={(e) => setSearchDoctor(e.target.value)}
              className={`w-full pl-8 pr-7 py-1.5 rounded-lg text-xs border transition-colors outline-none font-semibold ${
                isDark
                  ? 'bg-slate-800/80 border-slate-700 text-white focus:border-teal-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-teal-600'
              }`}
            />
            {searchDoctor && (
              <button
                type="button"
                onClick={() => setSearchDoctor('')}
                aria-label="Aramayı temizle"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Month Selector Strip */}
      <div
        className={`px-4 sm:px-5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2.5 shrink-0 ${
          isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50/80 border-slate-100'
        }`}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800 border border-slate-300/50 dark:border-slate-700/60">
            {monthOptions.map((opt) => {
              const isSelected = opt.key === activeMonth;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelectMonth(opt.key)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{opt.displayName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
          {searchStats && (
            <>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700 dark:text-teal-300 bg-teal-500/15 px-2.5 py-0.5 rounded-md border border-teal-500/30">
                <span>{searchStats.total} nöbet</span>
                <span className="opacity-60">·</span>
                <span className="font-semibold">
                  {searchStats.weekday} Hİ / {searchStats.weekendOrHoliday} HS-Tatil
                </span>
                <span className="hidden sm:inline opacity-60">·</span>
                <span className="hidden sm:inline font-medium">
                  Sey: {searchStats.seyrantepe}, Sar: {searchStats.sariyer}
                </span>
              </span>
              {searchStats.total > 0 && (
                <button
                  type="button"
                  onClick={handleCopySearchSummary}
                  title="Filtrelenmiş nöbet günlerinin dökümünü panoya kopyala"
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                    copiedSearchSummary
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-200 hover:border-teal-500 hover:text-teal-300'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-teal-600 hover:text-teal-700'
                  }`}
                >
                  {copiedSearchSummary ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Dökümü Kopyala</span>
                    </>
                  )}
                </button>
              )}
            </>
          )}
          <span
            title={`En fazla son ${MAX_RETAINED_MONTHS} ay saklanır; yeni ay yüklendikçe eski aylar otomatik temizlenir.`}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400"
          >
            <CalendarClock className="w-3.5 h-3.5 text-slate-400" />
            <span>Son {MAX_RETAINED_MONTHS} ay saklanır</span>
          </span>
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div
          className={`px-4 py-2 text-xs flex items-center justify-between border-b shrink-0 ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
          }`}
        >
          <div className="flex items-center gap-2">
            {notification.type === 'success' ? (
              <Check className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            aria-label="Bildirimi kapat"
            className="p-1 hover:opacity-70 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Edit Mode Active Banner */}
      {isEditMode && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 flex items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-200 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0"></span>
            <span className="font-bold">Nöbet Düzenleme Modu Aktif:</span>
            <span>Listede değiştirmek istediğiniz hekim hücresine tıklayarak yeni ismi yazın veya boşaltın.</span>
          </div>
          <button
            type="button"
            onClick={() => setIsEditMode(false)}
            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[11px] font-bold cursor-pointer transition-colors shrink-0"
          >
            Düzenlemeyi Bitir
          </button>
        </div>
      )}

      {/* Table Content */}
      <div
        ref={tableContainerRef}
        className={`p-3 sm:p-5 overflow-y-auto ${isModal ? 'flex-1 min-h-0' : ''}`}
      >
        <div className="border rounded-xl overflow-x-auto border-slate-300 dark:border-slate-700 text-xs shadow-xs">
          <table className="w-full text-center border-collapse">
            <thead>
              {/* Top Super-headers */}
              <tr className="bg-slate-900 text-white font-bold text-[11px] tracking-wider uppercase border-b border-slate-700">
                <th colSpan={2} className="py-2 px-3 text-left bg-slate-950 sticky left-0 z-20">
                  TARİH &amp; GÜN
                </th>
                <th colSpan={6} className="py-2 px-3 bg-teal-900 border-x border-teal-800 text-teal-100">
                  SEYRANTEPE YERLEŞKESİ (1 - 6)
                </th>
                <th colSpan={4} className="py-2 px-3 bg-amber-900 text-amber-100">
                  SARIYER ÇAYIRBAŞI YERLEŞKESİ (1 - 4)
                </th>
              </tr>
              {/* Column Slot Headers */}
              <tr
                className={`border-b text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-300'
                }`}
              >
                <th
                  className={`py-2 px-3 text-left w-24 sticky left-0 z-20 ${
                    isDark ? 'bg-slate-800' : 'bg-slate-100'
                  }`}
                >
                  TARİH
                </th>
                <th className="py-2 px-3 text-left w-28">GÜN</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300">SEY-1</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300">SEY-2</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300">SEY-3</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300">SEY-4</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300">SEY-5</th>
                <th className="py-2 px-2 text-teal-700 dark:text-teal-300 border-r border-slate-300 dark:border-slate-700">
                  SEY-6
                </th>
                <th className="py-2 px-2 text-amber-700 dark:text-amber-300">SAR-1</th>
                <th className="py-2 px-2 text-amber-700 dark:text-amber-300">SAR-2</th>
                <th className="py-2 px-2 text-amber-700 dark:text-amber-300">SAR-3</th>
                <th className="py-2 px-2 text-amber-700 dark:text-amber-300">SAR-4</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
              {filteredDates.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-10 px-4 text-center text-slate-500 dark:text-slate-400">
                    <div className="flex flex-col items-center gap-1.5">
                      <Search className="w-5 h-5 opacity-40" />
                      <p className="text-xs font-semibold">
                        &ldquo;{searchDoctor.trim()}&rdquo; için bu ayda eşleşen nöbet kaydı bulunamadı.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchDoctor('')}
                        className="mt-1 text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                      >
                        Aramayı temizle
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredDates.map((dateKey) => {
                  const day = roster.days[dateKey];
                  const isSelected = dateKey === selectedDateKey;
                  const isToday = Boolean(activeShiftKey && dateKey === activeShiftKey);
                  const isWeekend = isWeekendOrHolidayDay(day);
                  const hasHolidayNote = Boolean(day.notes && day.notes.trim().length > 0);

                  // Strict slot match so empty lower slots never pull higher-slot names
                  const getSeySlot = (num: number) =>
                    day.seyrantepeStaff.find((s) => s.slot === `SEYRANTEPE ${num}`)?.name || '';

                  const getSarSlot = (num: number) =>
                    day.cayirbasiStaff.find((s) => s.slot === `SARIYER-${num}`)?.name || '';

                  const stickyDateBg = isSelected
                    ? isDark
                      ? 'bg-teal-950'
                      : 'bg-teal-50'
                    : isWeekend
                      ? isDark
                        ? 'bg-amber-950'
                        : 'bg-yellow-200'
                      : isDark
                        ? 'bg-slate-900'
                        : 'bg-white';

                  const renderDoctorCell = (
                    campus: 'seyrantepe' | 'cayirbasi',
                    slotNum: number,
                    name: string,
                    isExtraBorder: boolean = false
                  ) => {
                    const slotLabel = campus === 'seyrantepe' ? `SEYRANTEPE ${slotNum}` : `SARIYER-${slotNum}`;
                    const campusName =
                      campus === 'seyrantepe' ? 'Seyrantepe Yerleşkesi' : 'Sarıyer (Çayırbaşı) Yerleşkesi';
                    const staffId = `${campus.substring(0, 3)}-${dateKey}-${slotNum}`;
                    const isSearchMatch = Boolean(normalizedQuery && name && toTrUpper(name).includes(normalizedQuery));

                    return (
                      <td
                        key={`${campus}-${slotNum}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCellClick(
                            dateKey,
                            campus,
                            staffId,
                            slotLabel,
                            campusName,
                            name,
                            day.formattedDate,
                            day.dayName
                          );
                        }}
                        title={
                          isEditMode
                            ? `Nöbeti Değiştir: ${day.formattedDate} - ${slotLabel} (${name || 'Boş'})`
                            : `${day.formattedDate} - ${slotLabel}`
                        }
                        className={`py-1.5 px-2 transition-all cursor-pointer relative group whitespace-nowrap ${
                          isExtraBorder ? 'border-r border-slate-300 dark:border-slate-700 ' : ''
                        }${
                          isEditMode
                            ? 'hover:ring-2 hover:ring-amber-500 hover:z-10 bg-amber-500/10 '
                            : ''
                        }${
                          isSearchMatch
                            ? 'bg-teal-500/25 text-teal-950 dark:text-teal-100 font-extrabold ring-1 ring-inset ring-teal-500/70'
                            : isWeekend
                              ? 'text-amber-900 dark:text-amber-300 font-bold hover:bg-amber-300/60 dark:hover:bg-amber-900/50'
                              : 'text-slate-900 dark:text-slate-100 hover:bg-teal-500/15'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1">
                          <span className={name ? '' : 'text-slate-400 dark:text-slate-600 font-normal'}>
                            {name || '-'}
                          </span>
                          {isEditMode && (
                            <Edit2 className="w-2.5 h-2.5 opacity-60 text-amber-600 dark:text-amber-400 shrink-0" />
                          )}
                        </div>
                      </td>
                    );
                  };

                  return (
                    <tr
                      key={dateKey}
                      ref={isToday ? todayRowRef : undefined}
                      onClick={() => setSelectedDateKey(dateKey)}
                      className={`transition-colors text-[11px] ${
                        isSelected
                          ? 'ring-2 ring-teal-500 font-bold bg-teal-500/10'
                          : isWeekend
                            ? isDark
                              ? 'bg-amber-950/25 text-amber-300'
                              : 'bg-yellow-200/90 text-amber-950 font-bold'
                            : isDark
                              ? 'hover:bg-slate-800/60'
                              : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Sticky Tarih */}
                      <td
                        className={`py-1.5 px-3 text-left font-mono whitespace-nowrap sticky left-0 z-10 border-r border-slate-200/70 dark:border-slate-800/70 ${stickyDateBg} ${
                          isWeekend ? 'font-bold text-amber-900 dark:text-amber-300' : 'font-semibold'
                        }`}
                      >
                        {day.formattedDate}
                        {isToday && (
                          <span className="ml-1.5 px-1 py-0.2 rounded text-[9px] font-bold bg-emerald-600 text-white">
                            Bugün
                          </span>
                        )}
                      </td>

                      {/* Gün + Resmi Tatil Rozeti */}
                      <td
                        title={hasHolidayNote ? day.notes : undefined}
                        className={`py-1.5 px-3 text-left whitespace-nowrap ${
                          isWeekend ? 'font-black text-amber-700 dark:text-amber-300' : ''
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span>{day.dayName}</span>
                          {hasHolidayNote && (
                            <span
                              title={day.notes}
                              className="px-1 py-0.2 rounded text-[9px] font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30"
                            >
                              Tatil
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Seyrantepe 1..6 */}
                      {renderDoctorCell('seyrantepe', 1, getSeySlot(1))}
                      {renderDoctorCell('seyrantepe', 2, getSeySlot(2))}
                      {renderDoctorCell('seyrantepe', 3, getSeySlot(3))}
                      {renderDoctorCell('seyrantepe', 4, getSeySlot(4))}
                      {renderDoctorCell('seyrantepe', 5, getSeySlot(5))}
                      {renderDoctorCell('seyrantepe', 6, getSeySlot(6), true)}

                      {/* Sarıyer (Çayırbaşı) 1..4 */}
                      {renderDoctorCell('cayirbasi', 1, getSarSlot(1))}
                      {renderDoctorCell('cayirbasi', 2, getSarSlot(2))}
                      {renderDoctorCell('cayirbasi', 3, getSarSlot(3))}
                      {renderDoctorCell('cayirbasi', 4, getSarSlot(4))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Klinik Yönetici Doğrulama Penceresi */}
      <RosterAdminAuthModal
        isOpen={showAdminAuthModal}
        onClose={() => {
          setShowAdminAuthModal(false);
          setPendingAdminAction(null);
        }}
        onSuccess={handleAdminAuthSuccess}
        isDark={isDark}
        actionTitle={
          pendingAdminAction === 'upload'
            ? 'Nöbet Yükleme Yetkisi'
            : pendingAdminAction === 'delete'
              ? 'Nöbet Listesi Silme Yetkisi'
              : 'Nöbet Değişimi Yetkisi'
        }
        actionDescription={
          pendingAdminAction === 'upload'
            ? 'Yeni Excel veya PDF nöbet çizelgesi yüklemek için lütfen klinik yönetici şifresini giriniz.'
            : pendingAdminAction === 'delete'
              ? 'Seçili ayın nöbet çizelgesini silmek için lütfen klinik yönetici şifresini giriniz.'
              : 'Hekim nöbet çizelgesinde değişiklik yapmak için lütfen klinik yönetici şifresini giriniz.'
        }
      />

      {/* Duty Edit / Swap Modal */}
      {editingCell && (
        <RosterDutyEditModal
          isOpen={true}
          onClose={() => setEditingCell(null)}
          onSave={handleSaveCellEdit}
          isDark={isDark}
          dateStr={editingCell.dateStr}
          dayName={editingCell.dayName}
          slotLabel={editingCell.slotLabel}
          campusName={editingCell.campusName}
          currentName={editingCell.currentName}
        />
      )}
    </div>
  );
};
