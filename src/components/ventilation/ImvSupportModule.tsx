import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gauge,
  GitBranch,
  HelpCircle,
  Layers,
  RotateCcw,
  ShieldAlert,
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
  IMV_ARDS_EVIDENCE,
  IMV_CAPNOGRAPHY_PATTERNS,
  IMV_CLINICAL_CASES,
  IMV_COMPLICATIONS,
  IMV_INDICATION_TYPES,
  IMV_INTRAOP_TOPICS,
  IMV_MODES_CHATBURN,
  IMV_NMD_PHARMACOLOGY,
  IMV_PVA_ROWS,
  IMV_REFERENCES,
  ImvModeCategory
} from './imvSupportData';
import {
  ImvCalculatorSuite,
  ImvPhenotypeWizard,
  ImvWaveformMonitor
} from './ImvCalculatorsAndMonitor';

interface ImvSupportModuleProps {
  isDark: boolean;
}

type ImvMainTab =
  | 'indications_mechanics'
  | 'modes_chatburn'
  | 'ards_intraop'
  | 'pva_monitor'
  | 'calculators'
  | 'weaning_dopes_cases';

const POST_INTUBATION_15M_ITEMS: string[] = [
  'Sürekli dalga kapnografi (EtCO₂), bilateral oskültasyon ve ETT dudak hizası (erkek ~22–23 cm, kadın ~20–21 cm) doğrulandı.',
  'ETT kaf basıncı manometre ile 20–30 cmH₂O aralığına ayarlandı (aşırı basınç trakeal iskemi, düşük basınç VAP/kaçak yapar).',
  'Post-entübasyon hipotansiyona (INTUBE) karşı İBP/NIBP kontrol edildi; oto-PEEP ve tansiyon pnömotoraks dışlandı.',
  'Boy mezura ile ölçüldü, Devine PBW hesaplandı ve VT 6–8 mL/kg PBW (ARDS’de 6 mL/kg; OLV’de 4–5 mL/kg) girildi.',
  'VC-CMV’de 0,5 sn inspiratuvar tutma ile Pplat (≤ 30 cmH₂O) ve ΔP (< 15 cmH₂O) ölçüldü; ekspiratuvar tutma ile PEEPi kontrol edildi.',
  'Güvenlik alarmları (Ppeak üst 35–40 cmH₂O, ±%20 VE, Apne yedeği 15–20 sn) kuruldu; FiO₂ hedef SpO₂’ye düşürüldü.',
  'Yatak başı 30–45° yükseltildi, orogastrik/nazogastrik dekompresyon yapıldı, akciğer grafisi ve 30. dk kontrol AKG istendi.'
];

const DAILY_ICU_ROUND_ITEMS: string[] = [
  'Akciğer koruma kontrolü: VT/PBW (≤ 6–8 mL/kg), Pplat (≤ 30), ΔP (< 15), Mekanik Güç (< 17 J/dk) ve hiperoksi (SpO₂ ≤ %96) gözden geçirildi.',
  'Senkroni taraması: Dalga ekranında boşa efor, çift/ters tetikleme, scooping ve oto-PEEP tarandı (AI ≤ %10; P0.1: 1,5–3,5 cmH₂O).',
  'PADIS & ABCDEF: Ağrı skoru (BPS/CPOT), hedef RASS (0 / −2), CAM-ICU deliryum taraması ve benzodiazepinsiz rejim doğrulandı.',
  'Koordineli günlük SAT (Spontan Uyanma) + SBT (PS 5–8 / PEEP 0–5, 30 dk) hazırlık kriterleri tarandı.',
  'SBT başarılıysa öksürük gücü, sekresyon yükü, WIPO bulguları ve yüksek riskli hastada Kaf Kaçak Testi (≥ 110 mL) değerlendirildi.',
  'VAP, DVT ve stres ülser profilaksisi, erken enteral beslenme ve yatak içi/dışı mobilizasyon tamamlandı.',
  'Ekstübasyon planlanan hastada uygun post-ekstübasyon köprüsü (HFNO veya yüksek riskte profilaktik NIV + HFNO) hazırlandı.'
];

export const ImvSupportModule: React.FC<ImvSupportModuleProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<ImvMainTab>('indications_mechanics');
  const [modeCategory, setModeCategory] = useState<ImvModeCategory>('all');
  const [checked15m, setChecked15m] = useState<Record<number, boolean>>({});
  const [checkedRound, setCheckedRound] = useState<Record<number, boolean>>({});
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});
  const [showRefs, setShowRefs] = useState<boolean>(false);

  const tabContentTopRef = useRef<HTMLDivElement | null>(null);
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  const selectMainTab = (nextTabId: string) => {
    setActiveTab(nextTabId as ImvMainTab);
    requestAnimationFrame(() => {
      scrollToVentilationTabTop(tabContentTopRef.current);
    });
  };

  const filteredModes = useMemo(() => {
    if (modeCategory === 'all') return IMV_MODES_CHATBURN;
    return IMV_MODES_CHATBURN.filter((m) => m.category === modeCategory);
  }, [modeCategory]);

  const selectCase = (idx: number, shouldScroll = true) => {
    const clamped = Math.max(0, Math.min(IMV_CLINICAL_CASES.length - 1, idx));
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
      IMV_CLINICAL_CASES.map((c) => ({
        id: c.id,
        shortTitle: c.shortTag
      })),
    []
  );

  const solvedCorrectCount = useMemo(() => {
    return IMV_CLINICAL_CASES.reduce((acc, c) => {
      const picked = caseAnswers[c.id];
      const opt = c.options.find((o) => o.id === picked);
      return acc + (opt?.isCorrect ? 1 : 0);
    }, 0);
  }, [caseAnswers]);

  const count15m = Object.values(checked15m).filter(Boolean).length;
  const countRound = Object.values(checkedRound).filter(Boolean).length;

  const TABS: {
    id: ImvMainTab;
    shortLabel: string;
    fullLabel: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'indications_mechanics',
      shortLabel: '1 · Endikasyon & Mekanik',
      fullLabel: '1 · Endikasyonlar, 20-30-40 & Mekanik/VILI',
      icon: Gauge
    },
    {
      id: 'modes_chatburn',
      shortLabel: '2 · 12 Mod (Chatburn)',
      fullLabel: '2 · 12 Mod & Chatburn Taksonomisi',
      icon: Layers
    },
    {
      id: 'ards_intraop',
      shortLabel: '3 · ARDS & Ameliyathane',
      fullLabel: '3 · 9 Fenotip, ARDS 2024 & Ameliyathane',
      icon: GitBranch
    },
    {
      id: 'pva_monitor',
      shortLabel: '4 · Asenkroni & 10 Dalga',
      fullLabel: '4 · Canlı 10 Dalga Monitörü & PVA Yönetimi',
      icon: Activity
    },
    {
      id: 'calculators',
      shortLabel: '5 · 5’li Hesaplayıcı',
      fullLabel: '5 · PBW, Mekanik Güç, VD/VT, RSBI & AI',
      icon: Calculator
    },
    {
      id: 'weaning_dopes_cases',
      shortLabel: '6 · Weaning, DOPES & 6 Vaka',
      fullLabel: '6 · Liberation, WIPO, DOPES/DOTTS & 6 Vaka',
      icon: Stethoscope
    }
  ];

  const cardSurface = isDark
    ? 'bg-slate-900/85 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900 shadow-xs';

  return (
    <div className="space-y-6">
      {/* =====================================================================
          HERO HEADER & MODULE QUARTET STRIP
         ===================================================================== */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border-slate-800'
            : 'bg-gradient-to-br from-white via-sky-50/35 to-indigo-50/35 border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30">
            Solunumsal Destek · Modül 04
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
            ESICM ARDS 2023 · ATS ARDS 2024
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
            Chatburn 12 Mod · Canlı 10 Dalga
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
            ATS/CHEST Liberation · TAME · Miller’s
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-4xl">
            <h1 className={`text-xl sm:text-2xl lg:text-3xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              İnvaziv Mekanik Ventilasyon (IMV): Fizyoloji, 12 Mod Matrisi, ARDS, Ameliyathane, Asenkroni ve Liberation
            </h1>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Tip 1–4 fizyopatolojik endikasyonlar, nöromüsküler 20–30–40 kuralı (GBS vs. Myastenia Gravis farmakolojisi), hareket denklemi, transpulmoner basınç ve 5 VILI mekanizması; 12 modluk Chatburn taksonomisi; 9 klinik fenotip (ARDS, KOAH, Astım, TBI, RV, Post-ROSC, Tek Akciğer OLV ve Laparoskopi); fizyolojik düzeltmeli 10 senaryolu canlı SVG dalga monitörü; 5’li yatak başı hesaplayıcı ve 6 interaktif vaka.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2 shrink-0">
            {[
              { label: 'Koruyucu VT', value: '6 mL/kg PBW' },
              { label: 'Pplat & ΔP', value: '≤30 & <15 cmH₂O' },
              { label: 'Mekanik Güç', value: '< 17 J/dk' },
              { label: 'Prone Eşiği', value: 'P/F < 150 (≥16sa)' }
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-xl border px-3 py-2 ${
                  isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white/90 border-slate-200'
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  {stat.label}
                </div>
                <div className={`text-xs font-mono font-extrabold mt-0.5 ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Link Strip */}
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
            Modül 01 · Oksijen Tedavisi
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
            Modül 02 · NIV &amp; Post-Ekstübasyon Köprüsü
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
            Modül 03 · HFNO / ROX Stüdyosu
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
            Kan Gazı (AKG &amp; Stewart)
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
        </div>
      </div>

      {/* =====================================================================
          6-TAB NAVIGATION BAR (Sticky on mobile < lg, 6-col grid on desktop lg+)
         ===================================================================== */}
      <VentilationMobileStickyTabBar
        tabs={TABS}
        activeTabId={activeTab}
        onSelectTab={selectMainTab}
        isDark={isDark}
        accent="sky"
      />

      <div
        className={`hidden lg:grid lg:grid-cols-6 rounded-2xl border p-1.5 gap-1.5 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-100/90 border-slate-200'
        }`}
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => selectMainTab(t.id)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-extrabold transition-all cursor-pointer ${
                isActive
                  ? 'bg-sky-600 text-white shadow-sm'
                  : isDark
                    ? 'text-slate-300 hover:bg-slate-800/80'
                    : 'text-slate-700 hover:bg-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="xl:hidden truncate">{t.shortLabel}</span>
              <span className="hidden xl:inline truncate">{t.fullLabel}</span>
            </button>
          );
        })}
      </div>

      <div ref={tabContentTopRef} />

      {/* =====================================================================
          TAB 1: ENDİKASYONLAR, 20-30-40, HEDEFLER & MEKANİK / VILI
         ===================================================================== */}
      {activeTab === 'indications_mechanics' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Section 1: Indications */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">
                Bölüm 1 · Fizyopatolojik Sınıflama (Tobin · Marino · Miller’s)
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                Mekanik Ventilasyon Endikasyonları ve Entübasyon Eşik Kriterleri
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Entübasyon kararı izole bir PaO₂ veya PaCO₂ rakamına değil; altta yatan fizyopatolojiye, solunum iş yükü trendine ve HFNO/NIV yanıtına göre verilir.
              </p>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {IMV_INDICATION_TYPES.map((row) => (
                <div
                  key={row.id}
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="font-extrabold text-sm">{row.typeLabel}</div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/25">
                      {row.mechanismBadge}
                    </span>
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-slate-500 dark:text-slate-400">Klinik Tablolar:</div>
                    <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-slate-300">
                      {row.conditions.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-rose-600 dark:text-rose-400">Entübasyon Eşikleri:</div>
                    <ul className="list-disc pl-4 space-y-0.5 text-slate-700 dark:text-slate-300">
                      {row.thresholds.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Primer Strateji: </span>
                    {row.strategy}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold w-[20%]">Kategori &amp; Mekanizma</th>
                    <th className="p-3 font-extrabold w-[28%]">Sık Hastalıklar / Klinik Tablolar</th>
                    <th className="p-3 font-extrabold w-[28%]">Yatak Başı Entübasyon Eşikleri</th>
                    <th className="p-3 font-extrabold w-[24%]">Primer Ventilasyon Stratejisi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {IMV_INDICATION_TYPES.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="p-3">
                        <div className="font-extrabold text-slate-900 dark:text-white">{row.typeLabel}</div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300">
                          {row.mechanismBadge}
                        </span>
                      </td>
                      <td className="p-3">
                        <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                          {row.conditions.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-3">
                        <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                          {row.thresholds.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-3 leading-relaxed text-slate-700 dark:text-slate-300">{row.strategy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* High-Yield 20-30-40 Rule + GBS vs MG Pharmacology */}
            <div
              className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
                isDark ? 'bg-amber-950/25 border-amber-700/50' : 'bg-amber-50/80 border-amber-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-black text-amber-800 dark:text-amber-200">
                    High-Yield Kural: Nöromüsküler Hastalıklarda "20–30–40 Kuralı" ve GBS vs. Myastenia Gravis Kas Gevşetici Farkı
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    GBS ve Myastenia Gravis krizinde hipoksemi ve hiperkapni <strong>arrest öncesi çok geç</strong> bulgulardır.{' '}
                    <strong>FVC &lt; 20 mL/kg</strong> (~&lt; 1–1,5 L veya tek nefeste &lt; 15–20 sayma),{' '}
                    <strong>MIP / NIF &gt; −30 cmH₂O</strong> (mutlak &lt; 30),{' '}
                    <strong>MEP &lt; 40 cmH₂O</strong>, <strong>bazalden &gt;%30 hızlı düşüş</strong> veya{' '}
                    <strong>bulber tutulum</strong> (disfaji, dizartri, zayıf öksürük) varsa elektif erken entübasyon yapılır.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {IMV_NMD_PHARMACOLOGY.map((item) => (
                  <div
                    key={item.disease}
                    className={`rounded-xl border p-3.5 space-y-2 text-xs leading-relaxed ${
                      item.tone === 'rose'
                        ? isDark
                          ? 'bg-rose-950/45 border-rose-700/70 text-rose-100'
                          : 'bg-white border-rose-300 text-slate-800'
                        : isDark
                          ? 'bg-slate-950/80 border-amber-700/60 text-amber-100'
                          : 'bg-white border-amber-300 text-slate-800'
                    }`}
                  >
                    <div className="font-black text-sm">{item.disease}</div>
                    <div>
                      <span className="font-bold text-slate-400">Reseptör Patolojisi: </span>
                      {item.receptorPathology}
                    </div>
                    <div>
                      <span className="font-extrabold text-rose-500">Süksinilkolin: </span>
                      {item.succinylcholineRule}
                    </div>
                    <div>
                      <span className="font-extrabold text-sky-500">Rokuronyum / Non-Depolarizan: </span>
                      {item.nonDepolarizingRule}{' '}
                      {item.tone === 'amber' && (
                        <PortalLink
                          href="#tedavi=sugammadex"
                          className="inline-flex items-center gap-1 font-bold underline text-sky-600 dark:text-sky-300"
                        >
                          Sugammadeks Monografı
                          <ExternalLink className="w-3 h-3" />
                        </PortalLink>
                      )}
                    </div>
                    <div className="text-[11px] italic opacity-90">{item.clinicalPearl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Physiological & Clinical Goals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
              <div className="text-xs font-mono font-bold text-sky-500">Bölüm 2A · Fizyolojik Eksen</div>
              <h3 className="text-base sm:text-lg font-black">3 Temel Fizyolojik Hedef</h3>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="font-extrabold text-sky-600 dark:text-sky-300">1. Pulmoner Gaz Değişimini Desteklemek</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    <strong>Alveoler ventilasyon (VA):</strong> PaCO₂ ve arteriyel pH kontrolü (akciğer koruma adına permisif hiperkapni sınırlarıyla).{' '}
                    <strong>Arteriyel oksijenasyon:</strong> Hiperoksiden kaçınarak SpO₂ %92–96 (KOAH %88–92) ve sistemik DO₂ optimizasyonu.
                  </p>
                </div>
                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="font-extrabold text-sky-600 dark:text-sky-300">2. Akciğer Hacmini Artırmak ve Korumak</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    Aşırı gerilime (volütravma) yol açmadan yeterli inspiryum sonu ekspansiyon ve uygun PEEP ile ekspiryum sonu fonksiyonel rezidüel kapasiteyi (FRC) koruyarak siklik kapanıp-açılmayı (atelektotravma) önlemek.
                  </p>
                </div>
                <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="font-extrabold text-sky-600 dark:text-sky-300">3. Solunum İşini (WOB) Optimize Etmek</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    Yorulmuş solunum kaslarının oksijen tüketimini (VO₂) düşürmek; ancak tam pasiflik kaynaklı diyafram atrofisini (VIDD) önlemek için şok/akut faz geçince kontrollü spontan çabaya (P0.1: 1,5–3,5 cmH₂O) geçmek.
                  </p>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
              <div className="text-xs font-mono font-bold text-emerald-500">Bölüm 2B · Yatak Başı Eksen</div>
              <h3 className="text-base sm:text-lg font-black">9 Somut Klinik Hedef &amp; Permisif Hiperkapni Sınırı</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li>Hayatı tehdit eden <strong>akut hipoksemiyi</strong> düzeltmek.</li>
                <li><strong>Akut respiratuvar asidozu</strong> geri çevirmek (pH stabilizasyonu).</li>
                <li><strong>Solunum distresini</strong>, hava açlığını ve yardımcı kas çekilmelerini gidermek.</li>
                <li><strong>Atelektaziyi</strong> önlemek veya açmak (perioperatif / NMD / ARDS).</li>
                <li><strong>Solunum kası yorgunluğunu</strong> geri çevirmek.</li>
                <li>Genel anestezi, ağır sedasyon veya nöromüsküler blokaja güvenli zemin sağlamak.</li>
                <li>Şok veya akut koroner sendromda <strong>sistemik/miyokardiyal VO₂ tüketimini</strong> düşürmek.</li>
                <li>Akut serebral herniasyon tehdidinde cerrahiye köprü olarak KİB’i geçici yönetmek (PaCO₂ 30–35 mmHg).</li>
                <li>Yelken göğüs (flail chest) / ağır toraks travmasında <strong>göğüs duvarını internal stabilize etmek</strong>.</li>
              </ol>

              <div
                className={`rounded-xl border p-3 text-xs leading-relaxed ${
                  isDark ? 'bg-rose-950/35 border-rose-700/60 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <strong>Permisif Hiperkapni Kontrendikasyonları (pH ≥ 7,20–7,25 Kuralının İstisnaları):</strong>{' '}
                1) Akut beyin hasarı / KİBAS / serebral ödem, 2) Ağır sağ ventrikül yetmezliği / pulmoner hipertansiyon, 3) Gebelik (hedef PaCO₂ 28–32 mmHg), 4) Ciddi hiperkalemi veya trisiklik antidepresan (Na⁺ kanal blokajı) zehirlenmesi!
              </div>
            </div>
          </div>

          {/* Section 3: Equation of Motion, Ppeak vs Pplat, PL, Stress Index & 5 VILI */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-indigo-500">
                Bölüm 3 · Solunum Mekaniği, Hareket Denklemi &amp; VILI Fizyolojisi
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                Hareket Denklemi, Ppeak vs. Pplat, Transpulmoner Basınç (PL) ve 5 VILI Mekanizması
              </h2>
            </div>

            {/* Equation of Motion Banner */}
            <div
              className={`rounded-2xl border p-4 text-center space-y-1.5 ${
                isDark ? 'bg-slate-950 border-indigo-500/40' : 'bg-indigo-50/60 border-indigo-200'
              }`}
            >
              <div className="font-mono text-sm sm:text-lg font-black text-indigo-600 dark:text-indigo-300">
                Paw + Pmus = (VT / Crs) + (Raw × Akım) + PEEPtot
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                Ventilatör basıncı (Paw) + Hasta kas çabası (Pmus) = <strong>Elastik Yük</strong> (ΔP = VT / Crs) +{' '}
                <strong>Rezistif Yük</strong> (Raw × Akım) + <strong>Toplam PEEP</strong> (PEEPayar + Oto-PEEP).
              </p>
            </div>

            {/* Ppeak vs Pplat Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`rounded-xl border p-4 space-y-2 ${isDark ? 'bg-slate-950/70 border-amber-700/50' : 'bg-amber-50/50 border-amber-200'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-amber-700 dark:text-amber-300">
                    1. Rezistif Sorun (Yüksek Raw)
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    Ppeak − Pplat &gt; 5 cmH₂O
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Ppeak Yüksek · Pplat Normal (≤ 30):</strong> 0,5 sn inspiratuvar tutmada akım sıfırlanınca basınç hızla normal Pplat düzeyine düşer. Alveol aşırı gerilmemiştir; darlık <strong>ETT kıvrılması/ısırılması, sekresyon/kan tıkacı, su dolmuş HME filtresi veya bronkospazm</strong> kaynaklıdır.
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 ${isDark ? 'bg-slate-950/70 border-rose-700/50' : 'bg-rose-50/50 border-rose-200'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-rose-700 dark:text-rose-300">
                    2. Elastik / Kompliyans Sorunu (Düşük Crs)
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300">
                    Pplat &gt; 30 · ΔP ≥ 15
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong>Hem Ppeak Hem Pplat Yüksek (Fark ≤ 5 cmH₂O):</strong> Akciğer parankimi veya göğüs duvarı sertleşmiştir. Nedenler: <strong>ARDS, akut akciğer ödemi, tansiyon pnömotoraks, sağ ana bronş entübasyonu, masif plevral efüzyon, intraabdominal hipertansiyon / laparoskopi ve Oto-PEEP</strong>.
                </p>
              </div>
            </div>

            {/* Advanced Mechanics Cards: ΔP, MP, PL, Stress Index & 5 VILI */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-mono font-bold text-sky-500">Amato · NEJM 2015</div>
                <h4 className="font-extrabold text-sm">Sürüş Basıncı (ΔP &lt; 15)</h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <code>ΔP = Pplat − PEEPtot = VT / Crs</code>. Fonksiyonel &quot;baby lung&quot; kapasitesine oranlanmış siklik gerilimi gösterir; her 7 cmH₂O ΔP artışı ARDS mortalitesini ~1,4 kat artırır.
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-mono font-bold text-teal-500">Gattinoni · ICM 2016</div>
                <h4 className="font-extrabold text-sm">Mekanik Güç (&lt; 17 J/dk)</h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  VT, ΔP, akım, PEEP ve solunum sayısını tek bir enerji denkleminde birleştirir. <code>&gt; 17 J/dk</code> aşımı <strong>Ergotravma</strong> ve artmış YBÜ mortalitesiyle ilişkilidir.
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-mono font-bold text-indigo-500">Özofageal Balon (Pes)</div>
                <h4 className="font-extrabold text-sm">Transpulmoner Basınç (PL)</h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <code>PL = Paw − Pes</code>. Morbid obezite, asit ve pnömoperitoneumda yüksek Pplat göğüs duvarından kaynaklanabilir; gerçek alveol yükü için hedef <strong>PL,insp &lt; 20–25</strong> ve <strong>PL,exp ≥ 0–2 cmH₂O</strong>’dur.
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-mono font-bold text-amber-500">Kare Akım Paw Eğimi</div>
                <h4 className="font-extrabold text-sm">Stres İndeksi &amp; 5 VILI</h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <code>SI &lt; 1</code> (aşağı konkav): intratidal rekrütman → PEEP artır; <code>SI ≈ 1</code>: optimal lineer; <code>SI &gt; 1,05</code> (yukarı bükülen gaga): aşırı gerilim → VT/PEEP azalt! 5 VILI: Baro-, Volü-, Atelekto-, Biyo- ve Ergotravma.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: 12 MOD & CHATBURN TAKSONOMİSİ
         ===================================================================== */}
      {activeTab === 'modes_chatburn' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">
                Bölüm 4 · Chatburn Taksonomisi (Respir Care 2014) &amp; Soluk Mekaniği
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                12 Mekanik Ventilasyon Modu: Tetikleme, Hedef/Limit, Siklüs ve Klinik Tuzaklar
              </h2>
            </div>

            {/* Breath Types & Chatburn Primer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-extrabold text-sm text-sky-600 dark:text-sky-300">
                  3 Soluk Tipi (Trigger vs. Cycle Kuralı)
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>1. Mandatory (Kontrollü Zorunlu):</strong> Ventilatör başlatır (Zaman) → Ventilatör sonlandırır (Hacim veya Zaman).
                  </li>
                  <li>
                    <strong>2. Assisted (Hasta-Tetikli Zorunlu):</strong> Hasta başlatır (Akım/Basınç) → Ventilatör sonlandırır (Hacim veya Zaman).
                  </li>
                  <li>
                    <strong>3. Spontaneous (Spontan):</strong> Hasta başlatır → Hasta sonlandırır (Akım siklüsü [ETS] veya Nöral [EAdi]).
                  </li>
                </ul>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-extrabold text-sm text-indigo-600 dark:text-indigo-300">
                  Chatburn 3-Bileşenli Kodlama Anahtarı
                </div>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>Kontrol Değişkeni:</strong> <code>VC</code> (Hacim/Akım kontrollü) veya <code>PC</code> (Basınç kontrollü — tüm dual/adaptif modlar gerçekte PC tabanlıdır!).
                  </li>
                  <li>
                    <strong>Soluk Dizisi:</strong> <code>CMV</code> (tümü zorunlu/asiste), <code>IMV</code> (zorunlu + serbest spontan), <code>CSV</code> (tümü spontan).
                  </li>
                  <li>
                    <strong>Hedefleme Şeması:</strong> <code>s</code> (set-point/sabit), <code>a</code> (adaptif — PRVC), <code>o</code> (optimal — ASV), <code>r</code> (servo/orantılı — NAVA, PAV+).
                  </li>
                </ul>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all' as ImvModeCategory, label: 'Tümü (12 Mod)' },
                { id: 'vc' as ImvModeCategory, label: 'Hacim Kontrollü (2)' },
                { id: 'pc' as ImvModeCategory, label: 'Basınç Kontrollü (3)' },
                { id: 'dual' as ImvModeCategory, label: 'Dual & Adaptif (3)' },
                { id: 'spont' as ImvModeCategory, label: 'Spontan & Orantılı (4)' }
              ].map((btn) => {
                const active = modeCategory === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setModeCategory(btn.id)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'bg-sky-600 border-sky-500 text-white shadow-xs'
                        : isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-3">
              {filteredModes.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 space-y-2.5 text-xs ${
                    isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-black text-slate-900 dark:text-white">
                        {m.order}. {m.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.commercialNames}</div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/25">
                      {m.chatburnCode}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="font-bold text-slate-400">Tetikleme (Trigger): </span>
                      {m.trigger}
                    </div>
                    <div>
                      <span className="font-bold text-slate-400">Hedef / Limit: </span>
                      {m.targetLimit}
                    </div>
                    <div>
                      <span className="font-bold text-slate-400">Siklüs (Sonlanma): </span>
                      {m.cycle}
                    </div>
                    <div>
                      <span className="font-bold text-slate-400">Soluk Tipleri: </span>
                      {m.breathTypes}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-slate-700 dark:text-slate-200">
                    <span className="font-extrabold text-amber-600 dark:text-amber-400">Klinik Kullanım &amp; Tuzak: </span>
                    {m.clinicalUseAndPitfalls}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold w-[17%]">Mod &amp; Chatburn Kodu</th>
                    <th className="p-3 font-extrabold w-[14%]">Trigger (Başlatma)</th>
                    <th className="p-3 font-extrabold w-[16%]">Target / Limit</th>
                    <th className="p-3 font-extrabold w-[13%]">Cycle (Sonlanma)</th>
                    <th className="p-3 font-extrabold w-[12%]">Soluk Tipleri</th>
                    <th className="p-3 font-extrabold w-[28%]">Klinik Kullanım &amp; Kritik Tuzaklar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredModes.map((m) => (
                    <tr key={m.id} className="align-top">
                      <td className="p-3">
                        <div className="font-black text-slate-900 dark:text-white">
                          {m.order}. {m.name}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {m.commercialNames}
                        </div>
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300">
                          {m.chatburnCode}
                        </span>
                      </td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{m.trigger}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{m.targetLimit}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{m.cycle}</td>
                      <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{m.breathTypes}</td>
                      <td className="p-3 leading-relaxed text-slate-700 dark:text-slate-300">
                        {m.clinicalUseAndPitfalls}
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
          TAB 3: 9 FENOTİP SİHİRBAZI, ARDS 2023/2024 & AMELİYATHANE / KAPNOGRAFİ
         ===================================================================== */}
      {activeTab === 'ards_intraop' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* 9-Phenotype Interactive Wizard */}
          <ImvPhenotypeWizard isDark={isDark} />

          {/* ARDS 2023 / 2024 Evidence Ladder */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-emerald-500">
                Bölüm 5A · Landmark Çalışmalar &amp; Güncel Kılavuzlar
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                ARDS Kanıta Dayalı Yönetim Basamakları (ESICM 2023 &amp; ATS 2024)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {IMV_ARDS_EVIDENCE.map((ev) => {
                const badgeCls =
                  ev.tone === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                    : ev.tone === 'rose'
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                      : ev.tone === 'amber'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                        : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30';

                return (
                  <div
                    key={ev.id}
                    className={`rounded-xl border p-4 space-y-2.5 text-xs leading-relaxed ${
                      isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">{ev.stepTitle}</h3>
                        <div className="text-[11px] font-mono text-slate-400 mt-0.5">{ev.trials}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeCls}`}>
                        {ev.recommendationBadge}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{ev.summary}</p>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                      <span className="font-extrabold text-sky-600 dark:text-sky-400">Yatak Başı Uygulama: </span>
                      {ev.bedsideAction}
                      {ev.id === 'steroids-ats2024' && (
                        <span className="inline-flex flex-wrap gap-1.5 ml-2">
                          <PortalLink
                            href="#tedavi=dexamethasone"
                            className="underline font-bold text-sky-600 dark:text-sky-300"
                          >
                            Deksametazon
                          </PortalLink>
                          <span>·</span>
                          <PortalLink
                            href="#tedavi=hydrocortisone"
                            className="underline font-bold text-sky-600 dark:text-sky-300"
                          >
                            Hidrokortizon
                          </PortalLink>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Intraoperative, Anesthesia Machine, Laparoscopy, INTUBE & Pregnancy */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-indigo-500">
                Bölüm 5B · Anesteziyoloji &amp; Özel Fizyolojik Durumlar
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                Ameliyathane İş İstasyonu, Laparoskopi, Peri-Entübasyon Kollaps (INTUBE) &amp; Gebelik
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {IMV_INTRAOP_TOPICS.map((topic) => (
                <div
                  key={topic.id}
                  className={`rounded-xl border p-4 space-y-2.5 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{topic.title}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/25">
                      {topic.badge}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{topic.physiology}</p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-800 dark:text-slate-200">
                    {topic.clinicalStrategy.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {topic.id === 'peri-intubation-collapse' && (
                    <div className="pt-1 flex flex-wrap gap-2">
                      <PortalLink
                        href="#tedavi=ketamine"
                        className="px-2 py-0.5 rounded border border-sky-500/30 text-[11px] font-bold text-sky-600 dark:text-sky-300"
                      >
                        Ketamin →
                      </PortalLink>
                      <PortalLink
                        href="#tedavi=norepinephrine"
                        className="px-2 py-0.5 rounded border border-rose-500/30 text-[11px] font-bold text-rose-600 dark:text-rose-300"
                      >
                        Noradrenalin →
                      </PortalLink>
                      <PortalLink
                        href="#tedavi=ephedrine"
                        className="px-2 py-0.5 rounded border border-amber-500/30 text-[11px] font-bold text-amber-700 dark:text-amber-300"
                      >
                        Efedrin →
                      </PortalLink>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 6 Capnography Patterns */}
            <div className="space-y-2.5 pt-2">
              <h3 className="text-sm sm:text-base font-black">
                6 Kritik İntraoperatif &amp; YBÜ Kapnografi (EtCO₂) Dalga Paterni
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {IMV_CAPNOGRAPHY_PATTERNS.map((cap) => (
                  <div
                    key={cap.id}
                    className={`rounded-xl border p-3.5 space-y-1.5 text-xs leading-relaxed ${
                      isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="font-extrabold text-slate-900 dark:text-white">{cap.name}</div>
                    <div className="font-mono text-[11px] text-sky-600 dark:text-sky-400">{cap.waveformHint}</div>
                    <div>
                      <span className="font-bold text-slate-400">Neden: </span>
                      {cap.causes}
                    </div>
                    <div>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">Hamle: </span>
                      {cap.immediateAction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 4: CANLI 10 DALGA MONİTÖRÜ & 4 FAZLI PVA YÖNETİMİ
         ===================================================================== */}
      {activeTab === 'pva_monitor' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Asynchrony Index Formula Banner */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              isDark ? 'bg-slate-900/90 border-indigo-500/40' : 'bg-indigo-50/60 border-indigo-200'
            }`}
          >
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-300">
                Thille et al., ICM 2006 · Blanch et al., ICM 2015
              </div>
              <div className="font-mono text-sm sm:text-base font-black text-slate-900 dark:text-white">
                AI (%) = [ (Asenkron Vent. Soluğu + Boşa Efor) / (Toplam Vent. Soluğu + Boşa Efor) ] × 100
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Klinik Alarm Eşiği: AI &gt; %10</strong> uzamış mekanik ventilasyon, artmış trakeostomi oranı ve daha yüksek YBÜ/hastane mortalitesi ile bağımsız ilişkilidir. Asenkroniyi sedasyonu derinleştirerek maskelemek yerine ventilatör ayarlarını fizyolojiye uyarlayın!
              </p>
            </div>
          </div>

          {/* 10-Scenario Live SVG Monitor */}
          <ImvWaveformMonitor isDark={isDark} />

          {/* 9-Row PVA Table (Mobile Cards + Desktop Table) */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-sky-500">
                Bölüm 6 · Soluk Fazlarına Göre Sistematik Yaklaşım
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                4 Fazlı IMV Asenkroni Yönetim Matrisi (9 Klinik Tip)
              </h2>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {IMV_PVA_ROWS.map((row) => (
                <div
                  key={row.id}
                  className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white">{row.nameTr}</div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300">
                      {row.phase} Fazı
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">{row.nameEn}</div>
                  <div>
                    <span className="font-bold text-slate-400">Dalga İpucu: </span>
                    {row.mechanismAndWave}
                  </div>
                  <div>
                    <span className="font-bold text-rose-500">Klinik Risk: </span>
                    {row.clinicalRisk}
                  </div>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">Yatak Başı Çözüm: </span>
                    {row.bedsideFix}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-3 font-extrabold w-[18%]">Faz &amp; Asenkroni Tipi</th>
                    <th className="p-3 font-extrabold w-[30%]">Mekanizma &amp; Dalga Formu İpucu</th>
                    <th className="p-3 font-extrabold w-[20%]">Klinik Risk</th>
                    <th className="p-3 font-extrabold w-[32%]">Yatak Başı Çözüm Hamleleri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {IMV_PVA_ROWS.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="p-3">
                        <span className="inline-block mb-1 px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300">
                          {row.phase}
                        </span>
                        <div className="font-black text-slate-900 dark:text-white">{row.nameTr}</div>
                        <div className="text-[11px] italic text-slate-400">{row.nameEn}</div>
                      </td>
                      <td className="p-3 leading-relaxed text-slate-700 dark:text-slate-300">{row.mechanismAndWave}</td>
                      <td className="p-3 leading-relaxed text-rose-700 dark:text-rose-300 font-medium">{row.clinicalRisk}</td>
                      <td className="p-3 leading-relaxed text-slate-700 dark:text-slate-200">{row.bedsideFix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 5: 5’Lİ YATAK BAŞI HESAPLAYICI PAKETİ
         ===================================================================== */}
      {activeTab === 'calculators' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <ImvCalculatorSuite isDark={isDark} />
        </div>
      )}

      {/* =====================================================================
          TAB 6: WEANING / LIBERATION, WIPO, PADIS, DOPES/DOTTS, LİSTELER & 6 VAKA
         ===================================================================== */}
      {activeTab === 'weaning_dopes_cases' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Weaning / Liberation 3 Steps + WIPO */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-emerald-500">
                Bölüm 7 · ATS/CHEST Liberation · ABC Trial · Subirà 2019 · Thille TIP-Ex 2022
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                Mekanik Ventilasyondan Ayırma (Weaning / Liberation), Kaf Kaçak Testi ve WIPO
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-mono font-bold text-sky-500">1. Adım · Günlük SAT + SBT Hazırlık</div>
                <h3 className="text-sm font-black">Koordineli Uyanma &amp; Tarama</h3>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  <li>Altta yatan akut solunum yetmezliği nedeni geriliyor olmalı.</li>
                  <li><strong>PaO₂/FiO₂ ≥ 150–200</strong>, PEEP ≤ 5–8 cmH₂O, FiO₂ ≤ 0,40–0,50.</li>
                  <li>Hemodinamik stabilite (aktif miyokard iskemisi yok; vazopresör yok veya düşük-sabit dozda).</li>
                  <li><strong>ABC Çalışması (Lancet 2008):</strong> Günlük eşleştirilmiş SAT + SBT 1 yıllık sağkalımı anlamlı artırır!</li>
                </ul>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-mono font-bold text-amber-500">2. Adım · SBT Yöntemi &amp; Kanıt Nüansı</div>
                <h3 className="text-sm font-black">Düşük PS (5–8) vs. T-Tüp</h3>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>Subirà (JAMA 2019):</strong> 30 dk PS 8 / ZEEP denemesi, 2 saat T-tüpe kıyasla başarılı ekstübasyonu artırmıştır (%82,3 vs %74,0).
                  </li>
                  <li>
                    <strong>Thille TIP-Ex (NEJM 2022):</strong> Yüksek riskli hastalarda 1 saat PS 8 / ZEEP ile T-tüp arasında 28. gün ventilatörsüz gün ve reentübasyon farkı bulunmamıştır.
                  </li>
                  <li>
                    <strong>Pratik Sentez:</strong> İlk taramada 30 dk <strong>PS 5–8 / PEEP 0–5</strong> standarttır; ancak gizli sol kalp yetmezliği / WIPO şüphesi yüksekse <strong>ZEEP / T-tüp</strong> kardiyak rezervi daha gerçekçi test eder!
                  </li>
                </ul>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="font-mono font-bold text-emerald-500">3. Adım · Kaf Kaçak, Köprü &amp; Trakeostomi</div>
                <h3 className="text-sm font-black">Güvenli Ekstübasyon</h3>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>Kaf Kaçak Testi:</strong> &gt;6 gün IMV, travmatik entübasyon, geniş ETT veya kadın hastada kaçak <strong>&lt; 110 mL (&lt;%10–15)</strong> ise ekstübasyondan <strong>≥ 4 sa önce IV Metilprednizolon</strong> (
                    <PortalLink href="#tedavi=methylprednisolone" className="underline font-bold text-sky-500">
                      monograf
                    </PortalLink>
                    ) verin.
                  </li>
                  <li>
                    <strong>Post-Ekstübasyon Köprü:</strong> Düşük risk → HFNO; Yüksek risk (&gt;65Y, KOAH, KY) → doğrudan <strong>Profilaktik NIV + aralarda HFNO (HIGH-WEAN)</strong>.
                  </li>
                  <li>
                    <strong>Trakeostomi (TracMan 2013):</strong> Rutin ≤4. gün erken trakeostomi mortaliteyi azaltmaz; &gt;10–14 gün uzamış IMV öngörülen hastada bireyselleştirilir.
                  </li>
                </ul>
              </div>
            </div>

            {/* WIPO Callout */}
            <div
              className={`rounded-xl border p-4 flex items-start gap-3 text-xs sm:text-sm leading-relaxed ${
                isDark ? 'bg-indigo-950/35 border-indigo-700/60 text-indigo-100' : 'bg-indigo-50/80 border-indigo-200 text-indigo-950'
              }`}
            >
              <Wind className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-black">WIPO (Weaning-Induced Pulmonary Edema — Ayırma Kaynaklı Akciğer Ödemi): </span>
                Pozitif intratorasik basınç çekildiği anda sistemik venöz dönüş (RV/LV önyük) ve negatif plevral basınç dalgalanmalarıyla sol ventrikül transmural duvar stresi (LV ardyük) aniden fırlar! SBT’nin 10.–30. dakikasında ani taşipne, hipertansiyon, terleme, bilateral B-çizgileri/raller ve plazma protein/Hb konsantrasyonunda &gt;%5 artış görülürse neden &quot;kas yorgunluğu&quot; değil WIPO’dur →{' '}
                <PortalLink href="#tedavi=furosemide" className="underline font-bold">
                  Furosemid
                </PortalLink>{' '}
                ile negatif sıvı dengesi +{' '}
                <PortalLink href="#tedavi=glyceryl-trinitrate" className="underline font-bold">
                  Nitrat
                </PortalLink>{' '}
                ardyük azaltımı yapıp ekstübasyonu profilaktik NIV köprüsüne yapın!
              </div>
            </div>

            {/* PADIS, ABCDEF & VAP Bundles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className={`rounded-xl border p-4 space-y-2 text-xs ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h4 className="font-black text-sm">SCCM PADIS Analgosedasyon</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Önce ağrıyı değerlendirip tedavi edin (BPS/CPOT;{' '}
                  <PortalLink href="#tedavi=fentanyl" className="underline font-bold text-sky-500">
                    Fentanil
                  </PortalLink>{' '}
                  /{' '}
                  <PortalLink href="#tedavi=remifentanil" className="underline font-bold text-sky-500">
                    Remifentanil
                  </PortalLink>
                  ). Derin sedasyon endikasyonu yoksa <strong>RASS 0 / −2</strong> hedefleyin;{' '}
                  <PortalLink href="#tedavi=propofol" className="underline font-bold text-sky-500">
                    Propofol
                  </PortalLink>{' '}
                  veya{' '}
                  <PortalLink href="#tedavi=dexmedetomidine" className="underline font-bold text-sky-500">
                    Deksmedetomidin
                  </PortalLink>{' '}
                  seçin, deliryum yapan{' '}
                  <PortalLink href="#tedavi=midazolam" className="underline font-bold text-rose-500">
                    Midazolamdan
                  </PortalLink>{' '}
                  kaçının!
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 text-xs ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h4 className="font-black text-sm">ABCDEF Yoğun Bakım Demeti</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>A:</strong> Ağrı yönetimi · <strong>B:</strong> Günlük SAT + SBT · <strong>C:</strong> Analjezi/sedasyon seçimi · <strong>D:</strong> CAM-ICU deliryum taraması ve uyku hijyeni · <strong>E:</strong> Entübe hastada erken mobilizasyon · <strong>F:</strong> Aile katılımı.
                </p>
              </div>

              <div className={`rounded-xl border p-4 space-y-2 text-xs ${isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h4 className="font-black text-sm">VAP Önleme Demeti</h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Yatak başı <strong>30–45°</strong> elevasyon, subglottik sekresyon aspirasyonlu ETT, kaf basıncı <strong>20–30 cmH₂O</strong>, düzenli oral bakım, devrelerin rutin değil yalnızca kirlendiğinde değiştirilmesi ve en kısa sürede ekstübasyon.
                </p>
              </div>
            </div>
          </div>

          {/* DOPES / DOTTS & Complications */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
            <div>
              <div className="text-xs font-mono font-bold text-rose-500">
                Bölüm 8 · İlk 60 Saniye Yatak Başı Kriz Yönetimi
              </div>
              <h2 className="text-lg sm:text-xl font-black mt-0.5">
                DOPES / DOTTS Algoritması ve IMV Komplikasyonları
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${
                  isDark ? 'bg-rose-950/35 border-rose-700/60 text-rose-100' : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <div className="font-black text-sm">DOPES — Ani Desatürasyon / Yüksek Basınç Ayırıcı Tanısı</div>
                <ul className="space-y-1">
                  <li><strong>D — Displacement:</strong> Kazara ekstübasyon veya ETT’nin sağ ana bronşa kayması.</li>
                  <li><strong>O — Obstruction:</strong> Mukus/kan tıkacı, ETT kıvrılması/ısırılması, su dolmuş HME, bronkospazm.</li>
                  <li><strong>P — Pneumothorax:</strong> Tansiyon pnömotoraks (ani şok + ↑Ppeak/↑Pplat + tek taraflı ses kaybı).</li>
                  <li><strong>E — Equipment:</strong> Devre kopması, valf arızası, merkezi O₂ basınç düşüşü.</li>
                  <li><strong>S — Stacking / Stomach:</strong> Ağır Oto-PEEP (dinamik hiperinflasyon) veya gastrik distansiyon.</li>
                </ul>
              </div>

              <div
                className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${
                  isDark ? 'bg-sky-950/35 border-sky-700/60 text-sky-100' : 'bg-sky-50 border-sky-300 text-sky-950'
                }`}
              >
                <div className="font-black text-sm">DOTTS — İlk 60 Saniyede Sistematik Acil Müdahale</div>
                <ul className="space-y-1">
                  <li><strong>D — Disconnect:</strong> ETT’yi ventilatörden ayır (hapsolmuş Oto-PEEP saniyeler içinde boşalır!).</li>
                  <li><strong>O — Oxygenate:</strong> %100 O₂ + PEEP valfli Ambu ile elle solut (balon yumuşaksa sorun ventilatörde; sertse ETT veya hastadadır!).</li>
                  <li><strong>T — Tube Check:</strong> Kapnografi, dudak cm hizası ve aspirasyon kateteri geçişini kontrol et.</li>
                  <li><strong>T — Tweak:</strong> Mod, f, I:E, akım ve PEEP ayarlarını düzelt; bronkodilatör/analjezi uygula.</li>
                  <li><strong>S — Sonography:</strong> Röntgen beklemeden yatak başı akciğer USG ile pnömotoraks/atelektaziyi tara!</li>
                </ul>
              </div>
            </div>

            {/* Complications Responsive List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {IMV_COMPLICATIONS.map((c) => (
                <div
                  key={c.name}
                  className={`rounded-xl border p-3.5 space-y-1.5 text-xs leading-relaxed ${
                    isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="font-extrabold text-sm text-slate-900 dark:text-white">{c.name}</div>
                  <div className="text-slate-600 dark:text-slate-300">{c.mechanism}</div>
                  <div>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">Önleme &amp; Yönetim: </span>
                    {c.preventionAndManagement}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2 Interactive Bedside Checklists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Checklist 1: First 15 min */}
            <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono font-bold text-sky-500">Yatak Başı Güvenlik Listesi 01</div>
                  <h3 className="text-sm sm:text-base font-black">
                    Entübasyon Sonrası İlk 15 Dakika Kontrolü ({count15m}/{POST_INTUBATION_15M_ITEMS.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setChecked15m({})}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  Sıfırla
                </button>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${Math.round((count15m / POST_INTUBATION_15M_ITEMS.length) * 100)}%` }}
                />
              </div>
              <div className="space-y-2">
                {POST_INTUBATION_15M_ITEMS.map((item, idx) => {
                  const done = Boolean(checked15m[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs leading-relaxed cursor-pointer transition-colors ${
                        done
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200 line-through opacity-85'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900 line-through opacity-85'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-200'
                            : 'bg-slate-50/70 border-slate-200 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={(e) => setChecked15m((prev) => ({ ...prev, [idx]: e.target.checked }))}
                        className="mt-0.5 accent-emerald-600"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Checklist 2: Daily ICU Round */}
            <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono font-bold text-teal-500">Yatak Başı Güvenlik Listesi 02</div>
                  <h3 className="text-sm sm:text-base font-black">
                    Günlük YBÜ Viziti &amp; Liberation Kontrolü ({countRound}/{DAILY_ICU_ROUND_ITEMS.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckedRound({})}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  Sıfırla
                </button>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all duration-300"
                  style={{ width: `${Math.round((countRound / DAILY_ICU_ROUND_ITEMS.length) * 100)}%` }}
                />
              </div>
              <div className="space-y-2">
                {DAILY_ICU_ROUND_ITEMS.map((item, idx) => {
                  const done = Boolean(checkedRound[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs leading-relaxed cursor-pointer transition-colors ${
                        done
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-700/50 text-emerald-200 line-through opacity-85'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900 line-through opacity-85'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-200'
                            : 'bg-slate-50/70 border-slate-200 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={(e) => setCheckedRound((prev) => ({ ...prev, [idx]: e.target.checked }))}
                        className="mt-0.5 accent-teal-600"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 6 Interactive Clinical Cases with MobileStickyStepBar + Swipe */}
          <div ref={caseCardRef} className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-sky-500 shrink-0" />
                <div>
                  <h2 className="text-lg sm:text-xl font-black">
                    İnteraktif Yatak Başı IMV Vaka Simülasyonları (6 Vaka)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mobilde üstteki yapışkan çubuktan veya kartı sağa-sola kaydırarak vakalar arasında anında geçiş yapabilirsiniz
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                Doğru Çözülen: {solvedCorrectCount} / {IMV_CLINICAL_CASES.length}
              </span>
            </div>

            {/* Mobile Case Navigator */}
            <MobileStickyStepBar
              steps={mobileCaseSteps}
              stepIndex={activeCaseIdx}
              onSelectStep={(idx) => selectCase(idx, true)}
              isDark={isDark}
              accent="sky"
              unitLabel="Vaka"
              sticky={false}
            />

            {/* Desktop Pill Selector */}
            <div className="hidden lg:grid lg:grid-cols-6 gap-2">
              {IMV_CLINICAL_CASES.map((c, idx) => {
                const isCurrent = idx === activeCaseIdx;
                const picked = caseAnswers[c.id];
                const isRight = c.options.find((o) => o.id === picked)?.isCorrect;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCase(idx, false)}
                    className={`px-3 py-2 rounded-xl border text-xs font-extrabold text-left transition-all cursor-pointer flex items-center justify-between gap-1 ${
                      isCurrent
                        ? 'bg-sky-600 border-sky-500 text-white shadow-xs'
                        : isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    <span className="truncate">{c.shortTag}</span>
                    {picked && (
                      <span>
                        {isRight ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Case Body */}
            {(() => {
              const activeCase = IMV_CLINICAL_CASES[activeCaseIdx];
              const pickedOptionId = caseAnswers[activeCase.id];
              const pickedOption = activeCase.options.find((o) => o.id === pickedOptionId);

              return (
                <div
                  {...caseSwipeHandlers}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
                    isDark ? 'bg-slate-950/75 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-black">{activeCase.title}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/25">
                      {activeCase.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {activeCase.vignette}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.vitals.map((v) => {
                      const warn = v.includes('!');
                      return (
                        <span
                          key={v}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                            warn
                              ? 'bg-rose-500/15 border-rose-500/35 text-rose-600 dark:text-rose-300'
                              : isDark
                                ? 'bg-slate-900 border-slate-700 text-sky-300'
                                : 'bg-white border-slate-200 text-sky-800'
                          }`}
                        >
                          {v}
                        </span>
                      );
                    })}
                  </div>

                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {activeCase.question}
                  </div>

                  <div className="space-y-2">
                    {activeCase.options.map((opt) => {
                      const isPicked = pickedOptionId === opt.id;
                      let stateCls = isDark
                        ? 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-200'
                        : 'bg-white border-slate-200 hover:border-sky-300 text-slate-800';

                      if (pickedOptionId) {
                        if (opt.isCorrect) {
                          stateCls = isDark
                            ? 'bg-emerald-950/55 border-emerald-500 text-emerald-100'
                            : 'bg-emerald-50 border-emerald-400 text-emerald-950';
                        } else if (isPicked) {
                          stateCls = isDark
                            ? 'bg-rose-950/55 border-rose-500 text-rose-100'
                            : 'bg-rose-50 border-rose-400 text-rose-950';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCaseAnswers((prev) => ({ ...prev, [activeCase.id]: opt.id }))}
                          className={`w-full text-left rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed transition-all cursor-pointer flex items-start gap-2.5 ${stateCls}`}
                        >
                          <span className="font-mono font-black uppercase shrink-0 mt-0.5">{opt.id})</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {pickedOption && (
                    <div
                      className={`rounded-xl border p-4 space-y-2 text-xs sm:text-sm leading-relaxed ${
                        pickedOption.isCorrect
                          ? isDark
                            ? 'bg-emerald-950/45 border-emerald-600/70 text-emerald-100'
                            : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : isDark
                            ? 'bg-rose-950/45 border-rose-600/70 text-rose-100'
                            : 'bg-rose-50 border-rose-300 text-rose-950'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {pickedOption.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <div>{pickedOption.feedback}</div>
                      </div>
                      <div className="pt-2 border-t border-current/15 font-bold">
                        📌 Klinik Çıkarım: {activeCase.takeaway}
                      </div>
                    </div>
                  )}

                  {/* Prev/Next Case Footer */}
                  <div className="flex items-center justify-between pt-2 gap-3">
                    <button
                      type="button"
                      disabled={activeCaseIdx === 0}
                      onClick={() => selectCase(activeCaseIdx - 1, true)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold ${
                        activeCaseIdx === 0
                          ? 'opacity-40 cursor-not-allowed border-slate-700 text-slate-500'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Önceki Vaka
                    </button>

                    <button
                      type="button"
                      disabled={activeCaseIdx === IMV_CLINICAL_CASES.length - 1}
                      onClick={() => selectCase(activeCaseIdx + 1, true)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold ${
                        activeCaseIdx === IMV_CLINICAL_CASES.length - 1
                          ? 'opacity-40 cursor-not-allowed border-slate-700 text-slate-500'
                          : 'bg-sky-600 border-sky-500 text-white hover:bg-sky-500 cursor-pointer'
                      }`}
                    >
                      Sonraki Vaka
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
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
          LANDMARK REFERENCES ACCORDION
         ===================================================================== */}
      <div className={`rounded-2xl border ${cardSurface}`}>
        <button
          type="button"
          onClick={() => setShowRefs((v) => !v)}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-sky-500 shrink-0" />
            <span className="text-xs sm:text-sm font-extrabold">
              Kılavuzlar, Kanonik Textbook’lar &amp; Landmark Çalışmalar ({IMV_REFERENCES.length} Kaynak)
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform ${showRefs ? 'rotate-180' : ''}`}
          />
        </button>

        {showRefs && (
          <div className="px-5 pb-5 pt-1 border-t border-slate-200 dark:border-slate-800">
            <ol className="list-decimal pl-5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {IMV_REFERENCES.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};
