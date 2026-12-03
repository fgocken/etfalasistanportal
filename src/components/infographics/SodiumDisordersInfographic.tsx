import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  GitBranch,
  Calculator,
  Syringe,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Info,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Table2,
  EyeOff
} from 'lucide-react';
import {
  SODIUM_PATHWAYS,
  SodiumPathwayId,
  SodiumStepCategory,
  SIADH_VS_CSW_COMPARISON,
  HYPONATREMIA_ETIOLOGIES,
  HYPERNATREMIA_ETIOLOGIES,
  SODIUM_CLINICAL_PROFILES
} from './sodiumDisordersData';
import {
  BrainOsmoticSimulator,
  SodiumCompanionBedsideTools
} from './SodiumVisualSimulatorAndTools';
import {
  SodiumProtocolsAndFluidsPanel,
  SodiumCaseSimulatorPanel
} from './SodiumProtocolsAndCasesPanels';
import { SodiumCalculator, SodiumReferencesAccordion } from '../treatments/SodiumCalculator';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from './MobileStepNavigator';

export type SodiumStudioTabId = 'pathway' | 'calculator' | 'protocols' | 'cases';

interface SodiumDisordersInfographicProps {
  isDark: boolean;
  initialTab?: SodiumStudioTabId;
  context?: 'infographics' | 'treatments';
}

export const SodiumDisordersInfographic: React.FC<SodiumDisordersInfographicProps> = ({
  isDark,
  initialTab = 'pathway',
  context = 'infographics'
}) => {
  const [activeTab, setActiveTab] = useState<SodiumStudioTabId>(initialTab);
  const [pathway, setPathway] = useState<SodiumPathwayId>('hiponatremi');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [etiologyFilter, setEtiologyFilter] = useState<string>('all');
  const stepDetailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const steps = SODIUM_PATHWAYS[pathway];
  const activeStep = steps[stepIndex] || steps[0];
  const activeProfile = SODIUM_CLINICAL_PROFILES[pathway];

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

  const activeEtiologies = pathway === 'hiponatremi' ? HYPONATREMIA_ETIOLOGIES : HYPERNATREMIA_ETIOLOGIES;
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
        setStepIndex((prev) => Math.min(SODIUM_PATHWAYS[pathway].length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, pathway]);

  const handleSwitchPathway = (next: SodiumPathwayId) => {
    setPathway(next);
    setStepIndex(0);
    setEtiologyFilter('all');
  };

  const getCategoryStyles = (cat: SodiumStepCategory, isActive: boolean) => {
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
    if (cat === 'decision') {
      return {
        node: isActive
          ? isDark
            ? 'bg-amber-950/50 border-amber-400 text-white'
            : 'bg-amber-50 border-amber-500 text-slate-900'
          : isDark
            ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
        label: 'text-amber-700 dark:text-amber-400',
        icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
      };
    }
    if (cat === 'tx') {
      return {
        node: isActive
          ? isDark
            ? 'bg-teal-950/50 border-teal-400 text-white'
            : 'bg-teal-50 border-teal-500 text-slate-900'
          : isDark
            ? 'bg-slate-950/40 border-slate-800 text-slate-200 hover:bg-slate-800/60'
            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50',
        label: 'text-teal-700 dark:text-teal-400',
        icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      };
    }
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
  };

  const tabs: { id: SodiumStudioTabId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'pathway',
      label: 'Karar Ağacı, Nedenler & Klinik',
      shortLabel: 'Karar & Nedenler',
      icon: <GitBranch className="w-4 h-4 shrink-0" />
    },
    {
      id: 'calculator',
      label: 'Adrogué-Madias & Simülatör',
      shortLabel: 'Hesaplayıcı',
      icon: <Calculator className="w-4 h-4 shrink-0" />
    },
    {
      id: 'protocols',
      label: 'TR Sıvılar, dDAVP & Perioperatif',
      shortLabel: 'Sıvı & dDAVP',
      icon: <Syringe className="w-4 h-4 shrink-0" />
    },
    {
      id: 'cases',
      label: 'Klinik Senaryo Simülatörü (6 Vaka)',
      shortLabel: '6 Vaka',
      icon: <Stethoscope className="w-4 h-4 shrink-0" />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Unified Hybrid Studio Header & 4-Tab Bar */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50/70 border-slate-200'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Anesteziyoloji &amp; Yoğun Bakım Melez Klinik Stüdyo</span>
              <span aria-hidden="true">·</span>
              <span>Adrogué–Madias · ESE 2014 · SALSA · Sterns · Miller · Marino</span>
            </div>
            <h2
              className={`text-lg sm:text-xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Sodyum Bozukluklarına Yaklaşım
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
              6+6 adımlı hiponatremi/hipernatremi karar ağacı, 8+8 etiyoloji (nedenler) ve uyanık/anestezili karşılaştırma matrisi, canlı SVG beyin &amp; ODS simülatörü, Adrogué–Madias hesaplayıcısı, Furst/EWC, Osmolar Açık, acil %3 NaCl bolus/hazırlayıcı, dDAVP protokolleri ve 6 klinik senaryo tek çatı altında.
            </p>
          </div>

          {context === 'infographics' && activeTab !== 'calculator' && (
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Hızlı Adrogué-Madias</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 4 Single-Line Studio Tabs */}
        <div
          role="tablist"
          aria-label="Sodyum Bozuklukları Stüdyo Sekmeleri"
          className={`grid grid-cols-2 lg:grid-cols-4 gap-2 pt-3 border-t ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center sm:justify-start gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-teal-600 border-teal-500 text-white'
                      : 'bg-teal-700 border-teal-800 text-white'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.icon}
                <span className="truncate hidden sm:inline">{tab.label}</span>
                <span className="truncate sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 6+6 Decision Tree, 8+8 Etiologies, Awake vs Sedated & SIADH vs CSW */}
      {activeTab === 'pathway' && (
        <div className="space-y-6">
          {/* SECTION 1: Pathway Selector + Step Progress */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-5 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 rounded-xl border w-full sm:w-auto ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSwitchPathway('hiponatremi')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold text-center transition-colors cursor-pointer ${
                    pathway === 'hiponatremi'
                      ? isDark
                        ? 'bg-teal-600 text-white'
                        : 'bg-white text-teal-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Hiponatremi (Na⁺ &lt; 135 · 6 Adım)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchPathway('hipernatremi')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold text-center transition-colors cursor-pointer ${
                    pathway === 'hipernatremi'
                      ? isDark
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-sky-800 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Hipernatremi (Na⁺ &gt; 145 · 6 Adım)
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                <span>
                  Adım <strong className={isDark ? 'text-white' : 'text-slate-900'}>{stepIndex + 1}</strong> / {steps.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline font-sans">Klavye ← / → ile gezinin</span>
              </div>
            </div>

            {/* Mobile Sticky Mini Step Bar (< lg) */}
            <MobileStickyStepBar
              steps={steps.map((s) => ({ id: s.id, shortTitle: s.shortTitle }))}
              stepIndex={stepIndex}
              onSelectStep={goToStep}
              isDark={isDark}
              accent={pathway === 'hipernatremi' ? 'sky' : 'teal'}
            />

            {/* Two-Column Interactive Decision Tree */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left 5 cols: Step List (Desktop lg+ only — mobile uses Sticky Step Bar above) */}
              <div className="hidden lg:block lg:col-span-5 space-y-2">
                {steps.map((step, idx) => {
                  const isActive = idx === stepIndex;
                  const catStyle = getCategoryStyles(step.category, isActive);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      className={`w-full p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${catStyle.node}`}
                    >
                      <span className="font-mono tabular-nums text-xs font-bold opacity-70 pt-0.5 shrink-0">
                        {step.stepNo}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className={`flex items-center gap-1.5 text-[11px] font-semibold ${catStyle.label}`}>
                          {catStyle.icon}
                          <span>{step.categoryLabel}</span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold leading-snug mt-0.5">
                          {step.shortTitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right 7 cols: Active Step Detail (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
              <div
                ref={stepDetailRef}
                onTouchStart={swipeHandlers.onTouchStart}
                onTouchEnd={swipeHandlers.onTouchEnd}
                className={`lg:col-span-7 rounded-xl border p-4 sm:p-5 space-y-4 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Adım {activeStep.stepNo} · {activeStep.categoryLabel}
                    </div>
                    <h3 className={`text-base sm:text-lg font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {activeStep.title}
                    </h3>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-lg border font-mono tabular-nums text-xs font-bold ${
                      isDark
                        ? 'bg-slate-900 border-slate-700 text-teal-300'
                        : 'bg-white border-slate-200 text-teal-800'
                    }`}
                  >
                    {activeStep.threshold}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeStep.summary}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {activeStep.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="font-mono text-teal-600 dark:text-teal-400 font-bold shrink-0">
                        •
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* OR vs ICU Context Pair */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-sky-700 dark:text-sky-400">Ameliyathane / Anestezi</div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeStep.anesthesiaNote}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-teal-700 dark:text-teal-400">Yoğun Bakım / YBÜ</div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{activeStep.icuNote}</p>
                  </div>
                </div>

                {/* Clinical Pearl */}
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed ${
                    isDark
                      ? 'bg-teal-950/30 border-teal-800/70 text-teal-100'
                      : 'bg-teal-50 border-teal-200 text-teal-950'
                  }`}
                >
                  <strong>Klinik İpucu:</strong> {activeStep.pearl}
                </div>

                {activeStep.warning && (
                  <div
                    className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                      isDark
                        ? 'bg-rose-950/30 border-rose-800/80 text-rose-100'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <span>{activeStep.warning}</span>
                  </div>
                )}

                {/* Prev / Next Step Controls (Auto-scrolls back to top of next step) */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={stepIndex === 0}
                    onClick={() => goToStep(stepIndex - 1)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Önceki Adım
                  </button>

                  {stepIndex < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => goToStep(stepIndex + 1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Sonraki Adım
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('calculator')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Hesaplayıcıya Geç
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: COMPREHENSIVE ETIOLOGIES (CAUSES) MATRIX */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Table2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>
                    2. Etiyoloji ve Patofizyolojik Ayırıcı Tanı · {filteredEtiologies.length} Kategori Gösteriliyor
                  </span>
                </div>
                <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {pathway === 'hiponatremi'
                    ? 'Hiponatremi Sebepleri (8 Patofizyolojik Grup, İlaçlar & Laboratuvar İmzası)'
                    : 'Hipernatremi Sebepleri (8 Patofizyolojik Grup, DI & İyatrojenik Kaynaklar)'}
                </h3>
              </div>

              <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                {etiologyFilters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setEtiologyFilter(f.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      etiologyFilter === f.id
                        ? isDark
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
              {filteredEtiologies.map((row) => (
                <div key={row.id} className="p-4 space-y-2.5 text-xs">
                  <div className={`font-bold text-sm leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {row.categoryTitle}
                  </div>
                  <div
                    className={`px-2.5 py-1.5 rounded-lg font-mono tabular-nums text-[11px] leading-snug ${
                      isDark ? 'bg-sky-950/40 text-sky-300 border border-sky-800/40' : 'bg-sky-50 text-sky-900 border border-sky-200'
                    }`}
                  >
                    {row.labProfile}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    <strong className={isDark ? 'text-slate-200' : 'text-slate-700'}>Mekanizma: </strong>
                    {row.mechanism}
                  </p>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-200 list-disc pl-4 leading-relaxed">
                    {row.specificCauses.map((cause) => (
                      <li key={cause}>{cause}</li>
                    ))}
                  </ul>
                  <div
                    className={`p-2.5 rounded-lg text-[11px] leading-relaxed ${
                      isDark ? 'bg-slate-950/60 text-slate-300 border border-slate-800' : 'bg-slate-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    <strong className="text-teal-700 dark:text-teal-400">Anestezi &amp; YBÜ: </strong>
                    {row.perioperativeIcuNote}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (≥ md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[22%]">
                      Patofizyolojik Grup &amp; Mekanizma
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[30%]">
                      Spesifik Sebepler, İlaçlar &amp; Tablolar
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[18%]">
                      Laboratuvar İmzası (Posm · Uosm · UNa)
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[30%]">
                      Anestezi &amp; YBÜ Klinik Önemi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredEtiologies.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="py-3.5 px-4">
                        <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          {row.categoryTitle}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {row.mechanism}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <ul className="space-y-1 text-slate-700 dark:text-slate-200 list-disc pl-4 leading-relaxed">
                          {row.specificCauses.map((cause) => (
                            <li key={cause}>{cause}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[11px] text-sky-800 dark:text-sky-300 leading-relaxed">
                        {row.labProfile}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {row.perioperativeIcuNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 3: AWAKE vs ANESTHETIZED / SEDATED PATIENT COMPARISON */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-4 border-b space-y-1 ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <EyeOff className="w-3.5 h-3.5 text-rose-500" />
                <span>3. Klinik Prezentasyon ve Maskelenme · {activeProfile.name}</span>
              </div>
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {pathway === 'hiponatremi'
                  ? 'Hiponatremide Klinik Bulgular: Uyanık Hasta vs. Anestezili / Sedatize Hasta'
                  : 'Hipernatremide Klinik Bulgular: Uyanık Hasta vs. Anestezili / Sedatize Hasta'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
                {activeProfile.pathophysiologyNote}
              </p>
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
              {activeProfile.findings.map((row) => (
                <div key={row.system} className="p-4 space-y-2.5 text-xs">
                  <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {row.system}
                  </div>
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      isDark ? 'bg-sky-950/20 border-sky-800/40 text-slate-200' : 'bg-sky-50/60 border-sky-200 text-slate-800'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      {activeProfile.awakeTitle} ({activeProfile.awakeSubtitle})
                    </div>
                    <p className="leading-relaxed">{row.awakePresentation}</p>
                  </div>
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      isDark ? 'bg-rose-950/25 border-rose-800/40 text-slate-100' : 'bg-rose-50/70 border-rose-200 text-slate-900'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      {activeProfile.sedatedTitle} ({activeProfile.sedatedSubtitle})
                    </div>
                    <p className="leading-relaxed">{row.sedatedAnesthetizedPresentation}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (≥ md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[18%]">
                      Sistem / Alan
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[41%] text-sky-700 dark:text-sky-300">
                      {activeProfile.awakeTitle} ({activeProfile.awakeSubtitle})
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[41%] text-rose-700 dark:text-rose-300">
                      {activeProfile.sedatedTitle} ({activeProfile.sedatedSubtitle})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeProfile.findings.map((row) => (
                    <tr key={row.system} className="align-top">
                      <td className={`py-3.5 px-4 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.system}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200 leading-relaxed">
                        {row.awakePresentation}
                      </td>
                      <td
                        className={`py-3.5 px-4 leading-relaxed ${
                          isDark ? 'bg-rose-950/15 text-slate-100' : 'bg-rose-50/40 text-slate-900'
                        }`}
                      >
                        {row.sedatedAnesthetizedPresentation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 4: SIADH vs Cerebral Salt Wasting (CSW) vs Extrarenal Hypovolemia Comparison */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-4 border-b ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                4. Nöroanestezi &amp; YBÜ Ayırıcı Tanı: SIADH vs Serebral Tuz Kaybı (CSW) vs Ekstrarenal Hipovolemi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Her iki nörocerrahi tabloda da idrar Na⁺ yüksektir; ancak volüm durumu, FEurate seyri ve sıvı tedavisi birbirinin tam zıttıdır
              </p>
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
              {SIADH_VS_CSW_COMPARISON.map((row) => (
                <div key={row.parameter} className="p-4 space-y-2 text-xs">
                  <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {row.parameter}
                  </div>
                  <div className="space-y-1.5">
                    <div
                      className={`p-2.5 rounded-lg border ${
                        isDark ? 'bg-slate-950/60 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className="font-bold text-teal-700 dark:text-teal-400">SIADH: </span>
                      {row.siadh}
                    </div>
                    <div
                      className={`p-2.5 rounded-lg border ${
                        isDark ? 'bg-amber-950/25 border-amber-800/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'
                      }`}
                    >
                      <span className="font-bold">CSW (Tuz Kaybı): </span>
                      {row.csw}
                    </div>
                    <div
                      className={`p-2.5 rounded-lg border ${
                        isDark ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="font-bold text-sky-700 dark:text-sky-400">Ekstrarenal Hipovolemi: </span>
                      {row.hypovolemic}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (≥ md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={`border-b text-[11px] font-semibold ${
                      isDark
                        ? 'border-slate-800 text-slate-400 bg-slate-950/60'
                        : 'border-slate-200 text-slate-600 bg-slate-50'
                    }`}
                  >
                    <th className="py-2.5 px-4">Parametre</th>
                    <th className="py-2.5 px-4">SIADH (Uygunsuz ADH)</th>
                    <th className="py-2.5 px-4">Serebral Tuz Kaybı (CSW)</th>
                    <th className="py-2.5 px-4">Ekstrarenal Hipovolemi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SIADH_VS_CSW_COMPARISON.map((row) => (
                    <tr
                      key={row.parameter}
                      className={`align-top ${isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/70'}`}
                    >
                      <td className={`py-3 px-4 font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.parameter}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-200 leading-relaxed">{row.siadh}</td>
                      <td className="py-3 px-4 text-amber-800 dark:text-amber-300 font-medium leading-relaxed">
                        {row.csw}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">{row.hypovolemic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Hybrid Crown Jewel — Existing Adrogué-Madias Calculator + Live SVG Brain Simulator + Companion Bedside Tools */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          {context === 'treatments' ? (
            <>
              <SodiumCalculator isDark={isDark} hideReferences />
              <BrainOsmoticSimulator isDark={isDark} />
              <SodiumCompanionBedsideTools isDark={isDark} />
            </>
          ) : (
            <>
              <BrainOsmoticSimulator isDark={isDark} />
              <SodiumCalculator isDark={isDark} hideReferences />
              <SodiumCompanionBedsideTools isDark={isDark} />
            </>
          )}
        </div>
      )}

      {/* TAB 3: TR Fluids, dDAVP Clamp & Perioperative Anesthesia */}
      {activeTab === 'protocols' && <SodiumProtocolsAndFluidsPanel isDark={isDark} />}

      {/* TAB 4: 6 Clinical Cases */}
      {activeTab === 'cases' && (
        <SodiumCaseSimulatorPanel
          isDark={isDark}
          onJumpToTab={(nextTab) => setActiveTab(nextTab)}
        />
      )}

      {/* Unified Evidence-Based References Accordion (Single Source) */}
      <SodiumReferencesAccordion isDark={isDark} />
    </div>
  );
};
