import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Filter,
  Search,
  FlaskConical,
  Stethoscope,
  X
} from 'lucide-react';
import {
  ABG_DIFFERENTIAL_DATA,
  ABG_DIFFERENTIAL_SOURCES,
  AbgDisorderDifferential,
  AbgDisorderKey,
  DifferentialRow,
  DifferentialSubtable,
  DifferentialTag
} from '../../data/abgDifferentialData';
import {
  AbgAnalysisResult,
  AbgInputValues,
  formatSignedTr,
  formatTr,
  parseNum
} from '../../utils/abgAnalysis';

export type Stage2FilterTarget = 'detected' | 'all' | AbgDisorderKey;

interface AbgDifferentialStageProps {
  isDark: boolean;
  analysis: AbgAnalysisResult;
  inputs: AbgInputValues;
  targetFilter: Stage2FilterTarget;
  onTargetFilterChange: (next: Stage2FilterTarget) => void;
  onBackToCalculator: () => void;
}

interface LiveSignalContext {
  detectedKeys: Set<AbgDisorderKey>;
  activeTags: Set<DifferentialTag>;
  signalLabels: string[];
  tagBadgeText: Partial<Record<DifferentialTag, string>>;
}

function buildLiveSignals(analysis: AbgAnalysisResult, inputs: AbgInputValues): LiveSignalContext {
  const detectedKeys = new Set<AbgDisorderKey>();
  const activeTags = new Set<DifferentialTag>();
  const signalLabels: string[] = [];
  const tagBadgeText: Partial<Record<DifferentialTag, string>> = {};

  if (!analysis.valid) {
    return { detectedKeys, activeTags, signalLabels, tagBadgeText };
  }

  analysis.disorders.forEach((d) => detectedKeys.add(d.key));

  const hasMA = detectedKeys.has('mA');
  const hasMK = detectedKeys.has('mK');
  const hasRA = detectedKeys.has('rA');
  const hasRK = detectedKeys.has('rK');

  // HAGMA vs NAGMA
  if (hasMA && analysis.cag !== null) {
    if (analysis.highAg) {
      activeTags.add('hagma');
      tagBadgeText.hagma = `cAG ${formatTr(analysis.cag, 1)}`;
      signalLabels.push(`Yüksek Anyon Açığı (cAG ${formatTr(analysis.cag, 1)} mEq/L)`);
      if (analysis.deltaRatio !== null && analysis.deltaRatio < 1) {
        activeTags.add('nagma');
        tagBadgeText.nagma = `Δ/Δ ${formatTr(analysis.deltaRatio, 2)} (<1)`;
        signalLabels.push(`Δ/Δ < 1 → Eşlik eden NAGMA`);
      }
    } else {
      activeTags.add('nagma');
      tagBadgeText.nagma = `Normal cAG (${formatTr(analysis.cag, 1)})`;
      signalLabels.push(`Normal Anyon Açığı (NAGMA · cAG ${formatTr(analysis.cag, 1)})`);
    }
  }

  // Lactate
  if (analysis.lactateMmol !== null && analysis.lactateMmol > 2) {
    activeTags.add('lactate_high');
    tagBadgeText.lactate_high = `Laktat ${formatTr(analysis.lactateMmol, 1)}`;
    signalLabels.push(`Laktat ${formatTr(analysis.lactateMmol, 1)} mmol/L`);
  }

  // Osmolal Gap
  if (analysis.osmolalGap !== null && analysis.osmolalGap > 10) {
    activeTags.add('osm_gap_high');
    tagBadgeText.osm_gap_high = `OG +${formatTr(analysis.osmolalGap, 0)}`;
    signalLabels.push(`Ozmolal Açık ${formatSignedTr(analysis.osmolalGap, 0)} mOsm/kg`);
  }

  // Mixed mA + rK (Salisilat / Sepsis)
  if (hasMA && hasRK) {
    activeTags.add('mixed_ma_rk');
    tagBadgeText.mixed_ma_rk = 'Mikst mA + rK';
    signalLabels.push('Mikst mA + rK (Salisilat / Sepsis)');
  }

  // High glucose -> DKA clue
  const rawGluc = parseNum(inputs.glucose);
  const glucMgDl = rawGluc !== null ? (inputs.glucoseUnit === 'mmol/L' ? rawGluc * 18 : rawGluc) : null;
  if (hasMA && glucMgDl !== null && glucMgDl >= 250) {
    activeTags.add('dka_glucose_high');
    tagBadgeText.dka_glucose_high = `Glukoz ${formatTr(glucMgDl, 0)}`;
    signalLabels.push(`Hiperglisemi (${formatTr(glucMgDl, 0)} mg/dL)`);
  }

  // Serum K+
  const k = parseNum(inputs.k);
  if (k !== null && detectedKeys.size > 0) {
    if (k < 3.5) {
      activeTags.add('k_low');
      tagBadgeText.k_low = `K⁺ ${formatTr(k, 1)} ↓`;
      signalLabels.push(`Hipokalemi (K⁺ ${formatTr(k, 1)} mmol/L)`);
    } else if (k >= 5.0) {
      activeTags.add('k_high');
      tagBadgeText.k_high = `K⁺ ${formatTr(k, 1)} ↑`;
      signalLabels.push(`Hiperkalemi (K⁺ ${formatTr(k, 1)} mmol/L)`);
    }
  }

  // Urine Cl- for Metabolic Alkalosis
  const urcl = parseNum(inputs.urcl);
  if (hasMK && urcl !== null) {
    if (urcl < 20) {
      activeTags.add('cl_responsive');
      tagBadgeText.cl_responsive = `İdrar Cl⁻: ${formatTr(urcl, 0)} mEq/L (< 20 · Klor-Duyarlı)`;
      signalLabels.push(`İdrar Cl⁻ ${formatTr(urcl, 0)} mEq/L → Klor-Duyarlı`);
    } else {
      activeTags.add('cl_resistant');
      tagBadgeText.cl_resistant = `İdrar Cl⁻: ${formatTr(urcl, 0)} mEq/L (≥ 20 · Klor-Dirençli)`;
      signalLabels.push(`İdrar Cl⁻ ${formatTr(urcl, 0)} mEq/L → Klor-Dirençli`);
    }
  }

  // Urine Anion Gap (UAG) for NAGMA
  if (hasMA && !analysis.highAg && analysis.urineAnionGap) {
    const { uag, category } = analysis.urineAnionGap;
    if (category === 'negative') {
      activeTags.add('uag_negative');
      tagBadgeText.uag_negative = `UAG ${formatSignedTr(uag, 0)} (<0)`;
      signalLabels.push(`Negatif UAG (${formatSignedTr(uag, 0)} mEq/L) → GI / Ekstrarenal NAGMA`);
    } else if (category === 'positive') {
      activeTags.add('uag_positive');
      tagBadgeText.uag_positive = `UAG ${formatSignedTr(uag, 0)} (>+10)`;
      signalLabels.push(`Pozitif UAG (${formatSignedTr(uag, 0)} mEq/L) → Renal / RTA`);
    }
  }

  // A-a gradient for respiratory disorders
  if (analysis.alveolarOxygen && (hasRA || hasRK)) {
    const aa = analysis.alveolarOxygen.aaGradient;
    if (analysis.alveolarOxygen.isAaElevated) {
      activeTags.add('aa_elevated');
      tagBadgeText.aa_elevated = `A–a ${formatTr(aa, 0)} ↑`;
      signalLabels.push(`Yüksek A–a Gradyenti (${formatTr(aa, 0)} mmHg)`);
    } else {
      activeTags.add('aa_normal');
      tagBadgeText.aa_normal = `A–a ${formatTr(aa, 0)} (N)`;
      signalLabels.push(`Normal A–a Gradyenti (${formatTr(aa, 0)} mmHg)`);
    }
  }

  // Respiratory acidosis chronicity
  if (hasRA) {
    if (inputs.respChronicity === 'chronic') {
      activeTags.add('hypercapnia_chronic');
      tagBadgeText.hypercapnia_chronic = 'Kronik';
    } else {
      activeTags.add('hypercapnia_acute');
      tagBadgeText.hypercapnia_acute = 'Akut';
    }
  }

  return { detectedKeys, activeTags, signalLabels, tagBadgeText };
}

function getRowMatchBadges(
  disorderKey: AbgDisorderKey,
  row: DifferentialRow,
  signals: LiveSignalContext
): string[] {
  if (!signals.detectedKeys.has(disorderKey) || !row.tags || row.tags.length === 0) return [];
  const badges: string[] = [];

  // Alt-tip çelişkisi varsa (ör. NAGMA saptandığında HAGMA satırını vurgulama; Klor-duyarlıda Klor-dirençliyi vurgulama)
  if (
    disorderKey === 'mA' &&
    row.tags.includes('hagma') &&
    !signals.activeTags.has('hagma') &&
    signals.activeTags.has('nagma')
  ) {
    return [];
  }
  if (
    disorderKey === 'mA' &&
    row.tags.includes('nagma') &&
    !signals.activeTags.has('nagma') &&
    signals.activeTags.has('hagma')
  ) {
    return [];
  }
  if (
    disorderKey === 'mK' &&
    row.tags.includes('cl_responsive') &&
    signals.activeTags.has('cl_resistant')
  ) {
    return [];
  }
  if (
    disorderKey === 'mK' &&
    row.tags.includes('cl_resistant') &&
    signals.activeTags.has('cl_responsive')
  ) {
    return [];
  }

  if (
    disorderKey === 'mA' &&
    row.tags.includes('uag_negative') &&
    signals.activeTags.has('uag_positive')
  ) {
    return [];
  }
  if (
    disorderKey === 'mA' &&
    row.tags.includes('uag_positive') &&
    signals.activeTags.has('uag_negative')
  ) {
    return [];
  }

  const specificPriorityTags: DifferentialTag[] = [
    'lactate_high',
    'osm_gap_high',
    'mixed_ma_rk',
    'dka_glucose_high',
    'uag_negative',
    'uag_positive',
    'cl_responsive',
    'cl_resistant',
    'k_low',
    'k_high',
    'aa_elevated',
    'aa_normal'
  ];

  for (const t of specificPriorityTags) {
    if (row.tags.includes(t) && signals.activeTags.has(t)) {
      const label = signals.tagBadgeText[t];
      if (label) badges.push(label);
    }
  }

  return badges;
}

function isSubtableRecommended(
  disorderKey: AbgDisorderKey,
  sub: DifferentialSubtable,
  signals: LiveSignalContext
): boolean {
  if (!signals.detectedKeys.has(disorderKey) || !sub.sectionTags?.length) return false;
  return sub.sectionTags.some((t) => signals.activeTags.has(t));
}

export const AbgDifferentialStage: React.FC<AbgDifferentialStageProps> = ({
  isDark,
  analysis,
  inputs,
  targetFilter,
  onTargetFilterChange,
  onBackToCalculator
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyMatched, setOnlyMatched] = useState(false);
  const [onlyAnesthesiaIcu, setOnlyAnesthesiaIcu] = useState(false);

  const signals = useMemo(() => buildLiveSignals(analysis, inputs), [analysis, inputs]);
  const hasDetectedDisorders = signals.detectedKeys.size > 0;

  // Eğer saptanan bozukluk yoksa 'detected' hedefi otomatik 'all' gibi davranır
  const effectiveFilter: Stage2FilterTarget =
    targetFilter === 'detected' && !hasDetectedDisorders ? 'all' : targetFilter;

  useEffect(() => {
    if (!hasDetectedDisorders && onlyMatched) {
      setOnlyMatched(false);
    }
  }, [hasDetectedDisorders, onlyMatched]);

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

  const visibleDisorders = useMemo(() => {
    return ABG_DIFFERENTIAL_DATA.filter((d) => {
      if (effectiveFilter === 'all') return true;
      if (effectiveFilter === 'detected') return signals.detectedKeys.has(d.key);
      return d.key === effectiveFilter;
    });
  }, [effectiveFilter, signals.detectedKeys]);

  const hasAnyLiveRowMatches = useMemo(() => {
    if (!hasDetectedDisorders) return false;
    return ABG_DIFFERENTIAL_DATA.some(
      (d) =>
        signals.detectedKeys.has(d.key) &&
        d.subtables.some((st) =>
          st.rows.some((row) => getRowMatchBadges(d.key, row, signals).length > 0)
        )
    );
  }, [hasDetectedDisorders, signals]);

  const accentStyles = (accent: AbgDisorderDifferential['accent']) => {
    switch (accent) {
      case 'rose':
        return {
          header: isDark
            ? 'bg-rose-950/35 border-l-rose-500 border-slate-800 text-rose-100'
            : 'bg-rose-50/90 border-l-rose-700 border-slate-200 text-slate-900',
          badge: isDark
            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
            : 'bg-rose-100 text-rose-800 border-rose-200',
          matchRow: isDark
            ? 'bg-rose-950/25 border-l-2 border-l-rose-500'
            : 'bg-rose-50/65 border-l-2 border-l-rose-600'
        };
      case 'teal':
        return {
          header: isDark
            ? 'bg-teal-950/35 border-l-teal-500 border-slate-800 text-teal-100'
            : 'bg-teal-50/90 border-l-teal-700 border-slate-200 text-slate-900',
          badge: isDark
            ? 'bg-teal-500/20 text-teal-300 border-teal-500/40'
            : 'bg-teal-100 text-teal-800 border-teal-200',
          matchRow: isDark
            ? 'bg-teal-950/25 border-l-2 border-l-teal-500'
            : 'bg-teal-50/65 border-l-2 border-l-teal-600'
        };
      case 'amber':
        return {
          header: isDark
            ? 'bg-amber-950/35 border-l-amber-500 border-slate-800 text-amber-100'
            : 'bg-amber-50/90 border-l-amber-700 border-slate-200 text-slate-900',
          badge: isDark
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
            : 'bg-amber-100 text-amber-800 border-amber-200',
          matchRow: isDark
            ? 'bg-amber-950/25 border-l-2 border-l-amber-500'
            : 'bg-amber-50/65 border-l-2 border-l-amber-600'
        };
      case 'blue':
        return {
          header: isDark
            ? 'bg-blue-950/35 border-l-blue-500 border-slate-800 text-blue-100'
            : 'bg-blue-50/90 border-l-blue-700 border-slate-200 text-slate-900',
          badge: isDark
            ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
            : 'bg-blue-100 text-blue-800 border-blue-200',
          matchRow: isDark
            ? 'bg-blue-950/25 border-l-2 border-l-blue-500'
            : 'bg-blue-50/65 border-l-2 border-l-blue-600'
        };
    }
  };

  const filterRows = (disorderKey: AbgDisorderKey, sub: DifferentialSubtable) => {
    return sub.rows.filter((row) => {
      if (onlyAnesthesiaIcu && !sub.isFormulaTable && !row.tags?.includes('anesthesia_icu')) {
        return false;
      }
      if (onlyMatched && !sub.isFormulaTable) {
        const badges = getRowMatchBadges(disorderKey, row, signals);
        const subMatch = isSubtableRecommended(disorderKey, sub, signals);
        if (badges.length === 0 && !subMatch) return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [row.title, row.subtitle || '', row.groupLabel || '', ...row.cells]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return haystack.includes(normalizedQuery);
    });
  };

  return (
    <div className="space-y-5">
      {/* Live ABG Context & Bridge Summary Banner */}
      <div
        className={`rounded-xl border p-4 space-y-3 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <div
              className={`p-2 rounded-lg border shrink-0 mt-0.5 ${
                isDark
                  ? 'bg-teal-500/15 border-teal-500/30 text-teal-400'
                  : 'bg-teal-50 border-teal-200 text-teal-700'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {analysis.valid && hasDetectedDisorders
                    ? `Aktif AKG Özeti: ${analysis.headline}`
                    : 'Asit-Baz Bozuklukları — Ayrıntılı Etiyoloji & Ayırıcı Tanı Tabloları'}
                </h3>
              </div>
              {analysis.valid ? (
                <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono tabular-nums mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <span>pH {formatTr(analysis.ph, 2)}</span>
                  <span>·</span>
                  <span>PaCO₂ {formatTr(analysis.pco2, 0)}</span>
                  <span>·</span>
                  <span>HCO₃⁻(act) {formatTr(analysis.hco3, 1)}</span>
                  <span>·</span>
                  <span>SBE {formatSignedTr(analysis.sbe, 1)}</span>
                  {analysis.cag !== null && (
                    <>
                      <span>·</span>
                      <span>cAG {formatTr(analysis.cag, 1)}</span>
                    </>
                  )}
                  {analysis.urineAnionGap !== null && (
                    <>
                      <span>·</span>
                      <span>UAG {formatSignedTr(analysis.urineAnionGap.uag, 0)}</span>
                    </>
                  )}
                  {analysis.alveolarOxygen && (
                    <>
                      <span>·</span>
                      <span>A–a {formatTr(analysis.alveolarOxygen.aaGradient, 0)}</span>
                    </>
                  )}
                </div>
              ) : (
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  1. aşamada değer girdiğinizde ilgili bozukluk ve alt gruplar burada otomatik olarak öne çıkarılır.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToCalculator}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-teal-500" />
            <span>1. Aşama: Hesaplayıcıya Dön</span>
          </button>
        </div>

        {/* Matched clinical signals from live ABG */}
        {signals.signalLabels.length > 0 && (
          <div
            className={`pt-2.5 border-t flex flex-wrap items-center gap-1.5 text-[11px] ${
              isDark ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <span className={`inline-flex items-center gap-1 font-semibold mr-1 ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Tabloda öne çıkarılan AKG ipuçları:</span>
            </span>
            {signals.signalLabels.map((lbl, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded-md border font-medium ${
                  isDark
                    ? 'bg-teal-950/40 border-teal-800/70 text-teal-200'
                    : 'bg-teal-50 border-teal-200 text-teal-800'
                }`}
              >
                {lbl}
              </span>
            ))}
          </div>
        )}

        {/* Bedside urgent clinical alerts carried over from Stage 1 */}
        {analysis.valid && analysis.clinicalNotes.length > 0 && hasDetectedDisorders && (
          <div
            className={`pt-2.5 border-t space-y-1 ${
              isDark ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <div className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Aktif AKG İçin Yatak Başı Klinik Notlar
            </div>
            <ul className={`space-y-1 text-xs leading-relaxed list-disc pl-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {analysis.clinicalNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Filter & Search Toolbar */}
      <div
        className={`rounded-xl border p-3.5 space-y-3 ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Asit-baz bozukluğu filtresi">
          {hasDetectedDisorders && (
            <button
              type="button"
              role="tab"
              aria-selected={effectiveFilter === 'detected'}
              onClick={() => onTargetFilterChange('detected')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                effectiveFilter === 'detected'
                  ? 'bg-teal-600 border-teal-500 text-white'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-teal-300 hover:bg-slate-800'
                    : 'bg-teal-50/70 border-teal-200 text-teal-800 hover:bg-teal-100'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Saptanan ({signals.detectedKeys.size})</span>
            </button>
          )}

          <button
            type="button"
            role="tab"
            aria-selected={effectiveFilter === 'all'}
            onClick={() => onTargetFilterChange('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              effectiveFilter === 'all'
                ? isDark
                  ? 'bg-slate-100 border-slate-100 text-slate-950'
                  : 'bg-slate-900 border-slate-900 text-white'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Tümü (4 Bozukluk)
          </button>

          {ABG_DIFFERENTIAL_DATA.map((d) => {
            const isSelected = effectiveFilter === d.key;
            const isDetected = signals.detectedKeys.has(d.key);
            return (
              <button
                key={d.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onTargetFilterChange(d.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? isDark
                      ? 'bg-slate-100 border-slate-100 text-slate-950'
                      : 'bg-slate-900 border-slate-900 text-white'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{d.number}. {d.shortTitle}</span>
                {isDetected && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? 'bg-teal-500' : 'bg-teal-400'
                    }`}
                    title="Aktif AKG'de saptandı"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search + Quick Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tablolarda ara (ör. laktat, RTA, PRIS, SGLT2, soda-lime)..."
              aria-label="Asit-baz tablolarında ara"
              className={`w-full pl-8 pr-8 py-1.5 text-xs rounded-lg border focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı temizle"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasAnyLiveRowMatches && (
              <button
                type="button"
                onClick={() => setOnlyMatched((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  onlyMatched
                    ? 'bg-teal-600 border-teal-500 text-white'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Sadece AKG ile Uyumlu</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setOnlyAnesthesiaIcu((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                onlyAnesthesiaIcu
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Anestezi / YBÜ Öncelikli</span>
            </button>
          </div>
        </div>
      </div>

      {/* Disorder Sections */}
      <div className="space-y-6">
        {visibleDisorders.map((disorder) => {
          const styles = accentStyles(disorder.accent);
          const isDetected = signals.detectedKeys.has(disorder.key);

          // Render only subtables that have >= 1 matching row after search/filter
          const subtablesWithRows = disorder.subtables
            .map((sub) => ({ sub, rows: filterRows(disorder.key, sub) }))
            .filter((entry) => entry.rows.length > 0);

          if (subtablesWithRows.length === 0) {
            return null;
          }

          return (
            <section
              key={disorder.key}
              className={`rounded-xl border overflow-hidden ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
              }`}
            >
              {/* Disorder Header */}
              <div className={`px-4 sm:px-5 py-4 border-b border-l-4 ${styles.header}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight">{disorder.title}</h3>
                  {isDetected && (
                    <span className={`px-2 py-0.5 text-[11px] font-bold rounded-full border ${styles.badge}`}>
                      Aktif AKG’de Saptandı
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {disorder.summary}
                </p>
              </div>

              {/* Subtables */}
              <div className="p-4 sm:p-5 space-y-6">
                {subtablesWithRows.map(({ sub, rows }) => {
                  const recommended = isSubtableRecommended(disorder.key, sub, signals);
                  let lastGroupLabel: string | undefined;

                  return (
                    <div key={sub.id} className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-800">
                        <h4 className={`text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                          {sub.code}. {sub.title}
                        </h4>
                        {recommended && (
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-full border ${
                              isDark
                                ? 'bg-teal-950/60 border-teal-700 text-teal-300'
                                : 'bg-teal-50 border-teal-300 text-teal-800'
                            }`}
                          >
                            <FlaskConical className="w-3 h-3" />
                            <span>AKG ile Öncelikli Grup</span>
                          </span>
                        )}
                      </div>

                      {sub.note && (
                        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {sub.note}
                        </p>
                      )}

                      {/* Desktop Table View (md+) */}
                      <div
                        className={`hidden md:block overflow-x-auto rounded-lg border ${
                          isDark ? 'border-slate-800' : 'border-slate-200'
                        }`}
                      >
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr
                              className={
                                isDark
                                  ? 'bg-slate-950/90 text-slate-200 border-b border-slate-800'
                                  : 'bg-slate-100 text-slate-800 border-b border-slate-200'
                              }
                            >
                              {sub.columns.map((col, ci) => (
                                <th key={ci} className="px-3 py-2.5 font-semibold align-bottom">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className={`divide-y ${isDark ? 'divide-slate-800/80' : 'divide-slate-200/80'}`}>
                            {rows.map((row) => {
                              const showGroup = row.groupLabel && row.groupLabel !== lastGroupLabel;
                              if (row.groupLabel) lastGroupLabel = row.groupLabel;
                              const matchBadges = getRowMatchBadges(disorder.key, row, signals);
                              const isMatched = matchBadges.length > 0;

                              return (
                                <React.Fragment key={row.id}>
                                  {showGroup && (
                                    <tr
                                      className={
                                        isDark
                                          ? 'bg-slate-800/80 text-slate-100 font-bold'
                                          : 'bg-slate-200/75 text-slate-900 font-bold'
                                      }
                                    >
                                      <td colSpan={sub.columns.length} className="px-3 py-2 text-xs">
                                        {row.groupLabel}
                                      </td>
                                    </tr>
                                  )}
                                  <tr
                                    className={`transition-colors ${
                                      isMatched
                                        ? styles.matchRow
                                        : isDark
                                          ? 'odd:bg-slate-900 even:bg-slate-900/50 hover:bg-slate-800/50'
                                          : 'odd:bg-white even:bg-slate-50/70 hover:bg-slate-100/70'
                                    }`}
                                  >
                                    <td className="px-3 py-2.5 align-top w-[24%]">
                                      <div className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                        {row.title}
                                      </div>
                                      {row.subtitle && (
                                        <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                          {row.subtitle}
                                        </div>
                                      )}
                                      {isMatched && (
                                        <div className="flex flex-wrap gap-1 mt-1.5">
                                          {matchBadges.map((b, bi) => (
                                            <span
                                              key={bi}
                                              className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded border ${styles.badge}`}
                                            >
                                              {b}
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </td>
                                    {row.cells.map((cell, ci) => (
                                      <td
                                        key={ci}
                                        className={`px-3 py-2.5 align-top leading-relaxed ${
                                          isDark ? 'text-slate-300' : 'text-slate-700'
                                        }`}
                                      >
                                        {sub.isFormulaTable && ci === 0 ? (
                                          <span
                                            className={`inline-block font-mono text-[11px] px-2 py-1 rounded-md border ${
                                              isDark
                                                ? 'bg-slate-950 border-slate-800 text-teal-300'
                                                : 'bg-slate-100 border-slate-200 text-slate-900'
                                            }`}
                                          >
                                            {cell}
                                          </span>
                                        ) : (
                                          cell
                                        )}
                                      </td>
                                    ))}
                                  </tr>
                                </React.Fragment>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* Mobile Card View (< md) */}
                      <div className="md:hidden space-y-2.5">
                        {(() => {
                          let mobileGroup: string | undefined;
                          return rows.map((row) => {
                            const showGroup = row.groupLabel && row.groupLabel !== mobileGroup;
                            if (row.groupLabel) mobileGroup = row.groupLabel;
                            const matchBadges = getRowMatchBadges(disorder.key, row, signals);
                            const isMatched = matchBadges.length > 0;

                            return (
                              <React.Fragment key={row.id}>
                                {showGroup && (
                                  <div
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                                      isDark ? 'bg-slate-800 text-slate-100' : 'bg-slate-200/80 text-slate-900'
                                    }`}
                                  >
                                    {row.groupLabel}
                                  </div>
                                )}
                                <div
                                  className={`rounded-lg border p-3 space-y-2 text-xs ${
                                    isMatched
                                      ? `${styles.matchRow} ${isDark ? 'border-slate-700' : 'border-slate-300'}`
                                      : isDark
                                        ? 'bg-slate-950/60 border-slate-800'
                                        : 'bg-slate-50/60 border-slate-200'
                                  }`}
                                >
                                  <div>
                                    <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                      {row.title}
                                    </div>
                                    {row.subtitle && (
                                      <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                        {row.subtitle}
                                      </div>
                                    )}
                                    {isMatched && (
                                      <div className="flex flex-wrap gap-1 mt-1.5">
                                        {matchBadges.map((b, bi) => (
                                          <span
                                            key={bi}
                                            className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded border ${styles.badge}`}
                                          >
                                            {b}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  <div className={`space-y-1.5 pt-1.5 border-t ${isDark ? 'border-slate-800' : 'border-slate-200/80'}`}>
                                    {row.cells.map((cell, ci) => (
                                      <div key={ci} className="space-y-0.5">
                                        <div className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                          {sub.columns[ci + 1]}
                                        </div>
                                        {sub.isFormulaTable && ci === 0 ? (
                                          <div
                                            className={`font-mono text-[11px] px-2 py-1 rounded border ${
                                              isDark
                                                ? 'bg-slate-900 border-slate-800 text-teal-300'
                                                : 'bg-white border-slate-200 text-slate-900'
                                            }`}
                                          >
                                            {cell}
                                          </div>
                                        ) : (
                                          <div className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                            {cell}
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </React.Fragment>
                            );
                          });
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Empty Search / Filter Result */}
        {visibleDisorders.every((d) =>
          d.subtables.every((sub) => filterRows(d.key, sub).length === 0)
        ) && (
          <div
            className={`rounded-xl border border-dashed p-8 text-center space-y-2.5 ${
              isDark ? 'bg-slate-900/50 border-slate-800 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
            }`}
          >
            <div className="text-sm font-bold">Arama veya filtreyle eşleşen satır bulunamadı</div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Farklı bir anahtar kelime deneyebilir veya tüm bozuklukları görüntüleyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOnlyMatched(false);
                setOnlyAnesthesiaIcu(false);
                onTargetFilterChange('all');
              }}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>

      {/* Bottom Return Bar + Textbook Sources */}
      <div
        className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="space-y-1 min-w-0">
          <div className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            <BookOpen className="w-3.5 h-3.5 text-teal-500 shrink-0" />
            <span>Başvuru Kaynakları</span>
          </div>
          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {ABG_DIFFERENTIAL_SOURCES.join(' · ')}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToCalculator}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>1. Aşamaya Dön</span>
        </button>
      </div>
    </div>
  );
};
