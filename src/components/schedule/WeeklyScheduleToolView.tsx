import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { 
  Search, 
  Calendar, 
  Upload, 
  UserCheck, 
  Lock, 
  Check, 
  Edit2, 
  AlertCircle, 
  Trash2,
  Filter,
  FileText,
  Download,
  ExternalLink,
  X,
  RefreshCw
} from 'lucide-react';
import { WeeklyWorkSchedule, UnitAssignmentRow, WeekOption } from '../../types/weeklySchedule';
import { 
  getSavedWeeklySchedule, 
  saveWeeklyScheduleToServer, 
  deleteWeeklyScheduleLocallyAndServer,
  fetchServerWeeklySchedule,
  getIstanbulDateInfo,
  getAvailableWeekOptions,
  getUnsyncedWeeklyKeys,
  setActiveWeekKey,
  toTrUpper
} from '../../services/weeklyScheduleService';
import { isRosterAdminUnlocked, getPreviousDayPostOpDuty } from '../roster/DutyRosterService';
import { RosterAdminAuthModal } from '../roster/RosterAdminAuthModal';
import { WeeklyCellEditModal } from './WeeklyCellEditModal';
import { WeeklyScheduleUploadModal } from './WeeklyScheduleUploadModal';

interface WeeklyScheduleToolViewProps {
  isDark: boolean;
}

export const WeeklyScheduleToolView: React.FC<WeeklyScheduleToolViewProps> = ({ isDark }) => {
  const [schedule, setSchedule] = useState<WeeklyWorkSchedule>(() => getSavedWeeklySchedule());
  const [availableWeeks, setAvailableWeeks] = useState<WeekOption[]>(() => getAvailableWeekOptions());
  const [searchDoctor, setSearchDoctor] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'ameliyathane' | 'yogun_bakim' | 'poliklinik' | 'diger'>('all');
  const [syncState, setSyncState] = useState<'synced' | 'saving' | 'offline'>(() =>
    getUnsyncedWeeklyKeys().includes(getSavedWeeklySchedule().weekKey) ? 'offline' : 'synced'
  );
  
  // Admin & Edit Mode
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => isRosterAdminUnlocked());
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<'upload' | 'edit' | 'delete' | null>(null);
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [showPdfViewer, setShowPdfViewer] = useState<boolean>(false);

  // Cell Edit Modal state
  const [editingCell, setEditingCell] = useState<{
    unitId: string;
    unitName: string;
    dateKey: string;
    dayFormatted: string;
    dayName: string;
    doctors: string[];
  } | null>(null);

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Defensive fallback: guarantee safeSchedule always has valid days and rows
  const safeSchedule: WeeklyWorkSchedule = (schedule && Array.isArray(schedule.days) && Array.isArray(schedule.rows))
    ? schedule
    : getSavedWeeklySchedule();

  // Today's date info for column highlight
  const todayInfo = getIstanbulDateInfo();
  const isTodayInThisWeek = (safeSchedule.days || []).some(day => day && day.dateKey === todayInfo.dateKey);

  // Refs for horizontal auto-centering on today's column (accounting for sticky first column)
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const firstColHeaderRef = useRef<HTMLTableHeaderCellElement>(null);
  const todayHeaderRef = useRef<HTMLTableHeaderCellElement>(null);

  const scrollToToday = useCallback((smooth = true) => {
    const runScroll = () => {
      const container = tableContainerRef.current;
      const todayEl = todayHeaderRef.current;
      const firstColEl = firstColHeaderRef.current;

      if (todayEl && container) {
        const behavior: ScrollBehavior = smooth ? 'smooth' : 'auto';
        const stickyWidth = firstColEl ? firstColEl.getBoundingClientRect().width : 0;
        const visibleWidth = Math.max(0, container.clientWidth - stickyWidth);
        const targetScrollLeft = Math.max(
          0,
          todayEl.offsetLeft - stickyWidth - visibleWidth / 2 + todayEl.clientWidth / 2
        );
        container.scrollTo({
          left: targetScrollLeft,
          behavior
        });

        // Also bring table smoothly into view if pushed down on mobile
        const containerRect = container.getBoundingClientRect();
        if (containerRect.top > 220 || containerRect.bottom < 140) {
          const targetY = Math.max(0, window.scrollY + containerRect.top - 84);
          window.scrollTo({ top: targetY, behavior });
        }
      }
    };

    const t1 = setTimeout(runScroll, 140);
    const t2 = setTimeout(runScroll, 420);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Auto-center horizontally & bring table into view on mount and whenever active week/days change
  const scheduleDayCount = (safeSchedule.days || []).length;
  useEffect(() => {
    const cleanup = scrollToToday(true);
    return cleanup;
  }, [safeSchedule.weekKey, scheduleDayCount, scrollToToday]);

  // Escape closes PDF viewer modal
  useEffect(() => {
    if (!showPdfViewer) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPdfViewer(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPdfViewer]);

  const refreshWeekOptions = useCallback(() => {
    setAvailableWeeks(getAvailableWeekOptions());
  }, []);

  useEffect(() => {
    setIsAdminUnlocked(isRosterAdminUnlocked());
    fetchServerWeeklySchedule().then(fresh => {
      if (fresh && Array.isArray(fresh.days) && Array.isArray(fresh.rows)) {
        setSchedule(fresh);
      } else {
        setSchedule(getSavedWeeklySchedule());
      }
      refreshWeekOptions();
      scrollToToday(true);
    });

    const handleUpdated = (e: any) => {
      const next =
        e.detail && Array.isArray(e.detail.days) && Array.isArray(e.detail.rows)
          ? e.detail
          : getSavedWeeklySchedule();
      setSchedule(next);
      setSyncState(getUnsyncedWeeklyKeys().includes(next.weekKey) ? 'offline' : 'synced');
      refreshWeekOptions();
    };

    const handleWeekChanged = (e: any) => {
      const wk = e.detail?.weekKey;
      if (wk) {
        const fresh = getSavedWeeklySchedule(wk);
        if (fresh && Array.isArray(fresh.days)) {
          setSchedule(fresh);
          setSyncState(getUnsyncedWeeklyKeys().includes(fresh.weekKey) ? 'offline' : 'synced');
        }
        refreshWeekOptions();
      }
    };

    window.addEventListener('etfal-schedule-updated', handleUpdated);
    window.addEventListener('etfal-weekly-schedule-updated', handleUpdated);
    window.addEventListener('etfal-active-week-changed', handleWeekChanged);
    return () => {
      window.removeEventListener('etfal-schedule-updated', handleUpdated);
      window.removeEventListener('etfal-weekly-schedule-updated', handleUpdated);
      window.removeEventListener('etfal-active-week-changed', handleWeekChanged);
    };
  }, [refreshWeekOptions]);

  // Admin Actions
  const handleRequestUpload = () => {
    if (isRosterAdminUnlocked()) {
      setShowUploadModal(true);
    } else {
      setPendingAction('upload');
      setShowAuthModal(true);
    }
  };

  const handleToggleEditMode = () => {
    if (isEditMode) {
      setIsEditMode(false);
      setNotification({
        type: 'success',
        message: 'Program düzenleme modu kapatıldı.'
      });
      return;
    }

    if (isRosterAdminUnlocked()) {
      setIsEditMode(true);
      setNotification({
        type: 'success',
        message: 'Düzenleme modu aktif. Değiştirmek istediğiniz hücreye tıklayınız.'
      });
    } else {
      setPendingAction('edit');
      setShowAuthModal(true);
    }
  };

  const performDeleteCurrentWeek = async () => {
    if (availableWeeks.length <= 1) {
      setNotification({
        type: 'error',
        message: 'En az bir haftalık program kalmalıdır; son kayıtlı hafta silinemez.'
      });
      return;
    }
    if (!window.confirm(`"${safeSchedule.title}" haftasını kalıcı olarak silmek istiyor musunuz?`)) {
      return;
    }
    setSyncState('saving');
    const deletedTitle = safeSchedule.title;
    const ok = await deleteWeeklyScheduleLocallyAndServer(safeSchedule.weekKey);
    const nextSchedule = getSavedWeeklySchedule();
    setSchedule(nextSchedule);
    refreshWeekOptions();
    setSyncState(ok ? 'synced' : 'offline');
    setNotification({
      type: ok ? 'success' : 'error',
      message: ok
        ? `"${deletedTitle}" silindi.`
        : `"${deletedTitle}" yerelden kaldırıldı ancak sunucu silme işleminde hata oluştu.`
    });
  };

  const handleRequestDeleteWeek = () => {
    if (isRosterAdminUnlocked()) {
      performDeleteCurrentWeek();
    } else {
      setPendingAction('delete');
      setShowAuthModal(true);
    }
  };

  const handleAuthSuccess = () => {
    setIsAdminUnlocked(true);
    if (pendingAction === 'upload') {
      setShowUploadModal(true);
    } else if (pendingAction === 'edit') {
      setIsEditMode(true);
      setNotification({
        type: 'success',
        message: 'Admin yetkilendirmesi sağlandı. Düzenleme modu aktif!'
      });
    } else if (pendingAction === 'delete') {
      performDeleteCurrentWeek();
    }
    setPendingAction(null);
  };

  const handleSaveCell = async (newDoctors: string[]) => {
    if (!editingCell) return;
    const { unitId, dateKey, unitName, dayFormatted } = editingCell;

    const updatedRows = (safeSchedule.rows || []).map(row => {
      if (row.unitId === unitId) {
        return {
          ...row,
          assignments: {
            ...row.assignments,
            [dateKey]: [...newDoctors]
          }
        };
      }
      return row;
    });

    const updatedSchedule: WeeklyWorkSchedule = {
      ...safeSchedule,
      rows: updatedRows,
      updatedAt: new Date().toISOString()
    };

    setSchedule(updatedSchedule);
    setSyncState('saving');
    const res = await saveWeeklyScheduleToServer(updatedSchedule);
    setSyncState(res.ok ? 'synced' : 'offline');
    refreshWeekOptions();
    setNotification({
      type: res.ok ? 'success' : 'error',
      message: res.ok
        ? `${unitName} (${dayFormatted}) güncellendi ve kaydedildi.`
        : `${unitName} (${dayFormatted}) yerel olarak güncellendi ancak bulut eşitlemesi başarısız oldu.`
    });
  };

  const handleCellClick = (row: UnitAssignmentRow, day: { dateKey: string; dateFormatted: string; dayName: string }) => {
    if (!isEditMode) return;
    setEditingCell({
      unitId: row.unitId,
      unitName: row.unitName,
      dateKey: day.dateKey,
      dayFormatted: day.dateFormatted,
      dayName: day.dayName,
      doctors: [...(row.assignments[day.dateKey] || [])]
    });
  };

  // Viewing another week is strictly a local view switch (never overwrites Firestore or other visitors' active week!)
  const handleSelectWeek = (weekKey: string) => {
    setActiveWeekKey(weekKey);
    const target = getSavedWeeklySchedule(weekKey);
    setSchedule(target);
    refreshWeekOptions();
  };

  // Memoized immutable deduplication + Turkish-aware search & filtering
  const cleanSearch = toTrUpper(searchDoctor.trim());

  const deduplicatedRows = useMemo(() => {
    return (safeSchedule.rows || []).reduce<UnitAssignmentRow[]>((acc, row) => {
      const existing = acc.find(r => r.unitId === row.unitId || r.unitName === row.unitName);
      if (existing) {
        Object.keys(row.assignments || {}).forEach(dateKey => {
          const docs = row.assignments[dateKey] || [];
          const merged = [...(existing.assignments[dateKey] || [])];
          docs.forEach(d => {
            if (!merged.includes(d)) {
              merged.push(d);
            }
          });
          existing.assignments[dateKey] = merged;
        });
      } else {
        const clonedAssignments: Record<string, string[]> = {};
        Object.keys(row.assignments || {}).forEach(dateKey => {
          clonedAssignments[dateKey] = [...(row.assignments[dateKey] || [])];
        });
        acc.push({ ...row, assignments: clonedAssignments });
      }
      return acc;
    }, []);
  }, [safeSchedule.rows]);

  const filteredRows = useMemo(() => {
    return deduplicatedRows.filter(row => {
      if (categoryFilter !== 'all' && row.category !== categoryFilter) return false;
      if (!cleanSearch) return true;

      return (
        Object.values(row.assignments || {}).some(docs =>
          (docs || []).some(doc => toTrUpper(doc).includes(cleanSearch))
        ) || toTrUpper(row.unitName).includes(cleanSearch)
      );
    });
  }, [deduplicatedRows, categoryFilter, cleanSearch]);

  const searchResultsCount = useMemo(() => {
    if (!cleanSearch) return 0;
    return deduplicatedRows.reduce((acc, row) => {
      return acc + Object.values(row.assignments || {}).reduce((dAcc, docs) => {
        return dAcc + (docs || []).filter(d => toTrUpper(d).includes(cleanSearch)).length;
      }, 0);
    }, 0);
  }, [deduplicatedRows, cleanSearch]);

  return (
    <div className={`w-full rounded-2xl border flex flex-col shadow-sm transition-all overflow-hidden ${
      isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* 1. Header Bar: Title, Actions */}
      <div className={`p-4 sm:p-5 border-b flex flex-wrap items-center justify-between gap-3 ${
        isDark ? 'bg-slate-800/80 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            isDark ? 'bg-teal-500/20 text-teal-400' : 'bg-teal-100 text-teal-800'
          }`}>
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black tracking-tight">
              {safeSchedule.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Ameliyathane salonları, yoğun bakımlar ve poliklinik hekim dağılımı
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Düzenleme Modu Butonu */}
          <button
            type="button"
            onClick={handleToggleEditMode}
            title={isEditMode ? 'Düzenleme modunu kapat' : 'Hekim yerleşimi değiştir (Admin şifresi gerektirir)'}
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
            <span>{isEditMode ? 'Düzenleme Aktif' : 'Mesai Değişimi'}</span>
            {isEditMode ? (
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            ) : isAdminUnlocked ? (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            ) : (
              <Lock className="w-3 h-3 text-slate-400 ml-0.5" />
            )}
          </button>

          {availableWeeks.length > 1 && (
            <button
              type="button"
              onClick={handleRequestDeleteWeek}
              title="Seçili haftayı kalıcı olarak sil (Admin şifresi gerektirir)"
              aria-label="Seçili haftayı sil"
              className="p-1.5 rounded-lg border text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Week Switcher Strip (Son 3 Hafta: Aktif + En Fazla 2 Hafta Öncesi) */}
      <div className={`px-4 sm:px-5 py-2 border-b flex items-center justify-between gap-3 overflow-x-auto ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100/70 border-slate-200'
      }`}>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            Program Haftası:
          </span>
          <div className="flex items-center gap-1.5">
            {availableWeeks.map(opt => {
              const isSelected = opt.key === safeSchedule.weekKey;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelectWeek(opt.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                    isSelected
                      ? 'bg-teal-700 text-white shadow-xs'
                      : isDark
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-teal-200" />}
                  <span>{opt.displayName}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {safeSchedule.pdfUrl && (
            <button
              type="button"
              onClick={() => setShowPdfViewer(true)}
              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resmi PDF'i Görüntüle</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRequestUpload}
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            <span>+ Yeni Hafta Yükle (Excel/PDF)</span>
          </button>
        </div>
      </div>

      {/* 3. Filter & Search Strip */}
      <div className={`px-4 sm:px-5 py-2.5 border-b flex flex-wrap items-center justify-between gap-3 ${
        isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50/80 border-slate-100'
      }`}>
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filtre:
          </span>
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'ameliyathane', label: 'Ameliyathaneler' },
            { id: 'yogun_bakim', label: 'Yoğun Bakım & Post-op' },
            { id: 'poliklinik', label: 'Poliklinikler' },
            { id: 'diger', label: 'Nöbet Ertesi / İzin' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id as any)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Doctor Search */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Hekim ara (örn. imran, berkan)..."
              value={searchDoctor}
              onChange={(e) => setSearchDoctor(e.target.value)}
              className={`w-full pl-8 pr-7 py-1 rounded-lg text-xs border font-semibold outline-none transition-colors ${
                isDark 
                  ? 'bg-slate-800/80 border-slate-700 text-white focus:border-teal-500' 
                  : 'bg-white border-slate-200 text-slate-900 focus:border-teal-600'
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
          {cleanSearch && (
            <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 whitespace-nowrap">
              {searchResultsCount} görev bulundu
            </span>
          )}
          {isTodayInThisWeek && (
            <button
              type="button"
              onClick={() => scrollToToday(true)}
              title="Bugünün sütununa ortala"
              className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border whitespace-nowrap text-teal-700 dark:text-teal-300 bg-teal-500/15 hover:bg-teal-500/25 border-teal-500/35 transition-colors cursor-pointer"
            >
              <Calendar className="w-3 h-3" />
              <span>Bugüne Ortala</span>
            </button>
          )}
          {syncState === 'offline' ? (
            <button
              type="button"
              onClick={async () => {
                setSyncState('saving');
                const res = await saveWeeklyScheduleToServer(safeSchedule, true);
                setSyncState(res.ok ? 'synced' : 'offline');
                refreshWeekOptions();
                setNotification({
                  type: res.ok ? 'success' : 'error',
                  message: res.ok
                    ? `${safeSchedule.title} başarıyla Firestore bulutuna eşitlendi!`
                    : `Bulut eşitlemesi tamamlanamadı.${res.error ? ` (${res.error})` : ''}`
                });
              }}
              title="Bu haftanın programını Firestore bulutuna tekrar göndermek için tıklayın"
              className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border whitespace-nowrap ml-auto sm:ml-0 text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border-rose-500/30 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Yerel Kayıt · Buluta Eşitle</span>
            </button>
          ) : (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border whitespace-nowrap ml-auto sm:ml-0 ${
                syncState === 'saving'
                  ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20'
                  : 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  syncState === 'saving' ? 'bg-amber-500 animate-ping' : 'bg-emerald-500 animate-pulse'
                }`}
              ></span>
              {syncState === 'saving' ? 'Kaydediliyor...' : 'Senkronize'}
            </span>
          )}
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div className={`px-4 py-2 text-xs flex items-center justify-between border-b ${
          notification.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
            : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
        }`}>
          <div className="flex items-center gap-2">
            {notification.type === 'success' ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
            <span>{notification.message}</span>
          </div>
          <button 
            type="button" 
            onClick={() => setNotification(null)}
            aria-label="Bildirimi kapat"
            className="p-1 hover:opacity-70 cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Edit Mode Active Banner */}
      {isEditMode && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 flex items-center justify-between text-xs text-amber-800 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span className="font-bold">Mesai Düzenleme Modu Aktif:</span>
            <span>Değiştirmek istediğiniz hekim hücresine tıklayarak yeni doktoru giriniz.</span>
          </div>
          <button
            type="button"
            onClick={() => setIsEditMode(false)}
            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[11px] font-bold cursor-pointer transition-colors"
          >
            Düzenlemeyi Bitir
          </button>
        </div>
      )}

      {/* 4. High-Density Weekly Grid Table (with sticky first column for mobile) */}
      <div className="p-3 sm:p-5 overflow-y-auto">
        <div 
          ref={tableContainerRef}
          className="border rounded-xl overflow-hidden overflow-x-auto border-slate-300 dark:border-slate-700 text-xs shadow-xs scroll-smooth"
        >
          <table className="w-full text-center border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white font-bold text-[11px] tracking-wider uppercase border-b border-slate-700">
                <th
                  ref={firstColHeaderRef}
                  className="sticky left-0 z-20 py-2.5 px-3 text-left min-w-[168px] sm:w-56 bg-slate-950 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.35)]"
                >
                  GÖREV YERİ / BİRİM
                </th>
                {(safeSchedule.days || []).map((day, idx) => {
                  const isToday = day.dateKey === todayInfo.dateKey;
                  const isTargetCol = isToday || (!isTodayInThisWeek && idx === 0);
                  return (
                    <th 
                      key={day.dateKey}
                      ref={isTargetCol ? todayHeaderRef : undefined}
                      id={isToday ? 'weekly-schedule-today-col' : undefined}
                      className={`py-2 px-3 border-l border-slate-700 min-w-[120px] transition-colors ${
                        isToday ? 'bg-teal-900/90 text-teal-200 ring-2 ring-teal-400/60 shadow-inner' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] opacity-75 font-mono">{day.dateFormatted}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black">{day.dayName}</span>
                          {isToday && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-teal-400 text-slate-950 font-black animate-pulse">
                              Bugün
                            </span>
                          )}
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={(safeSchedule.days || []).length + 1}
                    className="py-8 px-4 text-center text-xs text-slate-500 dark:text-slate-400"
                  >
                    {cleanSearch
                      ? `"${searchDoctor.trim()}" aramasıyla eşleşen hekim veya salon bulunamadı.`
                      : 'Seçilen kategoride kayıtlı birim bulunamadı.'}
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const isSeyPostOp = row.isPostOp === 'seyrantepe';
                  const isSarPostOp = row.isPostOp === 'sariyer';
                  const isPostOpRow = isSeyPostOp || isSarPostOp;

                  const stickyCellBg = isPostOpRow
                    ? isDark ? 'bg-slate-900' : 'bg-teal-50'
                    : isDark ? 'bg-slate-900' : 'bg-white';

                  return (
                    <tr 
                      key={row.unitId}
                      className={`transition-colors text-[11px] ${
                        isPostOpRow
                          ? isDark ? 'bg-teal-950/20' : 'bg-teal-50/60'
                          : isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Görev Yeri / Birim Adı (Mobilde yatay kaydırmada sabit) */}
                      <td className={`sticky left-0 z-10 py-2 px-3 text-left font-bold border-r border-slate-200 dark:border-slate-800 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.08)] ${stickyCellBg}`}>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span>{row.unitName}</span>
                          {isSeyPostOp && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 whitespace-nowrap">
                              Seyrantepe Post-op
                            </span>
                          )}
                          {isSarPostOp && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap">
                              Sarıyer Post-op
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Gün Sütunları */}
                      {(safeSchedule.days || []).map((day) => {
                        const isToday = day.dateKey === todayInfo.dateKey;
                        const docs = (row.assignments && row.assignments[day.dateKey]) || [];
                        const isMatch = Boolean(cleanSearch) && docs.some(d => toTrUpper(d).includes(cleanSearch));

                        if (day.isHoliday) {
                          return (
                            <td 
                              key={day.dateKey}
                              className="py-2 px-2 text-center text-rose-500/70 dark:text-rose-400/70 font-bold bg-rose-500/5 border-l border-slate-200 dark:border-slate-800"
                            >
                              <span className="text-[10px] tracking-widest font-mono uppercase">
                                {day.holidayNote || 'TATİL'}
                              </span>
                            </td>
                          );
                        }

                        const handover = isPostOpRow ? getPreviousDayPostOpDuty(day.dateKey) : null;
                        const handoverDoc = isSeyPostOp ? handover?.seyrantepeDutyDoc : handover?.sariyerDutyDoc;

                        return (
                          <td
                            key={day.dateKey}
                            onClick={() => handleCellClick(row, day)}
                            title={isEditMode ? `Düzenle: ${row.unitName} - ${day.dateFormatted}` : undefined}
                            className={`py-1.5 px-2 text-center transition-all border-l border-slate-200 dark:border-slate-800 ${
                              isToday ? 'bg-teal-500/5 font-semibold' : ''
                            } ${
                              isMatch ? 'ring-2 ring-teal-500 bg-teal-500/20 font-black' : ''
                            } ${
                              isEditMode ? 'cursor-pointer hover:bg-amber-500/15 hover:ring-1 hover:ring-amber-500' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center gap-0.5">
                              <div className="flex flex-wrap items-center justify-center gap-1">
                                {docs.length > 0 ? (
                                  docs.map((doc, i) => {
                                    const isDocMatch = Boolean(cleanSearch) && toTrUpper(doc).includes(cleanSearch);
                                    return (
                                      <span
                                        key={`${doc}-${i}`}
                                        className={`px-1.5 py-0.5 rounded text-[11px] font-bold tracking-tight ${
                                          isDocMatch
                                            ? 'bg-teal-600 text-white shadow-2xs'
                                            : isPostOpRow
                                              ? isSeyPostOp
                                                ? 'text-teal-700 dark:text-teal-300 bg-teal-500/10'
                                                : 'text-amber-700 dark:text-amber-300 bg-amber-500/10'
                                              : 'text-slate-800 dark:text-slate-200'
                                        }`}
                                      >
                                        {doc}
                                      </span>
                                    );
                                  })
                                ) : (
                                  <span className="text-slate-400 dark:text-slate-600 font-normal">-</span>
                                )}
                                {isEditMode && (
                                  <Edit2 className="w-2.5 h-2.5 opacity-50 text-amber-500 ml-1 shrink-0" />
                                )}
                              </div>

                              {/* Dünkü Nöbetçiden Devir Bilgisi */}
                              {handoverDoc && docs.length > 0 && (
                                <span className={`text-[9px] font-medium tracking-tight px-1 py-0.2 rounded whitespace-nowrap ${
                                  isSeyPostOp
                                    ? 'text-teal-700/90 dark:text-teal-300/90 bg-teal-500/15'
                                    : 'text-amber-700/90 dark:text-amber-300/90 bg-amber-500/15'
                                }`}>
                                ({handoverDoc})
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <RosterAdminAuthModal
        isOpen={showAuthModal}
        onClose={() => {
          setShowAuthModal(false);
          setPendingAction(null);
        }}
        onSuccess={handleAuthSuccess}
        isDark={isDark}
        actionTitle="Haftalık Program Yönetici Girişi"
        actionDescription="Haftalık PDF/Excel programı yüklemek, silmek veya hekim mesai dağılımını düzenlemek için lütfen admin şifresini giriniz."
      />

      {editingCell && (
        <WeeklyCellEditModal
          isOpen={true}
          onClose={() => setEditingCell(null)}
          onSave={handleSaveCell}
          isDark={isDark}
          unitName={editingCell.unitName}
          dayFormatted={editingCell.dayFormatted}
          dayName={editingCell.dayName}
          initialDoctors={editingCell.doctors}
        />
      )}

      <WeeklyScheduleUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSaveSchedule={(newSch, result) => {
          setSchedule(newSch);
          refreshWeekOptions();
          setSyncState(result?.ok === false ? 'offline' : 'synced');
          const prunedInfo =
            result?.prunedWeeks && result.prunedWeeks.length > 0
              ? ` (${result.prunedWeeks.length} eski hafta otomatik silindi.)`
              : '';
          setNotification({
            type: result?.ok === false ? 'error' : 'success',
            message:
              result?.ok === false
                ? `Program yerel olarak yüklendi ancak bulut eşitlemesi tamamlanamadı.${prunedInfo}`
                : `Yeni haftalık program başarıyla yüklendi ve senkronize edildi!${prunedInfo}`
          });
        }}
        isDark={isDark}
        currentSchedule={schedule}
      />

      {/* Official PDF Viewer Modal */}
      {showPdfViewer && safeSchedule.pdfUrl && (
        <div 
          className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setShowPdfViewer(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${safeSchedule.title} Resmi PDF Belgesi`}
        >
          <div 
            className={`w-full max-w-4xl h-[85vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`p-4 border-b flex items-center justify-between ${
              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
            }`}>
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-rose-500/15 text-rose-500">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold">{safeSchedule.title} - Resmi PDF Belgesi</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {safeSchedule.pdfFileName || 'Haftalık Mesai Programı'} • {safeSchedule.dateRangeText}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={safeSchedule.pdfUrl}
                  download={safeSchedule.pdfFileName || `${safeSchedule.weekKey}_mesai_programi.pdf`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                    isDark ? 'border-slate-700 hover:bg-slate-700 text-slate-200' : 'border-slate-300 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF İndir</span>
                </a>
                <a
                  href={safeSchedule.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Yeni Sekmede Aç</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(false)}
                  aria-label="Kapat"
                  className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF View */}
            <div className="flex-1 w-full bg-slate-950">
              <iframe
                src={safeSchedule.pdfUrl}
                title={safeSchedule.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
