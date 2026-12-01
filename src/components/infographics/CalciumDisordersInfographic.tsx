import React, { useState, useEffect } from 'react';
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
  ShieldAlert
} from 'lucide-react';
import {
  CALCIUM_PATHWAYS,
  CalciumPathwayId,
  OR_VS_ICU_COMPARISON,
  StepCategory
} from './calciumDisordersData';
import { CalciumVisualSimulatorAndTools } from './CalciumVisualSimulatorAndTools';
import {
  CalciumDrugsAndCompatibilityPanel,
  CalciumCaseSimulatorPanel
} from './CalciumDrugsAndCasesPanels';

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

  const steps = CALCIUM_PATHWAYS[pathway];
  const activeStep = steps[stepIndex] || steps[0];

  useEffect(() => {
    if (activeTab !== 'pathway') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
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
      label: 'Karar Ağacı & Fizyoloji',
      shortLabel: 'Karar Ağacı',
      icon: <GitBranch className="w-4 h-4 shrink-0" />
    },
    {
      id: 'simulator',
      label: 'EKG Simülatörü & Hesaplayıcılar',
      shortLabel: 'Simülatör',
      icon: <Activity className="w-4 h-4 shrink-0" />
    },
    {
      id: 'drugs',
      label: 'TR Preparatlar & IV Geçimsizlik',
      shortLabel: 'TR Doz & Hat',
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
      {/* Studio Header & 4-Tab Bar */}
      <div
        className={`rounded-2xl border p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50/70 border-slate-200'
        }`}
      >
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
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
            Perioperatif anestezi yönetimi (anestezik etkileşimler, ventilasyon, NMB/TOF, cerrahi pozisyonlama) ile yoğun bakım yaklaşımını (sepsis paradoksu, RCA-CRRT, basamaklı tedavi), canlı EKG/pH simülatörünü ve Türkiye preparatlarının 7 temel endikasyonunu birleştiren etkileşimli klinik stüdyo.
          </p>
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

      {/* TAB 1: DECISION TREE & PHYSIOLOGY */}
      {activeTab === 'pathway' && (
        <div className="space-y-6">
          {/* Interactive Decision Tree */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="inline-flex p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 gap-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={pathway === 'hipokalsemi'}
                  onClick={() => handleSwitchPathway('hipokalsemi')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    pathway === 'hipokalsemi'
                      ? isDark
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Hipokalsemi Yolağı (6 Adım)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pathway === 'hiperkalsemi'}
                  onClick={() => handleSwitchPathway('hiperkalsemi')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    pathway === 'hiperkalsemi'
                      ? isDark
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Hiperkalsemi Yolağı (6 Adım)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden md:inline text-[11px] text-slate-500 dark:text-slate-400 mr-1">
                  Klavye ← / → destekli
                </span>
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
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
                  onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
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

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Flow Nodes */}
              <div
                className={`lg:col-span-6 p-5 space-y-2 lg:border-r ${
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
                        onClick={() => setStepIndex(idx)}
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

              {/* Right Detail Inspector */}
              <div
                className={`lg:col-span-6 p-5 flex flex-col justify-between gap-5 ${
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

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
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

          {/* 1. Physiology & Measurement Principles */}
          <div className="space-y-3">
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              1. Fizyoloji ve Ölçüm İlkeleri (Anestezi &amp; YBÜ Ortak Temel)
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
                  Düzeltilmiş Kalsiyum Tuzağı
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Klasik albümin düzeltme formülü kritik ve cerrahi hastalarda <strong>güvenilmezdir</strong>. Hipoalbüminemi, pH kaymaları ve sitrat yükü gerçek tabloyu maskeler.
                </p>
              </div>
            </div>

            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed ${
                isDark
                  ? 'bg-sky-950/30 border-sky-500/30 text-sky-100'
                  : 'bg-sky-50 border-sky-200 text-sky-950'
              }`}
            >
              <strong>Asit-Baz ve Ventilasyon İlişkisi:</strong> Hidrojen iyonları albümin bağlanma bölgeleri için kalsiyumla yarışır. Kan pH’sındaki her <strong>+0,1 birimlik artış</strong> (alkaloz), iCa²⁺ düzeyini yaklaşık <strong>0,04–0,05 mmol/L düşürür</strong>; asidozda aynı oranda yükselir. Bu nedenle mekanik ventilasyon ayarları iCa²⁺’yı doğrudan etkiler.
            </div>
          </div>

          {/* 2. Symptomatic Hypocalcemia (Awake vs Anesthetized) */}
          <div className="space-y-3">
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              2. Semptomatik Hipokalsemi: Uyanık vs. Anestezili / Sedatize Hasta
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`p-5 rounded-2xl border space-y-2.5 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Uyanık Hastada (Klasik Nöromüsküler Tablo)
                  </h4>
                  <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                    Servis / Post-op
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                  <li>
                    <strong>Erken bulgular:</strong> Ağız çevresinde (perioral), el ve ayak parmak uçlarında uyuşma/karıncalanma (parestezi), kas krampları.
                  </li>
                  <li>
                    <strong>Tetani:</strong> Karpopedal spazm (ebelik eli), <strong>Chvostek</strong> (fasiyal sinir perküsyonuyla yüz seğirmesi) ve <strong>Trousseau</strong> (manşon sistolik +20 mmHg’de 3 dk şişirilince karpopedal spazm) pozitifliği.
                  </li>
                  <li>
                    <strong>Hayatı tehdit eden bulgular:</strong> <strong>Laringospazm</strong> (stridor, üst hava yolu obstrüksiyonu), bronkospazm, jeneralize tonik-klonik nöbetler, konfüzyon/deliryum.
                  </li>
                </ul>
              </div>

              <div
                className={`p-5 rounded-2xl border space-y-2.5 ${
                  isDark ? 'bg-slate-900 border-rose-500/30' : 'bg-white border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Anestezili / Sedatize Hastada (Maskelenmiş Tablo)
                  </h4>
                  <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                    Ameliyathane / YBÜ
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Kas gevşeticiler ve sedatifler parestezi ile tetaniyi tamamen gizler; tanı şu bulgularla konur:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                  <li>
                    <strong>Kardiyovasküler:</strong> Vazopresörlere dirençli hipotansiyon, kardiyak debi düşüklüğü, bradikardi.
                  </li>
                  <li>
                    <strong>EKG:</strong> ST segment uzamasına bağlı <strong>QTc uzaması</strong> (&gt; 450–470 ms) ve <em>Torsades de Pointes</em> riski.
                  </li>
                  <li>
                    <strong>Hava yolu &amp; Hemostaz:</strong> Ekstübasyon sonrası açıklanamayan <strong>laringospazm / stridor</strong>; ağır hipokalsemide (<span className="font-mono">iCa²⁺ &lt; 0,80 mmol/L</span>) koagülopatiye yatkınlık.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. Perioperative vs ICU Special Rules (Hypo & Hyper) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div
              className={`p-5 rounded-2xl border space-y-2.5 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                Hipokalsemi · Perioperatif &amp; YBÜ Kuralları
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                <li>
                  <strong>Preop Erteleme:</strong> Semptom, QTc uzaması veya <span className="font-mono">iCa²⁺ &lt; 0,90 mmol/L</span> varsa elektif cerrahi ertelenip IV optimize edilir.
                </li>
                <li>
                  <strong>Anestezikler &amp; NMB:</strong> Volatil ve propofolün negatif inotropisi şiddetlenir; non-depolarizan NMB potansiyalize olur/uzar (TOF şart).
                </li>
                <li>
                  <strong>Sepsis Paradoksu (Marino):</strong> <span className="font-mono">iCa²⁺ &lt; 0,80–0,90</span> veya semptom kesin tedavi edilir; sepsiste <span className="font-mono">&gt; 0,80</span> iken rutin agresif bolus mortaliteyi azaltmaz.
                </li>
                <li>
                  <strong>RCA-CRRT:</strong> Filtre <span className="font-mono">0,25–0,35</span>, sistemik <span className="font-mono">1,10–1,20 mmol/L</span>; <strong>Total Ca / iCa²⁺ &gt; 2,5</strong> sitrat birikimidir.
                </li>
              </ul>
            </div>

            <div
              className={`p-5 rounded-2xl border space-y-2.5 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                Hiperkalsemi · Perioperatif &amp; Kriz Kuralları
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 leading-relaxed">
                <li>
                  <strong>Preop Erteleme:</strong> Total Ca &gt; 12 mg/dL veya semptomatik hiperkalsemi elektif cerrahiye kontrendikedir (&gt; 14 mg/dL = hiperkalsemik kriz).
                </li>
                <li>
                  <strong>Pozisyonlama &amp; Sıvı:</strong> Litik lezyonlarda patolojik kırık riski; yalnız <strong>%0,9 NaCl</strong> kullanılır (Ringer Laktat kullanılmaz).
                </li>
                <li>
                  <strong>Kardiyak &amp; NMB:</strong> QTc kısalması, PR uzaması, Osborn (J) dalgaları, AV blok ve yüksek <strong>digoksin toksisitesi</strong> riski; NMB yanıtı öngörülemez.
                </li>
                <li>
                  <strong>Klinik Kriz:</strong> Nefrojenik Dİ → poliüri → ağır hipovolemi/ABH, letarji/koma, paralitik ileus ve akut pankreatit.
                </li>
              </ul>
            </div>
          </div>

          {/* 4. OR vs ICU Summary Comparison Matrix */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div
              className={`px-5 py-4 border-b ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ameliyathane (Anestezi) vs. Yoğun Bakım Özet Karşılaştırma Matrisi
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-700'}>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800">
                      Parametre
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 text-sky-700 dark:text-sky-300">
                      Hipokalsemi (iCa²⁺ &lt; 1,10 mmol/L)
                    </th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200 dark:border-slate-800 text-rose-700 dark:text-rose-300">
                      Hiperkalsemi (iCa²⁺ &gt; 1,35 mmol/L)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {OR_VS_ICU_COMPARISON.map((row) => (
                    <tr key={row.parameter} className="align-top">
                      <td className={`py-3.5 px-4 font-bold whitespace-nowrap ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {row.parameter}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {row.hypocalcemia}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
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

      {/* TAB 2: VISUAL SIMULATOR & CALCULATORS */}
      {activeTab === 'simulator' && <CalciumVisualSimulatorAndTools isDark={isDark} />}

      {/* TAB 3: TR PREPARATIONS, PROTOCOLS, 7 INDICATIONS & IV INCOMPATIBILITY */}
      {activeTab === 'drugs' && <CalciumDrugsAndCompatibilityPanel isDark={isDark} />}

      {/* TAB 4: CLINICAL SCENARIO SIMULATOR */}
      {activeTab === 'cases' && <CalciumCaseSimulatorPanel isDark={isDark} />}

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
