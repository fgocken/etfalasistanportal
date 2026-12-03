import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  GitBranch,
  Activity,
  Syringe,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Info,
  CheckCircle2,
  ShieldAlert,
  Table2,
  EyeOff
} from 'lucide-react';
import {
  CALCIUM_PATHWAYS,
  CalciumPathwayId,
  EtiologyFilterGroup,
  HYPOCALCEMIA_ETIOLOGIES,
  HYPERCALCEMIA_ETIOLOGIES,
  DISORDER_CLINICAL_PROFILES,
  OR_VS_ICU_COMPARISON,
  StepCategory
} from './calciumDisordersData';
import { CalciumVisualSimulatorAndTools } from './CalciumVisualSimulatorAndTools';
import {
  CalciumDrugsAndCompatibilityPanel,
  CalciumCaseSimulatorPanel
} from './CalciumDrugsAndCasesPanels';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from './MobileStepNavigator';

interface CalciumDisordersInfographicProps {
  isDark: boolean;
}

type StudioTabId = 'pathway' | 'simulator' | 'drugs' | 'cases';

export const CalciumDisordersInfographic: React.FC<CalciumDisordersInfographicProps> = ({
  isDark
}) => {
  const [activeTab, setActiveTab] = useState<StudioTabId>('pathway');
  const [pathway, setPathway] = useState<CalciumPathwayId>('hipokalsemi');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [etiologyFilter, setEtiologyFilter] = useState<EtiologyFilterGroup>('all');
  const stepDetailRef = useRef<HTMLDivElement | null>(null);

  const steps = CALCIUM_PATHWAYS[pathway];
  const activeStep = steps[stepIndex] || steps[0];
  const activeProfile = DISORDER_CLINICAL_PROFILES[pathway];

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

  const allEtiologies =
    pathway === 'hipokalsemi' ? HYPOCALCEMIA_ETIOLOGIES : HYPERCALCEMIA_ETIOLOGIES;

  const filteredEtiologies = useMemo(() => {
    if (etiologyFilter === 'all') return allEtiologies;
    return allEtiologies.filter((row) => row.group === etiologyFilter);
  }, [allEtiologies, etiologyFilter]);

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
        setStepIndex((prev) => Math.min(CALCIUM_PATHWAYS[pathway].length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, pathway]);

  const handleSwitchPathway = (next: CalciumPathwayId) => {
    setPathway(next);
    setStepIndex(0);
    setEtiologyFilter('all');
  };

  const getCategoryStyles = (cat: StepCategory, isActive: boolean) => {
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

  const tabs: { id: StudioTabId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'pathway',
      label:
        pathway === 'hipokalsemi'
          ? 'Karar Ağacı, Sebepler & Klinik (Hipokalsemi)'
          : 'Karar Ağacı, Sebepler & Klinik (Hiperkalsemi)',
      shortLabel: 'Karar & Sebepler',
      icon: <GitBranch className="w-4 h-4 shrink-0" />
    },
    {
      id: 'simulator',
      label:
        pathway === 'hipokalsemi'
          ? 'EKG Simülatörü & Hipo Hesaplayıcılar'
          : 'EKG Simülatörü & Hiper Hesaplayıcılar',
      shortLabel: 'Simülatör',
      icon: <Activity className="w-4 h-4 shrink-0" />
    },
    {
      id: 'drugs',
      label:
        pathway === 'hipokalsemi'
          ? 'Replasman, TR Preparatlar & IV Hat'
          : '6 Basamaklı Tedavi & Kaçınılacak İlaçlar',
      shortLabel: 'Tedavi & Hat',
      icon: <Syringe className="w-4 h-4 shrink-0" />
    },
    {
      id: 'cases',
      label:
        pathway === 'hipokalsemi'
          ? 'Klinik Vaka Simülatörü (Hipokalsemi)'
          : 'Klinik Vaka Simülatörü (Hiperkalsemi)',
      shortLabel: 'Vaka Simülatörü',
      icon: <Stethoscope className="w-4 h-4 shrink-0" />
    }
  ];

  const etiologyFilters: { id: EtiologyFilterGroup; label: string }[] = [
    { id: 'all', label: 'Tümü (8 Grup)' },
    { id: 'surgical-endo', label: 'Cerrahi & Endokrin' },
    {
      id: 'icu-chelation',
      label: pathway === 'hipokalsemi' ? 'YBÜ & Şelasyon' : 'Malignite & YBÜ'
    },
    { id: 'renal-metabolic', label: 'Renal & Metabolik' },
    { id: 'drugs', label: 'İlaçlar & Psödo' }
  ];

  return (
    <div className="space-y-6">
      {/* Studio Header, Global Hipokalsemi / Hiperkalsemi Split & 4-Tab Bar */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50/70 border-slate-200'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Anesteziyoloji &amp; Yoğun Bakım Klinik Referans</span>
              <span aria-hidden="true">·</span>
              <span>Miller · Stoelting · Morgan–Mikhail · Marino · Irwin–Rippe</span>
            </div>
            <h2
              className={`text-lg sm:text-xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Kalsiyum Bozukluklarına Yaklaşım
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              Aşağıdan <strong>Hipokalsemi</strong> veya <strong>Hiperkalsemi</strong> tarafını seçin; karar ağacı, 8’er gruplu sebepler (etiyoloji) tablosu, uyanık vs. anestezili/sedatize hasta kliniği, EKG/pH simülatörü, yatak başı hesaplayıcılar, ilaç protokolleri ve vaka simülatörü seçiminize göre otomatik şekillenir.
            </p>
          </div>

          {/* GLOBAL TOP-LEVEL DISORDER SWITCHER: HIPOKALSEMI vs HIPERKALSEMI */}
          <div
            className={`p-1.5 rounded-2xl border grid grid-cols-1 sm:grid-cols-2 gap-1.5 shrink-0 ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
            }`}
            role="group"
            aria-label="Ana Kalsiyum Bozukluğu Seçimi"
          >
            <button
              type="button"
              onClick={() => handleSwitchPathway('hipokalsemi')}
              className={`px-3.5 sm:px-4 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                pathway === 'hipokalsemi'
                  ? isDark
                    ? 'bg-sky-600 border-sky-400 text-white'
                    : 'bg-sky-600 border-sky-700 text-white'
                  : isDark
                    ? 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold">
                1. HİPOKALSEMİ
              </div>
              <div
                className={`text-[11px] font-mono tabular-nums leading-snug ${
                  pathway === 'hipokalsemi'
                    ? 'text-sky-100'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                iCa²⁺ &lt; 1,10 mmol/L (&lt; 8,5 mg/dL)
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchPathway('hiperkalsemi')}
              className={`px-3.5 sm:px-4 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                pathway === 'hiperkalsemi'
                  ? isDark
                    ? 'bg-rose-600 border-rose-400 text-white'
                    : 'bg-rose-600 border-rose-700 text-white'
                  : isDark
                    ? 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold">
                2. HİPERKALSEMİ
              </div>
              <div
                className={`text-[11px] font-mono tabular-nums leading-snug ${
                  pathway === 'hiperkalsemi'
                    ? 'text-rose-100'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                iCa²⁺ &gt; 1,30 mmol/L (&gt; 10,5 mg/dL)
              </div>
            </button>
          </div>
        </div>

        {/* 4 Single-Line Studio Tabs */}
        <div
          role="tablist"
          aria-label="Kalsiyum Bozuklukları Stüdyo Sekmeleri"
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
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center sm:justify-start gap-2 whitespace-nowrap transition-colors cursor-pointer ${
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

      {/* TAB 1: DECISION TREE, ETIOLOGIES (CAUSES), AWAKE VS SEDATED & PHYSIOLOGY */}
      {activeTab === 'pathway' && (
        <div className="space-y-6">
          {/* SECTION 1: Interactive 6-Step Decision Tree for Active Disorder */}
          <div
            className={`rounded-2xl border overflow-x-clip ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 rounded-t-2xl ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  1. Algoritmik Yaklaşım · {activeProfile.rangeBadge}
                </div>
                <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {pathway === 'hipokalsemi'
                    ? 'Hipokalsemi 6 Adımlı Anestezi & YBÜ Karar Ağacı'
                    : 'Hiperkalsemi 6 Adımlı Anestezi & YBÜ Karar Ağacı'}
                </h3>
              </div>

              <div className="hidden lg:flex items-center gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">
                  Klavye ← / → destekli
                </span>
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => goToStep(stepIndex - 1)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isDark
                      ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Önceki</span>
                </button>
                <span className="font-mono tabular-nums text-xs font-semibold text-slate-600 dark:text-slate-300 min-w-[44px] text-center">
                  {stepIndex + 1} / {steps.length}
                </span>
                <button
                  type="button"
                  disabled={stepIndex === steps.length - 1}
                  onClick={() => goToStep(stepIndex + 1)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isDark
                      ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>Sonraki</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Mobile Sticky Mini Step Bar (< lg) — direct child so sticky tracks full card */}
            <MobileStickyStepBar
              steps={steps.map((s) => ({ id: s.id, shortTitle: s.title }))}
              stepIndex={stepIndex}
              onSelectStep={goToStep}
              isDark={isDark}
              accent={pathway === 'hiperkalsemi' ? 'rose' : 'sky'}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Flow Nodes (Desktop lg+ only — mobile uses Sticky Step Bar above) */}
              <div
                className={`hidden lg:block lg:col-span-6 p-5 space-y-2 lg:border-r ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                {steps.map((step, idx) => {
                  const isActive = idx === stepIndex;
                  const st = getCategoryStyles(step.category, isActive);
                  return (
                    <div key={step.id} className="space-y-1.5">
                      {idx > 0 && (
                        <div className="flex items-center gap-2 pl-4 text-[11px] text-slate-400 dark:text-slate-500">
                          <span aria-hidden="true">↓</span>
                          <span>{step.edge}</span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => goToStep(idx)}
                        className={`w-full p-3 rounded-xl border text-left transition-colors cursor-pointer ${st.node}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold">
                            {step.stepNumber}. {step.title}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${st.label}`}>
                            {st.icon}
                            <span>{step.categoryLabel}</span>
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {step.subtitle}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Detail Inspector (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
              <div
                ref={stepDetailRef}
                onTouchStart={swipeHandlers.onTouchStart}
                onTouchEnd={swipeHandlers.onTouchEnd}
                className={`lg:col-span-6 p-4 sm:p-5 flex flex-col justify-between gap-5 rounded-b-2xl lg:rounded-bl-none ${
                  isDark ? 'bg-slate-950/35' : 'bg-slate-50/40'
                }`}
              >
                <div className="space-y-4">
                  <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {pathway === 'hipokalsemi' ? 'Hipokalsemi Yolağı' : 'Hiperkalsemi Yolağı'} · Adım{' '}
                      {activeStep.stepNumber} / {steps.length}
                    </div>
                    <h3 className={`text-base sm:text-lg font-bold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {activeStep.stepNumber}. {activeStep.title}
                    </h3>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Eşik Değer / Hedef
                    </div>
                    <div
                      className={`text-xs sm:text-sm font-semibold font-mono tabular-nums ${
                        isDark ? 'text-sky-300' : 'text-sky-800'
                      }`}
                    >
                      {activeStep.threshold}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Textbook Gerekçesi
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                      {activeStep.rationale}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Pratik Uygulama ve Doz
                    </div>
                    <div
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed font-medium ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-100'
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                    >
                      {activeStep.action}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  {/* Bottom Prev / Next (Auto-scrolls back to top of next step) */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={stepIndex === 0}
                      onClick={() => goToStep(stepIndex - 1)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        isDark
                          ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Önceki Adım</span>
                    </button>
                    <span className="font-mono tabular-nums text-xs font-semibold text-slate-500">
                      {stepIndex + 1} / {steps.length}
                    </span>
                    <button
                      type="button"
                      disabled={stepIndex === steps.length - 1}
                      onClick={() => goToStep(stepIndex + 1)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        stepIndex === steps.length - 1
                          ? isDark
                            ? 'bg-slate-800 border-slate-700 text-slate-400'
                            : 'bg-slate-100 border-slate-200 text-slate-400'
                          : 'bg-teal-600 border-teal-600 text-white hover:bg-teal-700'
                      }`}
                    >
                      <span>Sonraki Adım</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="text-sky-600 dark:text-sky-400 font-semibold">Tanı</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">Karar</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-teal-700 dark:text-teal-400 font-semibold">Tedavi</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">Uyarı / Kurtarma</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('simulator')}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      EKG &amp; pH Simülatörünü Aç →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: COMPREHENSIVE ETIOLOGIES (CAUSES) TABLE FOR SELECTED DISORDER */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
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
                  {pathway === 'hipokalsemi'
                    ? 'Hipokalsemi Sebepleri (8 Ana Patofizyolojik Grup ve Laboratuvar Profili)'
                    : 'Hiperkalsemi Sebepleri (8 Ana Patofizyolojik Grup ve Laboratuvar Profili)'}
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
                  <div className="flex items-start justify-between gap-2">
                    <div className={`font-bold text-sm leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.categoryTitle}
                    </div>
                  </div>
                  <div
                    className={`px-2.5 py-1.5 rounded-lg font-mono tabular-nums text-[11px] leading-snug ${
                      isDark ? 'bg-sky-950/40 text-sky-300 border border-sky-800/40' : 'bg-sky-50 text-sky-900 border border-sky-200'
                    }`}
                  >
                    {row.labProfile}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    <strong className={isDark ? 'text-slate-200' : 'text-slate-700'}>Mekanizma:</strong> {row.mechanism}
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
                      Spesifik Sebepler ve Klinik Tablolar
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 w-[18%]">
                      Laboratuvar Profili (PTH · PO₄³⁻ · Mg²⁺ / D Vit)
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

          {/* SECTION 3: AWAKE vs ANESTHETIZED / SEDATED PATIENT COMPARISON (BOTH HYPOCALCEMIA & HYPERCALCEMIA) */}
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
              <div className="space-y-0.5">
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <EyeOff className="w-3.5 h-3.5 text-rose-500" />
                  <span>
                    3. Klinik Prezentasyon ve Maskelenme · {activeProfile.name} (6 Sistem Karşılaştırması)
                  </span>
                </div>
                <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {pathway === 'hipokalsemi'
                    ? 'Hipokalsemide Klinik Bulgular: Uyanık Hasta vs. Anestezili / Sedatize Hasta'
                    : 'Hiperkalsemide Klinik Bulgular: Uyanık Hasta vs. Anestezili / Sedatize Hasta'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
                  {activeProfile.pathophysiologyNote}
                </p>
              </div>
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
                      Uyanık Hasta ({activeProfile.awakeSubtitle})
                    </div>
                    <p className="leading-relaxed">{row.awakePresentation}</p>
                  </div>
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      isDark ? 'bg-rose-950/25 border-rose-800/40 text-slate-100' : 'bg-rose-50/70 border-rose-200 text-slate-900'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      Anestezili / Sedatize ({activeProfile.sedatedSubtitle})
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
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {row.awakePresentation}
                      </td>
                      <td
                        className={`py-3.5 px-4 leading-relaxed ${
                          isDark ? 'bg-rose-950/15 text-slate-200' : 'bg-rose-50/35 text-slate-800'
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

          {/* SECTION 4: PERIOPERATIVE ANESTHESIA vs ICU SPECIAL RULES FOR ACTIVE DISORDER */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div
              className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                4A. {activeProfile.name} · Perioperatif Anestezi Yönetimi (Ameliyathane)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                {activeProfile.perioperativeRules.map((rule) => (
                  <li key={rule.title}>
                    <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>{rule.title}:</strong>{' '}
                    {rule.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-xs font-bold text-teal-700 dark:text-teal-400">
                4B. {activeProfile.name} · Yoğun Bakım (YBÜ) Özel Kuralları
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                {activeProfile.icuRules.map((rule) => (
                  <li key={rule.title}>
                    <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>{rule.title}:</strong>{' '}
                    {rule.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SECTION 5: Common Physiology & OR vs ICU Summary Comparison Matrix */}
          <div className="space-y-3">
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              5. Fizyoloji ve Ölçüm İlkeleri (Anestezi &amp; YBÜ Ortak Temel)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Plazma Fraksiyonları
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>%45–50</strong> İyonize (serbest, biyolojik aktif) · <strong>%40</strong> Albümine bağlı · <strong>%10–15</strong> Anyonlarla kompleks (sitrat, fosfat, laktat, HCO₃⁻).
                </p>
              </div>
              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Altın Standart: Doğrudan iCa²⁺
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Normal aralık <span className="font-mono tabular-nums font-semibold">1,10–1,30 mmol/L</span>. Hem ameliyathanede hem YBÜ’de tanı ve titrasyon yalnızca kan gazından ölçülen <strong>iCa²⁺</strong> ile yapılır.
                </p>
              </div>
              <div
                className={`p-4 rounded-2xl border space-y-1.5 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Asit-Baz ve Ventilasyon Kuralı
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Kan pH’sındaki her <strong>+0,1 artış</strong> (alkaloz/hiperventilasyon), iCa²⁺ düzeyini <strong>0,04–0,05 mmol/L düşürür</strong>; asidozda (hipoventilasyon) aynı oranda yükseltir.
                </p>
              </div>
            </div>
          </div>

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
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                6. Hipokalsemi vs. Hiperkalsemi Hızlı Karşılaştırma Özeti (Seçili Taraf Vurgulanmıştır)
              </h3>
            </div>

            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
              {OR_VS_ICU_COMPARISON.map((row) => (
                <div key={row.parameter} className="p-4 space-y-2 text-xs">
                  <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {row.parameter}
                  </div>
                  <div
                    className={`p-2.5 rounded-xl border space-y-0.5 ${
                      pathway === 'hipokalsemi'
                        ? isDark
                          ? 'bg-sky-950/30 border-sky-500/40 text-slate-100'
                          : 'bg-sky-50/80 border-sky-300 text-slate-900'
                        : isDark
                          ? 'bg-slate-950/40 border-slate-800 text-slate-300'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      Hipokalsemi (&lt; 1,10 mmol/L) {pathway === 'hipokalsemi' ? '· [SEÇİLİ]' : ''}
                    </div>
                    <p className="leading-relaxed">{row.hypocalcemia}</p>
                  </div>
                  <div
                    className={`p-2.5 rounded-xl border space-y-0.5 ${
                      pathway === 'hiperkalsemi'
                        ? isDark
                          ? 'bg-rose-950/30 border-rose-500/40 text-slate-100'
                          : 'bg-rose-50/80 border-rose-300 text-slate-900'
                        : isDark
                          ? 'bg-slate-950/40 border-slate-800 text-slate-300'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      Hiperkalsemi (&gt; 1,30 mmol/L) {pathway === 'hiperkalsemi' ? '· [SEÇİLİ]' : ''}
                    </div>
                    <p className="leading-relaxed">{row.hypercalcemia}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table (≥ md) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                      Parametre
                    </th>
                    <th
                      className={`py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 text-sky-700 dark:text-sky-300 ${
                        pathway === 'hipokalsemi'
                          ? isDark
                            ? 'bg-sky-950/35'
                            : 'bg-sky-50/80'
                          : ''
                      }`}
                    >
                      Hipokalsemi (iCa²⁺ &lt; 1,10 mmol/L) {pathway === 'hipokalsemi' ? '· [SEÇİLİ]' : ''}
                    </th>
                    <th
                      className={`py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 text-rose-700 dark:text-rose-300 ${
                        pathway === 'hiperkalsemi'
                          ? isDark
                            ? 'bg-rose-950/35'
                            : 'bg-rose-50/80'
                          : ''
                      }`}
                    >
                      Hiperkalsemi (iCa²⁺ &gt; 1,30 mmol/L) {pathway === 'hiperkalsemi' ? '· [SEÇİLİ]' : ''}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {OR_VS_ICU_COMPARISON.map((row) => (
                    <tr key={row.parameter} className="align-top">
                      <td className={`py-3.5 px-4 font-bold whitespace-nowrap ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.parameter}
                      </td>
                      <td
                        className={`py-3.5 px-4 leading-relaxed ${
                          pathway === 'hipokalsemi'
                            ? isDark
                              ? 'bg-sky-950/20 text-slate-100 font-medium'
                              : 'bg-sky-50/45 text-slate-900 font-medium'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {row.hypocalcemia}
                      </td>
                      <td
                        className={`py-3.5 px-4 leading-relaxed ${
                          pathway === 'hiperkalsemi'
                            ? isDark
                              ? 'bg-rose-950/20 text-slate-100 font-medium'
                              : 'bg-rose-50/45 text-slate-900 font-medium'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {row.hypercalcemia}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VISUAL SIMULATOR & DISORDER-SHAPED CALCULATORS */}
      {activeTab === 'simulator' && (
        <CalciumVisualSimulatorAndTools isDark={isDark} activeDisorder={pathway} />
      )}

      {/* TAB 3: PROTOCOLS, AVOID MATRIX, TR PREPARATIONS & IV INCOMPATIBILITY */}
      {activeTab === 'drugs' && (
        <CalciumDrugsAndCompatibilityPanel isDark={isDark} activeDisorder={pathway} />
      )}

      {/* TAB 4: CLINICAL SCENARIO SIMULATOR (SHAPED BY ACTIVE DISORDER) */}
      {activeTab === 'cases' && (
        <CalciumCaseSimulatorPanel isDark={isDark} activeDisorder={pathway} />
      )}

      {/* Academic Reference Footer */}
      <div
        className={`pt-4 border-t text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <span>
          Referanslar: Miller’s <em>Anesthesia</em> · Stoelting’s <em>Anesthesia and Coexisting Disease</em> · Morgan &amp; Mikhail · Marino’s <em>The ICU Book</em> · Irwin &amp; Rippe
        </span>
        <span>Anestezi &amp; YBÜ Klinik Karar Destek Stüdyosu</span>
      </div>
    </div>
  );
};
