import React, { useState, useRef } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Info,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  Syringe,
  XCircle
} from 'lucide-react';
import {
  POTASSIUM_AGENTS_MATRIX,
  PERIOPERATIVE_POTASSIUM_RULES,
  POTASSIUM_CLINICAL_CASES
} from './potassiumDisordersData';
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

export const PotassiumProtocolsAndAgentsPanel: React.FC<PanelProps> = ({ isDark }) => {
  const [agentFilter, setAgentFilter] = useState<'all' | 'stabilizer' | 'shift' | 'elimination' | 'replacement'>('all');
  const [showRefs, setShowRefs] = useState<boolean>(false);

  const filteredAgents = POTASSIUM_AGENTS_MATRIX.filter((item) => {
    if (agentFilter === 'all') return true;
    return item.category === agentFilter;
  });

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'stabilizer':
        return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
      case 'shift':
        return 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30';
      case 'elimination':
        return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30';
      default:
        return 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. TR Potassium & Hyperkalemia Agents Matrix */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-start gap-2.5">
            <div
              className={`p-2 rounded-lg shrink-0 ${
                isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
              }`}
            >
              <Syringe className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Türkiye Potasyum &amp; Hiperkalemi İlaç / Tedavi Matrisi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Etki başlangıcı, ΔK gücü, TR stok preparatları, IV hat geçimsizliği ve GİS bağlayıcı güvenlik sınırları
              </p>
            </div>
          </div>

          <div
            className={`inline-flex flex-wrap gap-1 p-1 rounded-xl border text-xs font-semibold self-start sm:self-auto ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
            {[
              { id: 'all' as const, label: `Tümü (${POTASSIUM_AGENTS_MATRIX.length})` },
              { id: 'stabilizer' as const, label: 'Membran' },
              { id: 'shift' as const, label: 'Şift' },
              { id: 'elimination' as const, label: 'Eliminasyon' },
              { id: 'replacement' as const, label: 'Replasman' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setAgentFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  agentFilter === f.id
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
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className={`rounded-xl border p-3.5 space-y-2.5 text-xs ${
                isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="font-bold text-slate-900 dark:text-white leading-snug">{agent.name}</div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${getCategoryBadge(agent.category)}`}>
                  {agent.categoryLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <span className="text-[10px] text-slate-400 block">Başlangıç / Süre</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {agent.onset} · {agent.duration}
                  </span>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <span className="text-[10px] text-slate-400 block">Beklenen ΔK⁺</span>
                  <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{agent.expectedDeltaK}</span>
                </div>
              </div>

              <div className="text-[11px] space-y-1 text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-500 dark:text-slate-400">TR Stok:</strong> {agent.trStock}
                </div>
                <div>
                  <strong className="text-slate-500 dark:text-slate-400">Doz:</strong> {agent.dose}
                </div>
                <div>
                  <strong className="text-slate-500 dark:text-slate-400">Yol &amp; Kural:</strong> {agent.routeAndSafety}
                </div>
              </div>

              <div
                className={`p-2 rounded-lg border text-[11px] leading-snug ${
                  isDark ? 'bg-rose-950/25 border-rose-900/50 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <strong>⚠ Anestezi/YBÜ Uyarısı:</strong> {agent.anesthesiaWarning}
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
                <th className="p-3 font-bold">Ajan &amp; TR Stok</th>
                <th className="p-3 font-bold">Doz &amp; Yol</th>
                <th className="p-3 font-bold">Etki / Süre</th>
                <th className="p-3 font-bold">Beklenen ΔK⁺</th>
                <th className="p-3 font-bold">Anestezi / YBÜ Güvenlik Uyarısı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredAgents.map((agent) => (
                <tr
                  key={agent.id}
                  className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50/80'}
                >
                  <td className="p-3 align-top max-w-[210px]">
                    <div className="font-bold text-slate-900 dark:text-white">{agent.name}</div>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getCategoryBadge(
                        agent.category
                      )}`}
                    >
                      {agent.categoryLabel}
                    </span>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{agent.trStock}</div>
                  </td>
                  <td className="p-3 align-top max-w-[230px] text-slate-700 dark:text-slate-200">
                    <div className="font-semibold">{agent.dose}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{agent.routeAndSafety}</div>
                  </td>
                  <td className="p-3 align-top whitespace-nowrap font-mono text-[11px] text-slate-700 dark:text-slate-300">
                    <div className="font-bold">{agent.onset}</div>
                    <div className="text-slate-500 dark:text-slate-400">{agent.duration}</div>
                  </td>
                  <td className="p-3 align-top font-mono font-bold text-teal-700 dark:text-teal-300 text-[11px] max-w-[140px]">
                    {agent.expectedDeltaK}
                  </td>
                  <td className="p-3 align-top text-[11px] leading-relaxed text-rose-800 dark:text-rose-200 max-w-[260px]">
                    {agent.anesthesiaWarning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Perioperative Anesthesia & Safety Rules */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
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
              Perioperatif Anestezi, Süksinilkolin &amp; Elektif Cerrahi Altın Kuralları
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Miller’s Anesthesia &amp; Stoelting’s eşikleri, ventilasyon tuzakları ve masif transfüzyon güvenliği
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {PERIOPERATIVE_POTASSIUM_RULES.map((rule) => {
            const tone =
              rule.severity === 'critical'
                ? isDark
                  ? 'bg-rose-950/25 border-rose-800/70 text-rose-100'
                  : 'bg-rose-50/70 border-rose-200 text-rose-950'
                : rule.severity === 'warning'
                  ? isDark
                    ? 'bg-amber-950/20 border-amber-800/60 text-amber-100'
                    : 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : isDark
                    ? 'bg-sky-950/20 border-sky-800/60 text-sky-100'
                    : 'bg-sky-50/70 border-sky-200 text-sky-950';

            return (
              <div key={rule.id} className={`p-3.5 rounded-xl border space-y-2 text-xs ${tone}`}>
                <div className="font-bold flex items-start gap-2">
                  {rule.severity === 'critical' ? (
                    <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  ) : rule.severity === 'warning' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  )}
                  <span>{rule.title}</span>
                </div>
                <p className="text-[11px] leading-relaxed opacity-90">{rule.rule}</p>
                <div className="pt-1.5 border-t border-black/10 dark:border-white/10 text-[11px] font-semibold">
                  → Aksiyon: {rule.action}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. References Accordion */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <button
          type="button"
          onClick={() => setShowRefs((v) => !v)}
          className={`w-full p-4 flex items-center justify-between text-left cursor-pointer transition-colors ${
            isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50'
          }`}
        >
          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            <BookOpen className="w-4 h-4 text-teal-500" />
            <span>Klinik Kılavuzlar &amp; Akademik Kaynaklar (6 Referans)</span>
          </span>
          {showRefs ? <ChevronUp className="w-4 h-4 text-teal-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {showRefs && (
          <div className="px-4 pb-4 pt-1 border-t border-slate-200 dark:border-slate-800 text-[11px] space-y-2 text-slate-600 dark:text-slate-300">
            <div>1. <strong>Clase CM, et al. (KDIGO 2020):</strong> <em>Potassium homeostasis and management of dyskalemia in kidney diseases: conclusions from a KDIGO Controversies Conference.</em> Kidney Int. 2020;97(1):42–61.</div>
            <div>2. <strong>Lott C, et al. (ERC 2021):</strong> <em>European Resuscitation Council Guidelines 2021: Cardiac arrest in special circumstances (Hyperkalemia &amp; Hypokalemia).</em> Resuscitation. 2021;161:152–219.</div>
            <div>3. <strong>Gropper MA, et al.:</strong> <em>Miller’s Anesthesia</em>, 9th ed. Perioperative Electrolyte Disorders, Succinylcholine &amp; Neuromuscular Blockers.</div>
            <div>4. <strong>Marino PL:</strong> <em>The ICU Book</em>, 4th ed. Disorders of Potassium Homeostasis &amp; Concentrated Central KCl Protocols.</div>
            <div>5. <strong>Kamel KS, Halperin ML:</strong> <em>Intrarenal urea recycling leads to a higher rate of renal excretion of potassium: an hypothesis with clinical implications (Why Urine K/Cr replaced TTKG).</em> Curr Opin Nephrol Hypertens. 2011.</div>
            <div>6. <strong>Rose BD, Post TW / Sterns RH:</strong> <em>Clinical Physiology of Acid-Base and Electrolyte Disorders</em> &amp; <em>UpToDate: Treatment and prevention of hyperkalemia / hypokalemia in adults.</em></div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE 6-CASE SIMULATOR PANEL
// ============================================================================
export const PotassiumCaseSimulatorPanel: React.FC<CasesPanelProps> = ({ isDark, onJumpToTab }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  const activeCase = POTASSIUM_CLINICAL_CASES[activeCaseIdx] || POTASSIUM_CLINICAL_CASES[0];
  const chosenOptionId = selectedAnswers[activeCase.id];
  const chosenOption = activeCase.options.find((o) => o.id === chosenOptionId);

  const goToCase = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(POTASSIUM_CLINICAL_CASES.length - 1, nextIdx));
    setActiveCaseIdx(clamped);
    requestAnimationFrame(() => scrollToCardTop(caseCardRef.current));
  };

  const caseSwipeHandlers = useHorizontalSwipe(
    () => {
      if (activeCaseIdx < POTASSIUM_CLINICAL_CASES.length - 1) goToCase(activeCaseIdx + 1);
    },
    () => {
      if (activeCaseIdx > 0) goToCase(activeCaseIdx - 1);
    }
  );

  const solvedCount = Object.keys(selectedAnswers).length;
  const correctCount = POTASSIUM_CLINICAL_CASES.filter((c) => {
    const ans = selectedAnswers[c.id];
    return c.options.some((o) => o.id === ans && o.isCorrect);
  }).length;

  return (
    <div className="space-y-5">
      {/* Top Score & Reset Bar */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-50 text-rose-700'}`}>
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Anestezi &amp; YBÜ Potasyum Klinik Vaka Simülatörü (6 Vaka)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sine-wave KBY, DKA K &lt; 3,3 tuzağı, yanık/süksinilkolin, refrakter Mg²⁺/TdP, KLL psödohiperkalemi ve pediatrik masif transfüzyon
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-teal-300'
                : 'bg-teal-50 border-teal-200 text-teal-800'
            }`}
          >
            Skor: {correctCount}/{POTASSIUM_CLINICAL_CASES.length} ({solvedCount} çözüldü)
          </span>
          {solvedCount > 0 && (
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sticky Mini Case Bar (< lg) */}
      <MobileStickyStepBar
        steps={POTASSIUM_CLINICAL_CASES.map((c) => ({ id: c.id, shortTitle: c.shortTag }))}
        stepIndex={activeCaseIdx}
        onSelectStep={goToCase}
        isDark={isDark}
        accent="teal"
        unitLabel="Vaka"
      />

      {/* Desktop Case Selector Strip (lg+) */}
      <div className="hidden lg:grid lg:grid-cols-6 gap-2">
        {POTASSIUM_CLINICAL_CASES.map((c, idx) => {
          const isCurrent = idx === activeCaseIdx;
          const ans = selectedAnswers[c.id];
          const isRight = ans && c.options.some((o) => o.id === ans && o.isCorrect);
          const isWrong = ans && !isRight;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goToCase(idx)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCurrent
                  ? isDark
                    ? 'bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/40'
                    : 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-400/40'
                  : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                <span className="truncate">{c.shortTag}</span>
                {isRight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                {isWrong && <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Case Card (Swipe-enabled + Auto Scroll-to-Top Anchor) */}
      <div
        ref={caseCardRef}
        onTouchStart={caseSwipeHandlers.onTouchStart}
        onTouchEnd={caseSwipeHandlers.onTouchEnd}
        className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            {activeCase.setting}
          </span>
          <h4 className={`text-base sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeCase.title}
          </h4>
        </div>

        {/* Vitals / Labs / ECG */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">Vital Bulgular</div>
            <div className="font-medium text-slate-800 dark:text-slate-200">{activeCase.vitals}</div>
          </div>
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <div className="text-[10px] font-bold uppercase text-slate-400 mb-1">Laboratuvar / AKG</div>
            <div className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-300">{activeCase.labs}</div>
          </div>
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-rose-950/20 border-rose-900/50' : 'bg-rose-50/70 border-rose-200'}`}>
            <div className="text-[10px] font-bold uppercase text-rose-500 mb-1">EKG / Monitör</div>
            <div className="font-medium text-rose-900 dark:text-rose-200">{activeCase.ecgOrMonitor}</div>
          </div>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">{activeCase.stem}</p>

        <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white pt-1">{activeCase.question}</div>

        {/* Options */}
        <div className="space-y-2.5">
          {activeCase.options.map((opt) => {
            const isSelected = chosenOptionId === opt.id;
            const showResult = Boolean(chosenOptionId);
            let cls = isDark
              ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:border-teal-500/60'
              : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-400';

            if (showResult) {
              if (opt.isCorrect) {
                cls = isDark
                  ? 'bg-emerald-950/40 border-emerald-500 text-emerald-100'
                  : 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (isSelected && !opt.isCorrect) {
                cls = isDark
                  ? 'bg-rose-950/40 border-rose-500 text-rose-100'
                  : 'bg-rose-50 border-rose-500 text-rose-950';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedAnswers((prev) => ({ ...prev, [activeCase.id]: opt.id }))}
                className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-start gap-2.5 ${cls}`}
              >
                <span className="font-mono font-bold uppercase shrink-0 mt-0.5">{opt.id})</span>
                <span className="leading-relaxed flex-1">{opt.label}</span>
                {showResult && opt.isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                {showResult && isSelected && !opt.isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Feedback + Takeaway */}
        {chosenOption && (
          <div className="space-y-3 pt-2">
            <div
              className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                chosenOption.isCorrect
                  ? isDark
                    ? 'bg-emerald-950/30 border-emerald-700 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : isDark
                    ? 'bg-rose-950/30 border-rose-700 text-rose-200'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <strong>{chosenOption.isCorrect ? '✅ Doğru Yaklaşım:' : '❌ Klinik Uyarı:'}</strong> {chosenOption.feedback}
            </div>

            <div
              className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                isDark ? 'bg-teal-950/25 border-teal-800/70 text-teal-200' : 'bg-teal-50 border-teal-200 text-teal-950'
              }`}
            >
              <strong>🎯 Eve Götürülecek Mesaj:</strong> {activeCase.takeaway}
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          {onJumpToTab ? (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onJumpToTab('calculator')}
                className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Hesaplayıcı &amp; SVG EKG’ye Git</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToTab('protocols')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>TR İlaç Matrisine Git</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2 ml-auto">
            {activeCaseIdx > 0 && (
              <button
                type="button"
                onClick={() => goToCase(activeCaseIdx - 1)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Önceki Vaka</span>
              </button>
            )}
            {activeCaseIdx < POTASSIUM_CLINICAL_CASES.length - 1 && (
              <button
                type="button"
                onClick={() => goToCase(activeCaseIdx + 1)}
                className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Sonraki Vaka</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
