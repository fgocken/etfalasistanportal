import React, { useState, useRef } from 'react';
import {
  Droplet,
  ShieldAlert,
  Stethoscope,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertTriangle,
  Info,
  Syringe,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  SODIUM_FLUID_MATRIX,
  DDAVP_PROTOCOLS,
  PERIOPERATIVE_SODIUM_RULES,
  SODIUM_CLINICAL_CASES
} from './sodiumDisordersData';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe
} from './MobileStepNavigator';

interface PanelProps {
  isDark: boolean;
}

interface CasesPanelProps {
  isDark: boolean;
  onJumpToTab?: (tab: 'pathway' | 'calculator' | 'protocols') => void;
}

export const SodiumProtocolsAndFluidsPanel: React.FC<PanelProps> = ({ isDark }) => {
  const [fluidFilter, setFluidFilter] = useState<'all' | 'hipertonik' | 'izotonik' | 'hipotonik'>('all');

  const filteredFluids = SODIUM_FLUID_MATRIX.filter((item) => {
    if (fluidFilter === 'all') return true;
    if (fluidFilter === 'hipertonik') return item.category === 'hipertonik' || item.category === 'ozel';
    return item.category === fluidFilter;
  });

  return (
    <div className="space-y-6">
      {/* 1. TR IV Fluid Tonicity Matrix */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-start gap-2.5">
            <div
              className={`p-2 rounded-lg shrink-0 ${
                isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
              }`}
            >
              <Droplet className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Türkiye IV Sıvı Tonisite &amp; Katyon Matrisi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Şişe ozmolalitesi ile gerçek efektif tonisite farkı (D5W ve 1/5 SF tuzağı dahil)
              </p>
            </div>
          </div>

          <div
            className={`inline-flex flex-wrap gap-1 p-1 rounded-xl border text-xs font-semibold self-start sm:self-auto ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
            {[
              { id: 'all' as const, label: 'Tümü (8)' },
              { id: 'hipertonik' as const, label: 'Hipertonik' },
              { id: 'izotonik' as const, label: 'İzotonik' },
              { id: 'hipotonik' as const, label: 'Hipotonik' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFluidFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  fluidFilter === f.id
                    ? isDark
                      ? 'bg-teal-600 text-white'
                      : 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Stacked Cards (< md) */}
        <div className="md:hidden space-y-3">
          {filteredFluids.map((fluid) => (
            <div
              key={fluid.id}
              className={`rounded-xl border p-3.5 space-y-2.5 text-xs ${
                isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div>
                <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {fluid.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {fluid.categoryLabel} · {fluid.trAvailability}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono tabular-nums text-center">
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500">Na⁺</div>
                  <div className="font-bold text-teal-700 dark:text-teal-400">{fluid.na}</div>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500">K⁺</div>
                  <div className="font-bold text-slate-700 dark:text-slate-200">{fluid.k}</div>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] text-slate-500">Ozm</div>
                  <div className="font-bold text-slate-700 dark:text-slate-200">{fluid.osm}</div>
                </div>
              </div>
              <div className="font-semibold text-sky-700 dark:text-sky-300">
                Tonisite: {fluid.effectiveTonicity}
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{fluid.primaryUse}</p>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 leading-relaxed">
                <strong>Dikkat:</strong> {fluid.caution}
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
                <th className="py-2.5 px-3">Sıvı / Preparat</th>
                <th className="py-2.5 px-2.5 text-right font-mono">Na⁺</th>
                <th className="py-2.5 px-2.5 text-right font-mono">K⁺</th>
                <th className="py-2.5 px-2.5 text-right font-mono">Ozm</th>
                <th className="py-2.5 px-3">Efektif Tonisite</th>
                <th className="py-2.5 px-3">Klinik Rol &amp; Tuzak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredFluids.map((fluid) => (
                <tr
                  key={fluid.id}
                  className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'}
                >
                  <td className="py-3 px-3 align-top">
                    <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {fluid.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {fluid.categoryLabel} · {fluid.trAvailability}
                    </div>
                  </td>
                  <td className="py-3 px-2.5 text-right font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400 align-top">
                    {fluid.na}
                  </td>
                  <td className="py-3 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 align-top">
                    {fluid.k}
                  </td>
                  <td className="py-3 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 align-top">
                    {fluid.osm}
                  </td>
                  <td className="py-3 px-3 align-top font-medium text-slate-700 dark:text-slate-200">
                    {fluid.effectiveTonicity}
                  </td>
                  <td className="py-3 px-3 align-top space-y-1">
                    <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      {fluid.primaryUse}
                    </div>
                    <div className="text-[11px] text-amber-700 dark:text-amber-400 leading-relaxed">
                      Dikkat: {fluid.caution}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. dDAVP Clamp, Overcorrection Rescue & Central DI */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-start gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div
            className={`p-2 rounded-lg shrink-0 ${
              isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'
            }`}
          >
            <Syringe className="w-4 h-4" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Desmopressin (dDAVP) Üçlü Kullanım Protokolü
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Proaktif Clamp, Reaktif Overcorrection Kurtarma ve Akut Santral DI — zamanlama ve tuzak farkları
            </p>
          </div>
        </div>

        {/* TR Practical Dilution Callout */}
        <div
          className={`p-3 rounded-xl border text-xs flex items-start gap-2 leading-relaxed ${
            isDark
              ? 'bg-sky-950/30 border-sky-800/60 text-sky-200'
              : 'bg-sky-50/80 border-sky-200 text-sky-950'
          }`}
        >
          <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
          <span>
            <strong>TR Pratik Hazırlama (Minirin® 4 mcg / 1 mL Ampul):</strong> 1–2 mcg dozu hatasız uygulamak için 1 mL ampulü (4 mcg) 3 mL %0,9 SF ile <strong>4 mL’ye tamamlayın (1 mcg/mL)</strong> ve <strong>1–2 mL</strong> IV/SC verin; yanlışlıkla tüm 4 mcg ampulü puşe etmekten kaçının.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {DDAVP_PROTOCOLS.map((proto) => (
            <div
              key={proto.id}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-3 text-xs ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/80 border-slate-200'
              }`}
            >
              <div className="space-y-2.5">
                <div>
                  <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    {proto.timing}
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {proto.title}
                  </h4>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{proto.indication}</p>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  {proto.regimen.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2 pt-2.5 border-t border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  <strong>İzlem:</strong> {proto.monitoring}
                </div>
                <div
                  className={`p-2.5 rounded-lg border text-[11px] leading-relaxed ${
                    isDark
                      ? 'bg-amber-950/25 border-amber-800/70 text-amber-200'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <strong>Klinik Tuzak:</strong> {proto.pitfall}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Perioperative Anesthesia & Elective Surgery Decision Rules */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-start gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div
            className={`p-2 rounded-lg shrink-0 ${
              isDark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-50 text-rose-700'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Perioperatif Anestezi, Elektif Cerrahi Eşikleri &amp; TURP Sendromu
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Miller &amp; Stoelting referanslı preoperatif karar matrisi ve intraoperatif yönetim ilkeleri
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
          {PERIOPERATIVE_SODIUM_RULES.map((rule) => (
            <div
              key={rule.id}
              className={`rounded-xl border p-4 space-y-2 ${
                rule.status === 'defer'
                  ? isDark
                    ? 'bg-rose-950/25 border-rose-800/80'
                    : 'bg-rose-50/70 border-rose-200'
                  : rule.status === 'caution'
                    ? isDark
                      ? 'bg-amber-950/25 border-amber-800/80'
                      : 'bg-amber-50/70 border-amber-200'
                    : isDark
                      ? 'bg-emerald-950/20 border-emerald-800/70'
                      : 'bg-emerald-50/60 border-emerald-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                  {rule.range}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-bold text-[11px] ${
                    rule.status === 'defer'
                      ? 'text-rose-700 dark:text-rose-400'
                      : rule.status === 'caution'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {rule.status === 'defer' ? (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  ) : rule.status === 'caution' ? (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  {rule.statusLabel}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{rule.electiveDecision}</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Anestezi Etkisi:</strong> {rule.anesthesiaImpact}
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong>Yönetim:</strong> {rule.action}
              </p>
            </div>
          ))}
        </div>

        {/* TURP / Hysteroscopy Quick Clinical Box */}
        <div
          className={`p-4 rounded-xl border text-xs space-y-1.5 ${
            isDark ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <div className="font-bold flex items-center gap-1.5 text-teal-700 dark:text-teal-400">
            <Info className="w-4 h-4 shrink-0" />
            <span>TURP &amp; Histeroskopi Sendromu (Glisin %1,5 / Sorbitol İrrigasyon) Özet Kontrol</span>
          </div>
          <p className="leading-relaxed">
            Hipotonik/elektrolitsiz irrigasyon sıvısının venöz sinüslerden hızla emilmesiyle <strong>akut hiponatremi + yüksek ozmolar açık (&gt;10 mOsm/kg) + volüm yüklenmesi + glisin/amonyak nörotoksisitesi</strong> gelişir. Erken bulgu (spinal anestezi avantajı): görme bulanıklığı, körlük, ajitasyon, hipertansiyon + bradikardi. <strong>Eylem:</strong> Cerrahiyi anında durdur → oksijen/havayolu → nöbet varsa midazolam/propofol → akut ağır nörolojik bulguda <strong>100–150 mL (2 mL/kg) %3 NaCl IV bolus</strong> + akciğer ödemi varsa furosemid (izole furosemid Na⁺’yı düşürebilir!).
          </p>
        </div>
      </div>
    </div>
  );
};

export const SodiumCaseSimulatorPanel: React.FC<CasesPanelProps> = ({ isDark, onJumpToTab }) => {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const caseCardRef = useRef<HTMLDivElement | null>(null);
  const activeCase = SODIUM_CLINICAL_CASES[selectedCaseIndex] || SODIUM_CLINICAL_CASES[0];
  const chosenOptionId = answers[activeCase.id];
  const chosenOption = activeCase.options.find((o) => o.id === chosenOptionId);

  const goToCase = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(SODIUM_CLINICAL_CASES.length - 1, nextIdx));
    setSelectedCaseIndex(clamped);
    requestAnimationFrame(() => scrollToCardTop(caseCardRef.current));
  };

  const caseSwipeHandlers = useHorizontalSwipe(
    () => {
      if (selectedCaseIndex < SODIUM_CLINICAL_CASES.length - 1) goToCase(selectedCaseIndex + 1);
    },
    () => {
      if (selectedCaseIndex > 0) goToCase(selectedCaseIndex - 1);
    }
  );

  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = SODIUM_CLINICAL_CASES.reduce((acc, c) => {
    const ans = answers[c.id];
    const opt = c.options.find((o) => o.id === ans);
    return acc + (opt?.isCorrect ? 1 : 0);
  }, 0);

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-5 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      {/* Header + Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-2.5">
          <div
            className={`p-2 rounded-lg shrink-0 ${
              isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
            }`}
          >
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Klinik Senaryo Simülatörü ({SODIUM_CLINICAL_CASES.length} Anestezi &amp; YBÜ Vakası)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              TURP sendromu, kronik alkolizmde ODS tuzağı, SAK’ta CSW vs SIADH, post-hipofiz Santral DI, şoktaki hipernatremi ve DKA/HHS tuzağı
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
          <span className="text-slate-600 dark:text-slate-300">
            Skor: <strong className="text-teal-600 dark:text-teal-400">{totalCorrect}</strong> / {totalAnswered}
          </span>
          {totalAnswered > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-sans font-semibold cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              Sıfırla
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sticky Mini Case Bar (< lg) */}
      <MobileStickyStepBar
        steps={SODIUM_CLINICAL_CASES.map((c) => ({ id: c.id, shortTitle: c.shortTag }))}
        stepIndex={selectedCaseIndex}
        onSelectStep={goToCase}
        isDark={isDark}
        accent="teal"
        unitLabel="Vaka"
      />

      {/* Desktop Case Selector Strip (lg+) */}
      <div className="hidden lg:grid lg:grid-cols-6 gap-2">
        {SODIUM_CLINICAL_CASES.map((c, idx) => {
          const isActive = idx === selectedCaseIndex;
          const ansId = answers[c.id];
          const opt = c.options.find((o) => o.id === ansId);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goToCase(idx)}
              className={`px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer flex items-center justify-between gap-1.5 ${
                isActive
                  ? isDark
                    ? 'bg-teal-600 border-teal-500 text-white'
                    : 'bg-teal-700 border-teal-800 text-white'
                  : isDark
                    ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="truncate">
                V{idx + 1} · {c.shortTag}
              </span>
              {opt &&
                (opt.isCorrect ? (
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                ) : (
                  <XCircle className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-rose-500'}`} />
                ))}
            </button>
          );
        })}
      </div>

      {/* Active Case Card (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
      <div
        ref={caseCardRef}
        onTouchStart={caseSwipeHandlers.onTouchStart}
        onTouchEnd={caseSwipeHandlers.onTouchEnd}
        className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/60 border-slate-200'
        }`}
      >
        <div className="space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">{activeCase.setting}</div>
          <h4 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeCase.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
            {activeCase.vignette}
          </p>
        </div>

        {/* Key Lab Values */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {activeCase.labs.map((lab) => (
            <div
              key={lab.label}
              className={`p-2.5 rounded-lg border text-xs ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{lab.label}</div>
              <div className={`font-mono tabular-nums font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {lab.value}
              </div>
            </div>
          ))}
        </div>

        {/* Question & Options */}
        <div className="space-y-2.5 pt-1">
          <div className={`text-xs sm:text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeCase.question}
          </div>

          <div className="space-y-2">
            {activeCase.options.map((opt) => {
              const isSelected = chosenOptionId === opt.id;
              const showResult = Boolean(chosenOptionId);
              let styleClass = isDark
                ? 'bg-slate-900 border-slate-800 text-slate-200 hover:border-teal-500/60'
                : 'bg-white border-slate-200 text-slate-800 hover:border-teal-500';

              if (showResult && opt.isCorrect) {
                styleClass = isDark
                  ? 'bg-emerald-950/35 border-emerald-600 text-emerald-100'
                  : 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (showResult && isSelected && !opt.isCorrect) {
                styleClass = isDark
                  ? 'bg-rose-950/35 border-rose-600 text-rose-100'
                  : 'bg-rose-50 border-rose-500 text-rose-950';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [activeCase.id]: opt.id }))}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer space-y-1.5 ${styleClass}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold leading-relaxed">
                      <span className="font-mono uppercase mr-2 opacity-75">{opt.id})</span>
                      {opt.label}
                    </span>
                    {showResult && opt.isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    {showResult && isSelected && !opt.isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                  </div>
                  {showResult && (isSelected || opt.isCorrect) && (
                    <p className="text-xs leading-relaxed opacity-90 pt-1 border-t border-current/15">
                      {opt.rationale}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Takeaway & Contextual Jump */}
        {chosenOption && (
          <div
            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
              isDark ? 'bg-teal-950/30 border-teal-800/80 text-teal-100' : 'bg-teal-50 border-teal-200 text-teal-950'
            }`}
          >
            <div>
              <strong className="block mb-0.5">Klinik Mesaj:</strong>
              <span className="leading-relaxed">{activeCase.takeaway}</span>
            </div>
            {onJumpToTab && activeCase.recommendedTab && (
              <button
                type="button"
                onClick={() => onJumpToTab(activeCase.recommendedTab!)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>
                  {activeCase.recommendedTab === 'calculator'
                    ? 'Adrogué-Madias Hesaplayıcıya Geç'
                    : activeCase.recommendedTab === 'protocols'
                      ? 'dDAVP & Sıvı Protokolüne Geç'
                      : 'Karar Ağacında İncele'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Prev / Next Case Navigation (Auto-scrolls to top of next case) */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            disabled={selectedCaseIndex === 0}
            onClick={() => goToCase(selectedCaseIndex - 1)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Önceki Vaka</span>
          </button>
          <span className="font-mono text-xs text-slate-500">
            {selectedCaseIndex + 1} / {SODIUM_CLINICAL_CASES.length}
          </span>
          <button
            type="button"
            disabled={selectedCaseIndex === SODIUM_CLINICAL_CASES.length - 1}
            onClick={() => goToCase(selectedCaseIndex + 1)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              selectedCaseIndex === SODIUM_CLINICAL_CASES.length - 1
                ? isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-400'
                  : 'bg-slate-100 border-slate-200 text-slate-400'
                : 'bg-teal-600 border-teal-600 text-white hover:bg-teal-700'
            }`}
          >
            <span>Sonraki Vaka</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
