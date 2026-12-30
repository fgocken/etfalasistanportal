import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search,
  X,
  ListChecks,
  BookOpen,
  Activity,
  Pill,
  CalendarClock,
  Stethoscope,
  Syringe,
  HeartPulse,
  ExternalLink,
  Maximize2,
  Minimize2,
  ArrowUp,
  ArrowDown,
  Minus,
  Shuffle,
  Ban,
  AlertCircle,
  ShieldCheck,
  Dna,
} from 'lucide-react';
import {
  ComorbidityDefinition,
  CockpitTone,
  TargetDirection,
  ChronicMedAction,
  DeferralDecision,
  EvidenceLevel,
} from '../../types/comorbidities';
import {
  extractShortEnglishName,
  extractConciseSummary,
  parseRedFlagItems,
  normalizeShoutingTurkish,
} from '../../utils/comorbidityTextFormat';
import { PortalLink } from '../common/PortalLink';
import { ComorbidityEcgStrip } from './ComorbidityEcgStrip';

export interface ComorbidityDetailViewProps {
  disease: ComorbidityDefinition;
  isDark: boolean;
  onBack: () => void;
  backLabel?: string;
  onSelectDisease?: (id: string) => void;
  adjacentDiseases?: {
    prev?: ComorbidityDefinition;
    next?: ComorbidityDefinition;
    currentIndex?: number;
    totalCount?: number;
    scopeLabel?: string;
  };
}

type DetailViewMode = 'all' | 'drugs' | 'deferral' | 'preop' | 'intraop' | 'crisis' | 'postop';

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightPlainSegment(text: string, query: string, keyPrefix: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const regex = new RegExp(`(${escapeRegExp(q)})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={`${keyPrefix}-m-${idx}`}
        className="px-0.5 rounded bg-amber-300/80 text-slate-950 dark:bg-amber-400/35 dark:text-amber-100"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>
    )
  );
}

function renderInlineCodeSegments(text: string, query: string, keyPrefix: string): React.ReactNode {
  if (!text.includes('`')) {
    return highlightPlainSegment(text, query, keyPrefix);
  }
  const segments = text.split(/`([^`]+)`/g);
  return segments.map((seg, idx) => {
    if (!seg) return null;
    if (idx % 2 === 1) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="font-mono text-[0.9em] px-1 py-0.2 rounded bg-slate-500/12 dark:bg-slate-400/15 font-semibold"
        >
          {highlightPlainSegment(seg, query, `${keyPrefix}-ci-${idx}`)}
        </code>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-p-${idx}`}>
        {highlightPlainSegment(seg.replace(/`/g, ''), query, `${keyPrefix}-pi-${idx}`)}
      </React.Fragment>
    );
  });
}

function renderHighlightedText(text: string, query: string): React.ReactNode {
  if (!text) return text;
  if (!text.includes('**')) {
    return renderInlineCodeSegments(text, query, 'r');
  }
  const segments = text.split(/\*\*([\s\S]+?)\*\*/g);
  return segments.map((seg, idx) => {
    if (!seg) return null;
    if (idx % 2 === 1) {
      return (
        <strong key={`b-${idx}`} className="font-semibold text-slate-950 dark:text-slate-50">
          {renderInlineCodeSegments(seg, query, `bi-${idx}`)}
        </strong>
      );
    }
    return (
      <React.Fragment key={`n-${idx}`}>
        {renderInlineCodeSegments(seg.replace(/\*\*/g, ''), query, `ni-${idx}`)}
      </React.Fragment>
    );
  });
}

function renderClinicalLine(text: string, query: string, isDark: boolean): React.ReactNode {
  const colonIdx = text.indexOf(': ');
  if (colonIdx > 1 && colonIdx <= 60) {
    const prefix = text.slice(0, colonIdx);
    const rest = text.slice(colonIdx + 2);
    const hasExplicitBoldInPrefix = prefix.includes('**');
    const isUrlOrRatio = /https?$/i.test(prefix) || (/\d$/.test(prefix) && /^\d/.test(rest));
    if (!isUrlOrRatio && !hasExplicitBoldInPrefix) {
      return (
        <>
          <strong className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {renderHighlightedText(prefix, query)}:
          </strong>{' '}
          <span>{renderHighlightedText(rest, query)}</span>
        </>
      );
    }
  }
  return renderHighlightedText(text, query);
}

function getToneCardClasses(tone: CockpitTone, isDark: boolean) {
  const map: Record<CockpitTone, { card: string; value: string; badge: string }> = {
    teal: {
      card: isDark ? 'bg-teal-950/25 border-teal-500/30' : 'bg-teal-50/70 border-teal-200',
      value: isDark ? 'text-teal-200' : 'text-teal-900',
      badge: isDark ? 'bg-teal-500/15 text-teal-300 border-teal-500/30' : 'bg-teal-50 text-teal-800 border-teal-200',
    },
    sky: {
      card: isDark ? 'bg-sky-950/25 border-sky-500/30' : 'bg-sky-50/70 border-sky-200',
      value: isDark ? 'text-sky-200' : 'text-sky-900',
      badge: isDark ? 'bg-sky-500/15 text-sky-300 border-sky-500/30' : 'bg-sky-50 text-sky-800 border-sky-200',
    },
    amber: {
      card: isDark ? 'bg-amber-950/25 border-amber-500/30' : 'bg-amber-50/80 border-amber-200',
      value: isDark ? 'text-amber-200' : 'text-amber-900',
      badge: isDark ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-amber-50 text-amber-800 border-amber-200',
    },
    rose: {
      card: isDark ? 'bg-rose-950/25 border-rose-500/30' : 'bg-rose-50/80 border-rose-200',
      value: isDark ? 'text-rose-200' : 'text-rose-900',
      badge: isDark ? 'bg-rose-500/15 text-rose-300 border-rose-500/30' : 'bg-rose-50 text-rose-800 border-rose-200',
    },
    indigo: {
      card: isDark ? 'bg-indigo-950/25 border-indigo-500/30' : 'bg-indigo-50/70 border-indigo-200',
      value: isDark ? 'text-indigo-200' : 'text-indigo-900',
      badge: isDark ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
    emerald: {
      card: isDark ? 'bg-emerald-950/25 border-emerald-500/30' : 'bg-emerald-50/70 border-emerald-200',
      value: isDark ? 'text-emerald-200' : 'text-emerald-900',
      badge: isDark ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
  };
  return map[tone];
}

function getEvidenceBadgeClasses(level: EvidenceLevel, isDark: boolean) {
  if (level === 'guideline_rct') {
    return isDark
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200';
  }
  if (level === 'textbook_guideline') {
    return isDark
      ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
      : 'bg-sky-50 text-sky-800 border-sky-200';
  }
  return isDark
    ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
    : 'bg-violet-50 text-violet-800 border-violet-200';
}

function getDirectionBadge(dir: TargetDirection, isDark: boolean) {
  switch (dir) {
    case 'up':
      return {
        icon: ArrowUp,
        label: 'Yüksek / Koru',
        cls: isDark ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    case 'down':
      return {
        icon: ArrowDown,
        label: 'Düşük Tut',
        cls: isDark ? 'bg-sky-500/15 text-sky-300 border-sky-500/30' : 'bg-sky-50 text-sky-800 border-sky-200',
      };
    case 'avoid_swing':
      return {
        icon: Shuffle,
        label: 'Dalgalanmayı Önle',
        cls: isDark ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-amber-50 text-amber-800 border-amber-200',
      };
    default:
      return {
        icon: Minus,
        label: 'Stabil Tut',
        cls: isDark ? 'bg-teal-500/15 text-teal-300 border-teal-500/30' : 'bg-teal-50 text-teal-800 border-teal-200',
      };
  }
}

function getChronicActionBadge(action: ChronicMedAction, isDark: boolean) {
  switch (action) {
    case 'continue':
      return isDark
        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        : 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'hold':
      return isDark
        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
        : 'bg-rose-50 text-rose-800 border-rose-200';
    case 'stress_dose':
      return isDark
        ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
        : 'bg-violet-50 text-violet-800 border-violet-200';
    default:
      return isDark
        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        : 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

function getDeferralBadge(decision: DeferralDecision, isDark: boolean) {
  switch (decision) {
    case 'proceed':
      return isDark
        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
        : 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'defer':
      return isDark
        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
        : 'bg-rose-50 text-rose-800 border-rose-200';
    default:
      return isDark
        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
        : 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

const SWIPE_EDGE_GUARD_PX = 28;
const SWIPE_LOCK_PX = 14;
const SWIPE_TRIGGER_PX = 72;
const SWIPE_AXIS_RATIO = 1.8;

function isSwipeBlockedTarget(target: EventTarget | null): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body) {
    const tag = node.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      tag === 'TABLE' ||
      node.isContentEditable ||
      node.dataset.swipeIgnore === 'true'
    ) {
      return true;
    }
    if (typeof window !== 'undefined') {
      const overflowX = window.getComputedStyle(node).overflowX;
      if ((overflowX === 'auto' || overflowX === 'scroll') && node.scrollWidth > node.clientWidth + 2) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export const ComorbidityDetailView: React.FC<ComorbidityDetailViewProps> = ({
  disease,
  isDark,
  onBack,
  backLabel = 'Hastalık Listesine Dön',
  onSelectDisease,
  adjacentDiseases,
}) => {
  const [viewMode, setViewMode] = useState<DetailViewMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [swipePreview, setSwipePreview] = useState<{
    direction: 'prev' | 'next';
    progress: number;
    ready: boolean;
  } | null>(null);
  const swipeRef = useRef<{
    startX: number;
    startY: number;
    lockedAxis: 'none' | 'x' | 'y';
    blocked: boolean;
  }>({
    startX: 0,
    startY: 0,
    lockedAxis: 'none',
    blocked: true,
  });

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    patho: true,
    rules: true,
    drugs: true,
    deferral: true,
    preop: true,
    intraop: true,
    special: true,
    crisis: true,
    postop: true,
    refs: false,
  });

  useEffect(() => {
    setViewMode('all');
    setSearchQuery('');
    setCheckedItems({});
    setChecklistOpen(false);
    setSwipePreview(null);
    swipeRef.current.blocked = true;
    setOpenSections({
      patho: true,
      rules: true,
      drugs: true,
      deferral: true,
      preop: true,
      intraop: true,
      special: true,
      crisis: true,
      postop: true,
      refs: false,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [disease.id]);

  // Klavye Sol / Sağ ok tuşlarıyla önceki / sonraki komorbiditeye geçiş
  useEffect(() => {
    if (!onSelectDisease || (!adjacentDiseases?.prev && !adjacentDiseases?.next)) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && adjacentDiseases.prev) {
        e.preventDefault();
        onSelectDisease(adjacentDiseases.prev.id);
      } else if (e.key === 'ArrowRight' && adjacentDiseases.next) {
        e.preventDefault();
        onSelectDisease(adjacentDiseases.next.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectDisease, adjacentDiseases]);

  // Mobilde yatay swipe ile önceki / sonraki komorbiditeye geçiş
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!onSelectDisease || (!adjacentDiseases?.prev && !adjacentDiseases?.next) || e.touches.length !== 1) {
        swipeRef.current.blocked = true;
        return;
      }
      const touch = e.touches[0];
      const viewportW = typeof window !== 'undefined' ? window.innerWidth : 0;
      const nearEdge =
        touch.clientX < SWIPE_EDGE_GUARD_PX ||
        (viewportW > 0 && touch.clientX > viewportW - SWIPE_EDGE_GUARD_PX);

      if (nearEdge || isSwipeBlockedTarget(e.target)) {
        swipeRef.current.blocked = true;
        return;
      }

      swipeRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        lockedAxis: 'none',
        blocked: false,
      };
    },
    [onSelectDisease, adjacentDiseases]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const state = swipeRef.current;
      if (state.blocked || e.touches.length !== 1) {
        return;
      }
      const touch = e.touches[0];
      const dx = touch.clientX - state.startX;
      const dy = touch.clientY - state.startY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (state.lockedAxis === 'none') {
        if (absDx < SWIPE_LOCK_PX && absDy < SWIPE_LOCK_PX) return;
        if (absDx >= absDy * SWIPE_AXIS_RATIO) {
          state.lockedAxis = 'x';
        } else {
          state.lockedAxis = 'y';
          state.blocked = true;
          setSwipePreview(null);
          return;
        }
      }

      if (state.lockedAxis === 'x') {
        if (absDy > absDx / 1.4) {
          state.blocked = true;
          setSwipePreview(null);
          return;
        }
        const direction: 'prev' | 'next' = dx > 0 ? 'prev' : 'next';
        const hasTarget = direction === 'prev' ? Boolean(adjacentDiseases?.prev) : Boolean(adjacentDiseases?.next);
        if (!hasTarget) {
          setSwipePreview(null);
          return;
        }
        const progress = Math.min(1, absDx / SWIPE_TRIGGER_PX);
        setSwipePreview({
          direction,
          progress,
          ready: absDx >= SWIPE_TRIGGER_PX,
        });
      }
    },
    [adjacentDiseases]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const state = swipeRef.current;
      if (!state.blocked && state.lockedAxis === 'x' && onSelectDisease && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        const dx = touch.clientX - state.startX;
        const dy = touch.clientY - state.startY;
        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);
        if (absDx >= SWIPE_TRIGGER_PX && absDx >= absDy * SWIPE_AXIS_RATIO) {
          if (dx > 0 && adjacentDiseases?.prev) {
            onSelectDisease(adjacentDiseases.prev.id);
          } else if (dx < 0 && adjacentDiseases?.next) {
            onSelectDisease(adjacentDiseases.next.id);
          }
        }
      }
      swipeRef.current.blocked = true;
      swipeRef.current.lockedAxis = 'none';
      setSwipePreview(null);
    },
    [onSelectDisease, adjacentDiseases]
  );

  const handleTouchCancel = useCallback(() => {
    swipeRef.current.blocked = true;
    swipeRef.current.lockedAxis = 'none';
    setSwipePreview(null);
  }, []);

  // Var olan modülleri dinamik algıla (sıfır dolgu prensibi)
  const hasPatho = Boolean(
    (disease.pathophysiologyPoints && disease.pathophysiologyPoints.length > 0) ||
      disease.severityClassification
  );
  const hasDrugs = Boolean(
    disease.drugSafety &&
      ((disease.drugSafety.avoid && disease.drugSafety.avoid.length > 0) ||
        (disease.drugSafety.caution && disease.drugSafety.caution.length > 0) ||
        (disease.drugSafety.preferred && disease.drugSafety.preferred.length > 0) ||
        (disease.drugSafety.chronicMeds && disease.drugSafety.chronicMeds.length > 0))
  );
  const hasDeferral = Boolean(disease.deferralCriteria && disease.deferralCriteria.length > 0);
  const hasPreop = Boolean(
    disease.perioperative.preoperative &&
      ((disease.perioperative.preoperative.historyAndPhysical?.length || 0) > 0 ||
        (disease.perioperative.preoperative.diagnosticsAndLabs?.length || 0) > 0 ||
        (disease.perioperative.preoperative.optimizationAndConsults?.length || 0) > 0)
  );
  const hasIntraop = Boolean(
    disease.perioperative.intraoperative &&
      ((disease.perioperative.intraoperative.anesthesiaTechnique?.length || 0) > 0 ||
        (disease.perioperative.intraoperative.monitoringAndAccess?.length || 0) > 0 ||
        (disease.perioperative.intraoperative.airwayManagement?.length || 0) > 0 ||
        (disease.perioperative.intraoperative.inductionAndMaintenance?.length || 0) > 0 ||
        (disease.perioperative.intraoperative.ventilationFluidPosition?.length || 0) > 0 ||
        (disease.perioperative.intraoperative.emergenceAndExtubation?.length || 0) > 0)
  );
  const hasSpecial = Boolean(disease.specialFocusBlocks && disease.specialFocusBlocks.length > 0);
  const hasCrisis = Boolean(disease.crisisProtocol);
  const hasPostop = Boolean(
    disease.perioperative.postoperative &&
      ((disease.perioperative.postoperative.monitoringAndDisposition?.length || 0) > 0 ||
        (disease.perioperative.postoperative.analgesiaStrategy?.length || 0) > 0 ||
        (disease.perioperative.postoperative.delayedComplicationsAndResumeMeds?.length || 0) > 0)
  );

  // Dinamik bölüm numaralandırma (boş bölüm yoksa numara atlamaz)
  const sectionNumbers = useMemo(() => {
    let n = 0;
    const nums: Record<string, number> = {};
    if (hasPatho) nums.patho = ++n;
    nums.rules = ++n;
    if (hasDrugs) nums.drugs = ++n;
    if (hasDeferral) nums.deferral = ++n;
    if (hasPreop) nums.preop = ++n;
    if (hasIntraop) nums.intraop = ++n;
    if (hasSpecial) nums.special = ++n;
    if (hasCrisis) nums.crisis = ++n;
    if (hasPostop) nums.postop = ++n;
    nums.refs = ++n;
    return nums;
  }, [hasPatho, hasDrugs, hasDeferral, hasPreop, hasIntraop, hasSpecial, hasCrisis, hasPostop]);

  // Dinamik görünüm modu sekmeleri (yalnızca bu hastalıkta veri olan modlar gösterilir)
  const availableViewModes = useMemo(() => {
    const modes: { id: DetailViewMode; label: string }[] = [{ id: 'all', label: 'Tümü' }];
    if (hasDrugs) modes.push({ id: 'drugs', label: 'İlaç Güvenliği' });
    if (hasDeferral) modes.push({ id: 'deferral', label: 'Erteleme' });
    if (hasPreop) modes.push({ id: 'preop', label: 'Pre-op' });
    if (hasIntraop) modes.push({ id: 'intraop', label: 'İntra-op' });
    if (hasCrisis) modes.push({ id: 'crisis', label: 'Kriz' });
    if (hasPostop) modes.push({ id: 'postop', label: 'Post-op' });
    return modes;
  }, [hasDrugs, hasDeferral, hasPreop, hasIntraop, hasCrisis, hasPostop]);

  const isSectionOpen = (key: string) => {
    if (searchQuery.trim().length > 0) return true;
    return Boolean(openSections[key]);
  };

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allExpanded = useMemo(() => {
    return Object.keys(sectionNumbers).every((k) => openSections[k]);
  }, [openSections, sectionNumbers]);

  const toggleAllSections = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    Object.keys(sectionNumbers).forEach((k) => {
      updated[k] = nextState;
    });
    setOpenSections(updated);
  };

  const showSection = (key: string) => {
    if (viewMode === 'all') return true;
    if (viewMode === 'drugs') return key === 'drugs';
    if (viewMode === 'deferral') return key === 'deferral' || key === 'preop';
    if (viewMode === 'preop') return key === 'preop' || key === 'deferral' || key === 'drugs';
    if (viewMode === 'intraop') return key === 'intraop' || key === 'rules' || key === 'special';
    if (viewMode === 'crisis') return key === 'crisis';
    if (viewMode === 'postop') return key === 'postop';
    return true;
  };

  const checklistCompletedCount = useMemo(() => {
    if (!disease.quickChecklist) return 0;
    return disease.quickChecklist.filter((_, idx) => checkedItems[idx]).length;
  }, [disease.quickChecklist, checkedItems]);

  const cardBase = isDark
    ? 'bg-slate-900/90 border-slate-800'
    : 'bg-white border-slate-200/90 shadow-xs';

  const subCardBase = isDark
    ? 'bg-slate-950/60 border-slate-800/90'
    : 'bg-slate-50/80 border-slate-200/80';

  const cockpitColsClass =
    disease.cockpitHighlights.length <= 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : disease.cockpitHighlights.length === 3
        ? 'grid-cols-1 sm:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  const renderSectionHeader = (
    key: string,
    title: string,
    Icon: React.ComponentType<{ className?: string }>,
    accentClass: string,
    badge?: string
  ) => {
    const open = isSectionOpen(key);
    return (
      <button
        type="button"
        onClick={() => toggleSection(key)}
        className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left transition-colors cursor-pointer ${
          isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50/90'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold border ${accentClass}`}
          >
            {sectionNumbers[key]}
          </span>
          <Icon className={`w-4 h-4 shrink-0 ${isDark ? 'text-slate-300' : 'text-slate-600'}`} />
          <h3 className={`font-bold text-sm sm:text-base truncate ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {title}
          </h3>
          {badge && (
            <span
              className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              {badge}
            </span>
          )}
        </div>
        {open ? (
          <ChevronUp className={`w-4 h-4 shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
        ) : (
          <ChevronDown className={`w-4 h-4 shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
        )}
      </button>
    );
  };

  const swipeTargetDisease =
    swipePreview?.direction === 'prev'
      ? adjacentDiseases?.prev
      : swipePreview?.direction === 'next'
        ? adjacentDiseases?.next
        : undefined;

  return (
    <div
      className="space-y-4"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      {/* Mobil Canlı Swipe Göstergesi (Eşik geçilince bırakıldığında geçiş yapar) */}
      {swipePreview && swipeTargetDisease && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-40 flex items-center gap-1.5 px-3 py-2 rounded-2xl border shadow-xl backdrop-blur-md transition-colors text-xs font-semibold ${
            swipePreview.direction === 'prev' ? 'left-3' : 'right-3'
          } ${
            swipePreview.ready
              ? 'bg-indigo-600/95 border-indigo-400 text-white'
              : isDark
                ? 'bg-slate-900/90 border-slate-700 text-slate-200'
                : 'bg-white/95 border-slate-300 text-slate-800'
          }`}
          style={{
            opacity: 0.35 + swipePreview.progress * 0.65,
            transform: `translateY(-50%) scale(${0.92 + swipePreview.progress * 0.08})`,
          }}
        >
          {swipePreview.direction === 'prev' && <ChevronLeft className="w-4 h-4 shrink-0" />}
          <span className="max-w-[150px] truncate">
            {swipeTargetDisease.shortCode || swipeTargetDisease.name}
          </span>
          {swipePreview.direction === 'next' && <ChevronRight className="w-4 h-4 shrink-0" />}
        </div>
      )}

      {/* Masaüstü Sol / Sağ Kenar Yüzen Önceki & Sonraki Ok Butonları (xl+ boş kenar marjında) */}
      {onSelectDisease && adjacentDiseases?.prev && (
        <div className="hidden xl:flex fixed left-3 2xl:left-6 top-1/2 -translate-y-1/2 z-30 group">
          <button
            type="button"
            onClick={() => onSelectDisease(adjacentDiseases.prev!.id)}
            aria-label={`Önceki komorbidite: ${adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name}`}
            title={`Önceki (←): ${adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name}`}
            className={`flex items-center justify-center w-11 h-11 rounded-full border shadow-lg backdrop-blur-md transition-all cursor-pointer opacity-75 hover:opacity-100 hover:scale-105 ${
              isDark
                ? 'bg-slate-900/85 border-slate-700/80 text-slate-200 hover:border-indigo-400 hover:text-white'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-700'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div
            className={`pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl border shadow-lg whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs ${
              isDark
                ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                : 'bg-white/95 border-slate-200 text-slate-900'
            }`}
          >
            <div className={`text-[10px] font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Önceki (←)
            </div>
            <div className="font-bold max-w-[220px] truncate">
              {adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name}
            </div>
          </div>
        </div>
      )}

      {onSelectDisease && adjacentDiseases?.next && (
        <div className="hidden xl:flex fixed right-3 2xl:right-6 top-1/2 -translate-y-1/2 z-30 group">
          <div
            className={`pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl border shadow-lg whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-xs text-right ${
              isDark
                ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                : 'bg-white/95 border-slate-200 text-slate-900'
            }`}
          >
            <div className={`text-[10px] font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Sonraki (→)
            </div>
            <div className="font-bold max-w-[220px] truncate">
              {adjacentDiseases.next.shortCode || adjacentDiseases.next.name}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectDisease(adjacentDiseases.next!.id)}
            aria-label={`Sonraki komorbidite: ${adjacentDiseases.next.shortCode || adjacentDiseases.next.name}`}
            title={`Sonraki (→): ${adjacentDiseases.next.shortCode || adjacentDiseases.next.name}`}
            className={`flex items-center justify-center w-11 h-11 rounded-full border shadow-lg backdrop-blur-md transition-all cursor-pointer opacity-75 hover:opacity-100 hover:scale-105 ${
              isDark
                ? 'bg-slate-900/85 border-slate-700/80 text-slate-200 hover:border-indigo-400 hover:text-white'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-700'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Üst Navigasyon Şeridi */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
            isDark
              ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        {onSelectDisease && adjacentDiseases && (adjacentDiseases.prev || adjacentDiseases.next) && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!adjacentDiseases.prev}
              onClick={() => adjacentDiseases.prev && onSelectDisease(adjacentDiseases.prev.id)}
              title={
                adjacentDiseases.prev
                  ? `Önceki (←): ${adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name}`
                  : 'İlk komorbidite'
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                adjacentDiseases.prev
                  ? isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500/60 hover:text-white cursor-pointer'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 cursor-pointer'
                  : isDark
                    ? 'bg-slate-900/40 border-slate-800/60 text-slate-600 cursor-not-allowed'
                    : 'bg-slate-50 border-slate-200/70 text-slate-400 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline max-w-[130px] truncate">
                {adjacentDiseases.prev ? adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name : 'Önceki'}
              </span>
            </button>

            {adjacentDiseases.currentIndex && adjacentDiseases.totalCount && (
              <span
                className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold tabular-nums border ${
                  isDark
                    ? 'bg-slate-900/80 border-slate-800 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
                title={adjacentDiseases.scopeLabel ? `Liste: ${adjacentDiseases.scopeLabel}` : undefined}
              >
                {adjacentDiseases.currentIndex} / {adjacentDiseases.totalCount}
              </span>
            )}

            <button
              type="button"
              disabled={!adjacentDiseases.next}
              onClick={() => adjacentDiseases.next && onSelectDisease(adjacentDiseases.next.id)}
              title={
                adjacentDiseases.next
                  ? `Sonraki (→): ${adjacentDiseases.next.shortCode || adjacentDiseases.next.name}`
                  : 'Son komorbidite'
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                adjacentDiseases.next
                  ? isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-500/60 hover:text-white cursor-pointer'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 cursor-pointer'
                  : isDark
                    ? 'bg-slate-900/40 border-slate-800/60 text-slate-600 cursor-not-allowed'
                    : 'bg-slate-50 border-slate-200/70 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span className="hidden sm:inline max-w-[130px] truncate">
                {adjacentDiseases.next ? adjacentDiseases.next.shortCode || adjacentDiseases.next.name : 'Sonraki'}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </div>

      {/* Hastalık Başlık & Kokpit Kartı */}
      <div className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${cardBase}`}>
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                isDark
                  ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-200'
              }`}
            >
              <HeartPulse className="w-3 h-3" />
              <span>{disease.categoryName}</span>
            </span>

            {disease.isOrphan && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  isDark
                    ? 'bg-violet-500/20 text-violet-200 border-violet-500/40'
                    : 'bg-violet-100 text-violet-800 border-violet-300'
                }`}
              >
                <Dna className="w-3 h-3" />
                <span>Öksüz Anestezi{disease.orphaCode ? ` · ${disease.orphaCode}` : ''}</span>
              </span>
            )}

            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getEvidenceBadgeClasses(
                disease.evidenceLevel,
                isDark
              )}`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>{disease.evidenceLabel}</span>
            </span>
          </div>

          <div>
            <h1 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
              {renderHighlightedText(disease.name, searchQuery)}
            </h1>
            {disease.englishName && (
              <p className={`text-xs sm:text-sm font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {extractShortEnglishName(disease.englishName)}
              </p>
            )}
          </div>

          {(() => {
            const { lead } = extractConciseSummary(disease.summary);
            const paragraphs = lead
              .split(/\n+/)
              .map((p) => p.trim())
              .filter(Boolean);
            return (
              <div className={`space-y-1.5 text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{renderHighlightedText(para, searchQuery)}</p>
                ))}
              </div>
            );
          })()}
        </div>

        {/* Opsiyonel Kırmızı Bayrak Şeridi (Satır Başılı & Okunaklı Numaralı Liste) */}
        {disease.redFlagBanner && (() => {
          const formattedTitle = normalizeShoutingTurkish(disease.redFlagBanner.title);
          const redFlagItems = parseRedFlagItems(disease.redFlagBanner.message).map((item) =>
            normalizeShoutingTurkish(item)
          );
          return (
            <div
              className={`rounded-xl border p-3.5 sm:p-4 space-y-2.5 ${
                isDark
                  ? 'bg-rose-950/35 border-rose-500/40 text-rose-100'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-rose-400' : 'text-rose-600'}`} />
                <div className={`font-bold text-xs sm:text-sm leading-snug ${isDark ? 'text-rose-200' : 'text-rose-800'}`}>
                  {renderHighlightedText(formattedTitle, searchQuery)}
                </div>
              </div>

              {redFlagItems.length > 1 ? (
                <ol
                  className={`space-y-2 pt-2 border-t text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'border-rose-500/25' : 'border-rose-200/90'
                  }`}
                >
                  {redFlagItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-md text-[11px] font-extrabold shrink-0 mt-0.5 inline-flex items-center justify-center border ${
                          isDark
                            ? 'bg-rose-500/20 border-rose-400/35 text-rose-200'
                            : 'bg-rose-100 border-rose-300 text-rose-800'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="flex-1">{renderClinicalLine(item, searchQuery, isDark)}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                redFlagItems[0] && (
                  <p
                    className={`pt-2 border-t text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'border-rose-500/25' : 'border-rose-200/90'
                    }`}
                  >
                    {renderClinicalLine(redFlagItems[0], searchQuery, isDark)}
                  </p>
                )
              )}
            </div>
          );
        })()}

        {/* Opsiyonel Kalibreli EKG Ritim Şeridi (Aritmi & İletim Bozuklukları) */}
        {(disease.ecgStrips?.length || disease.ecgStrip) && (
          <div data-swipe-ignore="true">
            <ComorbidityEcgStrip
              strips={disease.ecgStrips && disease.ecgStrips.length > 0 ? disease.ecgStrips : [disease.ecgStrip!]}
              isDark={isDark}
            />
          </div>
        )}

        {/* Dinamik Nöbet Kokpiti */}
        <div className={`grid gap-2.5 ${cockpitColsClass}`}>
          {disease.cockpitHighlights.map((item, idx) => {
            const styles = getToneCardClasses(item.tone, isDark);
            return (
              <div key={idx} className={`rounded-xl border p-3 space-y-1 ${styles.card}`}>
                <div className={`text-[11px] font-semibold uppercase tracking-wide ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {item.label}
                </div>
                <div className={`text-sm font-extrabold leading-snug ${styles.value}`}>
                  {renderHighlightedText(item.value, searchQuery)}
                </div>
                {item.detail && (
                  <p className={`text-[11px] leading-snug ${isDark ? 'text-slate-300/90' : 'text-slate-600'}`}>
                    {renderHighlightedText(item.detail, searchQuery)}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Bağlamsal PortalLink Şeridi */}
        {disease.contextualLinks && disease.contextualLinks.length > 0 && (
          <div className={`pt-3 border-t flex flex-wrap items-center gap-1.5 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
            <span className={`text-[11px] font-semibold mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              İlgili Portal Araçları:
            </span>
            {disease.contextualLinks.map((link, idx) => (
              <PortalLink
                key={idx}
                href={link.href}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                  isDark
                    ? 'bg-slate-950/70 border-slate-700/80 text-sky-300 hover:border-sky-500/60 hover:bg-sky-950/30'
                    : 'bg-slate-50 border-slate-200 text-sky-700 hover:border-sky-300 hover:bg-sky-50'
                }`}
              >
                {link.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      isDark ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
                <span>{link.label}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </PortalLink>
            ))}
          </div>
        )}
      </div>

      {/* Dinamik Filtre, İç Arama ve Hızlı Araç Çubuğu */}
      <div className={`rounded-2xl border p-3 sm:p-3.5 space-y-3 ${cardBase}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          {/* Dinamik Görünüm Filtreleri */}
          <div className="flex flex-wrap items-center gap-1.5">
            {availableViewModes.map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-indigo-600 border-indigo-600 text-white'
                      : isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {/* Sağ Araçlar: Arama, Tümünü Aç/Kapat, Özet Kopyala */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-initial sm:w-52">
              <Search className={`w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Bu hastalıkta ara..."
                className={`w-full pl-8 pr-7 py-1.5 rounded-xl border text-xs outline-none transition-colors ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-indigo-400'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Aramayı temizle"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleAllSections}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {allExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{allExpanded ? 'Daralt' : 'Tümünü Aç'}</span>
            </button>
          </div>
        </div>

        {/* Opsiyonel İnteraktif Hızlı Checklist */}
        {disease.quickChecklist && disease.quickChecklist.length > 0 && (
          <div className={`pt-2.5 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
            <button
              type="button"
              onClick={() => setChecklistOpen((v) => !v)}
              className={`w-full flex items-center justify-between text-xs font-semibold cursor-pointer ${
                isDark ? 'text-teal-300 hover:text-teal-200' : 'text-teal-700 hover:text-teal-800'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <ListChecks className="w-4 h-4" />
                <span>Yatak Başı Hızlı Hazırlık Kontrol Listesi ({checklistCompletedCount}/{disease.quickChecklist.length})</span>
              </span>
              {checklistOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {checklistOpen && (
              <div className="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-2">
                {disease.quickChecklist.map((item, idx) => {
                  const checked = Boolean(checkedItems[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                        checked
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200 line-through opacity-80'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900 line-through opacity-80'
                          : isDark
                            ? 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-700'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="mt-0.5 accent-teal-600 rounded"
                      />
                      <span className="leading-snug">{renderHighlightedText(item, searchQuery)}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* BÖLÜM: Patofizyoloji & Şiddet Evrelemesi (Opsiyonel, Varsayılan Açık) */}
      {hasPatho && showSection('patho') && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'patho',
            'Anestezik Patofizyoloji & Şiddet Evrelemesi',
            BookOpen,
            isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-700',
            'Fizyoloji'
          )}
          {isSectionOpen('patho') && (
            <div className={`px-4 sm:px-5 pb-5 pt-2 border-t space-y-4 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {disease.pathophysiologyPoints && disease.pathophysiologyPoints.length > 0 && (
                <ul className="space-y-2 text-xs sm:text-sm leading-relaxed">
                  {disease.pathophysiologyPoints.map((pt, idx) => (
                    <li key={idx} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span>{renderClinicalLine(pt, searchQuery, isDark)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {disease.severityClassification && (
                <div className={`rounded-xl border overflow-hidden ${subCardBase}`}>
                  <div
                    className={`px-3.5 py-2 text-xs font-bold border-b ${
                      isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-100/80 border-slate-200 text-slate-800'
                    }`}
                  >
                    {disease.severityClassification.title}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className={isDark ? 'border-b border-slate-800 text-slate-400' : 'border-b border-slate-200 text-slate-500'}>
                          <th className="py-2 px-3 font-semibold">Evre / Sınıf</th>
                          <th className="py-2 px-3 font-semibold">Kriter</th>
                          <th className="py-2 px-3 font-semibold">Anestezi Yaklaşımı</th>
                        </tr>
                      </thead>
                      <tbody className={isDark ? 'divide-y divide-slate-800/70' : 'divide-y divide-slate-200/70'}>
                        {disease.severityClassification.rows.map((row, idx) => (
                          <tr key={idx}>
                            <td className={`py-2.5 px-3 font-bold whitespace-nowrap ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                              {renderHighlightedText(row.stage, searchQuery)}
                            </td>
                            <td className={`py-2.5 px-3 font-mono ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                              {renderHighlightedText(row.criteria, searchQuery)}
                            </td>
                            <td className={`py-2.5 px-3 leading-snug ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {renderHighlightedText(row.anestheticImplication, searchQuery)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Anestezinin Vazgeçilmez Kuralları & Hemodinamik Hedefler */}
      {showSection('rules') && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'rules',
            disease.hemodynamicTargets && disease.hemodynamicTargets.length > 0
              ? 'Anestezinin Altın Kuralları & Hemodinamik Hedefler'
              : 'Anestezinin Vazgeçilmez Altın Kuralları',
            Activity,
            isDark ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-indigo-50 border-indigo-200 text-indigo-700',
            `${disease.keyRules.length} Kural`
          )}
          {isSectionOpen('rules') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-5 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {/* Opsiyonel Hemodinamik Hedef Bandı */}
              {disease.hemodynamicTargets && disease.hemodynamicTargets.length > 0 && (
                <div className="space-y-2">
                  <div className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-sky-400' : 'text-sky-700'}`}>
                    Hemodinamik / Fizyolojik Hedef Matrisi
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {disease.hemodynamicTargets.map((t, idx) => {
                      const dir = getDirectionBadge(t.direction, isDark);
                      const DirIcon = dir.icon;
                      return (
                        <div key={idx} className={`rounded-xl border p-3.5 space-y-1.5 ${subCardBase}`}>
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-xs font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                              {t.parameter}
                            </span>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${dir.cls}`}>
                              <DirIcon className="w-3 h-3" />
                              <span>{dir.label}</span>
                            </span>
                          </div>
                          <div className={`text-xs sm:text-sm font-extrabold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                            {renderHighlightedText(t.target, searchQuery)}
                          </div>
                          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                            {renderHighlightedText(t.rationale, searchQuery)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Numaralı Kurallar */}
              <div className="space-y-2.5">
                {disease.keyRules.map((rule) => (
                  <div key={rule.number} className={`rounded-xl border p-3.5 flex items-start gap-3 ${subCardBase}`}>
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                        isDark ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {rule.number}
                    </span>
                    <div className="space-y-1">
                      <h4 className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                        {renderHighlightedText(rule.title, searchQuery)}
                      </h4>
                      <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {renderHighlightedText(rule.content, searchQuery)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Trafik Işığı İlaç Güvenliği Matrisi & Kronik İlaç Yönetimi */}
      {hasDrugs && showSection('drugs') && disease.drugSafety && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'drugs',
            'İlaç Güvenliği Matrisi & Kronik İlaç Yönetimi',
            Pill,
            isDark ? 'bg-teal-500/20 border-teal-500/40 text-teal-300' : 'bg-teal-50 border-teal-200 text-teal-700',
            'Trafik Işığı'
          )}
          {isSectionOpen('drugs') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-4 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {/* Kronik İlaçların Ameliyat Sabahı Yönetimi */}
              {disease.drugSafety.chronicMeds && disease.drugSafety.chronicMeds.length > 0 && (
                <div className={`rounded-xl border overflow-hidden ${subCardBase}`}>
                  <div
                    className={`px-3.5 py-2.5 text-xs font-bold border-b ${
                      isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-100/80 border-slate-200 text-slate-900'
                    }`}
                  >
                    Kronik İlaçların Perioperatif (Ameliyat Sabahı) Yönetimi
                  </div>
                  <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {disease.drugSafety.chronicMeds.map((med, idx) => (
                      <div key={idx} className="p-3.5 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                            {renderHighlightedText(med.drugClass, searchQuery)}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${getChronicActionBadge(
                              med.action,
                              isDark
                            )}`}
                          >
                            {med.actionLabel}
                          </span>
                        </div>
                        <div className={`text-xs font-semibold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                          Zamanlama: {renderHighlightedText(med.timing, searchQuery)}
                        </div>
                        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {renderHighlightedText(med.rationale, searchQuery)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Kırmızı / Sarı / Yeşil Kartları */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {disease.drugSafety.avoid && disease.drugSafety.avoid.length > 0 && (
                  <div
                    className={`rounded-xl border p-3.5 space-y-2.5 ${
                      isDark ? 'bg-rose-950/25 border-rose-500/35' : 'bg-rose-50/70 border-rose-200'
                    }`}
                  >
                    <div className={`flex items-center gap-1.5 text-xs font-extrabold ${isDark ? 'text-rose-300' : 'text-rose-700'}`}>
                      <Ban className="w-4 h-4" />
                      <span>KAÇIN / KONTRENDİKE</span>
                    </div>
                    <div className="space-y-2.5">
                      {disease.drugSafety.avoid.map((d, idx) => (
                        <div
                          key={idx}
                          className={`rounded-lg p-2.5 border text-xs space-y-1 ${
                            isDark ? 'bg-slate-950/70 border-rose-500/20' : 'bg-white border-rose-200/80'
                          }`}
                        >
                          <div className={`font-bold ${isDark ? 'text-rose-200' : 'text-rose-900'}`}>
                            {renderHighlightedText(d.agent, searchQuery)}
                          </div>
                          <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {renderHighlightedText(d.detail, searchQuery)}
                          </p>
                          {d.alternative && (
                            <p className={`text-[11px] font-semibold ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>
                              Alternatif: {renderHighlightedText(d.alternative, searchQuery)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {disease.drugSafety.caution && disease.drugSafety.caution.length > 0 && (
                  <div
                    className={`rounded-xl border p-3.5 space-y-2.5 ${
                      isDark ? 'bg-amber-950/20 border-amber-500/35' : 'bg-amber-50/70 border-amber-200'
                    }`}
                  >
                    <div className={`flex items-center gap-1.5 text-xs font-extrabold ${isDark ? 'text-amber-300' : 'text-amber-800'}`}>
                      <AlertCircle className="w-4 h-4" />
                      <span>DİKKATLİ KULLAN / DOZ AYARI</span>
                    </div>
                    <div className="space-y-2.5">
                      {disease.drugSafety.caution.map((d, idx) => (
                        <div
                          key={idx}
                          className={`rounded-lg p-2.5 border text-xs space-y-1 ${
                            isDark ? 'bg-slate-950/70 border-amber-500/20' : 'bg-white border-amber-200/80'
                          }`}
                        >
                          <div className={`font-bold ${isDark ? 'text-amber-200' : 'text-amber-900'}`}>
                            {renderHighlightedText(d.agent, searchQuery)}
                          </div>
                          <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {renderHighlightedText(d.detail, searchQuery)}
                          </p>
                          {d.alternative && (
                            <p className={`text-[11px] font-semibold ${isDark ? 'text-sky-300' : 'text-sky-700'}`}>
                              Öneri: {renderHighlightedText(d.alternative, searchQuery)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {disease.drugSafety.preferred && disease.drugSafety.preferred.length > 0 && (
                  <div
                    className={`rounded-xl border p-3.5 space-y-2.5 ${
                      isDark ? 'bg-emerald-950/20 border-emerald-500/35' : 'bg-emerald-50/70 border-emerald-200'
                    }`}
                  >
                    <div className={`flex items-center gap-1.5 text-xs font-extrabold ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>GÜVENLİ / TERCİH EDİLEN</span>
                    </div>
                    <div className="space-y-2.5">
                      {disease.drugSafety.preferred.map((d, idx) => (
                        <div
                          key={idx}
                          className={`rounded-lg p-2.5 border text-xs space-y-1 ${
                            isDark ? 'bg-slate-950/70 border-emerald-500/20' : 'bg-white border-emerald-200/80'
                          }`}
                        >
                          <div className={`font-bold ${isDark ? 'text-emerald-200' : 'text-emerald-900'}`}>
                            {renderHighlightedText(d.agent, searchQuery)}
                          </div>
                          <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {renderHighlightedText(d.detail, searchQuery)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Elektif Cerrahi Erteleme Kriterleri (Opsiyonel) */}
      {hasDeferral && showSection('deferral') && disease.deferralCriteria && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'deferral',
            'Elektif Cerrahi Erteleme & Optimizasyon Kriterleri',
            CalendarClock,
            isDark ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800',
            `${disease.deferralCriteria.length} Kriter`
          )}
          {isSectionOpen('deferral') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-2.5 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {disease.deferralCriteria.map((item, idx) => (
                <div key={idx} className={`rounded-xl border p-3.5 space-y-1.5 ${subCardBase}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                      {renderHighlightedText(item.condition, searchQuery)}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${getDeferralBadge(
                        item.decision,
                        isDark
                      )}`}
                    >
                      {renderHighlightedText(item.decisionLabel, searchQuery)}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {renderHighlightedText(item.detail, searchQuery)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Preoperatif Değerlendirme & Hazırlık (Opsiyonel) */}
      {hasPreop && showSection('preop') && disease.perioperative.preoperative && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'preop',
            'Preoperatif Değerlendirme & Hazırlık',
            Stethoscope,
            isDark ? 'bg-sky-500/20 border-sky-500/40 text-sky-300' : 'bg-sky-50 border-sky-200 text-sky-700',
            'Pre-op'
          )}
          {isSectionOpen('preop') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {[
                { title: 'Hedefe Yönelik Anamnez & Fizik Muayene', items: disease.perioperative.preoperative.historyAndPhysical },
                { title: 'Gerekli Tetkikler, EKG, Görüntüleme & Laboratuvar', items: disease.perioperative.preoperative.diagnosticsAndLabs },
                { title: 'Optimizasyon & Konsültasyon Planı', items: disease.perioperative.preoperative.optimizationAndConsults },
              ]
                .filter((g) => g.items && g.items.length > 0)
                .map((group, gIdx) => (
                  <div key={gIdx} className={`rounded-xl border p-3.5 space-y-2 ${subCardBase}`}>
                    <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-sky-400' : 'text-sky-800'}`}>
                      {group.title}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      {group.items!.map((line, i) => (
                        <li key={i} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0" />
                          <span>{renderClinicalLine(line, searchQuery, isDark)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: İntraoperatif Anestezi Yönetimi (Opsiyonel) */}
      {hasIntraop && showSection('intraop') && disease.perioperative.intraoperative && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'intraop',
            'İntraoperatif Anestezi Yönetimi',
            Syringe,
            isDark ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' : 'bg-blue-50 border-blue-200 text-blue-700',
            'İntra-op'
          )}
          {isSectionOpen('intraop') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {[
                { title: 'Anestezi Tekniği Seçimi (Genel / Rejyonal)', items: disease.perioperative.intraoperative.anesthesiaTechnique },
                { title: 'Monitörizasyon & Vasküler Erişim', items: disease.perioperative.intraoperative.monitoringAndAccess },
                { title: 'Hava Yolu Yönetimi', items: disease.perioperative.intraoperative.airwayManagement },
                { title: 'İndüksiyon, İdame & Hemodinamik Yönetim', items: disease.perioperative.intraoperative.inductionAndMaintenance },
                { title: 'Ventilasyon, Sıvı, Pozisyon & Özel Koruma', items: disease.perioperative.intraoperative.ventilationFluidPosition },
                { title: 'Uyandırma (Emergence) & Ekstübasyon', items: disease.perioperative.intraoperative.emergenceAndExtubation },
              ]
                .filter((g) => g.items && g.items.length > 0)
                .map((group, gIdx) => (
                  <div key={gIdx} className={`rounded-xl border p-3.5 space-y-2 ${subCardBase}`}>
                    <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-blue-400' : 'text-blue-800'}`}>
                      {group.title}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      {group.items!.map((line, i) => (
                        <li key={i} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                          <span>{renderClinicalLine(line, searchQuery, isDark)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Hastalığa Özgü Özel Klinik Odaklar (Opsiyonel) */}
      {hasSpecial && showSection('special') && disease.specialFocusBlocks && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'special',
            disease.specialFocusBlocks.length === 1
              ? disease.specialFocusBlocks[0].title
              : 'Hastalığa Özgü Özel Klinik Odaklar & Kanıtlar',
            BookOpen,
            isDark ? 'bg-violet-500/20 border-violet-500/40 text-violet-300' : 'bg-violet-50 border-violet-200 text-violet-700',
            disease.specialFocusBlocks[0]?.badge
          )}
          {isSectionOpen('special') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {disease.specialFocusBlocks.map((block) => {
                const toneStyle = getToneCardClasses(block.tone || 'indigo', isDark);
                return (
                  <div key={block.id} className={`rounded-xl border p-3.5 sm:p-4 space-y-2.5 ${toneStyle.card}`}>
                    {disease.specialFocusBlocks!.length > 1 && (
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`text-xs sm:text-sm font-bold ${toneStyle.value}`}>{renderHighlightedText(block.title, searchQuery)}</h4>
                        {block.badge && (
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${toneStyle.badge}`}>
                            {block.badge}
                          </span>
                        )}
                      </div>
                    )}
                    <ul className="space-y-2 text-xs sm:text-sm leading-relaxed">
                      {block.items.map((item, idx) => (
                        <li key={idx} className={`flex items-start gap-2 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                          <span>{renderClinicalLine(item, searchQuery, isDark)}</span>
                        </li>
                      ))}
                    </ul>
                    {block.note && (
                      <p
                        className={`text-xs font-medium pt-2 border-t ${
                          isDark ? 'border-slate-700/60 text-slate-300' : 'border-slate-200/80 text-slate-700'
                        }`}
                      >
                        {renderHighlightedText(block.note, searchQuery)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Perioperatif Kriz & Acil Durum Protokolü (Opsiyonel) */}
      {hasCrisis && showSection('crisis') && disease.crisisProtocol && (
        <section
          className={`rounded-2xl border overflow-hidden ${
            isDark ? 'bg-rose-950/20 border-rose-500/40' : 'bg-rose-50/40 border-rose-200 shadow-xs'
          }`}
        >
          {renderSectionHeader(
            'crisis',
            disease.crisisProtocol.title,
            AlertTriangle,
            isDark ? 'bg-rose-500/20 border-rose-500/40 text-rose-300' : 'bg-rose-100 border-rose-300 text-rose-700',
            'Acil Protokol'
          )}
          {isSectionOpen('crisis') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3.5 ${isDark ? 'border-rose-500/25' : 'border-rose-200/70'}`}>
              {disease.crisisProtocol.subtitle && (
                <p className={`text-xs sm:text-sm font-bold ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>
                  {renderHighlightedText(disease.crisisProtocol.subtitle, searchQuery)}
                </p>
              )}

              {disease.crisisProtocol.triggers && disease.crisisProtocol.triggers.length > 0 && (
                <div className={`rounded-xl border p-3.5 space-y-2 ${subCardBase}`}>
                  <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-amber-300' : 'text-amber-800'}`}>
                    Sık Tetikleyiciler & Geri Döndürülebilir Nedenler
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                    {disease.crisisProtocol.triggers.map((t, i) => (
                      <li key={i} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                        <span>{renderClinicalLine(t, searchQuery, isDark)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={`rounded-xl border p-3.5 space-y-2 ${subCardBase}`}>
                <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                  Tanı & Doğrulama
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                  {disease.crisisProtocol.recognition.map((r, i) => (
                    <li key={i} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0" />
                      <span>{renderClinicalLine(r, searchQuery, isDark)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-2 ${
                  isDark ? 'bg-slate-950/80 border-rose-500/30' : 'bg-white border-rose-200'
                }`}
              >
                <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-rose-300' : 'text-rose-700'}`}>
                  Adım Adım Acil Müdahale
                </h4>
                <ol className="space-y-2 text-xs sm:text-sm leading-relaxed">
                  {disease.crisisProtocol.immediateSteps.map((step, i) => (
                    <li key={i} className={isDark ? 'text-slate-200' : 'text-slate-800'}>
                      {renderClinicalLine(step, searchQuery, isDark)}
                    </li>
                  ))}
                </ol>
              </div>

              {disease.crisisProtocol.portalEmergencyHref && (
                <div>
                  <PortalLink
                    href={disease.crisisProtocol.portalEmergencyHref}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      isDark
                        ? 'bg-rose-600/20 border-rose-500/50 text-rose-200 hover:bg-rose-600/30'
                        : 'bg-rose-600 border-rose-600 text-white hover:bg-rose-700'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{disease.crisisProtocol.portalEmergencyLabel || 'Tam Acil Kriz Protokolünü Aç'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </PortalLink>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Postoperatif Yönetim, Analjezi & İzlem Düzeyi (Opsiyonel) */}
      {hasPostop && showSection('postop') && disease.perioperative.postoperative && (
        <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
          {renderSectionHeader(
            'postop',
            'Postoperatif Yönetim, Analjezi & İzlem Düzeyi',
            HeartPulse,
            isDark ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-700',
            'Post-op'
          )}
          {isSectionOpen('postop') && (
            <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-3 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
              {[
                { title: 'İzlem Düzeyi (PACU vs. YBÜ) & Hemodinamik Takip', items: disease.perioperative.postoperative.monitoringAndDisposition },
                { title: 'Analjezi Stratejisi', items: disease.perioperative.postoperative.analgesiaStrategy },
                { title: 'Kronik İlaçlara Dönüş & Geç Komplikasyonlar', items: disease.perioperative.postoperative.delayedComplicationsAndResumeMeds },
              ]
                .filter((g) => g.items && g.items.length > 0)
                .map((group, gIdx) => (
                  <div key={gIdx} className={`rounded-xl border p-3.5 space-y-2 ${subCardBase}`}>
                    <h4 className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>
                      {group.title}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      {group.items!.map((line, i) => (
                        <li key={i} className={`flex items-start gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                          <span>{renderClinicalLine(line, searchQuery, isDark)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* BÖLÜM: Kaynaklar ve Kanıt Referansları (Varsayılan Kapalı) */}
      <section className={`rounded-2xl border overflow-hidden ${cardBase}`}>
        {renderSectionHeader(
          'refs',
          `Kaynaklar ve Kanıt Referansları (${disease.references.length})`,
          BookOpen,
          isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
        )}
        {isSectionOpen('refs') && (
          <div className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-2.5 ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
            {disease.references.map((ref, idx) => {
              const typeLabels: Record<string, string> = {
                guideline: 'Kılavuz',
                trial: 'Klinik Çalışma',
                textbook: 'Textbook',
                orphan: 'OrphanAnesthesia',
              };
              const typeColors: Record<string, string> = {
                guideline: isDark ? 'bg-teal-500/15 text-teal-300 border-teal-500/30' : 'bg-teal-50 text-teal-800 border-teal-200',
                trial: isDark ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-800 border-indigo-200',
                textbook: isDark ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-amber-50 text-amber-800 border-amber-200',
                orphan: isDark ? 'bg-violet-500/15 text-violet-300 border-violet-500/30' : 'bg-violet-50 text-violet-800 border-violet-200',
              };
              return (
                <div key={idx} className={`rounded-xl border p-3 text-xs space-y-1 ${subCardBase}`}>
                  <div className="flex items-start gap-2">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 mt-0.5 ${typeColors[ref.type]}`}>
                      {typeLabels[ref.type]}
                    </span>
                    <span className={`leading-relaxed font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {renderHighlightedText(ref.citation, searchQuery)}
                    </span>
                  </div>
                  {ref.note && (
                    <p className={`pl-1 text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      ↳ {renderHighlightedText(ref.note, searchQuery)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Sayfa Altı Önceki / Sonraki Komorbidite Geçiş Kartları */}
      {onSelectDisease && adjacentDiseases && (adjacentDiseases.prev || adjacentDiseases.next) && (
        <nav
          aria-label="Komorbiditeler arası gezinme"
          className="pt-2 space-y-2.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {adjacentDiseases.prev ? (
              <button
                type="button"
                onClick={() => onSelectDisease(adjacentDiseases.prev!.id)}
                className={`group flex items-center gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 shadow-xs'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isDark
                      ? 'bg-slate-800/80 border-slate-700 text-slate-300 group-hover:border-indigo-500/50 group-hover:text-indigo-300'
                      : 'bg-slate-50 border-slate-200 text-slate-600 group-hover:border-indigo-300 group-hover:text-indigo-700'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`text-[10.5px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Önceki Komorbidite
                  </div>
                  <div className={`mt-0.5 text-sm font-bold truncate ${isDark ? 'text-slate-100 group-hover:text-white' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                    {adjacentDiseases.prev.shortCode || adjacentDiseases.prev.name}
                  </div>
                  <div className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {extractShortEnglishName(adjacentDiseases.prev.englishName)} · {adjacentDiseases.prev.categoryName}
                  </div>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}

            {adjacentDiseases.next ? (
              <button
                type="button"
                onClick={() => onSelectDisease(adjacentDiseases.next!.id)}
                className={`group flex items-center justify-end gap-3 rounded-2xl border p-4 text-right transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 shadow-xs'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className={`text-[10.5px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Sonraki Komorbidite
                  </div>
                  <div className={`mt-0.5 text-sm font-bold truncate ${isDark ? 'text-slate-100 group-hover:text-white' : 'text-slate-900 group-hover:text-indigo-700'}`}>
                    {adjacentDiseases.next.shortCode || adjacentDiseases.next.name}
                  </div>
                  <div className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {extractShortEnglishName(adjacentDiseases.next.englishName)} · {adjacentDiseases.next.categoryName}
                  </div>
                </div>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isDark
                      ? 'bg-slate-800/80 border-slate-700 text-slate-300 group-hover:border-indigo-500/50 group-hover:text-indigo-300'
                      : 'bg-slate-50 border-slate-200 text-slate-600 group-hover:border-indigo-300 group-hover:text-indigo-700'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}
          </div>

          {adjacentDiseases.currentIndex && adjacentDiseases.totalCount && (
            <div className={`flex flex-wrap items-center justify-center gap-2 text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
              <span className="font-mono font-semibold tabular-nums">
                {adjacentDiseases.currentIndex} / {adjacentDiseases.totalCount}
                {adjacentDiseases.scopeLabel ? ` · ${adjacentDiseases.scopeLabel}` : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span className="sm:hidden">Sola / sağa kaydırarak geçiş yapabilirsiniz</span>
              <span className="hidden sm:inline">Klavye sol / sağ ok tuşlarıyla (← / →) hızlı geçiş</span>
            </div>
          )}
        </nav>
      )}
    </div>
  );
};
