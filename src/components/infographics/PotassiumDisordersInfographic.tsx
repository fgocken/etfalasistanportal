import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  GitBranch,
  Info,
  ShieldAlert,
  Stethoscope,
  Syringe,
  Table2,
  Zap
} from 'lucide-react';
import {
  POTASSIUM_PATHWAYS,
  PotassiumPathwayId,
  PotassiumStepCategory,
  HYPOKALEMIA_ETIOLOGIES,
  HYPERKALEMIA_ETIOLOGIES,
  POTASSIUM_CLINICAL_PROFILES
} from './potassiumDisordersData';
import {
  PotassiumEcgMembraneSimulator,
  PotassiumCompanionBedsideTools
} from './PotassiumVisualSimulatorAndTools';
import {
  PotassiumProtocolsAndAgentsPanel,
  PotassiumCaseSimulatorPanel
} from './PotassiumProtocolsAndCasesPanels';
import { PotassiumCalculator } from '../treatments/PotassiumCalculator';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from './MobileStepNavigator';

export type PotassiumStudioTabId = 'pathway' | 'calculator' | 'protocols' | 'cases';

interface PotassiumDisordersInfographicProps {
  isDark: boolean;
  initialTab?: PotassiumStudioTabId;
  context?: 'infographics' | 'treatments';
}

export const PotassiumDisordersInfographic: React.FC<PotassiumDisordersInfographicProps> = ({
  isDark,
  initialTab = 'pathway',
  context = 'infographics'
}) => {
  const [activeTab, setActiveTab] = useState<PotassiumStudioTabId>(initialTab);
  const [pathway, setPathway] = useState<PotassiumPathwayId>('hiperkalemi');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [etiologyFilter, setEtiologyFilter] = useState<string>('all');
  const stepDetailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const steps = POTASSIUM_PATHWAYS[pathway];
  const activeStep = steps[stepIndex] || steps[0];
  const activeProfile = POTASSIUM_CLINICAL_PROFILES[pathway];

  const goToStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, nextIdx));
    setStepIndex(clamped);
    requestAnimationFrame(() => scrollToCardTop(stepDetailRef.current));
  };

  const swipeHandlers = useHorizontalSwipe(
    () => {
      if (stepIndex < steps.length - 1) goToStep(stepIndex + 1);
    },
    () => {
      if (stepIndex > 0) goToStep(stepIndex - 1);
    }
  );

  const activeEtiologies = pathway === 'hipokalemi' ? HYPOKALEMIA_ETIOLOGIES : HYPERKALEMIA_ETIOLOGIES;
  const etiologyFilters = useMemo(() => {
    const unique = new Map<string, string>();
    activeEtiologies.forEach((row) => {
      if (!unique.has(row.groupKey)) unique.set(row.groupKey, row.groupLabel);
    });
    return [
      { id: 'all', label: `Tümü (${activeEtiologies.length})` },
      ...Array.from(unique.entries()).map(([id, label]) => ({ id, label }))
    ];
  }, [activeEtiologies]);

  const filteredEtiologies = useMemo(() => {
    if (etiologyFilter === 'all') return activeEtiologies;
    return activeEtiologies.filter((row) => row.groupKey === etiologyFilter);
  }, [activeEtiologies, etiologyFilter]);

  useEffect(() => {
    if (activeTab !== 'pathway') return;
    const onKeyDown = (e: KeyboardEvent) => {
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
      if (e.key === 'ArrowRight') {
        setStepIndex((prev) => Math.min(POTASSIUM_PATHWAYS[pathway].length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, pathway]);

  const handleSwitchPathway = (next: PotassiumPathwayId) => {
    setPathway(next);
    setStepIndex(0);
    setEtiologyFilter('all');
  };

  const getCategoryStyles = (cat: PotassiumStepCategory, isActive: boolean) => {
    if (cat === 'dx') {
      return {
        node: isActive
          ? isDark
            ? 'bg-sky-950/50 border-sky-400 text-white'
            : 'bg-sky-50 border-sky-500 text-slate-900'
          : isDark
            ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
        label: 'text-sky-600 dark:text-sky-400',
        icon: <Info className="w-3.5 h-3.5 shrink-0" />
      };
    }
    if (cat === 'rx') {
      return {
        node: isActive
          ? isDark
            ? 'bg-emerald-950/50 border-emerald-400 text-white'
            : 'bg-emerald-50 border-emerald-500 text-slate-900'
          : isDark
            ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
        label: 'text-emerald-600 dark:text-emerald-400',
        icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      };
    }
    if (cat === 'safety') {
      return {
        node: isActive
          ? isDark
            ? 'bg-rose-950/50 border-rose-400 text-white'
            : 'bg-rose-50 border-rose-500 text-slate-900'
          : isDark
            ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
        label: 'text-rose-600 dark:text-rose-400',
        icon: <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
      };
    }
    return {
      node: isActive
        ? isDark
          ? 'bg-amber-950/50 border-amber-400 text-white'
          : 'bg-amber-50 border-amber-500 text-slate-900'
        : isDark
          ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
          : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
      label: 'text-amber-600 dark:text-amber-400',
      icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
    };
  };

  return (
    <div className="space-y-5">
      {/* Studio Hero Header */}
      <div
        className={`rounded-2xl border p-4 sm:p-6 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/30 border-slate-800'
            : 'bg-gradient-to-br from-white via-slate-50/70 to-teal-50/60 border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                Melez Klinik Stüdyo · Anestezi &amp; YBÜ
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Normal K⁺: 3,5 – 5,0 mEq/L
              </span>
            </div>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              <Zap className="w-6 h-6 text-teal-500 shrink-0" />
              <span>Potasyum Bozukluklarına Yaklaşım</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Hipokalemi &amp; Hiperkalemi 6+6 adımlı karar ağacı, 8+8 etiyoloji ve uyanık/anestezili tablosu, canlı SVG EKG &amp; Nernst membran potansiyeli simülatörü, %7,5 KCl / Kaliphos® hesaplayıcısı, acil hiperkalemi TR dekstroz hazırlayıcısı ve 6 klinik vaka.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[10px] font-bold self-start lg:self-center">
            <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/25">
              KDIGO 2020 · ERC 2021
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25">
              Miller · Stoelting · Marino
            </span>
          </div>
        </div>

        {/* 4-Tab Studio Bar */}
        <div
          className={`mt-5 grid grid-cols-2 lg:grid-cols-4 gap-1.5 p-1.5 rounded-xl border ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100/90 border-slate-200'
          }`}
        >
          {[
            { id: 'pathway' as const, label: 'Karar Ağacı & Nedenler', icon: GitBranch },
            { id: 'calculator' as const, label: 'EKG & Hesaplayıcılar', icon: Calculator },
            { id: 'protocols' as const, label: 'TR İlaçlar & Anestezi', icon: Syringe },
            { id: 'cases' as const, label: 'Klinik Vakalar (6 Vaka)', icon: Stethoscope }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white text-teal-900 shadow-xs border border-teal-200'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: DECISION TREE + 8+8 ETIOLOGIES + AWAKE VS ANESTHETIZED         */}
      {/* ===================================================================== */}
      {activeTab === 'pathway' && (
        <div className="space-y-6">
          {/* Pathway Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 w-full sm:w-auto gap-1.5 p-1 rounded-xl border ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => handleSwitchPathway('hiperkalemi')}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  pathway === 'hiperkalemi'
                    ? isDark
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'bg-white text-rose-800 border border-rose-200 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                🔴 Hiperkalemi (&gt; 5,0 mEq/L) · 6 Adım
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPathway('hipokalemi')}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  pathway === 'hipokalemi'
                    ? isDark
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-white text-amber-900 border border-amber-200 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                🟡 Hipokalemi (&lt; 3,5 mEq/L) · 6 Adım
              </button>
            </div>

            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {activeProfile.thresholdBanner}
            </div>
          </div>

          {/* SECTION 1: 6-Step Interactive Pathway */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            {/* Mobile Sticky Mini Step Bar (< lg) */}
            <MobileStickyStepBar
              steps={steps.map((s) => ({ id: s.id, shortTitle: s.shortTitle }))}
              stepIndex={stepIndex}
              onSelectStep={goToStep}
              isDark={isDark}
              accent={pathway === 'hiperkalemi' ? 'rose' : 'amber'}
            />

            {/* Desktop Step Strip (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-6 gap-2">
              {steps.map((s, idx) => {
                const isCurrent = idx === stepIndex;
                const styles = getCategoryStyles(s.category, isCurrent);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToStep(idx)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${styles.node} ${
                      isCurrent ? 'ring-1 ring-teal-500/40 shadow-xs' : ''
                    }`}
                  >
                    <div className={`text-[10px] font-extrabold uppercase flex items-center gap-1 ${styles.label}`}>
                      {styles.icon}
                      <span>Adım {s.order}</span>
                    </div>
                    <div className="text-xs font-bold mt-1 leading-snug line-clamp-2">{s.shortTitle}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
            <div
              ref={stepDetailRef}
              onTouchStart={swipeHandlers.onTouchStart}
              onTouchEnd={swipeHandlers.onTouchEnd}
              className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
                isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    {activeStep.categoryLabel}
                  </span>
                  <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {activeStep.title}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 self-start sm:self-auto shrink-0">
                  {activeStep.keyMetric}
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeStep.summary}
              </p>

              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Klinik Aksiyonlar
                </div>
                <ul className="space-y-2">
                  {activeStep.clinicalActions.map((act, i) => (
                    <li
                      key={i}
                      className={`p-3 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                        isDark
                          ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div
                  className={`p-3.5 rounded-xl border ${
                    isDark
                      ? 'bg-teal-950/25 border-teal-800/60 text-teal-200'
                      : 'bg-teal-50 border-teal-200 text-teal-950'
                  }`}
                >
                  <div className="font-bold text-teal-700 dark:text-teal-300 mb-1">💡 Anestezi &amp; YBÜ İncisi</div>
                  <p className="leading-relaxed">{activeStep.criticalPearl}</p>
                </div>
                <div
                  className={`p-3.5 rounded-xl border ${
                    isDark
                      ? 'bg-rose-950/25 border-rose-800/60 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="font-bold text-rose-700 dark:text-rose-300 mb-1">⚠ Kritik Tuzak</div>
                  <p className="leading-relaxed">{activeStep.pitfall}</p>
                </div>
              </div>

              {/* Prev / Next (Auto-scrolls back to top of next step) */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => goToStep(stepIndex - 1)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                    stepIndex === 0
                      ? 'opacity-40 cursor-not-allowed border-slate-300 dark:border-slate-700'
                      : 'cursor-pointer border-slate-300 dark:border-slate-700 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Önceki Adım</span>
                </button>
                <span className="text-[11px] font-mono text-slate-500">
                  {stepIndex + 1} / {steps.length}
                </span>
                <button
                  type="button"
                  disabled={stepIndex === steps.length - 1}
                  onClick={() => goToStep(stepIndex + 1)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 ${
                    stepIndex === steps.length - 1
                      ? 'opacity-40 cursor-not-allowed border-slate-300 dark:border-slate-700'
                      : 'cursor-pointer bg-teal-600 border-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  <span>Sonraki Adım</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 2: 8+8 Etiologies Matrix (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-2.5">
                <div
                  className={`p-2 rounded-lg shrink-0 ${
                    isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'
                  }`}
                >
                  <Table2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {pathway === 'hiperkalemi' ? 'Hiperkalemi Nedenleri (8 Etiyoloji Grubu)' : 'Hipokalemi Nedenleri (8 Etiyoloji Grubu)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Mekanizma, idrar/asit-baz ipucu ve ameliyathane/YBÜ klinik ayırt edicisi
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {etiologyFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEtiologyFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                    etiologyFilter === f.id
                      ? isDark
                        ? 'bg-teal-600 border-teal-500 text-white'
                        : 'bg-teal-600 border-teal-600 text-white'
                      : isDark
                        ? 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden space-y-3">
              {filteredEtiologies.map((row) => (
                <div
                  key={row.id}
                  className={`rounded-xl border p-3.5 space-y-2 text-xs ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-slate-900 dark:text-white leading-snug">{row.cause}</div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 shrink-0">
                      {row.groupLabel}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Mekanizma:</strong> {row.mechanism}
                  </div>
                  <div className="text-[11px] font-mono text-sky-700 dark:text-sky-300 bg-sky-500/10 rounded-lg px-2.5 py-1.5">
                    {row.urineAndAcidBase}
                  </div>
                  <div className="text-[11px] text-amber-800 dark:text-amber-200 bg-amber-500/10 rounded-lg px-2.5 py-1.5 leading-snug">
                    <strong>Anestezi/YBÜ:</strong> {row.anesthesiaIcuPearl}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (>= md) */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={`border-b text-[11px] uppercase tracking-wider ${
                      isDark
                        ? 'bg-slate-950/80 border-slate-800 text-slate-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <th className="p-3 font-bold">Grup &amp; Neden</th>
                    <th className="p-3 font-bold">Patofizyoloji</th>
                    <th className="p-3 font-bold">İdrar &amp; Asit-Baz İpucu</th>
                    <th className="p-3 font-bold">Anestezi / YBÜ İncisi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredEtiologies.map((row) => (
                    <tr key={row.id} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'}>
                      <td className="p-3 align-top max-w-[220px]">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 mb-1">
                          {row.groupLabel}
                        </span>
                        <div className="font-bold text-slate-900 dark:text-white leading-snug">{row.cause}</div>
                      </td>
                      <td className="p-3 align-top text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 max-w-[260px]">
                        {row.mechanism}
                      </td>
                      <td className="p-3 align-top text-[11px] font-mono text-sky-700 dark:text-sky-300 max-w-[200px]">
                        {row.urineAndAcidBase}
                      </td>
                      <td className="p-3 align-top text-[11px] leading-relaxed text-amber-800 dark:text-amber-200 max-w-[250px]">
                        {row.anesthesiaIcuPearl}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 3: Awake vs Anesthetized / Sedated Comparison */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex items-start gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  isDark ? 'bg-purple-500/15 text-purple-400' : 'bg-purple-50 text-purple-700'
                }`}
              >
                <EyeOff className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {activeProfile.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{activeProfile.subtitle}</p>
              </div>
            </div>

            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed ${
                isDark ? 'bg-purple-950/25 border-purple-800/60 text-purple-200' : 'bg-purple-50 border-purple-200 text-purple-950'
              }`}
            >
              <strong>🎭 Maskelenme Notu:</strong> {activeProfile.awakeVsAnesthetizedNote}
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden space-y-3">
              {activeProfile.systems.map((s) => (
                <div
                  key={s.system}
                  className={`rounded-xl border p-3.5 space-y-2 text-xs ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="font-extrabold text-slate-900 dark:text-white">{s.system}</div>
                  <div className="text-[11px] text-slate-700 dark:text-slate-300">
                    <strong className="text-emerald-600 dark:text-emerald-400">Uyanık Hasta:</strong> {s.awake}
                  </div>
                  <div className="text-[11px] text-rose-800 dark:text-rose-200 bg-rose-500/10 rounded-lg p-2">
                    <strong>Anestezili / Sedatize:</strong> {s.anesthetized}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <strong>Mekanizma:</strong> {s.criticalMechanism}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (>= md) */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={`border-b text-[11px] uppercase tracking-wider ${
                      isDark
                        ? 'bg-slate-950/80 border-slate-800 text-slate-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <th className="p-3 font-bold">Sistem</th>
                    <th className="p-3 font-bold">Uyanık Hasta Bulguları</th>
                    <th className="p-3 font-bold">Anestezili / Sedatize Hasta (Maskelenmiş)</th>
                    <th className="p-3 font-bold">Mekanizma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeProfile.systems.map((s) => (
                    <tr key={s.system} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'}>
                      <td className="p-3 align-top font-bold text-slate-900 dark:text-white whitespace-nowrap">
                        {s.system}
                      </td>
                      <td className="p-3 align-top text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                        {s.awake}
                      </td>
                      <td className="p-3 align-top text-[11px] leading-relaxed text-rose-800 dark:text-rose-200 font-medium">
                        {s.anesthetized}
                      </td>
                      <td className="p-3 align-top text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {s.criticalMechanism}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: LIVE SVG ECG SIMULATOR + CALCULATOR + 4 BEDSIDE TOOLS          */}
      {/* ===================================================================== */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          {context === 'treatments' ? (
            <>
              <PotassiumCalculator isDark={isDark} />
              <PotassiumEcgMembraneSimulator isDark={isDark} />
              <PotassiumCompanionBedsideTools isDark={isDark} />
            </>
          ) : (
            <>
              <PotassiumEcgMembraneSimulator isDark={isDark} />
              <PotassiumCompanionBedsideTools isDark={isDark} />
              <PotassiumCalculator isDark={isDark} />
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: TR AGENTS MATRIX & PERIOPERATIVE ANESTHESIA RULES              */}
      {/* ===================================================================== */}
      {activeTab === 'protocols' && <PotassiumProtocolsAndAgentsPanel isDark={isDark} />}

      {/* ===================================================================== */}
      {/* TAB 4: 6 INTERACTIVE CLINICAL CASES                                   */}
      {/* ===================================================================== */}
      {activeTab === 'cases' && (
        <PotassiumCaseSimulatorPanel isDark={isDark} onJumpToTab={(t) => setActiveTab(t)} />
      )}
    </div>
  );
};

export default PotassiumDisordersInfographic;
