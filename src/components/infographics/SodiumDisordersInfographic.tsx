import React, { useState, useEffect } from 'react';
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
  ArrowRight
} from 'lucide-react';
import {
  SODIUM_PATHWAYS,
  SodiumPathwayId,
  SodiumStepCategory,
  SIADH_VS_CSW_COMPARISON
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

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const steps = SODIUM_PATHWAYS[pathway];
  const activeStep = steps[stepIndex] || steps[0];

  useEffect(() => {
    if (activeTab !== 'pathway') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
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
      label: 'Karar Ağacı & Fizyoloji',
      shortLabel: 'Karar Ağacı',
      icon: <GitBranch className="w-4 h-4 shrink-0" />
    },
    {
      id: 'calculator',
      label: 'Adrogué-Madias & Beyin Simülatörü',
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
      label: 'Klinik Senaryo Simülatörü (5 Vaka)',
      shortLabel: '5 Vaka',
      icon: <Stethoscope className="w-4 h-4 shrink-0" />
    }
  ];

  return (
    <div className="space-y-6">
      {/* Unified Hybrid Studio Header & 4-Tab Bar */}
      <div
        className={`rounded-2xl border p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50/70 border-slate-200'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Anesteziyoloji &amp; Yoğun Bakım Melez Klinik Stüdyo</span>
              <span aria-hidden="true">·</span>
              <span>Adrogué–Madias · ESE 2014 · Sterns NEJM · Miller · Marino</span>
            </div>
            <h2
              className={`text-lg sm:text-xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Sodyum Bozukluklarına Yaklaşım
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
              6+6 adımlı hiponatremi/hipernatremi tanı-tedavi karar ağacı, canlı SVG beyin hücresi &amp; ODS simülatörü, entegre Adrogué–Madias kütle dengesi hesaplayıcısı, Furst/EWC ve TR %3 NaCl hazırlama araçları, dDAVP clamp protokolleri ve 5 klinik senaryo tek çatı altında.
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

      {/* TAB 1: 6+6 Interactive Decision Tree & SIADH vs CSW Matrix */}
      {activeTab === 'pathway' && (
        <div className="space-y-6">
          {/* Pathway Selector + Step Progress */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-5 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div
                className={`inline-flex p-1 rounded-xl border self-start ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSwitchPathway('hiponatremi')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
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
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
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

            {/* Two-Column Interactive Decision Tree */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left 5 cols: Step List */}
              <div className="lg:col-span-5 space-y-2">
                {steps.map((step, idx) => {
                  const isActive = idx === stepIndex;
                  const catStyle = getCategoryStyles(step.category, isActive);
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIndex(idx)}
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

              {/* Right 7 cols: Active Step Detail */}
              <div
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

                {/* Prev / Next Step Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={stepIndex === 0}
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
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
                      onClick={() => setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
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
                      Adrogué-Madias Hesaplayıcıya Geç
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SIADH vs Cerebral Salt Wasting (CSW) vs Extrarenal Hypovolemia Comparison */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div>
              <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Nöroanestezi &amp; YBÜ Ayırıcı Tanı: SIADH vs Serebral Tuz Kaybı (CSW) vs Ekstrarenal Hipovolemi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Her iki nörocerrahi tabloda da idrar Na⁺ yüksektir; ancak volüm durumu ve sıvı tedavisi birbirinin tam zıttıdır
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={`border-b text-[11px] font-semibold ${
                      isDark
                        ? 'border-slate-800 text-slate-400 bg-slate-950/60'
                        : 'border-slate-200 text-slate-600 bg-slate-50'
                    }`}
                  >
                    <th className="py-2.5 px-3">Parametre</th>
                    <th className="py-2.5 px-3">SIADH (Uygunsuz ADH)</th>
                    <th className="py-2.5 px-3">Serebral Tuz Kaybı (CSW)</th>
                    <th className="py-2.5 px-3">Ekstrarenal Hipovolemi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SIADH_VS_CSW_COMPARISON.map((row) => (
                    <tr
                      key={row.parameter}
                      className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/70'}
                    >
                      <td className={`py-2.5 px-3 font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.parameter}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-200">{row.siadh}</td>
                      <td className="py-2.5 px-3 text-amber-800 dark:text-amber-300 font-medium">
                        {row.csw}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.hypovolemic}</td>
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
              {/* Treatments entry: Clinician immediately gets the calculator first, then live brain visualizer & companion tools */}
              <SodiumCalculator isDark={isDark} hideReferences />
              <BrainOsmoticSimulator isDark={isDark} />
              <SodiumCompanionBedsideTools isDark={isDark} />
            </>
          ) : (
            <>
              {/* Infographics entry: Visual brain simulator leads, directly followed by the unified Adrogué-Madias calculator & companion tools */}
              <BrainOsmoticSimulator isDark={isDark} />
              <SodiumCalculator isDark={isDark} hideReferences />
              <SodiumCompanionBedsideTools isDark={isDark} />
            </>
          )}
        </div>
      )}

      {/* TAB 3: TR Fluids, dDAVP Clamp & Perioperative Anesthesia */}
      {activeTab === 'protocols' && <SodiumProtocolsAndFluidsPanel isDark={isDark} />}

      {/* TAB 4: 5 Clinical Cases */}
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
