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
  FileText,
  GitBranch,
  HeartPulse,
  HelpCircle,
  Home,
  Info,
  Layers,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Stethoscope,
  Syringe,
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
  NIV_ASYNCHRONY_ROWS,
  NIV_CLINICAL_CASES,
  NIV_COMPLICATIONS,
  NIV_CONTRAINDICATIONS,
  NIV_DAY_SCHEDULE,
  NIV_DISEASE_PROTOCOLS,
  NIV_EVIDENCE_MATRIX,
  NIV_HFNC_COMBINATION_PROTOCOLS,
  NIV_HMV_TRANSITION,
  NIV_MODES,
  NIV_REFERENCES,
  NIV_SEDATION_AGENTS
} from './nivSupportData';
import {
  NivCalculatorSuite,
  NivDecisionWizard,
  NivWaveformSimulator,
  NivWeaningAndChronicityPanel
} from './NivCalculatorsAndMonitor';

interface NivSupportModuleProps {
  isDark: boolean;
}

type NivMainTab =
  | 'indications'
  | 'setup'
  | 'combo_weaning'
  | 'calculators_waves'
  | 'periop_cases';

const SETUP_15MIN_CHECKLIST: string[] = [
  'Mutlak kontrendikasyonlar dışlandı; yatak başı entübasyon seti, BVM ve aspiratör hazır.',
  'Hasta 30–45° yarı oturur (obez/bariatrik hastada HELP / Rampa) pozisyona alındı.',
  'DONANIM KİLİDİ: Çift hatlı YBÜ ventilatöründe Non-Vented (mavi dirsek) + NIV Modu AÇIK; Tek hatlı Bilevel cihazda Vented (şeffaf/delikli) maske + EPAP ≥ 4 cmH₂O doğrulandı.',
  'Devrede HME filtresi OLMADIĞI ve aktif ısıtıcılı nemlendirici (HH, 34–37°C) takıldığı doğrulandı.',
  'Yüz ölçüsüne uygun maske seçildi, burun köprüsüne ince hidrokolloid koruyucu bant uygulandı.',
  'Maske önce elde yüzüne tutularak 1–2 dk alıştırıldı, ardından kayışlar "iki parmak kuralı" ile sabitlendi.',
  'Hedef SpO₂ aralığı (%88–92 veya %94–98) ve "Başarısızlık Halinde Tavan Tedavi Planı" (Entübasyon vs DNI) dosyaya yazıldı.',
  '1. saat kontrol AKG ve HACOR-U yeniden değerlendirme saati hemşire/asistan ekibine bildirildi.'
];

const REEVAL_1H_CHECKLIST: string[] = [
  '1. saat AKG alındı: pH ≥ 0,04–0,06 yükseldi mi ve PaCO₂ düşüş eğiliminde mi?',
  'Solunum sayısı (SS) bazale göre en az %20 azaldı mı (< 25–28/dk) ve yardımcı kas kullanımı geriledi mi?',
  'Güncellenmiş HACOR (Duan 2022) hesaplandı mı? (Skor > 10,5–14 ise yüksek başarısızlık; gecikmiş entübasyondan kaçın!)',
  'Hipoksemik hastada ekspiratuvar tidal volüm VTe ≤ 9,0–9,5 mL/kg PBW sınırında mı? (P-SILI kontrolü — Kaskta VTe güvenilmez!)',
  'İstenmeyen maske kaçağı < 24 L/dk (veya <%20–30) düzeyinde mi; konjonktival hava kaçağı var mı?',
  'Ventilatör Paw ve Akım dalgalarında etkisiz çaba, oto-tetikleme, çift tetikleme veya geç siklüs var mı?',
  'Hemodinami (OAB ≥ 65 mmHg), bilinç (GKS) ve gastrik distansiyon kontrol edildi mi?'
];

const INTERFACES_SUMMARY = [
  {
    name: 'Oro-Nazal (Yüz) Maskesi',
    badge: 'Akut 1. Tercih',
    tone: 'sky' as const,
    pros: 'Akut solunum yetmezliğinde ağız soluyan dispneik hastada kaçağı en hızlı kontrol eden standart arayüz.',
    cons: 'Burun köprüsü bası ülseri (%5–20), klostrofobi, kusma halinde aspirasyon riski ve konuşma/beslenme güçlüğü.'
  },
  {
    name: 'Tam Yüz (Total Face) Maskesi',
    badge: 'Cilt Koruyucu Alternatif',
    tone: 'teal' as const,
    pros: 'Alın ve yüz çevresinden oturur; burun köprüsüne sıfır bası yapar, görüş alanı geniştir ve klostrofobiyi azaltır.',
    cons: 'İç hacmi büyük görünse de efektif fizyolojik ölü boşluk artışı klinik PaCO₂ klirensini bozmaz; sakallı yüzde kaçak yapabilir.'
  },
  {
    name: 'Kask (Helmet) Arayüzü',
    badge: 'Hipoksemik ASY / Yüksek PEEP',
    tone: 'emerald' as const,
    pros: 'Yüz teması sıfırdır (bası ülseri yok), yüksek PEEP (10–14 cmH₂O) sızdırmaz uygulanır, NG tüp ve öksürük toleransı iyidir.',
    cons: 'Yüksek iç hacim ve kompliyans nedeniyle CO₂ rebreathing ve tetikleme gecikmesi riski taşır; özel ayar gerektirir (aşağıdaki 4 kural!).'
  },
  {
    name: 'Nazal Maske / Nazal Yastıkçık',
    badge: 'Yalnız Kronik / Ev NIV',
    tone: 'amber' as const,
    pros: 'Konuşma, öksürme ve beslenmeye izin verir; kronik gece HMV ve OSAS tedavisinde yüksek konfor sağlar.',
    cons: 'Akut dispnede hasta ağzını açtığı anda basınç desteği sıfırlanır ve ağır asenkroni gelişir — akut başlangıçta önerilmez.'
  }
];

const HELMET_FOUR_RULES = [
  {
    num: '01',
    title: 'Taze Gaz Akımı ≥ 40–60 L/dk',
    desc: 'Kaskın geniş iç hacminde CO₂ geri solumasını (rebreathing) önlemek için çift hatlı ventilatör yüksek akım modunda veya yüksek akımlı Ventüri/türbin sistemle ≥ 40–60 L/dk yıkama akımı sağlanmalıdır.'
  },
  {
    num: '02',
    title: 'PEEP & PS +%30–50 Yüksek + En Hızlı Rise Time',
    desc: 'Esnek PVC duvar basınç dalgasının bir kısmını sönümler: PEEP 10–14 cmH₂O, PS 12–16 cmH₂O düzeyinde tutulmalı ve pressurization (Rise Time) en hızlı kademeye (50–100 ms) alınmalıdır.'
  },
  {
    num: '03',
    title: 'Ekrandaki VTe Güvenilmezdir!',
    desc: 'İnspiryumda kaskın kendisi genişlediği için ventilatör ekranındaki VTe hastanın gerçek akciğer tidal volümünü olduğundan çok yüksek gösterir; P-SILI takibini solunum çabası, SS ve kan gazıyla yapın.'
  },
  {
    num: '04',
    title: 'Kulak Tıkacı (> 90 dB) & Koltuk Altı Koruması',
    desc: 'Türbülan gaz akımı kask içinde > 90 dB gürültü üretir (kulak tıkacı şarttır!). Koltuk altı kayışları brakial pleksus hasarı ve aksiller ven trombozu yapabilir; pedleme veya karşı-ağırlık sistemi kullanın.'
  }
];

export const NivSupportModule: React.FC<NivSupportModuleProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<NivMainTab>('indications');
  const [checked15m, setChecked15m] = useState<Record<number, boolean>>({});
  const [checked1h, setChecked1h] = useState<Record<number, boolean>>({});
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});
  const [showRefs, setShowRefs] = useState<boolean>(false);

  const tabContentTopRef = useRef<HTMLDivElement | null>(null);
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  const selectMainTab = (nextTabId: string) => {
    setActiveTab(nextTabId as NivMainTab);
    requestAnimationFrame(() => {
      scrollToVentilationTabTop(tabContentTopRef.current);
    });
  };

  const selectCase = (idx: number, shouldScroll = true) => {
    const clamped = Math.max(0, Math.min(NIV_CLINICAL_CASES.length - 1, idx));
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
      NIV_CLINICAL_CASES.map((c) => ({
        id: c.id,
        shortTitle: c.shortTag
      })),
    []
  );

  const solvedCorrectCount = useMemo(() => {
    return NIV_CLINICAL_CASES.reduce((acc, c) => {
      const picked = caseAnswers[c.id];
      const opt = c.options.find((o) => o.id === picked);
      return acc + (opt?.isCorrect ? 1 : 0);
    }, 0);
  }, [caseAnswers]);

  const count15m = Object.values(checked15m).filter(Boolean).length;
  const count1h = Object.values(checked1h).filter(Boolean).length;

  const TABS: {
    id: NivMainTab;
    shortLabel: string;
    fullLabel: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'indications',
      shortLabel: '1 · Karar & Kanıt',
      fullLabel: '1 · Karar Ağacı, Kanıt & Fizyoloji',
      icon: GitBranch
    },
    {
      id: 'setup',
      shortLabel: '2 · Kurulum & İlaç',
      fullLabel: '2 · Donanım, Arayüz, Sedasyon & Aerosol',
      icon: Sliders
    },
    {
      id: 'combo_weaning',
      shortLabel: '3 · HFNC+NIV & Weaning',
      fullLabel: '3 · HFNC + NIV Kombinasyonu, Weaning & HMV',
      icon: Layers
    },
    {
      id: 'calculators_waves',
      shortLabel: '4 · HACOR & Dalga',
      fullLabel: '4 · HACOR-U, P-SILI & Dalga Monitörü',
      icon: Activity
    },
    {
      id: 'periop_cases',
      shortLabel: '5 · PACU & 6 Vaka',
      fullLabel: '5 · Perioperatif / PACU & 6 Klinik Vaka',
      icon: Stethoscope
    }
  ];

  const activeCase = NIV_CLINICAL_CASES[activeCaseIdx] || NIV_CLINICAL_CASES[0];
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
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border-slate-800'
            : 'bg-gradient-to-br from-white via-sky-50/40 to-teal-50/30 border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${
                  isDark
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                    : 'bg-sky-100 text-sky-800 border-sky-200'
                }`}
              >
                <Wind className="w-3.5 h-3.5" />
                Solunumsal Destek · Modül 02
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                  isDark
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                ERS/ATS 2017 · BTS/ICS 2016 · ESICM 2023 · PREOXI 2024 · RENOVATE 2025
              </span>
            </div>

            <h1
              className={`text-xl sm:text-2xl lg:text-3xl font-black tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Non-İnvaziv Ventilasyon (NIV): Klinik Rehber &amp; İnteraktif Stüdyo
            </h1>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Akut hiperkapnik ve hipoksemik solunum yetmezliği, kardiyojenik akciğer ödemi, preoksijenasyon ve PACU yönetiminde kanıta dayalı karar ağacı; <strong>mavi dirsek (Non-Vented) / Vented donanım güvenliği</strong>, <strong>HFNC + NIV hibrit kombinasyon stratejileri</strong> (HIGH-WEAN, OPTINIV, mola rotasyonu), <strong>Updated HACOR (Duan 2022) &amp; P-SILI</strong> hesaplayıcıları ve <strong>canlı SVG asenkroni dalga simülatörü</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 shrink-0">
            {[
              { label: 'Altın Pencere', value: '1. – 2. Saat AKG' },
              { label: 'KOAH Hedef SpO₂', value: '%88 – %92' },
              { label: 'P-SILI Eşiği', value: 'VTe > 9,5 mL/kg' },
              { label: 'Tek Hatlı Min EPAP', value: '≥ 4 cmH₂O' }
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
                    isDark ? 'text-sky-300' : 'text-sky-800'
                  }`}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-link strip to Module 01 & ABG */}
        <div
          className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${
            isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200/80 text-slate-600'
          }`}
        >
          <span className="font-semibold">İlişkili Modüller:</span>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=oxygen-therapy"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-sky-300 hover:border-sky-500/50'
                : 'bg-white border-slate-200 text-sky-700 hover:border-sky-400'
            }`}
          >
            Modül 01 · Oksijen Tedavisi
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=hfnc"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-cyan-300 hover:border-cyan-500/50'
                : 'bg-white border-slate-200 text-cyan-700 hover:border-cyan-400'
            }`}
          >
            Modül 03 · HFNO / HFNC Rehberi
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=mechanical-ventilation&sub=imv"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-indigo-300 hover:border-indigo-500/50'
                : 'bg-white border-slate-200 text-indigo-700 hover:border-indigo-400'
            }`}
          >
            Modül 04 · İnvaziv Mekanik Ventilasyon (IMV)
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#arac=abg"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-teal-300 hover:border-teal-500/50'
                : 'bg-white border-slate-200 text-teal-700 hover:border-teal-400'
            }`}
          >
            Kan Gazı (AKG &amp; Stewart) Analizörü
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href="#infografik=potassium-disorders-icu"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-amber-300 hover:border-amber-500/50'
                : 'bg-white border-slate-200 text-amber-700 hover:border-amber-400'
            }`}
          >
            Potasyum &amp; Post-Hiperkapnik Alkaloz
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
        accent="sky"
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
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white text-sky-800 shadow-sm border border-sky-200'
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
          TAB 1: KARAR AĞACI, KANIT MATRİSİ, MODLAR & FİZYOLOJİ
         ===================================================================== */}
      {activeTab === 'indications' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 1A. Interactive Decision Wizard */}
          <NivDecisionWizard isDark={isDark} />

          {/* 1B. Evidence Matrix (7 Landmark Cards) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-sky-500">
                  ERS/ATS 2017 · ESICM 2023 · PREOXI 2024 · RENOVATE 2025
                </div>
                <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Klinik Senaryolara Göre Kanıt Düzeyi ve Landmark Çalışmalar
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {NIV_EVIDENCE_MATRIX.map((card) => {
                const badgeStyle =
                  card.tier === 'strong'
                    ? isDark
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : card.tier === 'conditional'
                      ? isDark
                        ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                        : 'bg-sky-50 text-sky-800 border-sky-200'
                      : isDark
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                        : 'bg-rose-50 text-rose-800 border-rose-200';

                return (
                  <div
                    key={card.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeStyle}`}>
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

                    {card.nuanceOrWarning && (
                      <div
                        className={`rounded-lg border p-2.5 text-xs leading-relaxed flex items-start gap-2 ${
                          card.tier === 'caution'
                            ? isDark
                              ? 'bg-rose-950/40 border-rose-800/50 text-rose-200'
                              : 'bg-rose-50 border-rose-200 text-rose-900'
                            : isDark
                              ? 'bg-amber-950/30 border-amber-800/40 text-amber-200'
                              : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{card.nuanceOrWarning}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 1C. NIV Modes (4 Cards) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-teal-500">MOD FİZYOLOJİSİ</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Temel ve İleri NIV Modları: CPAP vs BiPAP (ΔP = IPAP − EPAP) vs NAVA vs AVAPS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NIV_MODES.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {m.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold shrink-0 ${
                        isDark ? 'bg-teal-500/15 text-teal-300' : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {m.badge}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {m.summary}
                  </p>
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                      isDark
                        ? 'bg-sky-950/30 border-sky-800/40 text-sky-200'
                        : 'bg-sky-50 border-sky-200 text-sky-900'
                    }`}
                  >
                    <strong>Klinik İncisi:</strong> {m.clinicalPearl}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1D. Cardiopulmonary Interactions & PEEPi Waterfall */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-emerald-800/40' : 'bg-white border-emerald-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-wide">
                <HeartPulse className="w-4 h-4" />
                Sol Ventrikül &amp; AKPÖ Avantajı
              </div>
              <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ptm = PLV − Ppl (Afterload Azalması)
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Pozitif intratorasik basınç (<strong>Ppl ↑</strong>), sol ventrikül transmural sistolik duvar gerilimini (<strong>Ptm = PLV − Ppl</strong>) düşürerek <strong>LV ard-yükünü (afterload) azaltır</strong>; aynı zamanda aşırı venöz dönüşü (preload) dizginler ve interstisyel ödemi alveolden uzaklaştırarak AKPÖ/HFrEF’te atım hacmini artırır.
              </p>
            </div>

            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-rose-800/40' : 'bg-white border-rose-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4" />
                Sağ Ventrikül &amp; Hipovolemi Tuzağı
              </div>
              <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Preload Düşüşü &amp; PVR Artışı
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <strong>Hipovolemi, sepsis, sağ ventrikül MI, masif PE veya tamponad</strong> varlığında yüksek PEEP/IPAP sağ atriyum basıncını artırarak venöz dönüşü çökertir; alveoler aşırı gerilme (West Zon 1/2) pulmoner vasküler direnci (PVR) yükseltip <strong>akut kor pulmonale ve hipotansiyona</strong> yol açabilir (EPAP ≤ 4–6 cmH₂O tut, önce övolemi sağla!).
              </p>
            </div>

            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-slate-900/80 border-sky-800/40' : 'bg-white border-sky-200 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2 text-sky-500 font-bold text-xs uppercase tracking-wide">
                <Wind className="w-4 h-4" />
                KOAH &quot;Şelale (Waterfall)&quot; Etkisi
              </div>
              <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Oto-PEEP (PEEPi) Dengelemesi
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                KOAH alevlenmesinde ekspiratuvar akım kısıtlılığı alveolde <strong>oto-PEEP (örn. 8 cmH₂O)</strong> hapseder; hasta ventilatörü tetiklemek için önce bu 8 cmH₂O eşiği aşmak zorundadır. Dışarıdan <strong>PEEPi’nin %75–85’i kadar (tipik 4–6 cmH₂O) EPAP</strong> verildiğinde izometrik tetikleme işi dramatik düşer ve <strong>etkisiz çaba asenkronisi</strong> düzelir.
              </p>
            </div>
          </div>

          {/* 1E. Absolute & Relative Contraindications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {NIV_CONTRAINDICATIONS.map((group) => {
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
                    <strong>Klinik Gerekçe &amp; İstisna:</strong> {group.rationale}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: DONANIM GÜVENLİĞİ, ARAYÜZ, PROTOKOL, SEDASYON & AEROSOL
         ===================================================================== */}
      {activeTab === 'setup' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 2A. CRITICAL HARDWARE SAFETY BANNER: Vented vs Non-Vented + HME Ban */}
          <div
            className={`rounded-2xl border-2 p-5 sm:p-6 space-y-4 ${
              isDark
                ? 'bg-rose-950/30 border-rose-500/60'
                : 'bg-rose-50/70 border-rose-300 shadow-xs'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-700'
                }`}
              >
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono font-extrabold uppercase tracking-wider text-rose-500">
                  ASLA KARIŞTIRILMAMASI GEREKEN HAYATİ DONANIM KURALI
                </div>
                <h2 className={`text-lg sm:text-xl font-black mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Mavi Dirsek (Non-Vented) vs Şeffaf Dirsek (Vented) Maske &amp; HME Yasağı
                </h2>
                <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isDark ? 'text-rose-100/90' : 'text-rose-950'}`}>
                  Mavi dirsekli (Non-Vented) maskenin ekshalasyon portsuz tek hatlı Bilevel cihaza takılması dakikalar içinde <strong>%100 CO₂ geri soluma ve ölümcül hiperkapnik kardiyak arrest</strong> yapar!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Single Limb Vented */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-slate-950/80 border-emerald-700/50' : 'bg-white border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    Tek Hatlı Bilevel / Servis Cihazı
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-500">ŞEFFAF DİRSEK</span>
                </div>
                <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Vented (Delikli + Anti-Asfiksi Valfli) Maske
                </h3>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>• Maske üzerinde CO₂ yıkama delikleri ve elektrik kesintisinde dış havaya açılan <strong>anti-asfiksi valfi</strong> vardır (veya devreye <em>Whisper-Swivel</em> ekshalasyon portu takılır).</li>
                  <li>• CO₂’nin deliklerden dışarı süpürülmesi için <strong>EPAP ≥ 4 cmH₂O</strong> mutlak alt sınırdır!</li>
                  <li>• Cihaz ekranında <strong>&quot;Kaçak: 0 L/dk&quot;</strong> yazıyorsa ekshalasyon çıkışı tıkalı veya Non-Vented maske takılıdır → <strong>DERHAL ÇIKAR!</strong></li>
                </ul>
              </div>

              {/* Dual Limb Non-Vented */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-slate-950/80 border-sky-700/50' : 'bg-white border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300">
                    Çift Hatlı YBÜ Ventilatörü
                  </span>
                  <span className="text-xs font-mono font-bold text-sky-500">MAVİ DİRSEK</span>
                </div>
                <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Non-Vented (Deliksiz / Kapalı) Maske
                </h3>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>• Ayrı inspiryum ve aktif ekspiratuvar valfli ekspiryum hattı olan <strong>YBÜ ventilatörleri</strong> içindir.</li>
                  <li>• Ventilatörde mutlaka <strong>&quot;NIV Modu&quot; AÇIK</strong> olmalıdır (aksi halde kaçak kompanzasyonu çalışmaz, sürekli alarm ve oto-tetikleme olur).</li>
                  <li>• Yanlışlıkla Vented maske takılırsa büyük kaçak nedeniyle PEEP düşer ve siklüs sonlandırma bozulur.</li>
                </ul>
              </div>

              {/* Humidification & HME Ban */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-slate-950/80 border-amber-700/50' : 'bg-white border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300">
                    Nemlendirme &amp; Filtre Kuralı
                  </span>
                  <span className="text-xs font-mono font-bold text-rose-500">HME YASAK!</span>
                </div>
                <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Aktif Isıtıcılı Nemlendirici (HH) Altın Standarttır
                </h3>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>• <strong>HME (Isı-Nem Değiştirici) filtreler</strong> maske önünde <strong>30–90 mL ek ölü boşluk</strong> ve inspiratuvar/ekspiratuvar direnç yaratarak PaCO₂ klirensini bozar ve tetikleme işini artırır — <strong>akut NIV’de önerilmez!</strong></li>
                  <li>• Enfeksiyon kontrolü için düşük dirençli viral/bakteriyel HEPA filtreyi maske burnuna değil, <strong>cihaz çıkışına / ekspiratuvar valf önüne</strong> yerleştirin.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 2B. Interface Selection & Helmet 4 Rules */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">ARAYÜZ BİYOMEKANİĞİ</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Maske Seçimi ve Kask (Helmet) NIV’in 4 Fiziksel Kuralı
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INTERFACES_SUMMARY.map((item) => (
                <div
                  key={item.name}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {item.name}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        item.tone === 'sky'
                          ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                          : item.tone === 'teal'
                            ? 'bg-teal-500/15 text-teal-600 dark:text-teal-300'
                            : item.tone === 'emerald'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                              : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Avantaj:</strong> {item.pros}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    <strong>Kısıtlılık:</strong> {item.cons}
                  </p>
                </div>
              ))}
            </div>

            {/* Helmet 4 Rules Sub-panel */}
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                isDark ? 'bg-teal-950/25 border-teal-800/50' : 'bg-teal-50/60 border-teal-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-teal-200' : 'text-teal-950'}`}>
                  Kask (Helmet) NIV Kullanırken Unutulmaması Gereken 4 Fiziksel Kural (Patel 2016 · HENIVOT 2021)
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HELMET_FOUR_RULES.map((rule) => (
                  <div
                    key={rule.num}
                    className={`rounded-lg border p-3 space-y-1 ${
                      isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-teal-200/80'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-black bg-teal-600 text-white">
                        {rule.num}
                      </span>
                      <span className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {rule.title}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {rule.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2C. Disease-Specific Initial Settings (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">BAŞLANGIÇ VE TİTRASYON PARAMETRELERİ</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Hastalığa Özgü NIV Başlangıç Ayarları Matrisi
              </h2>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3">
              {NIV_DISEASE_PROTOCOLS.map((row) => (
                <div
                  key={row.parameter}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className={`text-xs font-black uppercase tracking-wide ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                    {row.parameter}
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-amber-500">KOAH / Hiperkapnik: </span>
                      <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{row.copd}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-emerald-500">Akut KPÖ: </span>
                      <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{row.acpe}</span>
                    </div>
                    <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                      <span className="font-bold text-sky-500">Hipoksemik / Post-op: </span>
                      <span className={isDark ? 'text-slate-200' : 'text-slate-700'}>{row.hypoxemicPostop}</span>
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
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-44">Parametre</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-400">
                      KOAH / Hiperkapnik ASY
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400">
                      Akut Kardiyojenik Ödem (AKPÖ)
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 text-sky-600 dark:text-sky-400">
                      Hipoksemik / Postoperatif ASY
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_DISEASE_PROTOCOLS.map((row) => (
                    <tr
                      key={row.parameter}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-bold align-top">{row.parameter}</td>
                      <td className="p-3 align-top leading-relaxed">{row.copd}</td>
                      <td className="p-3 align-top leading-relaxed">{row.acpe}</td>
                      <td className="p-3 align-top leading-relaxed">{row.hypoxemicPostop}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2D. Sedation During NIV (Mobile Cards + Desktop Table + Drug Monograph Links) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono font-bold text-amber-500">
                  FARMAKOLOJİK TOLERANS — ÖNCE ASENKRONİ VE MASKEYİ DÜZELT!
                </div>
                <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  NIV Sırasında Analgosedasyon (Hedef RASS 0 ile −1)
                </h2>
              </div>
            </div>

            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed flex items-start gap-2.5 ${
                isDark
                  ? 'bg-amber-950/30 border-amber-800/50 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <span>
                <strong>Klinik Kural:</strong> Ajitasyonun en sık nedeni <strong>ağır hipoksemi, kötü maske uyumu, aşırı kaçak veya yanlış siklüs/tetikleme ayarıdır</strong>. Mekanik nedenleri düzeltmeden sedatif vermek solunum dürtüsünü baskılayıp arresti hızlandırır!
              </span>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {NIV_SEDATION_AGENTS.map((s) => (
                <div
                  key={s.id}
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {s.agent}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        s.badgeTone === 'emerald'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : s.badgeTone === 'sky'
                            ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                            : s.badgeTone === 'amber'
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                              : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                      }`}
                    >
                      {s.badge}
                    </span>
                  </div>
                  <div className={`text-xs font-mono font-semibold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                    {s.dose}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Avantaj:</strong> {s.advantages}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-rose-300/90' : 'text-rose-800'}`}>
                    <strong>Risk / Uyarı:</strong> {s.risks}
                  </p>
                  {s.portalHref && (
                    <PortalLink
                      href={s.portalHref}
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isDark ? 'text-sky-400 hover:text-sky-300' : 'text-sky-700 hover:text-sky-900'
                      }`}
                    >
                      <Syringe className="w-3.5 h-3.5" />
                      İlaç Monografını Aç →
                    </PortalLink>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-48">Ajan</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-60">
                      Güvenli NIV Dozu
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Fizyolojik Avantaj
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Kritik Uyarı / Yan Etki
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_SEDATION_AGENTS.map((s) => (
                    <tr
                      key={s.id}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 align-top space-y-1.5">
                        <div className="font-extrabold">{s.agent}</div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              s.badgeTone === 'emerald'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                                : s.badgeTone === 'sky'
                                  ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                                  : s.badgeTone === 'amber'
                                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                            }`}
                          >
                            {s.badge}
                          </span>
                          {s.portalHref && (
                            <PortalLink
                              href={s.portalHref}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-500 hover:underline"
                            >
                              Monograf <ExternalLink className="w-3 h-3" />
                            </PortalLink>
                          )}
                        </div>
                      </td>
                      <td className="p-3 align-top font-mono font-semibold text-sky-600 dark:text-sky-300 leading-relaxed">
                        {s.dose}
                      </td>
                      <td className="p-3 align-top leading-relaxed">{s.advantages}</td>
                      <td className="p-3 align-top leading-relaxed text-rose-700 dark:text-rose-300">{s.risks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2E. Aerosol / Nebulization Schematic */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-teal-500">AEROSOL FARMAKOKİNETİĞİ</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                NIV Devresinde Nebülizasyon: VMN vs Jet &amp; Devre Yerleşim Şeması
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3 className={`text-sm font-extrabold ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                  1. Cihaz Seçimi: Vibrating Mesh Nebülizatör (VMN) Altın Standarttır
                </h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <strong>VMN (Titreşimli Elek):</strong> Devreye ekstra gaz akımı eklemez, tetikleme/siklüs ayarlarını ve FiO₂’yi bozmaz, rezidüel hacmi &lt; 0,1 mL’dir ve akciğer depozisyonu <strong>%15–25</strong>’e ulaşır. <strong>Jet nebülizatörler</strong> ise 6–8 L/dk harici sıkıştırılmış gaz vererek hem asenkroni/yanlış VTe ölçümü yapar hem de depozisyonu %3–8’de kalır. Bronkodilatör verilirken NIV’i kesip maskeyi çıkarmayın; devre üzerinde uygulayın!
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3 className={`text-sm font-extrabold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                  2. Tek Hatlı Devrede Altın Yerleşim Sırası
                </h3>
                <div
                  className={`rounded-lg border p-3 font-mono text-xs font-bold text-center ${
                    isDark
                      ? 'bg-sky-950/40 border-sky-700/50 text-sky-200'
                      : 'bg-white border-sky-300 text-sky-900'
                  }`}
                >
                  Hasta Maskesi ← [VMN Nebül] ← Ekshalasyon Portu ← Hortum ← Cihaz
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Nebülizatör mutlaka <strong>hasta maskesi ile ekshalasyon portu arasına</strong> yerleştirilmelidir! Ekshalasyon portunun gerisine (cihaz tarafına) takılırsa aerosolün büyük kısmı hastaya ulaşmadan port deliğinden dışarı kaçar. Çift hatlı YBÜ ventilatöründe ise inspiratuvar kolun Y-parçasına yakın (15 cm) noktasına konur ve ekspiratuvar valf önüne filtre takılarak valf kristalleşmesi önlenir.
                </p>
              </div>
            </div>
          </div>

          {/* 2F. Interactive Bedside Checklists (15-min Setup & 1-2h Golden Window) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 15-min Setup */}
            <div
              className={`rounded-2xl border p-5 space-y-3.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-bold text-sky-500">YATAK BAŞI LİSTE 1</div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    İlk 15 Dakika Kurulum Güvenlik Kontrolü
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-sky-500">
                    {count15m}/{SETUP_15MIN_CHECKLIST.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChecked15m({})}
                    className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Listeyi Sıfırla"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <div
                  className="h-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${(count15m / SETUP_15MIN_CHECKLIST.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2">
                {SETUP_15MIN_CHECKLIST.map((item, idx) => {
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

            {/* 1-2h Golden Window */}
            <div
              className={`rounded-2xl border p-5 space-y-3.5 ${
                isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-bold text-teal-500">YATAK BAŞI LİSTE 2</div>
                  <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    1.–2. Saat &quot;Altın Pencere&quot; Yeniden Değerlendirme
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-teal-500">
                    {count1h}/{REEVAL_1H_CHECKLIST.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setChecked1h({})}
                    className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Listeyi Sıfırla"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <div
                  className="h-full bg-teal-500 transition-all duration-300"
                  style={{ width: `${(count1h / REEVAL_1H_CHECKLIST.length) * 100}%` }}
                />
              </div>

              <div className="space-y-2">
                {REEVAL_1H_CHECKLIST.map((item, idx) => {
                  const done = !!checked1h[idx];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setChecked1h((prev) => ({ ...prev, [idx]: !prev[idx] }))}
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
          TAB 3: HFNC + NIV KOMBİNASYONU, WEANING & KRONİK EV NIV (HMV)
         ===================================================================== */}
      {activeTab === 'combo_weaning' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 3A. HFNC + NIV COMBINATION (HYBRID / ROTATIONAL & SIMULTANEOUS STRATEGIES) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono font-bold text-sky-500">
                  HIGH-WEAN (JAMA 2019) · ERS HFNC 2022 · OPTINIV (ICM 2016)
                </div>
                <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  HFNC ve NIV Kombinasyonu: Hibrit, Dönüşümlü ve Eşzamanlı Stratejiler
                </h2>
                <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  HFNC ve NIV birbirinin rakibi değil, farklı fizyolojik açıkları kapatan <strong>tamamlayıcı iki destektir</strong>: NIV aktif basınç farkıyla (<strong>ΔP = IPAP − EPAP</strong>) diyafram yükünü boşaltıp alveolleri açarken, HFNC mola ve apne dönemlerinde <strong>nazofaringeal ölü boşluğu yıkar, sabit FiO₂ sunar ve sıcak %100 nemle mukosiliyer klirensi</strong> korur.
                </p>
              </div>

              <PortalLink
                href="#arac=mechanical-ventilation&sub=hfnc"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 transition-colors ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-cyan-300 hover:border-cyan-500/50'
                    : 'bg-cyan-50 border-cyan-200 text-cyan-800 hover:border-cyan-400'
                }`}
              >
                Modül 03 · HFNO / HFNC Rehberi
                <ExternalLink className="w-3.5 h-3.5" />
              </PortalLink>
            </div>

            {/* 3-Column Physiological Synergy Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div
                className={`rounded-xl border p-3.5 space-y-1 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-sky-500">NIV FAZI (AKTİF DEŞARJ)</div>
                <div className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Alveoler Ventilasyon &amp; Rekrütman
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  ΔP (PS) ile tidal volümü artırır, PEEPi’yi dengeler ve solunum kaslarını dinlendirir; ancak yüz basısı, kuruluk ve beslenme/ekspektorasyon engeli nedeniyle 24 saat kesintisiz uygulanamaz.
                </p>
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-1 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-teal-500">HFNC FAZI (GÜVENLİ MOLA / APNE)</div>
                <div className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Ölü Boşluk Yıkaması &amp; %100 Nem
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  35–60 L/dk ısıtılmış akım anatomik CO₂’yi süpürür, PIFR’yi karşılayarak FiO₂ seyrelmesini önler, düşük PEEP (~2–4 cmH₂O) sağlar ve balgam ekspektorasyonu ile oral alıma izin verir.
                </p>
              </div>

              <div
                className={`rounded-xl border p-3.5 space-y-1 ${
                  isDark ? 'bg-emerald-950/25 border-emerald-800/50' : 'bg-emerald-50/60 border-emerald-200'
                }`}
              >
                <div className="text-[11px] font-mono font-bold text-emerald-500">KOMBİNE KAZANÇ</div>
                <div className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Rebound Çöküşün Önlenmesi
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Standart nazal kanül molalarında görülen ani desatürasyon, taşipne ve PaCO₂ sıçramasını önler; yüksek riskli ekstübasyonda re-entübasyonu tek başına HFNC’ye göre üçte bir oranında azaltır.
                </p>
              </div>
            </div>

            {/* 4 Evidence-Based Combination Protocol Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {NIV_HFNC_COMBINATION_PROTOCOLS.map((card) => {
                const badgeCls =
                  card.badgeTone === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
                    : card.badgeTone === 'sky'
                      ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30'
                      : card.badgeTone === 'teal'
                        ? 'bg-teal-500/15 text-teal-600 dark:text-teal-300 border-teal-500/30'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30';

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
                          {card.badge}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{card.evidence}</span>
                      </div>

                      <h3 className={`text-sm sm:text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {card.title}
                      </h3>

                      <div className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <strong>Hedef Hasta:</strong> {card.patientGroup}
                      </div>

                      <div
                        className={`rounded-lg border p-2.5 text-xs leading-relaxed ${
                          isDark ? 'bg-slate-900 border-slate-800 text-sky-200' : 'bg-white border-slate-200 text-slate-800'
                        }`}
                      >
                        <strong className="text-sky-500">Uygulama Şeması: </strong>
                        {card.protocol}
                      </div>

                      <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <strong>Kanıt &amp; Mekanizma:</strong> {card.mechanismAndBenefit}
                      </p>
                    </div>

                    <div
                      className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                        isDark
                          ? 'bg-teal-950/30 border-teal-800/50 text-teal-200'
                          : 'bg-teal-50 border-teal-200 text-teal-950'
                      }`}
                    >
                      <strong>Yatak Başı İpucu:</strong> {card.bedsidePearl}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Safety Red-Flag Callout: Do Not Delay Intubation by Rotating! */}
            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed flex items-start gap-2.5 ${
                isDark
                  ? 'bg-rose-950/35 border-rose-700/60 text-rose-200'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
              <span>
                <strong>Kırmızı Bayrak — &quot;Rotasyon Tuzağı&quot; ile Entübasyonu Geciktirmeyin!</strong> De novo ağır hipoksemik ASY’de (<strong>PaO₂/FiO₂ &lt; 150</strong>), <strong>Updated HACOR &gt; 10,5–14</strong> veya yüksek solunum çabası (<strong>VTe &gt; 9,5 mL/kg PBW / ROX &lt; 3,85</strong>) varlığında hastayı NIV ↔ HFNC arasında saatlerce döndürerek entübasyonu ertelemek <strong>P-SILI ve YBÜ mortalitesini artırır</strong>. Kombinasyon tedavisi başarısız desteği uzatmak için değil; planlı mola güvenliği, post-ekstübasyon profilaksisi ve güvenli entübasyon hazırlığı için kullanılmalıdır.
              </span>
            </div>
          </div>

          {/* 3B. Stepwise Day 1–4 Schedule + Sellares 2017 Evidence */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-teal-500">BTS/ICS KADEMELİ AZALTMA VS SELLARES 2017</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Günlük NIV Uygulama Süresi ve Kademeli Weaning Takvimi
              </h2>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {NIV_DAY_SCHEDULE.map((row) => (
                <div
                  key={row.day}
                  className={`rounded-xl border p-3.5 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.day}
                    </span>
                    <span className="text-xs font-mono font-bold text-teal-500">{row.targetHours}</span>
                  </div>
                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="h-full bg-teal-500" style={{ width: `${row.intensityPct}%` }} />
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Gündüz:</strong> {row.daytimePlan}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Gece:</strong> {row.nightPlan}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-36">Dönem</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">Gündüz Planı</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">Gece Planı</th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-48">
                      Hedef Süre &amp; Yoğunluk
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_DAY_SCHEDULE.map((row) => (
                    <tr
                      key={row.day}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-extrabold align-top">{row.day}</td>
                      <td className="p-3 align-top leading-relaxed">{row.daytimePlan}</td>
                      <td className="p-3 align-top leading-relaxed">{row.nightPlan}</td>
                      <td className="p-3 align-top space-y-1.5">
                        <div className="font-mono font-bold text-teal-600 dark:text-teal-300">{row.targetHours}</div>
                        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                          <div className="h-full bg-teal-500" style={{ width: `${row.intensityPct}%` }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed flex items-start gap-2.5 ${
                isDark
                  ? 'bg-sky-950/30 border-sky-800/50 text-sky-200'
                  : 'bg-sky-50 border-sky-200 text-sky-950'
              }`}
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-500" />
              <span>
                <strong>Sellares ve ark. (Eur Respir J 2017) Kanıt Notu:</strong> Akut hiperkapnik KOAH alevlenmesi düzelip 4 saatlik spontan solunumda <strong>pH ≥ 7,35</strong> korunan stabil hastalarda, doğrudan NIV kesilmesi ile 3 gece daha noktürnal NIV’e devam edilmesi arasında <strong>relaps veya mortalite farkı saptanmamış</strong>; rutin uzatma yalnız ara yoğun bakım yatış süresini uzatmıştır. Ağır bazal kronik hiperkapni, OHS veya NMD şüphesi olmayan düzelen KOAH’ta gereksiz geciktirmeden kaçınılabilir.
              </span>
            </div>
          </div>

          {/* 3D. Interactive Weaning & Pseudo-Chronicity Evaluator */}
          <NivWeaningAndChronicityPanel isDark={isDark} />

          {/* 3E. Home Mechanical Ventilation (HMV) Transition Matrix */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <div className="text-xs font-mono font-bold text-emerald-500">
                  HOT-HMV (JAMA 2017) · RESCUE · ERS 2019 · ATS OHS 2019
                </div>
                <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Ev Tipi Kronik NIV’e (HMV) Geçiş Endikasyonları ve Zamanlama
                </h2>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {NIV_HMV_TRANSITION.map((h) => (
                <div
                  key={h.group}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>{h.group}</div>
                  <div className="text-xs font-mono font-bold text-emerald-500">Zamanlama: {h.timing}</div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Kriterler:</strong> {h.criteria}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                    <strong>Önerilen Ev Modu:</strong> {h.recommendedMode}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-52">
                      Hasta Grubu
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-52">
                      Değerlendirme Zamanı
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Kanıta Dayalı HMV Kriterleri
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-64">
                      Önerilen Ev Cihazı / Mod
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_HMV_TRANSITION.map((h) => (
                    <tr
                      key={h.group}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-extrabold align-top">{h.group}</td>
                      <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-300 align-top">
                        {h.timing}
                      </td>
                      <td className="p-3 align-top leading-relaxed">{h.criteria}</td>
                      <td className="p-3 align-top leading-relaxed font-medium text-sky-700 dark:text-sky-300">
                        {h.recommendedMode}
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
          TAB 4: HACOR-U, P-SILI HESAPLAYICILARI & CANLI DALGA MONİTÖRÜ
         ===================================================================== */}
      {activeTab === 'calculators_waves' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 4A. 1-2h Golden Window Success vs Intubation Red Flags */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-emerald-950/20 border-emerald-800/50' : 'bg-emerald-50/50 border-emerald-200'
              }`}
            >
              <div className="flex items-center gap-2 text-emerald-500 text-xs font-extrabold uppercase tracking-wide">
                <CheckCircle2 className="w-4 h-4" />
                1.–2. Saat NIV Başarı Göstergeleri
              </div>
              <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>• <strong>pH ≥ 0,04–0,06 artış</strong> (veya pH &gt; 7,30’a yönelim) ve PaCO₂’de anlamlı düşüş.</li>
                <li>• <strong>Solunum sayısında ≥ %20 azalma</strong> (tipik &lt; 25/dk) ve sternokleidomastoid / paradoksal karın solunumunun gerilemesi.</li>
                <li>• Kalp hızının düşmesi, bilinç/kooperasyonun açılması ve <strong>HACOR ≤ 5 (veya Updated HACOR ≤ 7)</strong>.</li>
              </ul>
            </div>

            <div
              className={`rounded-2xl border p-5 space-y-2.5 ${
                isDark ? 'bg-rose-950/25 border-rose-800/50' : 'bg-rose-50/50 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2 text-rose-500 text-xs font-extrabold uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4" />
                Gecikmeden Entübasyon Kırmızı Bayrakları
              </div>
              <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                <li>• 1.–2. saatte <strong>pH’ın düşmeye devam etmesi</strong>, GKS kötüleşmesi veya yeni ajitasyon/ensefalopati.</li>
                <li>• <strong>Updated HACOR &gt; 10,5–14</strong> (veya klasik HACOR &gt; 5) + hipoksemik ASY’de ısrarcı <strong>P/F &lt; 150 ve VTe &gt; 9,5 mL/kg PBW (P-SILI!)</strong>.</li>
                <li>• İnatçı hemodinamik instabilite / artan vazopresör ihtiyacı, kontrol edilemeyen sekresyon veya kusma.</li>
              </ul>
            </div>
          </div>

          {/* 4B. Calculator Suite (Updated HACOR 2022, Classic HACOR, PBW/P-SILI, ROX/P-F/A-a) */}
          <NivCalculatorSuite isDark={isDark} />

          {/* 4C. Live SVG ICU Waveform Simulator */}
          <NivWaveformSimulator isDark={isDark} />

          {/* 4D. 6 PVA Reference Matrix (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">VIGNAUX VE ARK. · YATAK BAŞI SORUN GİDERME</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                6 Temel Hasta-Ventilatör Asenkronisi (PVA) Hızlı Müdahale Tablosu
              </h2>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {NIV_ASYNCHRONY_ROWS.map((row) => (
                <div
                  key={row.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className={`text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {row.name}
                    </span>
                    <span className="text-[11px] font-mono text-sky-500">{row.enName}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Dalga &amp; Mekanizma:</strong> {row.mechanismAndWave}
                  </p>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                    <strong>Yatak Başı Çözüm:</strong> {row.bedsideFix}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-56">
                      Asenkroni Tipi
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Dalga Paterni &amp; Fizyopatoloji
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Yatak Başı Düzeltici Müdahale
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_ASYNCHRONY_ROWS.map((row) => (
                    <tr
                      key={row.id}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 align-top">
                        <div className="font-extrabold">{row.name}</div>
                        <div className="text-[11px] font-mono text-sky-500 mt-0.5">{row.enName}</div>
                      </td>
                      <td className="p-3 align-top leading-relaxed">{row.mechanismAndWave}</td>
                      <td className="p-3 align-top leading-relaxed font-medium text-emerald-700 dark:text-emerald-300">
                        {row.bedsideFix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4E. Complications Matrix (Mobile Cards + Desktop Table) */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-rose-500">GÜVENLİK VE KORUNMA</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                NIV Komplikasyonları ve Önleme Stratejileri
              </h2>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {NIV_COMPLICATIONS.map((c) => (
                <div
                  key={c.complication}
                  className={`rounded-xl border p-3.5 space-y-1.5 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {c.complication}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-rose-500 shrink-0">{c.incidence}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {c.preventionAndFix}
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
                      Komplikasyon
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800 w-36">
                      Sıklık / Önem
                    </th>
                    <th className="p-3 font-extrabold border-b border-slate-200 dark:border-slate-800">
                      Önleme ve Yatak Başı Çözüm
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NIV_COMPLICATIONS.map((c) => (
                    <tr
                      key={c.complication}
                      className={isDark ? 'hover:bg-slate-950/50 text-slate-200' : 'hover:bg-slate-50 text-slate-700'}
                    >
                      <td className="p-3 font-bold align-top">{c.complication}</td>
                      <td className="p-3 font-mono font-semibold text-rose-600 dark:text-rose-300 align-top">
                        {c.incidence}
                      </td>
                      <td className="p-3 align-top leading-relaxed">{c.preventionAndFix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 5: PERİOPERATİF / PACU ÖZEL REHBERİ & 6 İNTERAKTİF KLİNİK VAKA
         ===================================================================== */}
      {activeTab === 'periop_cases' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 5A. Anesthesiology & PACU 4 Special Clinical Cards */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">ANESTEZİYOLOJİ, PACU VE ÖZEL POPÜLASYONLAR</div>
              <h2 className={`text-lg sm:text-xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Perioperatif / Derlenme Ünitesi (PACU) ve Özel Durumlarda NIV Kuralları
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Card 1: PACU 4 Traps */}
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDark ? 'bg-rose-950/20 border-rose-800/50' : 'bg-rose-50/50 border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-rose-500">
                    1 · PACU (Derlenme) 4 Kritik Kural
                  </span>
                  <PortalLink
                    href="#tedavi=sugammadex"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-500 hover:underline"
                  >
                    Sugammadeks <ExternalLink className="w-3 h-3" />
                  </PortalLink>
                </div>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  <li>
                    • <strong>Rezidüel Nöromüsküler Blokajı (TOF &lt; 0,90) NIV ile Maskeleme!</strong> Postoperatif hipoventilasyon/desatürasyonda önce kantitatif TOF ölçün ve gerekiyorsa <strong>Sugammadeks</strong> uygulayın; kürarlı diyafram/farinks NIV ile tedavi edilmez.
                  </li>
                  <li>
                    • <strong>Stridor, Laringospazm ve Boyun/Tiroid Hematomu:</strong> Mekanik üst havayolu obstrüksiyonunda NIV ödemi/hematomu maskeleyip entübasyonu imkânsız hale getirir — derhal etiyolojik havayolu müdahalesi yapın!
                  </li>
                  <li>
                    • <strong>Negatif Basınçlı Pulmoner Ödem (NPPE):</strong> Laringospazm çözüldükten sonra gelişen pembe köpüklü ödemde <strong>CPAP (8–10 cmH₂O) veya BiPAP</strong> alveolleri hızla açan mükemmel ilk basamak tedavidir.
                  </li>
                  <li>
                    • <strong>Bilinen OSAS:</strong> Hastanın kendi ev CPAP cihazı/basınçları PACU’dan itibaren erken başlatılmalı ve opioid-sparing multimodal analjezi tercih edilmelidir.
                  </li>
                </ul>
              </div>

              {/* Card 2: Pregnancy */}
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDark ? 'bg-amber-950/20 border-amber-800/50' : 'bg-amber-50/50 border-amber-200'
                }`}
              >
                <div className="flex items-center gap-2 text-amber-500 text-xs font-extrabold uppercase tracking-wide">
                  <Baby className="w-4 h-4" />
                  2 · Gebelik &amp; Obstetrik Solunum Yetmezliği
                </div>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  <li>
                    • <strong>PaCO₂ Tuzağı:</strong> Progesteron kaynaklı fizyolojik hiperventilasyon nedeniyle gebede normal <strong>PaCO₂ = 28–32 mmHg</strong>’dir. Gebede <strong>PaCO₂ ≥ 40 mmHg</strong> &quot;normal&quot; değil, <strong>ağır solunum kası yorgunluğu ve yaklaşan arrest</strong> işaretidir!
                  </li>
                  <li>
                    • <strong>Fetal Oksijenasyon Hedefi:</strong> Umbilikal ven O₂ sunumu için maternal <strong>SpO₂ ≥ %95 (PaO₂ ≥ 70 mmHg)</strong> korunmalıdır.
                  </li>
                  <li>
                    • <strong>Pozisyon &amp; Aspirasyon:</strong> Aortokaval basıyı önlemek için <strong>15–30° sol lateral tilt + yarı oturur pozisyon</strong> şarttır. Alt özofagus sfinkter tonusu düşük olduğundan yalnızca bilinci tam açık (GKS 15), kusması olmayan gebede ve <strong>pik basınç &lt; 20 cmH₂O</strong> ile kısa süreli (örn. preeklampsi akciğer ödemi) uygulanır; zor havayolu hazırlığı yatak başında hazır tutulur.
                  </li>
                </ul>
              </div>

              {/* Card 3: Morbid Obesity & Bariatric */}
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDark ? 'bg-teal-950/20 border-teal-800/50' : 'bg-teal-50/50 border-teal-200'
                }`}
              >
                <div className="flex items-center gap-2 text-teal-500 text-xs font-extrabold uppercase tracking-wide">
                  <Layers className="w-4 h-4" />
                  3 · Morbid Obezite, OHS &amp; Bariatrik Cerrahi
                </div>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  <li>
                    • <strong>HELP / Rampa + Ters Trendelenburg (30–45°):</strong> Supin pozisyonda batın ağırlığı FRC’yi kapanma kapasitesinin altına indirir; kulak tragusu ile sternal çentik aynı yatay düzleme getirilmeden NIV başarısız olur.
                  </li>
                  <li>
                    • <strong>Yüksek Bazal EPAP Gereksinimi:</strong> Üst havayolu kollapsı ve bazal atelektaziyi açmak için standart 4–5 yerine <strong>EPAP/CPAP 8–12 cmH₂O</strong> gerekir.
                  </li>
                  <li>
                    • <strong>Taze Gastrik / Özofageal Anastomoz:</strong> Bariatrik cerrahi sonrası profilaktik CPAP (8–12 cmH₂O) güncel serilerde anastomoz kaçağını artırmadan atelektaziyi azaltır; ancak gastrik insuflasyonu önlemek için toplam pik basınç cerrahi ekiple mutabakatla <strong>≤ 15–20 cmH₂O</strong> altında tutulmalıdır.
                  </li>
                </ul>
              </div>

              {/* Card 4: Procedural NIV */}
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDark ? 'bg-sky-950/20 border-sky-800/50' : 'bg-sky-50/50 border-sky-200'
                }`}
              >
                <div className="flex items-center gap-2 text-sky-500 text-xs font-extrabold uppercase tracking-wide">
                  <FileText className="w-4 h-4" />
                  4 · Prosedürel NIV (Bronkoskopi &amp; TÖE)
                </div>
                <ul className={`text-xs space-y-1.5 leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  <li>
                    • <strong>Bronkoskopi Hipoksemisi:</strong> Fleksibl bronkoskop trakeal lümeni daraltır, aspirasyon sırasında PEEP kaybı ve PaO₂’de 10–20 mmHg düşüş yaratır.
                  </li>
                  <li>
                    • <strong>P/F 100–200 Hastada Portlu Maske NIV:</strong> Silikon diyaframlı T-adaptör portlu oro-nazal/tam yüz maskesi veya Helmet ile <strong>PEEP 5–10 cmH₂O + PS 8–12 cmH₂O</strong> altında bronkoskopi yapılması, konvansiyonel O₂ ve HFNC’ye kıyasla işlem sırası ağır desatürasyonu ve post-prosedürel entübasyonu anlamlı azaltır.
                  </li>
                  <li>
                    • İşlem bitiminde 15–30 dk daha NIV desteğine devam edilerek aspirasyon kaynaklı de-rekrütman geri kazanılır ve FiO₂ bazal hedef SpO₂’ye düşürülür.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 5B. 6 Interactive Clinical Cases (with MobileStickyStepBar + Swipe + Auto-scroll) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <div className="text-xs font-mono font-bold text-teal-500">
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
                Doğru Çözülen: {solvedCorrectCount} / {NIV_CLINICAL_CASES.length}
              </div>
            </div>

            {/* Mobile Case Step Bar (non-sticky so it never stacks over module sticky bar) */}
            <MobileStickyStepBar
              steps={mobileCaseSteps}
              stepIndex={activeCaseIdx}
              onSelectStep={(idx) => selectCase(idx, true)}
              isDark={isDark}
              accent="sky"
              unitLabel="Vaka"
              sticky={false}
            />

            {/* Desktop Case Selector Pills */}
            <div className="hidden lg:grid lg:grid-cols-6 gap-2">
              {NIV_CLINICAL_CASES.map((c, idx) => {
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
                        ? isDark
                          ? 'bg-sky-600 border-sky-500 text-white shadow-sm'
                          : 'bg-sky-600 border-sky-600 text-white shadow-sm'
                        : isDark
                          ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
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
                      isDark ? 'bg-sky-500/15 text-sky-300' : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {activeCase.shortTag} ({activeCaseIdx + 1}/{NIV_CLINICAL_CASES.length})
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
                  <div className="text-[10px] font-mono font-bold uppercase text-sky-500 mb-0.5">
                    Vital Bulgular &amp; Ventilatör
                  </div>
                  {activeCase.vitalsAndVent}
                </div>
                <div
                  className={`rounded-xl border p-3 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold uppercase text-teal-500 mb-0.5">
                    Kan Gazı, Monitör &amp; Donanım
                  </div>
                  {activeCase.abgAndLabs}
                </div>
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {activeCase.stem}
              </p>

              <div className={`text-xs sm:text-sm font-extrabold flex items-center gap-2 ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>{activeCase.question}</span>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {activeCase.options.map((opt) => {
                  const isPicked = selectedCaseOptionId === opt.id;
                  const showState = Boolean(selectedCaseOptionId);
                  let borderCls = isDark
                    ? 'bg-slate-950/60 border-slate-800 hover:border-sky-500/50 text-slate-200'
                    : 'bg-slate-50/70 border-slate-200 hover:border-sky-400 text-slate-800';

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

              {/* Takeaway shown once answered */}
              {selectedCaseOption && (
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    isDark
                      ? 'bg-sky-950/35 border-sky-700/50 text-sky-200'
                      : 'bg-sky-50 border-sky-200 text-sky-950'
                  }`}
                >
                  <strong>Klinik Özet Mesajı:</strong> {activeCase.takeaway}
                </div>
              )}

              {/* Bottom Prev / Next Case Buttons (Auto-scrolls cleanly to card top!) */}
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
                  disabled={activeCaseIdx === NIV_CLINICAL_CASES.length - 1}
                  onClick={() => selectCase(activeCaseIdx + 1, true)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors ${
                    activeCaseIdx === NIV_CLINICAL_CASES.length - 1
                      ? 'opacity-40 cursor-not-allowed border-slate-300 dark:border-slate-800 text-slate-400'
                      : 'bg-sky-600 border-sky-500 text-white hover:bg-sky-500 cursor-pointer'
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
        accent="sky"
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
            <BookOpen className="w-4 h-4 text-sky-500 shrink-0" />
            <span className={`text-xs sm:text-sm font-extrabold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              Kılavuzlar, Landmark Çalışmalar ve Temel Textbook Kaynakları ({NIV_REFERENCES.length} Kaynak)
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
              {NIV_REFERENCES.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};
