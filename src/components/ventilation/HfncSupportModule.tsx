import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Baby,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flame,
  GitBranch,
  HelpCircle,
  Home,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Stethoscope,
  Wind,
  XCircle
} from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from '../infographics/MobileStepNavigator';
import {
  VentilationMobileStickyTabBar,
  VentilationSectionFooterNav,
  scrollToVentilationTabTop
} from './VentilationSectionNav';
import {
  HFNC_CLINICAL_CASES,
  HFNC_COMPONENTS,
  HFNC_COMPLICATIONS,
  HFNC_CONTRAINDICATIONS,
  HFNC_DISEASE_SETTINGS,
  HFNC_EVIDENCE_MATRIX,
  HFNC_FIVE_MECHANISMS,
  HFNC_REFERENCES,
  HFNC_ROX_THRESHOLDS,
  HFNC_VS_NIV_ROWS
} from './hfncSupportData';
import {
  HfncCalculatorSuite,
  HfncDecisionWizard,
  HfncPhysiologySimulator,
  HfncWeaningEvaluator
} from './HfncCalculatorsAndSimulators';

interface HfncSupportModuleProps {
  isDark: boolean;
}

type HfncMainTab =
  | 'physiology'
  | 'evidence_ards'
  | 'setup_weaning'
  | 'rox_calculators'
  | 'periop_cases';

const SETUP_15M_ITEMS: string[] = [
  'Acil entübasyon veya birinci basamak NIV endikasyonu (asidotik KOAH pH ≤ 7,35 veya AKPÖ) dışlandı.',
  'Nemlendirici su haznesi YALNIZCA steril distile su ile dolduruldu (izotonik salin kesinlikle konmadı!); hedef 37 °C (veya 34 °C) seçildi.',
  'Nazal kanül dış çapının burun deliği (nares) iç çapının <%50’si olduğu doğrulandı; kulak arkası bası koruması yapıldı.',
  'Isıtmalı devre hasta baş seviyesinden aşağı eğimli konumlandırıldı (rainout / su sıçraması önlemi).',
  'Hasta 30–45° yarı oturur pozisyona alındı ve dinamik PEEP için "ağız kapalı, burundan soluma" eğitimi verildi.',
  'Hedef SpO₂ aralığı (%92–96 / %94–98 veya KOAH/OHS’de %88–92) ve tavan tedavi planı (Tam Kod vs DNI) dosyaya kaydedildi.',
  '2. saat ROX / ROX-HR (ve hiperkapni riski varsa 1. saat kontrol AKG) değerlendirme saati ekipçe planlandı.'
];

const REEVAL_2H_6H_ITEMS: string[] = [
  '2. saat ROX İndeksi hesaplandı mı? (< 2,85 acil eskalasyon alarmı; ≥ 4,88 olumlu yanıt).',
  'Taşikardi eşlik ediyorsa ROX-HR [(ROX / KH) × 100] kontrol edildi mi? (< 6,80 gizli yorgunluk/sepsis işareti!).',
  'Solunum sayısı (< 25–28/dk yönelimi), skalen/sternokleidomastoid kas çekilmesi ve torakoabdominal senkroni değerlendirildi mi?',
  '6. saat ROX trendi kontrol edildi mi? (< 3,47 veya 2. → 6. saat arası düşüş trendi varsa entübasyon geciktirilmemeli!).',
  'Hiperkapni riski olan hastada kontrol AKG alındı mı? (pH ≤ 7,35 ise HFNO kesilip BiPAP ST’ye geçildi mi?).',
  'Uyanık, koopere orta AHRF hastasında ≥ 8 saat/gün Uyanık Pron (Awake Prone) pozisyonlama değerlendirildi mi?',
  'Yanıtsız hastada 48 saati aşmadan erken kontrollü entübasyon kararı verildi mi? (Kang 2015 mortalite kuralı!).'
];

export const HfncSupportModule: React.FC<HfncSupportModuleProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<HfncMainTab>('physiology');
  const [checked15m, setChecked15m] = useState<Record<number, boolean>>({});
  const [checkedReeval, setCheckedReeval] = useState<Record<number, boolean>>({});
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});
  const [showRefs, setShowRefs] = useState<boolean>(false);

  const tabContentTopRef = useRef<HTMLDivElement | null>(null);
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  const selectMainTab = (nextTabId: string) => {
    setActiveTab(nextTabId as HfncMainTab);
    requestAnimationFrame(() => {
      scrollToVentilationTabTop(tabContentTopRef.current);
    });
  };

  const selectCase = (idx: number, shouldScroll = true) => {
    const clamped = Math.max(0, Math.min(HFNC_CLINICAL_CASES.length - 1, idx));
    setActiveCaseIdx(clamped);
    if (shouldScroll) {
      requestAnimationFrame(() => {
        scrollToCardTop(caseCardRef.current);
      });
    }
  };

  const caseSwipeHandlers = useHorizontalSwipe(
    () => selectCase(activeCaseIdx + 1, true),
    () => selectCase(activeCaseIdx - 1, true)
  );

  const mobileCaseSteps = useMemo(
    () =>
      HFNC_CLINICAL_CASES.map((c) => ({
        id: c.id,
        shortTitle: c.shortTag
      })),
    []
  );

  const solvedCorrectCount = useMemo(() => {
    return HFNC_CLINICAL_CASES.reduce((acc, c) => {
      const picked = caseAnswers[c.id];
      const opt = c.options.find((o) => o.id === picked);
      return acc + (opt?.isCorrect ? 1 : 0);
    }, 0);
  }, [caseAnswers]);

  const count15m = Object.values(checked15m).filter(Boolean).length;
  const countReeval = Object.values(checkedReeval).filter(Boolean).length;

  const TABS: {
    id: HfncMainTab;
    shortLabel: string;
    fullLabel: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'physiology',
      shortLabel: '1 · Fizyoloji & PEEP',
      fullLabel: '1 · Fizyoloji, PEEP Simülatörü & NIV Farkı',
      icon: Wind
    },
    {
      id: 'evidence_ards',
      shortLabel: '2 · Karar, ARDS & Pron',
      fullLabel: '2 · Karar Ağacı, 2024 ARDS & Uyanık Pron',
      icon: GitBranch
    },
    {
      id: 'setup_weaning',
      shortLabel: '3 · Kurulum & Weaning',
      fullLabel: '3 · Kurulum, VMN Aerosol, HFT & Weaning',
      icon: Sliders
    },
    {
      id: 'rox_calculators',
      shortLabel: '4 · ROX & Tüp Süresi',
      fullLabel: '4 · ROX / ROX-HR & O₂ Tüp Hesaplayıcı',
      icon: Activity
    },
    {
      id: 'periop_cases',
      shortLabel: '5 · THRIVE & 6 Vaka',
      fullLabel: '5 · THRIVE / Anestezi, H-HFNO & 6 Vaka',
      icon: Stethoscope
    }
  ];

  const activeCase = HFNC_CLINICAL_CASES[activeCaseIdx] || HFNC_CLINICAL_CASES[0];
  const selectedCaseOptionId = caseAnswers[activeCase.id];
  const selectedCaseOption = activeCase.options.find((o) => o.id === selectedCaseOptionId);

  return (
    <div className="space-y-6">
      {/* =====================================================================
          HERO HEADER
         ===================================================================== */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 relative overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border-slate-800'
            : 'bg-gradient-to-br from-white via-cyan-50/40 to-sky-50/30 border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${
                  isDark
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                    : 'bg-cyan-100 text-cyan-800 border-cyan-200'
                }`}
              >
                <Wind className="w-3.5 h-3.5" />
                Solunumsal Destek · Modül 03
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                  isDark
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                ERS 2022 · ESICM 2023 · Global ARDS 2024 · RENOVATE 2025 · SOHO 2026
              </span>
            </div>

            <h1
              className={`text-xl sm:text-2xl lg:text-3xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Yüksek Akımlı Nazal Oksijen Tedavisi (HFNO / HFNC): Klinik Rehber &amp; ROX Stüdyosu
            </h1>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              37 °C aktif nemlendirilmiş yüksek akım mekaniği, canlı <strong>PIFR / oda havası sürüklenmesi / dinamik PEEP / Trakeostomi (HFT)</strong> simülatörü, <strong>2024 Küresel ARDS (≥ 30 L/dk) &amp; Uyanık Pron</strong> rehberi, <strong>&quot;Önce FiO₂, Sonra Akım&quot;</strong> weaning değerlendiricisi, <strong>ROX / ROX-HR &amp; türbinli O₂ tüp süresi</strong> hesaplayıcıları ve <strong>THRIVE havayolu yangını / PaCO₂ güvenliği</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 shrink-0">
            {[
              { label: 'Fizyolojik Nem', value: '37 °C · 44 mg/L' },
              { label: 'Kanül Çap Kuralı', value: '< %50 Burun Deliği' },
              { label: 'ROX Başarı Eşiği', value: '≥ 4,88 (2/6/12. sa)' },
              { label: 'Global ARDS Eşiği', value: 'HFNO ≥ 30 L/dk' }
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-xl border px-3 py-2 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white/90 border-slate-200'
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  {stat.label}
                </div>
                <div
                  className={`text-xs font-mono font-extrabold mt-0.5 ${
                    isDark ? 'text-cyan-300' : 'text-cyan-800'
                  }`}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Link Triad Strip */}
        <div
          className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${
            isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200/80 text-slate-600'
          }`}
        >
          <span className="font-semibold">Solunumsal Destek Serisi:</span>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=oxygen-therapy"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-sky-300 hover:border-sky-500/50'
                : 'bg-white border-slate-200 text-sky-700 hover:border-sky-400'
            }`}
          >
            Modül 01 · Oksijen Tedavisi &amp; Hedef SpO₂
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=niv"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-teal-300 hover:border-teal-500/50'
                : 'bg-white border-slate-200 text-teal-700 hover:border-teal-400'
            }`}
          >
            Modül 02 · NIV &amp; HFNC+NIV Hibrit Kombinasyonu
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=imv"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-emerald-300 hover:border-emerald-500/50'
                : 'bg-white border-slate-200 text-emerald-700 hover:border-emerald-400'
            }`}
          >
            Modül 04 · İnvaziv Mekanik Ventilasyon (IMV)
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=abg"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-indigo-300 hover:border-indigo-500/50'
                : 'bg-white border-slate-200 text-indigo-700 hover:border-indigo-400'
            }`}
          >
            Kan Gazı (AKG) Analizörü
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
        </div>
      </div>

      {/* =====================================================================
          5-TAB NAVIGATION BAR (Sticky on mobile < lg, 5-col grid on desktop lg+)
         ===================================================================== */}
      <VentilationMobileStickyTabBar
        tabs={TABS}
        activeTabId={activeTab}
        onSelectTab={selectMainTab}
        isDark={isDark}
        accent="cyan"
      />

      <div
        className={`hidden lg:grid lg:grid-cols-5 rounded-2xl border p-1.5 gap-1.5 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100/90 border-slate-200'
        }`}
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectMainTab(tab.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? isDark
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-white text-cyan-800 shadow-sm border border-cyan-200'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="xl:hidden truncate">{tab.shortLabel}</span>
              <span className="hidden xl:inline truncate">{tab.fullLabel}</span>
            </button>
          );
        })}
      </div>

      <div ref={tabContentTopRef} />

      {/* =====================================================================
          TAB 1: FİZYOLOJİ, SİMÜLATÖR, KONTRENDİKASYONLAR & HFNO vs NIV
         ===================================================================== */}
      {activeTab === 'physiology' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 1A. 4 Mandatory Components */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-cyan-500">DONANIM VE TANIM</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                HFNO / HFNC Sisteminin 4 Zorunlu Bileşeni (20–70 L/dk · 37 °C · 44 mg H₂O/L)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {HFNC_COMPONENTS.map((comp) => (
                <div
                  key={comp.num}
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    isDark ? 'bg-slate-950/65 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-black bg-cyan-600 text-white">
                    {comp.num}
                  </span>
                  <h3 className={`text-sm font-extrabold pt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {comp.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {comp.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 1B. 5 Physiological Mechanisms */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-teal-500">MAURI VE ARK. (AJRCCM 2017) · NUNN &amp; LUMB</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Klinik Etkinliği Açıklayan 5 Temel Fizyolojik Mekanizma
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HFNC_FIVE_MECHANISMS.map((m, idx) => (
                <div
                  key={m.code}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                  } ${isDark ? 'bg-slate-950/65 border-slate-800' : 'bg-slate-50/70 border-slate-200'}`}
                >
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono font-bold text-cyan-500">{m.code}</div>
                    <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {m.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {m.summary}
                    </p>
                  </div>
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      isDark
                        ? 'bg-cyan-950/30 border-cyan-800/40 text-cyan-200'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-950'
                    }`}
                  >
                    <strong>Klinik Çıkarım:</strong> {m.clinicalPearl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1C. Interactive Physiology, Entrainment & Dynamic PEEP / HFT Simulator */}
          <HfncPhysiologySimulator isDark={isDark} />

          {/* 1D. Contraindications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {HFNC_CONTRAINDICATIONS.map((group) => {
              const isAbs = group.type === 'absolute';
              return (
                <div
                  key={group.type}
                  className={`rounded-2xl border p-5 space-y-3 ${
                    isAbs
                      ? isDark
                        ? 'bg-rose-950/25 border-rose-800/50'
                        : 'bg-rose-50/50 border-rose-200'
                      : isDark
                        ? 'bg-amber-950/20 border-amber-800/50'
                        : 'bg-amber-50/50 border-amber-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isAbs ? (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    ) : (
                      <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
                    )}
                    <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {group.badge}
                    </h3>
                  </div>

                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`text-xs leading-relaxed flex items-start gap-2 ${
                          isDark ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                            isAbs ? 'bg-rose-500' : 'bg-amber-500'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`rounded-xl border p-3 text-xs leading-relaxed ${
                      isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <strong>Fizyopatolojik Gerekçe:</strong> {group.rationale}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 1E. HFNO vs NIV Comparison (Mobile Stacked Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-cyan-500">YATAK BAŞI KARŞILAŞTIRMA</div>
                <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  HFNO / HFNC vs Non-İnvaziv Ventilasyon (BiPAP / CPAP)
                </h2>
              </div>
              <PortalLink
                href="#arac=mechanical-ventilation&sub=niv"
                className="inline-flex items-center gap-1 text-xs font-bold text-cyan-500 hover:underline"
              >
                Modül 02 · NIV Rehberine Git <ExternalLink className="w-3.5 h-3.5" />
              </PortalLink>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {HFNC_VS_NIV_ROWS.map((r) => (
                <div
                  key={r.parameter}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className={`text-xs font-black uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {r.parameter}
                  </div>
                  <div className={`p-2 rounded-lg border text-xs ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className="font-bold text-cyan-500">HFNO: </span>
                    <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{r.hfnc}</span>
                  </div>
                  <div className={`p-2 rounded-lg border text-xs ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className="font-bold text-sky-500">NIV: </span>
                    <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{r.niv}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-56">Parametre</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400">
                      HFNO / HFNC
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-sky-600 dark:text-sky-400">
                      NIV (BiPAP / CPAP)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HFNC_VS_NIV_ROWS.map((r) => (
                    <tr
                      key={r.parameter}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-bold align-top">{r.parameter}</td>
                      <td className="p-3 align-top leading-relaxed">{r.hfnc}</td>
                      <td className="p-3 align-top leading-relaxed">{r.niv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: KARAR AĞACI, 2024 GLOBAL ARDS, UYANIK PRON & KANIT MATRİSİ
         ===================================================================== */}
      {activeTab === 'evidence_ards' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 2A. Interactive Decision Wizard */}
          <HfncDecisionWizard isDark={isDark} />

          {/* 2B. Two High-Impact Modern ICU Updates: 2024 Global ARDS + Awake Prone Positioning */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 2024 New Global ARDS Definition */}
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-cyan-950/25 border-cyan-800/50' : 'bg-cyan-50/60 border-cyan-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-extrabold text-cyan-500">
                MATTHAY VE ARK. · AJRCCM 2024 YENİ KÜRESEL ARDS TANIMI
              </div>
              <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                &quot;Non-Entübe ARDS&quot;: HFNO ≥ 30 L/dk Artık Resmi ARDS Kriteridir!
              </h3>
              <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>
                  • 2012 Berlin tanımındaki &quot;en az 5 cmH₂O invaziv/NIV PEEP&quot; zorunluluğu güncellendi: Artık <strong>HFNO ≥ 30 L/dk</strong> alan hastalarda entübasyon beklenmeden ARDS tanısı konulabilir.
                </li>
                <li>
                  • <strong>Oksijenasyon Kriteri:</strong> <strong>PaO₂/FiO₂ ≤ 300 mmHg</strong> VEYA (nabız oksimetresi <strong>SpO₂ ≤ %97</strong> olmak şartıyla) <strong>SpO₂/FiO₂ ≤ 315</strong> (ağır eşdeğer: P/F ≤ 100 veya S/F ≤ 148).
                </li>
                <li>
                  • <strong>Görüntüleme:</strong> Akciğer grafisi/BT’ye ek olarak deneyimli uygulayıcıyla <strong>yatak başı akciğer USG’de bilateral B-çizgileri ve/veya konsolidasyonlar</strong> tanı kriterlerine dahil edilmiştir.
                </li>
              </ul>
            </div>

            {/* Awake Prone Positioning */}
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-emerald-950/25 border-emerald-800/50' : 'bg-emerald-50/60 border-emerald-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-extrabold text-emerald-500">
                EHRMANN LANCET RESPIR MED 2021 · ESICM ARDS 2023 KILAVUZU
              </div>
              <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                HFNO Altında Uyanık Pron Pozisyonlama (Awake Prone Positioning)
              </h3>
              <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>
                  • <strong>Kanıt:</strong> Akut hipoksemik solunum yetmezliğinde (özellikle COVID-19/viral pnömoni ve seçilmiş bilateral AHRF) HFNO ile eşzamanlı <strong>uyanık pron pozisyonlama</strong> endotrakeal entübasyon gereksinimini anlamlı azaltır (%33 vs %40).
                </li>
                <li>
                  • <strong>Süre Eşiği:</strong> Klinik başarı için hedef <strong>günde toplam ≥ 8 saat</strong> (2–4 saatlik seanslara bölünerek) yüzüstü pozisyonda kalabilmektir.
                </li>
                <li>
                  • <strong>Kontrendikasyonlar:</strong> Yaklaşan acil entübasyon/ağır yorgunluk (ROX &lt; 2,85), hemodinamik instabilite, deliryum/koma, unstabil spinal kırık, açık batın ve ileri gebelik (özel yastık yoksa). <em>Pron sonrası geçici SpO₂ artışına aldanıp yorgun hastada entübasyonu geciktirmeyin!</em>
                </li>
              </ul>
            </div>
          </div>

          {/* 2C. 7 Landmark Evidence Cards */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-cyan-500">
                FLORALI · SOHO 2026 · RENOVATE 2025 · HIGH · BiPOP · OPERA · HIGH-WEAN
              </div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                7 Klinik Senaryoda Kanıt Düzeyi ve Güncel Çalışma Nüansları
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {HFNC_EVIDENCE_MATRIX.map((card) => {
                const badgeCls =
                  card.tier === 'strong'
                    ? isDark
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : card.tier === 'conditional'
                      ? isDark
                        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                        : 'bg-cyan-50 text-cyan-800 border-cyan-200'
                      : isDark
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : 'bg-rose-50 text-rose-800 border-rose-200';

                return (
                  <div
                    key={card.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      isDark ? 'bg-slate-950/65 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeCls}`}>
                          {card.tierLabel}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{card.citations}</span>
                      </div>
                      <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {card.title}
                      </h3>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {card.summary}
                      </p>
                    </div>

                    <div
                      className={`rounded-lg border p-2.5 text-xs leading-relaxed flex items-start gap-2 ${
                        card.tier === 'caution'
                          ? isDark
                            ? 'bg-rose-950/40 border-rose-800/50 text-rose-200'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                          : isDark
                            ? 'bg-amber-950/30 border-amber-800/40 text-amber-200'
                            : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{card.nuanceOrWarning}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: KURULUM, VMN AEROSOL, TRAKEOSTOMİ (HFT), ORAL BESLENME & WEANING
         ===================================================================== */}
      {activeTab === 'setup_weaning' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 3A. 3 Golden Setup Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                tag: 'ALTIN KURAL 01',
                title: '< %50 Burun Deliği Çap Kuralı',
                desc: 'Kanül pronglarının dış çapı burun deliği iç çapının %50’sinden küçük olmalıdır. Burun deliğini tamamen tıkayan büyük kanül ekspiratuvar çıkışı kapatarak CO₂ yıkanmasını bozar, mukozal nekroz ve barotravma riski yaratır.'
              },
              {
                tag: 'ALTIN KURAL 02',
                title: 'Sıcaklık Titrasyonu: 37 → 34 → 31 °C',
                desc: 'Fizyolojik ve mukosiliyer hedef 37 °C (44 mg/L tam nem)’dir. Hasta "çok sıcak üflüyor" diyerek kanülü çıkarıyorsa AKIMI DÜŞÜRMEK YERİNE önce sıcaklığı 34 °C’ye (gerekirse 31 °C’ye) indirin!'
              },
              {
                tag: 'ALTIN KURAL 03',
                title: 'Hortum Eğimi & Yalnız Steril Distile Su',
                desc: 'Yoğunlaşan suyun (rainout) hastanın burnuna kaçıp laringospazm/öksürük yapmaması için devreyi baş seviyesinden aşağı eğimli tutun. Hazneye ASLA izotonik salin (%0,9 NaCl) koymayın!'
              }
            ].map((r) => (
              <div
                key={r.tag}
                className={`rounded-2xl border p-5 space-y-2 ${
                  isDark ? 'bg-slate-900/80 border-cyan-800/40' : 'bg-white border-cyan-200 shadow-xs'
                }`}
              >
                <div className="text-xs font-mono font-extrabold text-cyan-500">{r.tag}</div>
                <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {r.title}
                </h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{r.desc}</p>
              </div>
            ))}
          </div>

          {/* 3B. Disease-Specific Initial Settings (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-cyan-500">BAŞLANGIÇ VE TİTRASYON REHBERİ</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Hastalığa Özgü HFNO Başlangıç Ayarları Matrisi
              </h2>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3">
              {HFNC_DISEASE_SETTINGS.map((row) => (
                <div
                  key={row.parameter}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className={`text-xs font-black uppercase ${isDark ? 'text-cyan-300' : 'text-cyan-800'}`}>
                    {row.parameter}
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-emerald-500">De Novo AHRF / ARDS: </span>
                      <span>{row.ahrfArds}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-sky-500">Post-Ekstübasyon / Post-Op: </span>
                      <span>{row.postExtPostOp}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-amber-500">KOAH (NIV Molası / Hafif): </span>
                      <span>{row.copdBreakOrMild}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-rose-500">Peri-Entübasyon / THRIVE: </span>
                      <span>{row.periIntubationThrive}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-40">Parametre</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400">
                      De Novo AHRF / Pnömoni / ARDS
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-sky-600 dark:text-sky-400">
                      Post-Ekstübasyon / Post-Op
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400">
                      KOAH (NIV Arası / İntolerans)
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400">
                      Peri-Entübasyon / THRIVE
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HFNC_DISEASE_SETTINGS.map((row) => (
                    <tr
                      key={row.parameter}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-bold align-top">{row.parameter}</td>
                      <td className="p-3 align-top leading-relaxed">{row.ahrfArds}</td>
                      <td className="p-3 align-top leading-relaxed">{row.postExtPostOp}</td>
                      <td className="p-3 align-top leading-relaxed">{row.copdBreakOrMild}</td>
                      <td className="p-3 align-top leading-relaxed">{row.periIntubationThrive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3C. Aerosol Delivery + High-Flow Tracheostomy (HFT) + Oral Feeding Safety */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* VMN Aerosol */}
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-bold text-cyan-500">AEROSOL FARMAKOKİNETİĞİ (LI ET AL.)</div>
              <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                VMN Yerleşimi &amp; &quot;Geçici 20–30 L/dk&quot; Kuralı
              </h3>
              <div
                className={`rounded-lg border p-2.5 font-mono text-[11px] font-bold text-center ${
                  isDark ? 'bg-cyan-950/40 border-cyan-800/50 text-cyan-200' : 'bg-cyan-50 border-cyan-200 text-cyan-900'
                }`}
              >
                Türbin/Blender → [VMN] → Su Haznesi → Hortum → Kanül
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                50–60 L/dk türbülan akımda partiküller nazofarinkse çarpar ve akciğere ulaşan doz %2–5’te kalır. <strong>Vibrating Mesh Nebülizatörü (VMN) nemlendirici su haznesinin giriş (kuru) tarafına</strong> takın ve hipoksemi elveriyorsa 10–15 dk nebül süresince akımı geçici <strong>20–30 L/dk’ya düşürün</strong> (depozisyon <strong>3–4 kat artar</strong>; işlem bitince eski akıma dönmeyi unutmayın!).
              </p>
            </div>

            {/* Tracheostomy High-Flow (HFT) */}
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-bold text-amber-500">SIK YAPILAN FİZYOLOJİK YANILGI</div>
              <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Trakeostomide Yüksek Akım (HFT) ≠ Nazal HFNO!
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Trakeostomi kanülüne özel açık adaptörle verilen yüksek akım (HFT, 40–50 L/dk, 37 °C) <strong>mükemmel mukosiliyer nemlendirme, sekresyon yumuşatma ve sabit FiO₂</strong> sağlar. Ancak <strong>nazofarinks bypass edildiği ve adaptör açık olduğu için anatomik ölü boşluk yıkanması ve dinamik PEEP etkisi YOKTUR!</strong> (HFT’de kafsız/indirik konuşma valfi kurallarına ayrıca dikkat edin.)
              </p>
            </div>

            {/* Oral Feeding & Silent Aspiration */}
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-bold text-teal-500">BESLENME VE YUTMA GÜVENLİĞİ</div>
              <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                HFNO Altında Oral Beslenme: Ne Zaman Güvenli?
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                HFNO yüz maskesi gerektirmediği için oral alıma izin verir; ancak <strong>&gt; 50 L/dk yüksek akım ve SS &gt; 25–28/dk taşipne</strong> varlığında laringeal duyu ve yutma-apne koordinasyonu bozulup <strong>sessiz aspirasyon</strong> gelişebilir! Oral beslenmeyi yalnızca bilinci tam açık, <strong>SS &lt; 25–28/dk</strong>, ROX stabil ve (post-ekstübasyon hastasında) yatak başı su yutma testi başarılı hastalarda başlatın.
              </p>
            </div>
          </div>

          {/* 3D. 3-Stage Stepwise Weaning Cards + Interactive Evaluator */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                stage: '1. AŞAMA · FiO₂ AZALTMA',
                title: 'Akımı Sabit Tut, Önce FiO₂ ≤ %40 Yap',
                tone: 'amber',
                desc: 'Hasta stabil, SS < 25/dk ve ROX ≥ 4,88 iken akımı (40–60 L/dk) kısmadan FiO₂’yi %5–10 adımlarla %35–40’a indirin. Akımı erken düşürmek PEEP ve ölü boşluk yıkanmasını kaybettirip atelektazi yapar!'
              },
              {
                stage: '2. AŞAMA · AKIM AZALTMA',
                title: '5–10 L/dk Adımlarla 20–30 L/dk’ya İn',
                tone: 'cyan',
                desc: 'FiO₂ ≤ %40 altında 4–6 saat stabil kalan hastada her 2–6 saatte bir akımı 5–10 L/dk azaltın. Solunum sayısı > 25/dk’ya çıkar veya SpO₂ düşerse bir önceki akım basamağına geri dönün.'
              },
              {
                stage: '3. AŞAMA · SONLANDIRMA',
                title: 'Düşük Akım Nazal Kanüle Geçiş',
                tone: 'emerald',
                desc: 'Akım 20–30 L/dk ve FiO₂ ≤ %35–40 düzeyinde 4–12 saat stabil seyreden hastada HFNO kesilerek standart nazal kanüle (1–4 L/dk) geçilir (aniden akımı 5–10 L/dk’da ısıtmalı bırakıp boğulma hissi yaratmayın!).'
              }
            ].map((s) => (
              <div
                key={s.stage}
                className={`rounded-2xl border p-4 space-y-1.5 ${
                  isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                }`}
              >
                <div
                  className={`text-[11px] font-mono font-extrabold ${
                    s.tone === 'amber'
                      ? 'text-amber-500'
                      : s.tone === 'cyan'
                        ? 'text-cyan-500'
                        : 'text-emerald-500'
                  }`}
                >
                  {s.stage}
                </div>
                <h4 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.title}</h4>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{s.desc}</p>
              </div>
            ))}
          </div>

          <HfncWeaningEvaluator isDark={isDark} />

          {/* 3E. Interactive Checklists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Checklist 1 */}
            <div
              className={`rounded-2xl border p-5 space-y-3.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-bold text-cyan-500">YATAK BAŞI LİSTE 1</div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    İlk 15 Dakika Kurulum &amp; Güvenlik Kontrolü
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-500">
                    {count15m}/{SETUP_15M_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChecked15m({})}
                    className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Sıfırla"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <div
                  className="h-full bg-cyan-500 transition-all duration-300"
                  style={{ width: `${(count15m / SETUP_15M_ITEMS.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2">
                {SETUP_15M_ITEMS.map((item, idx) => {
                  const done = !!checked15m[idx];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setChecked15m((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className={`w-full text-left rounded-xl border p-2.5 text-xs leading-relaxed flex items-start gap-2.5 transition-colors cursor-pointer ${
                        done
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200'
                            : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                            : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          done ? 'text-emerald-500' : 'text-slate-400 opacity-50'
                        }`}
                      />
                      <span className={done ? 'line-through opacity-85' : ''}>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Checklist 2 */}
            <div
              className={`rounded-2xl border p-5 space-y-3.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-bold text-teal-500">YATAK BAŞI LİSTE 2</div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    2. &amp; 6. Saat ROX / Eskalasyon Kontrolü
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-teal-500">
                    {countReeval}/{REEVAL_2H_6H_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCheckedReeval({})}
                    className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Sıfırla"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <div
                  className="h-full bg-teal-500 transition-all duration-300"
                  style={{ width: `${(countReeval / REEVAL_2H_6H_ITEMS.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2">
                {REEVAL_2H_6H_ITEMS.map((item, idx) => {
                  const done = !!checkedReeval[idx];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCheckedReeval((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className={`w-full text-left rounded-xl border p-2.5 text-xs leading-relaxed flex items-start gap-2.5 transition-colors cursor-pointer ${
                        done
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200'
                            : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                            : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          done ? 'text-emerald-500' : 'text-slate-400 opacity-50'
                        }`}
                      />
                      <span className={done ? 'line-through opacity-85' : ''}>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 4: ROX / ROX-HR, GLOBAL ARDS, O2 TÜP HESAPLAYICI & KOMPLİKASYONLAR
         ===================================================================== */}
      {activeTab === 'rox_calculators' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 4A. Kang 2015 Delayed Intubation Warning + ROX & ROX-HR Formula Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div
              className={`rounded-2xl border p-5 space-y-2 ${
                isDark ? 'bg-rose-950/30 border-rose-700/60' : 'bg-rose-50/70 border-rose-300'
              }`}
            >
              <div className="flex items-center gap-2 text-rose-500 text-xs font-extrabold uppercase">
                <AlertTriangle className="w-4 h-4" />
                Gecikmiş Entübasyon Mortalite Uyarısı (Kang ve ark., ICM 2015)
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                HFNO başarısızlığında <strong>48 saatten geç entübe edilen</strong> hastalarda yoğun bakım mortalitesi erken (&lt;48 sa) entübe edilenlere kıyasla <strong>%39,2’den %66,7’ye</strong> yükselir, ekstübasyon başarısı düşer ve ventilatör günü uzar! Yüksek FiO₂ ile SpO₂’nin &quot;normal&quot; görünmesine asla aldanmayın.
              </p>
            </div>

            <div
              className={`rounded-2xl border p-5 space-y-2 ${
                isDark ? 'bg-slate-900/85 border-cyan-800/50' : 'bg-white border-cyan-200 shadow-xs'
              }`}
            >
              <div className="text-xs font-mono font-bold text-cyan-500">ROCA AJRCCM 2019 · GOH JIC 2020</div>
              <div className={`font-mono text-sm sm:text-base font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                ROX = (SpO₂ / FiO₂) / Solunum Sayısı &nbsp;|&nbsp; ROX-HR = (ROX / KH) × 100
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                FiO₂ ondalık (0,21–1,00) alınır. <strong>ROX ≥ 4,88</strong> (2., 6., 12. saat) düşük başarısızlık riskini; <strong>ROX-HR &lt; 6,80</strong> (özellikle &lt; 5,80) ise sempatik taşikardinin eşlik ettiği erken dekompansasyonu gösterir.
              </p>
            </div>
          </div>

          {/* 4B. Time-Dependent ROX Threshold Table (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <h2 className={`text-base sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Zaman Bağımlı ROX Karar Eşikleri (2., 6. ve 12. Saat)
            </h2>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {HFNC_ROX_THRESHOLDS.map((r) => (
                <div
                  key={r.timepoint}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="text-sm font-extrabold font-mono text-cyan-500">{r.timepoint}</div>
                  <div className="text-xs space-y-1.5">
                    <div>
                      <span className="font-bold text-emerald-500">Düşük Risk: </span>
                      <span>{r.lowRisk}</span>
                    </div>
                    <div>
                      <span className="font-bold text-amber-500">Gri Zon: </span>
                      <span>{r.greyZone}</span>
                    </div>
                    <div>
                      <span className="font-bold text-rose-500">Entübasyon Alarmı: </span>
                      <span>{r.highRiskFail}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-32">Saat</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400 w-56">
                      Başarı Öngörüsü
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400">
                      Ara / Gri Zon (Optimizasyon &amp; Sıkı İzlem)
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-400 w-72">
                      Yüksek Başarısızlık / Entübasyon Alarmı
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HFNC_ROX_THRESHOLDS.map((r) => (
                    <tr
                      key={r.timepoint}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-mono font-extrabold align-top">{r.timepoint}</td>
                      <td className="p-3 font-semibold align-top">{r.lowRisk}</td>
                      <td className="p-3 align-top leading-relaxed">{r.greyZone}</td>
                      <td className="p-3 font-semibold text-rose-600 dark:text-rose-300 align-top">{r.highRiskFail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4C. 3-Tab Calculator Suite */}
          <HfncCalculatorSuite isDark={isDark} />

          {/* 4D. Complications & Technical Pitfalls (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-rose-500">KOMPLİKASYONLAR VE GÜVENLİK</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                HFNO Komplikasyonları, Yangın Yasağı ve Teknik Tuzaklar
              </h2>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {HFNC_COMPLICATIONS.map((c) => (
                <div
                  key={c.complication}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {c.complication}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        c.severityTone === 'rose'
                          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                          : c.severityTone === 'amber'
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                            : 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                      }`}
                    >
                      {c.severityBadge}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Mekanizma:</strong> {c.mechanism}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                    <strong>Önlem &amp; Çözüm:</strong> {c.preventionAndFix}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-64">
                      Komplikasyon / Tuzak
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Klinik Önem &amp; Fizyopatoloji
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Önleme ve Yatak Başı Yönetim
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HFNC_COMPLICATIONS.map((c) => (
                    <tr
                      key={c.complication}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 align-top space-y-1">
                        <div className="font-extrabold">{c.complication}</div>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            c.severityTone === 'rose'
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                              : c.severityTone === 'amber'
                                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                : 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                          }`}
                        >
                          {c.severityBadge}
                        </span>
                      </td>
                      <td className="p-3 align-top leading-relaxed">{c.mechanism}</td>
                      <td className="p-3 align-top leading-relaxed font-medium text-emerald-700 dark:text-emerald-300">
                        {c.preventionAndFix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 5: THRIVE / ANESTEZİ, H-HFNO & 6 İNTERAKTİF KLİNİK VAKA
         ===================================================================== */}
      {activeTab === 'periop_cases' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 5A. Perioperative, THRIVE, Procedural Sedation & Home H-HFNO Cards */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-cyan-500">
                ANESTEZİYOLOJİ, THRIVE, PROSEDÜREL SEDASYON VE KRONİK EV H-HFNO
              </div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ameliyathane, Girişimsel Sedasyon ve Özel Popülasyonlarda HFNO Kuralları
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Card 1: THRIVE & Airway Fire / PaCO2 */}
              <div
                className={`rounded-xl border p-4 space-y-2.5 lg:col-span-2 ${
                  isDark ? 'bg-rose-950/25 border-rose-800/60' : 'bg-rose-50/60 border-rose-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-rose-500">
                    <Flame className="w-4 h-4" />
                    1 · THRIVE (Apneik Oksijenasyon): Gerçek PaCO₂ Hızı &amp; Lazer/Koter Yangın Yasağı!
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    Patel 2015 · Gustafsson BJA 2017 · FELLOW 2016
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                  <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-rose-200'}`}>
                    <strong className="text-cyan-500">Uygulama &amp; Ameliyathane vs YBÜ:</strong> Preoksijenasyonda 40–60 L/dk, nöromüsküler blok sonrası apneik fazda <strong>60–70 L/dk FiO₂ 1,0</strong> + kesintisiz <strong>çene itme (jaw thrust) / airway açıklığı</strong> şarttır. Ağır şantlı YBÜ entübasyonunda tek başına HFNO yetersiz kalabilir (<em>FELLOW</em>); <strong>NIV + HFNO (OPTINIV)</strong> seçilmelidir.
                  </div>
                  <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-rose-200'}`}>
                    <strong className="text-amber-500">Gerçek PaCO₂ Kinetiği &amp; EtCO₂ Körlüğü:</strong> Apnede ekspiryum olmadığı için <strong>kapnograf (EtCO₂ = 0) ÇALIŞMAZ!</strong> Arteriyel kan gazı çalışmaları (<em>Gustafsson 2017</em>) gerçek PaCO₂’nin <strong>ilk dakikada 8–12 mmHg, devamında ~3–4 mmHg/dk</strong> yükseldiğini göstermiştir. <strong>KİBAS, hiperkalemi, ağır PHT, kardiyak aritmi ve gebelikte</strong> uzamış THRIVE kontrendikedir!
                  </div>
                  <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-rose-200'}`}>
                    <strong className="text-rose-500">Lazer &amp; Elektrokoter Yangın Yasağı:</strong> KBB/mikrolaringoskopi sahasında %100 O₂ yüksek akım varken <strong>lazer veya monopolar/bipolar koter açılması saniyeler içinde ölümcül havayolu yangını (airway fire) çıkarır!</strong> Enerji cihazı açılmadan önce FiO₂ ≤ %30’a indirilmeli (veya akım kesilip beklenmelidir).
                  </div>
                </div>
              </div>

              {/* Card 2: Procedural Sedation & Awake Intubation */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-sky-950/20 border-sky-800/50' : 'bg-sky-50/50 border-sky-200'
                }`}
              >
                <div className="text-xs font-extrabold uppercase text-sky-500">
                  2 · Prosedürel Sedasyon (Bronkoskopi, ERCP) &amp; Uyanık Entübasyon (DAS ATI)
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  • <strong>Uyanık Trakeal Entübasyon (ATI):</strong> Beklenen zor havayolunda topikalize hastaya <strong>30–50 L/dk sıcak nemli HFNO</strong> verilmesi işlem boyu desatürasyonu önler ve mukozayı kurutmadan fleksibl skop geçişini kolaylaştırır (<em>DAS ATI Kılavuzu</em>).
                  <br />• <strong>Bronkoskopi / EBUS &amp; Derin Sedasyonlu GI Endoskopi (ERCP / TÖE):</strong> 40–60 L/dk HFNO, standart nazal kanüle kıyasla hipoksemi ataklarını ve işlem kesintisini anlamlı azaltır (ancak ağır hiperkapnik hipoventilasyonu kapnografi ile izleyin!).
                </p>
              </div>

              {/* Card 3: Morbid Obesity & Pregnancy */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-amber-950/20 border-amber-800/50' : 'bg-amber-50/50 border-amber-200'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-500">
                  <Baby className="w-4 h-4" />
                  3 · Morbid Obezite ve Gebelikte HFNO Kuralları
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  • <strong>Morbid Obezite:</strong> Mutlaka <strong>HELP / Rampa pozisyonu</strong> verin. Alveoler kapanma kapasitesi yüksek olduğu için indüksiyon preoksijenasyonunda tek başına HFNO yerine <strong>NIV (PEEP 8–10) + apneik HFNO (OPTINIV)</strong> tercih edilir.
                  <br />• <strong>Gebelik:</strong> Yüksek aspirasyon riski nedeniyle yüz maskesi NIV’e göre daha güvenli oksijenasyon sağlar (<strong>sol lateral tilt</strong> ile). Fetal hedef <strong>SpO₂ ≥ %95</strong>’tir; gebede normal <strong>PaCO₂ = 28–32 mmHg</strong> olup <strong>PaCO₂ ≥ 40 mmHg</strong> ağır solunum yorgunluğu ve acil entübasyon alarmıdır!
                </p>
              </div>

              {/* Card 4: Prolonged HFNO & Home H-HFNO */}
              <div
                className={`rounded-xl border p-4 space-y-2 lg:col-span-2 ${
                  isDark ? 'bg-teal-950/20 border-teal-800/50' : 'bg-teal-50/50 border-teal-200'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-teal-500">
                  <Home className="w-4 h-4" />
                  4 · 5–7. Günde Ayrılamayan Hasta &amp; Kronik Ev Tipi HFNO (H-HFNO — Aalborg 2018 · FLOCOP 2022)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className={isDark ? 'text-slate-200' : 'text-slate-700'}>
                    <strong>5–7. Günde Neden Ayrılamıyor?</strong> Önce geri döndürülebilir nedenleri tarayın: çözülmemiş enfeksiyon/organizasyon pnömonisi, gizli sol kalp yetmezliği / sıvı yükü, plevral efüzyon, pulmoner emboli, mukus tıkacı/atelektazi veya yoğun bakım kas güçsüzlüğü. Kalıcı sabah hiperkapnisi (<strong>PaCO₂ &gt; 52–53 mmHg</strong>) varsa öncelikle <strong>ev tipi NIV (HMV)</strong> değerlendirin.
                  </div>
                  <div className={isDark ? 'text-slate-200' : 'text-slate-700'}>
                    <strong>Ev Tipi H-HFNO Kimlere?</strong> Ev tipi ısıtmalı sistemlerle (<strong>20–30 L/dk, günde ≥ 6–7 saat</strong>, ağırlıklı gece kullanımı) sık alevlenen (≥2 atak/yıl) hipoksemik/hiperkapnik KOAH ve <strong>bronşektazi</strong> hastalarında akut alevlenme sıklığı azalır (<em>Aalborg, FLOCOP</em>); ayrıca yüz maskesini tolere edemeyen HMV adaylarında geçerli ikinci basamak alternatiftir.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5B. 6 Interactive Clinical Cases (MobileStickyStepBar + Swipe + Auto-Scroll) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <div className="text-xs font-mono font-bold text-cyan-500">
                  YATAK BAŞI KARAR SİMÜLASYONU · MOBİL KAYDIRMA DESTEKLİ
                </div>
                <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  6 İnteraktif Klinik Vaka (V1 – V6)
                </h2>
              </div>
              <div
                className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 text-emerald-300'
                    : 'bg-white border-slate-200 text-emerald-700'
                }`}
              >
                Doğru Çözülen: {solvedCorrectCount} / {HFNC_CLINICAL_CASES.length}
              </div>
            </div>

            {/* Mobile Case Step Bar */}
            <MobileStickyStepBar
              steps={mobileCaseSteps}
              stepIndex={activeCaseIdx}
              onSelectStep={(idx) => selectCase(idx, true)}
              isDark={isDark}
              accent="teal"
              unitLabel="Vaka"
              sticky={false}
            />

            {/* Desktop Case Selector Pills */}
            <div className="hidden lg:grid lg:grid-cols-6 gap-2">
              {HFNC_CLINICAL_CASES.map((c, idx) => {
                const isCurrent = idx === activeCaseIdx;
                const ans = caseAnswers[c.id];
                const isSolvedRight = ans && c.options.find((o) => o.id === ans)?.isCorrect;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCase(idx, false)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-cyan-600 border-cyan-500 text-white shadow-sm'
                        : isDark
                          ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-mono font-extrabold truncate">{c.shortTag}</span>
                      {isSolvedRight && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-white' : 'text-emerald-500'}`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Case Card */}
            <div
              ref={caseCardRef}
              onTouchStart={caseSwipeHandlers.onTouchStart}
              onTouchEnd={caseSwipeHandlers.onTouchEnd}
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 transition-colors ${
                isDark ? 'bg-slate-900/85 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                      isDark ? 'bg-cyan-500/15 text-cyan-300' : 'bg-cyan-100 text-cyan-800'
                    }`}
                  >
                    {activeCase.shortTag} ({activeCaseIdx + 1}/{HFNC_CLINICAL_CASES.length})
                  </span>
                  <span className="text-[11px] text-slate-400 lg:hidden">
                    ← Sağa / sola kaydırarak vaka değiştirebilirsiniz →
                  </span>
                </div>

                <h3 className={`text-base sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {activeCase.title}
                </h3>
                <p className="text-xs font-medium text-slate-400">{activeCase.setting}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div
                  className={`rounded-xl border p-3 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold uppercase text-cyan-500 mb-0.5">
                    Vital Bulgular &amp; Cihaz Ayarları
                  </div>
                  {activeCase.vitalsAndDevice}
                </div>
                <div
                  className={`rounded-xl border p-3 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold uppercase text-teal-500 mb-0.5">
                    ROX, Kan Gazı &amp; Klinik Veriler
                  </div>
                  {activeCase.labsAndIndices}
                </div>
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {activeCase.stem}
              </p>

              <div className={`text-xs sm:text-sm font-extrabold flex items-center gap-2 ${isDark ? 'text-cyan-300' : 'text-cyan-800'}`}>
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>{activeCase.question}</span>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {activeCase.options.map((opt) => {
                  const isPicked = selectedCaseOptionId === opt.id;
                  const showState = Boolean(selectedCaseOptionId);
                  let borderCls = isDark
                    ? 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/50 text-slate-200'
                    : 'bg-slate-50/70 border-slate-200 hover:border-cyan-400 text-slate-800';

                  if (showState) {
                    if (opt.isCorrect) {
                      borderCls = isDark
                        ? 'bg-emerald-950/35 border-emerald-500/70 text-emerald-100'
                        : 'bg-emerald-50 border-emerald-400 text-emerald-950';
                    } else if (isPicked && !opt.isCorrect) {
                      borderCls = isDark
                        ? 'bg-rose-950/35 border-rose-500/70 text-rose-100'
                        : 'bg-rose-50 border-rose-400 text-rose-950';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCaseAnswers((prev) => ({ ...prev, [activeCase.id]: opt.id }))}
                      className={`w-full text-left rounded-xl border p-3.5 text-xs leading-relaxed transition-all cursor-pointer ${borderCls}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-lg border border-current/30 font-mono font-extrabold uppercase flex items-center justify-center shrink-0 text-[11px]">
                          {opt.id}
                        </span>
                        <span className="font-semibold">{opt.label}</span>
                      </div>

                      {isPicked && (
                        <div className="mt-2.5 pt-2.5 border-t border-current/20 text-xs leading-relaxed">
                          <strong>{opt.isCorrect ? 'Doğru Yaklaşım: ' : 'Neden Yanlış / Riskli: '}</strong>
                          {opt.feedback}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedCaseOption && (
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    isDark
                      ? 'bg-cyan-950/35 border-cyan-700/50 text-cyan-200'
                      : 'bg-cyan-50 border-cyan-200 text-cyan-950'
                  }`}
                >
                  <strong>Klinik Özet Mesajı:</strong> {activeCase.takeaway}
                </div>
              )}

              {/* Bottom Prev / Next Case Buttons */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeCaseIdx === 0}
                  onClick={() => selectCase(activeCaseIdx - 1, true)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                    activeCaseIdx === 0
                      ? 'opacity-40 cursor-not-allowed border-slate-300 dark:border-slate-800 text-slate-400'
                      : isDark
                        ? 'bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer'
                        : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Önceki Vaka
                </button>

                <button
                  type="button"
                  disabled={activeCaseIdx === HFNC_CLINICAL_CASES.length - 1}
                  onClick={() => selectCase(activeCaseIdx + 1, true)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                    activeCaseIdx === HFNC_CLINICAL_CASES.length - 1
                      ? 'opacity-40 cursor-not-allowed border-slate-300 dark:border-slate-800 text-slate-400'
                      : 'bg-cyan-600 border-cyan-500 text-white hover:bg-cyan-500 cursor-pointer'
                  }`}
                >
                  Sonraki Vaka
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          BOTTOM SECTION SWITCHER (Prev / Next + Direct Jump to Any Heading)
         ===================================================================== */}
      <VentilationSectionFooterNav
        tabs={TABS}
        activeTabId={activeTab}
        onSelectTab={selectMainTab}
        isDark={isDark}
        accent="cyan"
      />

      {/* =====================================================================
          COLLAPSIBLE LANDMARK GUIDELINES & TEXTBOOKS ACCORDION
         ===================================================================== */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <button
          type="button"
          onClick={() => setShowRefs((prev) => !prev)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-cyan-500 shrink-0" />
            <span className={`text-xs sm:text-sm font-extrabold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Kılavuzlar, Landmark Çalışmalar ve Temel Textbook Kaynakları ({HFNC_REFERENCES.length} Kaynak)
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform ${showRefs ? 'rotate-180' : ''}`}
          />
        </button>

        {showRefs && (
          <div
            className={`px-5 pb-5 pt-1 border-t space-y-2 ${
              isDark ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {HFNC_REFERENCES.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};
