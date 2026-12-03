import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Droplet,
  FlaskConical,
  HeartPulse,
  Info,
  ShieldAlert,
  Syringe,
  Zap
} from 'lucide-react';

interface SimulatorProps {
  isDark: boolean;
}

const parseTrNumber = (val: string): number => {
  const normalized = val.trim().replace(',', '.');
  if (!normalized) return NaN;
  return parseFloat(normalized);
};

// ============================================================================
// 1. LIVE INTERACTIVE SVG ECG & MYOCARDIAL MEMBRANE POTENTIAL SIMULATOR
// ============================================================================
export const PotassiumEcgMembraneSimulator: React.FC<SimulatorProps> = ({ isDark }) => {
  const [serumK, setSerumK] = useState<number>(4.2);
  const [onsetMode, setOnsetMode] = useState<'acute' | 'chronic'>('acute');
  const [calciumGiven, setCalciumGiven] = useState<boolean>(false);

  // Nernst E_K (37 °C, [K+]i ≈ 145 mEq/L) and approximate myocardial RMP (GHK)
  const nernstEk = -61.5 * Math.log10(145 / Math.max(1.2, serumK));
  const rmpMv = Math.max(-112, Math.min(-66, nernstEk + 5.5));
  const isHyperK = serumK >= 5.5;
  const effectiveCalcium = isHyperK && calciumGiven;
  const thresholdMv = effectiveCalcium ? -58 : -70;
  const safetyMarginMv = Math.round(thresholdMv - rmpMv);

  // Clinical band classification
  const getBandInfo = () => {
    if (serumK < 2.5) {
      return {
        label: 'ŞİDDETLİ HİPOKALEMİ (< 2,5 mEq/L)',
        badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
        traceColor: '#f43f5e',
        ecgTitle: 'ST Depresyonu · Düz/Ters T · Dev U Dalgası · Psödo-QT (QU) Uzaması',
        riskNote:
          'IKr ve Kir2.1 inhibisyonu faz 3 repolarizasyonu ağır biçimde uzatır → erken ard-depolarizasyon (EAD), Torsades de Pointes (TdP), VF ve asendan solunum paralizisi riski! Acil MgSO₄ + SVK/kontrollü KCl.',
        periopAction:
          'Elektif cerrahi KESİNLİKLE ertelenir. Hiperventilasyondan ve QT uzatan ajanlardan kaçın; sürekli EKG + Mg²⁺ ≥ 2,0 mg/dL hedefle.'
      };
    }
    if (serumK < 3.5) {
      return {
        label: serumK < 3.0 ? 'ORTA HİPOKALEMİ (2,5–2,9 mEq/L)' : 'HAFİF HİPOKALEMİ (3,0–3,4 mEq/L)',
        badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
        traceColor: '#f59e0b',
        ecgTitle: 'T Dalgasında Düzleşme · Hafif ST Çökmesi · Küçük U Dalgası · PVC Eğilimi',
        riskNote:
          'İskelet kası hiperpolarizasyonu kramplara ve NDNMB (roküronyum) etkisinde uzamaya yol açar. Digoksin kullanan veya koroner iskemili hastada bu aralıkta bile malign aritmi gelişebilir.',
        periopAction:
          serumK < 3.0
            ? 'Akut < 3,0 mEq/L elektif cerrahi ertelenir. Normokapni (EtCO₂ 35–40) koru; %0,9 SF içinde kontrollü KCl replase et.'
            : 'Kronik asemptomatik ve EKG normalse düşük riskli vaka bireyselleştirilebilir; kardiyak/majör cerrahide ≥ 3,5–4,0 hedeflenir.'
      };
    }
    if (serumK <= 5.0) {
      return {
        label: 'NORMOKALEMİ (3,5–5,0 mEq/L)',
        badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40',
        traceColor: '#10b981',
        ecgTitle: 'Normal Sinüs Ritmi · Normal P, PR (120–200 ms), Dar QRS ve Simetrik Olmayan Normal T',
        riskNote:
          'İstirahat membran potansiyeli (~−90 mV) ile eşik potansiyel (−70 mV) arasında optimal 18–22 mV güvenlik aralığı bulunur. Faz 0 Na⁺ kanalları tam aktif durumdadır.',
        periopAction:
          'Elektrolit açısından güvenli aralık. DKA, yanık (>24–48 sa), masif transfüzyon veya uzun YBÜ immobilizasyonu varsa normal bazal K⁺’ya rağmen süksinilkolin ve insülin kurallarını unutma!'
      };
    }
    if (serumK < 6.0) {
      return {
        label: 'HAFİF HİPERKALEMİ (5,1–5,9 mEq/L)',
        badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
        traceColor: '#f59e0b',
        ecgTitle: 'Erken Sivri / Dar Tabanlı T Dalgası (Sıklıkla Normal EKG de Görülebilir!)',
        riskNote:
          onsetMode === 'chronic'
            ? 'Kronik KBY/diyaliz hastasında EKG normalse bu düzey görece tolere edilebilir; ancak akut yükselme veya psödohiperkalemi mutlaka ayırt edilmelidir.'
            : 'Akut yükselişte membran parsiyel depolarizasyona başlar. Süksinilkolin, hipoventilasyon ve potasyum tutucu ajanlardan kaçın!',
        periopAction:
          'Akut > 5,5 mEq/L elektif cerrahi ertelenir. Kronik KBY’de 5,1–5,5 + normal EKG bireyselleştirilir; diyaliz zamanlamasını optimize et.'
      };
    }
    if (serumK < 6.5) {
      return {
        label: 'ORTA HİPERKALEMİ (6,0–6,4 mEq/L)',
        badgeClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/40',
        traceColor: '#f97316',
        ecgTitle: 'Belirgin Sivri Çadır T Dalgası (Dar Tabanlı, Simetrik) · Hafif PR Uzaması',
        riskNote:
          'K⁺ artışı IKr/hızlı repolarizasyon akımını hızlandırarak T dalgasını daraltıp sivriltir. Hızlı yükseliyorsa veya EKG değişikliği belirginse acil membran stabilizasyonu (IV Ca) + şift (İnsülin/Salbutamol) başlat!',
        periopAction:
          'Elektif cerrahi kesinlikle ertelenir. Acil cerrahide IV Ca Glukonat + İnsülin-Dekstroz + Roküronyum (süksinilkolin YASAK!) + hafif hiperventilasyon.'
      };
    }
    if (serumK < 7.5) {
      return {
        label: 'ŞİDDETLİ HİPERKALEMİ (6,5–7,4 mEq/L)',
        badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
        traceColor: '#f43f5e',
        ecgTitle: 'PR Uzaması · P Dalgasında Düzleşme/Kayıp · Genişleyen QRS (> 120 ms) · Çadır T',
        riskNote:
          'Atriyal miyositler hiperkalemiye ventrikülden daha duyarlıdır (önce P dalgası kaybolur!). RMP eşiğe yaklaştıkça voltaj-kapılı Na⁺ kanalları inaktive olur ve intraventriküler iletim (QRS) yavaşlar.',
        periopAction:
          'ACİL! Derhal IV Kalsiyum (1–3 dk koruma) + İnsülin-Dekstroz + Salbutamol nebül + Acil Hemodiyaliz/eliminasyon hazırlığı.'
      };
    }
    if (serumK < 8.5) {
      return {
        label: 'KRİTİK HİPERKALEMİ (7,5–8,4 mEq/L)',
        badgeClass: 'bg-rose-600/20 text-rose-700 dark:text-rose-300 border-rose-500/60',
        traceColor: '#e11d48',
        ecgTitle: 'P Dalgası Yok (Atriyal Standstill) · Ağır Geniş QRS (> 160 ms) · T ile Birleşme',
        riskNote:
          'Ağır Na⁺ kanal inaktivasyonu: ileti sistemi çöküyor, atropine yanıtsız bradikardi / AV blok ve saniyeler içinde sine-wave → VF/asistoli riski!',
        periopAction:
          'DERHAL IV Kalsiyum (%10 Ca Glukonat 20–30 mL veya SVK %10 CaCl₂ 10 mL) — 5 dk’da QRS daralmazsa tekrarla! Eşzamanlı insülin + salbutamol + acil HD.'
      };
    }
    return {
      label: 'PERİ-ARREST SİNE-WAVE (≥ 8,5 mEq/L)',
      badgeClass: 'bg-rose-600 text-white border-rose-500',
      traceColor: '#e11d48',
      ecgTitle: 'SİNE-WAVE (SİNÜS DALGASI) PATERNİ → SANİYELER İÇİNDE VF / ASİSTOLİ!',
      riskNote:
        'Geniş QRS kompleksi T dalgasıyla tamamen kaynaşıp tek bir sinüzoidal dalgaya dönmüştür. IV Kalsiyum yapılmazsa geri dönüşsüz VF/asistoli kaçınılmazdır!',
      periopAction:
        'KOD MAVİ HAZIRLIĞI: Anında IV CaCl₂ 10 mL (SVK/arrest) veya Ca Glukonat 30 mL + İnsülin-Dekstroz + Salbutamol + Asidemide NaHCO₃ (ayrı hattan!) + Acil HD/ECPR değerlendirmesi.'
    };
  };

  const band = getBandInfo();

  // Build 2-beat realistic ECG SVG path across width 520, baseline y = 115
  const buildBeatPath = (x0: number): string => {
    const base = 115;

    // Sine-wave >= 8.5 (unless IV Calcium temporarily narrows QRS!)
    if (serumK >= 8.5 && !effectiveCalcium) {
      return `M ${x0} ${base}
        C ${x0 + 35} ${base - 52}, ${x0 + 75} ${base - 52}, ${x0 + 110} ${base}
        C ${x0 + 145} ${base + 48}, ${x0 + 185} ${base + 48}, ${x0 + 220} ${base}
        L ${x0 + 240} ${base}`;
    }

    // Effective K for visual waveform if IV Calcium is stabilizing membrane
    const kVis = effectiveCalcium ? Math.max(5.8, serumK - 1.3) : serumK;

    // P wave amplitude & PR length
    let pAmp = 12;
    let prLen = 24;
    if (kVis >= 7.5) {
      pAmp = 0;
      prLen = 30;
    } else if (kVis >= 6.5) {
      pAmp = 3;
      prLen = 32;
    } else if (kVis >= 6.0) {
      pAmp = 8;
      prLen = 28;
    }

    // QRS width
    let qrsHalf = 9;
    if (kVis >= 7.5) qrsHalf = 26;
    else if (kVis >= 6.5) qrsHalf = 17;
    else if (kVis < 2.3) qrsHalf = 12;

    // ST depression & T wave & U wave
    let stOffset = 0;
    let tAmp = 22;
    let tWidth = 44;
    let uAmp = 0;

    if (kVis < 2.5) {
      stOffset = 10;
      tAmp = 4;
      tWidth = 34;
      uAmp = 24;
    } else if (kVis < 3.5) {
      stOffset = 4;
      tAmp = 10;
      tWidth = 38;
      uAmp = 10;
    } else if (kVis >= 7.5) {
      stOffset = -6;
      tAmp = 44;
      tWidth = 38;
    } else if (kVis >= 6.5) {
      stOffset = -3;
      tAmp = 48;
      tWidth = 32;
    } else if (kVis >= 5.5) {
      stOffset = 0;
      tAmp = 42;
      tWidth = 28;
    }

    const pStart = x0 + 16;
    const pEnd = pStart + 22;
    const qStart = pEnd + prLen - 10;
    const rPeak = qStart + qrsHalf;
    const sPeak = rPeak + qrsHalf;
    const jPoint = sPeak + Math.round(qrsHalf * 0.65);
    const tStart = jPoint + (kVis >= 7.5 ? 4 : 18);
    const tEnd = tStart + tWidth;
    const uStart = tEnd + 2;
    const uEnd = uStart + 32;
    const beatEnd = x0 + 240;

    const parts: string[] = [`M ${x0} ${base}`, `L ${pStart} ${base}`];

    // P wave
    if (pAmp > 0) {
      parts.push(`Q ${pStart + 11} ${base - pAmp * 1.6}, ${pEnd} ${base}`);
    } else {
      parts.push(`L ${pEnd} ${base}`);
    }

    // PR segment
    parts.push(`L ${qStart} ${base}`);

    // Q-R-S
    parts.push(`L ${qStart + 4} ${base + 7}`);
    parts.push(`L ${rPeak} ${base - (kVis >= 7.5 ? 50 : 62)}`);
    parts.push(`L ${sPeak} ${base + (kVis >= 7.5 ? 24 : 16)}`);
    parts.push(`L ${jPoint} ${base + stOffset}`);

    // ST segment to T start
    parts.push(`L ${tStart} ${base + stOffset}`);

    // T wave (sharp tented in hyperK, smooth/flat in hypoK)
    if (kVis >= 5.5) {
      const tMid = tStart + tWidth / 2;
      parts.push(`Q ${tMid - 4} ${base - tAmp * 0.25}, ${tMid} ${base - tAmp}`);
      parts.push(`Q ${tMid + 4} ${base - tAmp * 0.25}, ${tEnd} ${base}`);
    } else {
      const tMid = tStart + tWidth / 2;
      parts.push(`Q ${tMid} ${base + stOffset - tAmp * 1.5}, ${tEnd} ${base + (uAmp > 0 ? stOffset * 0.4 : 0)}`);
    }

    // U wave in hypokalemia
    if (uAmp > 0) {
      const uMid = uStart + 16;
      parts.push(`Q ${uMid} ${base - uAmp * 1.55}, ${uEnd} ${base}`);
    }

    parts.push(`L ${beatEnd} ${base}`);
    return parts.join(' ');
  };

  const ecgPath = `${buildBeatPath(10)} ${buildBeatPath(250)}`;

  // Map mV (-120 to +20) to Y (175 to 25)
  const mvToY = (mv: number) => 25 + ((20 - mv) / 140) * 150;
  const rmpY = mvToY(rmpMv);
  const ethY = mvToY(thresholdMv);

  const presets = [
    { val: 2.1, label: '2,1 (Dev U)' },
    { val: 3.1, label: '3,1 (Hafif)' },
    { val: 4.2, label: '4,2 (Normal)' },
    { val: 6.0, label: '6,0 (Çadır T)' },
    { val: 7.2, label: '7,2 (Geniş QRS)' },
    { val: 8.6, label: '8,6 (Sine-Wave)' }
  ];

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-2.5">
          <div
            className={`p-2 rounded-xl shrink-0 ${
              isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
            }`}
          >
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Canlı SVG EKG &amp; Miyokard Membran Potansiyeli (Nernst E<sub>K</sub>) Simülatörü
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Serum K⁺ düzeyini kaydırarak EKG morfolojisini, istirahat membran potansiyelini (RMP) ve IV Kalsiyumun eşik potansiyel (E<sub>th</sub>) etkisini izleyin
            </p>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs font-extrabold border self-start sm:self-auto ${band.badgeClass}`}>
          {band.label}
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Serum Potasyum (K⁺):
            </span>
            <span className="font-mono text-lg font-black text-teal-600 dark:text-teal-400">
              {serumK.toFixed(1)} mEq/L
            </span>
          </div>
          <input
            type="range"
            min="1.5"
            max="9.0"
            step="0.1"
            value={serumK}
            onChange={(e) => {
              const next = parseFloat(e.target.value);
              setSerumK(next);
              if (next < 5.5) setCalciumGiven(false);
            }}
            aria-label="Serum Potasyum Düzeyi"
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => {
                  setSerumK(p.val);
                  if (p.val < 5.5) setCalciumGiven(false);
                }}
                className={`px-2 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                  Math.abs(serumK - p.val) < 0.05
                    ? isDark
                      ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                      : 'bg-teal-50 border-teal-500 text-teal-900'
                    : isDark
                      ? 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setOnsetMode('acute')}
              className={`py-2 px-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                onsetMode === 'acute'
                  ? isDark
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-rose-50 border-rose-400 text-rose-900'
                  : isDark
                    ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              ⚡ Akut Değişim
            </button>
            <button
              type="button"
              onClick={() => setOnsetMode('chronic')}
              className={`py-2 px-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                onsetMode === 'chronic'
                  ? isDark
                    ? 'bg-sky-500/20 border-sky-500 text-sky-300'
                    : 'bg-sky-50 border-sky-400 text-sky-900'
                  : isDark
                    ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              🫘 Kronik KBY
            </button>
          </div>

          <button
            type="button"
            disabled={!isHyperK}
            onClick={() => setCalciumGiven((v) => !v)}
            className={`w-full py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
              !isHyperK
                ? isDark
                  ? 'bg-slate-900/60 border-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                : effectiveCalcium
                  ? 'bg-emerald-600 border-emerald-500 text-white cursor-pointer shadow-xs'
                  : isDark
                    ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/25 cursor-pointer'
                    : 'bg-indigo-50 border-indigo-300 text-indigo-900 hover:bg-indigo-100 cursor-pointer'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Syringe className="w-3.5 h-3.5 shrink-0" />
              <span>IV Kalsiyum Etkisini Simüle Et</span>
            </span>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/15">
              {!isHyperK ? 'K ≥ 5,5’te aktif' : effectiveCalcium ? 'AKTİF (E_th ↑)' : 'Kapalı'}
            </span>
          </button>
        </div>
      </div>

      {/* SVG Dual Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: ECG Monitor SVG */}
        <div className="xl:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-emerald-400 font-bold">MONİTÖR · DII / V3 · 25 mm/sn</span>
            <span className="text-slate-300">
              {effectiveCalcium ? '🛡️ IV Ca²⁺ Stabilizasyonu (30–60 dk — K⁺ DEĞİŞMEDİ!)' : `K⁺: ${serumK.toFixed(1)} mEq/L`}
            </span>
          </div>

          <svg viewBox="0 0 500 190" className="w-full h-44 sm:h-48 rounded-lg bg-slate-950" role="img" aria-label="Potasyum EKG Simülatörü">
            {/* Subtle ECG Grid */}
            <defs>
              <pattern id="k-ecg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="500" height="190" fill="url(#k-ecg-grid)" />
            <line x1="0" y1="115" x2="500" y2="115" stroke="#334155" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Live ECG Trace */}
            <path
              d={ecgPath}
              fill="none"
              stroke={effectiveCalcium ? '#34d399' : band.traceColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Callout Badges on SVG */}
            {serumK < 2.5 && (
              <>
                <text x="165" y="152" fill="#fda4af" fontSize="10" fontWeight="bold">ST↓</text>
                <text x="210" y="62" fill="#fb7185" fontSize="11" fontWeight="bold">Dev U</text>
              </>
            )}
            {serumK >= 5.5 && serumK < 6.5 && (
              <text x="148" y="42" fill="#fbbf24" fontSize="11" fontWeight="bold">Sivri Çadır T</text>
            )}
            {serumK >= 6.5 && serumK < 8.5 && !effectiveCalcium && (
              <>
                <text x="32" y="96" fill="#fda4af" fontSize="10" fontWeight="bold">P↓/Yok</text>
                <text x="90" y="168" fill="#fb7185" fontSize="10" fontWeight="bold">Geniş QRS</text>
              </>
            )}
            {serumK >= 8.5 && !effectiveCalcium && (
              <text x="145" y="34" fill="#fb7185" fontSize="12" fontWeight="bold">
                ⚠ SİNE-WAVE · VF / ASİSTOLİ!
              </text>
            )}
          </svg>

          <div className="text-[11px] font-mono text-slate-200 bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1.5">
            {band.ecgTitle}
          </div>
        </div>

        {/* Right: Myocardial Membrane Potential SVG */}
        <div
          className={`xl:col-span-5 rounded-xl border p-3 space-y-2 ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="font-bold text-slate-700 dark:text-slate-300">MEMBRAN POTANSİYELİ</span>
            <span className="text-teal-600 dark:text-teal-400 font-bold">
              E<sub>K</sub> = {nernstEk.toFixed(1)} mV
            </span>
          </div>

          <svg viewBox="0 0 300 190" className="w-full h-44 sm:h-48 rounded-lg" role="img" aria-label="Miyokard Membran Potansiyeli">
            {[-40, -60, -80, -100, -120].map((mv) => {
              const y = mvToY(mv);
              return (
                <g key={mv}>
                  <line
                    x1="44"
                    y1={y}
                    x2="288"
                    y2={y}
                    stroke={isDark ? '#1e293b' : '#cbd5e1'}
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                  />
                  <text x="6" y={y + 3} fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9" fontFamily="monospace">
                    {mv}
                  </text>
                </g>
              );
            })}

            {/* Threshold Potential Line (E_th) */}
            <line
              x1="44"
              y1={ethY}
              x2="288"
              y2={ethY}
              stroke={effectiveCalcium ? '#10b981' : '#f59e0b'}
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            <text
              x="50"
              y={ethY - 6}
              fill={effectiveCalcium ? '#10b981' : '#f59e0b'}
              fontSize="10"
              fontWeight="bold"
            >
              Eşik (E_th): {thresholdMv} mV {effectiveCalcium ? '↑ Ca²⁺' : ''}
            </text>

            {/* Resting Membrane Potential Line (RMP) */}
            <line
              x1="44"
              y1={rmpY}
              x2="288"
              y2={rmpY}
              stroke={band.traceColor}
              strokeWidth="3"
            />
            <text
              x="50"
              y={rmpY + 13}
              fill={band.traceColor}
              fontSize="10"
              fontWeight="bold"
            >
              İstirahat (RMP): {rmpMv.toFixed(0)} mV
            </text>

            {/* Safety Margin Vertical Span */}
            <line
              x1="242"
              y1={Math.min(ethY, rmpY)}
              x2="242"
              y2={Math.max(ethY, rmpY)}
              stroke={safetyMarginMv < 12 ? '#f43f5e' : '#14b8a6'}
              strokeWidth="4"
            />
            <rect
              x="182"
              y={(ethY + rmpY) / 2 - 11}
              width="104"
              height="22"
              rx="6"
              fill={isDark ? '#0f172a' : '#ffffff'}
              stroke={safetyMarginMv < 12 ? '#f43f5e' : '#14b8a6'}
              strokeWidth="1.2"
            />
            <text
              x="234"
              y={(ethY + rmpY) / 2 + 4}
              textAnchor="middle"
              fill={safetyMarginMv < 12 ? '#f43f5e' : '#0d9488'}
              fontSize="10"
              fontWeight="bold"
              fontFamily="monospace"
            >
              ΔV = {safetyMarginMv} mV
            </text>
          </svg>

          <div className="text-[11px] leading-snug text-slate-600 dark:text-slate-300">
            {effectiveCalcium ? (
              <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                IV Kalsiyum RMP’yi ve K⁺’yı değiştirmez; eşiği (−70 → −58 mV) yukarı çekerek ΔV güvenlik payını geri kazandırır!
              </span>
            ) : serumK >= 6.5 ? (
              <span className="text-rose-700 dark:text-rose-300 font-semibold">
                ΔV kritik daraldı ({safetyMarginMv} mV): Na⁺ kanalları inaktive oluyor → QRS genişlemesi! IV Ca²⁺ ile E_th’yi yukarı çek.
              </span>
            ) : serumK < 3.0 ? (
              <span className="text-amber-700 dark:text-amber-300 font-semibold">
                Hiperpolarizasyon (RMP {rmpMv.toFixed(0)} mV): İskelet kasında paralizi, miyokardda IKr bloğuyla faz 3 uzaması ve EAD/TdP!
              </span>
            ) : (
              <span>Optimal istirahat potansiyeli ve hızlı faz 0 Na⁺ kanal aktivasyonu.</span>
            )}
          </div>
        </div>
      </div>

      {/* Clinical Interpretation Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-slate-800/50 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          <div className="font-bold text-teal-600 dark:text-teal-400 mb-1 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            <span>Elektrofizyolojik Yorum</span>
          </div>
          <p className="leading-relaxed">{band.riskNote}</p>
        </div>
        <div
          className={`p-3 rounded-xl border ${
            isDark ? 'bg-amber-950/20 border-amber-800/50 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <div className="font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Anestezi &amp; YBÜ Aksiyonu</span>
          </div>
          <p className="leading-relaxed">{band.periopAction}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. FOUR COMPANION BEDSIDE POTASSIUM TOOLS
// ============================================================================
export const PotassiumCompanionBedsideTools: React.FC<SimulatorProps> = ({ isDark }) => {
  // Tool A: Emergency Hyperkalemia Dose & TR Dextrose Preparer
  const [hkWeight, setHkWeight] = useState<string>('70');
  const [hkGlucose, setHkGlucose] = useState<string>('115');
  const [hkLowEgfr, setHkLowEgfr] = useState<boolean>(true);
  const [hkEcgChange, setHkEcgChange] = useState<boolean>(true);
  const [hkAccess, setHkAccess] = useState<'peripheral' | 'central'>('peripheral');
  const [hkDexConc, setHkDexConc] = useState<10 | 20 | 30>(10);

  const parsedHkWeight = parseTrNumber(hkWeight);
  const parsedHkGlucose = parseTrNumber(hkGlucose);
  const validHkWeight = !isNaN(parsedHkWeight) && parsedHkWeight >= 20 && parsedHkWeight <= 250;
  const validHkGlucose = !isNaN(parsedHkGlucose) && parsedHkGlucose >= 30 && parsedHkGlucose <= 1200;

  const highHypoRisk = hkLowEgfr || (validHkWeight && parsedHkWeight < 60) || (validHkGlucose && parsedHkGlucose < 120);
  const insulinUnits = highHypoRisk ? 5 : 10;
  const skipDextrose = validHkGlucose && parsedHkGlucose >= 250;
  const recommend50gDex = validHkGlucose && parsedHkGlucose < 100;
  const targetDexGrams = skipDextrose ? 0 : recommend50gDex ? 50 : 25;
  const dexVolumeMl = targetDexGrams > 0 ? Math.round((targetDexGrams / hkDexConc) * 100) : 0;

  // Tool B: pH-Potassium Shift Estimator
  const [phK, setPhK] = useState<string>('3.4');
  const [phVal, setPhVal] = useState<string>('7.15');
  const [acidBaseMode, setAcidBaseMode] = useState<'mineral' | 'organic' | 'alkalosis'>('mineral');

  const numPhK = parseTrNumber(phK);
  const numPh = parseTrNumber(phVal);
  const validPhInputs = !isNaN(numPhK) && numPhK > 0 && numPhK < 12 && !isNaN(numPh) && numPh >= 6.6 && numPh <= 7.8;

  let estimatedK740 = NaN;
  let shiftDelta = 0;
  let phNote = '';
  if (validPhInputs) {
    const deltaPhUnits = (7.4 - numPh) / 0.1; // positive in acidemia, negative in alkalemia
    if (acidBaseMode === 'mineral') {
      shiftDelta = deltaPhUnits > 0 ? deltaPhUnits * 0.6 : deltaPhUnits * 0.4;
      estimatedK740 = numPhK - shiftDelta;
      phNote =
        'Mineral (hiperkloremik) asidozda her 0,1 pH düşüşü serum K⁺’yı ortalama ~0,6 mEq/L yükseltir. pH 7,40’a döndüğünde gerçek K⁺ düşer!';
    } else if (acidBaseMode === 'organic') {
      shiftDelta = deltaPhUnits > 0 ? deltaPhUnits * 0.15 : deltaPhUnits * 0.4;
      estimatedK740 = numPhK - shiftDelta;
      phNote =
        'Organik asidozda (laktik/DKA) doğrudan pH şifti küçüktür (~0,1–0,2/0,1 pH); ancak DKA’da insülin eksikliği ve hipertonisite nedeniyle insülin başlandığında K⁺ dramatik düşer!';
    } else {
      shiftDelta = deltaPhUnits < 0 ? deltaPhUnits * 0.4 : deltaPhUnits * 0.5;
      estimatedK740 = numPhK - shiftDelta;
      phNote =
        'Alkalozda (metabolik veya hiperventilasyon) her 0,1 pH artışı serum K⁺’yı ~0,4–0,6 mEq/L hücre içine iter; pH normale dönünce K⁺ yükselir.';
    }
  }

  // Tool C: Spot Urine K / Creatinine Ratio
  const [uK, setUK] = useState<string>('32');
  const [uCr, setUCr] = useState<string>('80');
  const [uCrUnit, setUCrUnit] = useState<'mgdl' | 'mmoll'>('mgdl');

  const numUK = parseTrNumber(uK);
  const numUCr = parseTrNumber(uCr);
  const validUrine = !isNaN(numUK) && numUK >= 0 && !isNaN(numUCr) && numUCr > 0;

  let kCrMeqPerG = NaN;
  let kCrMeqPerMmol = NaN;
  if (validUrine) {
    if (uCrUnit === 'mgdl') {
      kCrMeqPerG = numUK / (numUCr / 100); // mg/dL ÷ 100 = g/L
      kCrMeqPerMmol = kCrMeqPerG / 8.84;
    } else {
      kCrMeqPerMmol = numUK / numUCr;
      kCrMeqPerG = kCrMeqPerMmol * 8.84;
    }
  }
  const isRenalLoss = validUrine && kCrMeqPerG >= 13;

  // Tool D: Massive Transfusion PRBC K+ Load Estimator
  const [rbcAgeKey, setRbcAgeKey] = useState<'fresh' | 'd14' | 'd21' | 'd35' | 'irradiated'>('d21');
  const [rbcUnits, setRbcUnits] = useState<number>(4);

  const rbcProfiles: Record<typeof rbcAgeKey, { label: string; superK: number; meqPerUnit: number; risk: 'safe' | 'warn' | 'danger'; note: string }> = {
    fresh: {
      label: '< 7 Gün (Taze / Yıkanmış)',
      superK: 6,
      meqPerUnit: 0.6,
      risk: 'safe',
      note: 'Pediatrik/infant ve hızlı santral masif transfüzyon için idealdir.'
    },
    d14: {
      label: '~14 Günlük ES',
      superK: 18,
      meqPerUnit: 1.8,
      risk: 'warn',
      note: 'Erişkinde yavaş infüzyonda genelde tolere edilir; infantta risklidir.'
    },
    d21: {
      label: '~21 Günlük ES',
      superK: 28,
      meqPerUnit: 2.8,
      risk: 'warn',
      note: 'Hızlı santral transfüzyonda + hipokalsemide akut hiperkalemi riski artar.'
    },
    d35: {
      label: '~35 Günlük (Eski ES)',
      superK: 42,
      meqPerUnit: 4.2,
      risk: 'danger',
      note: 'Süpernatant K⁺ çok yüksektir; hızlı santral bolus kardiyopleji benzeri arrest yapabilir!'
    },
    irradiated: {
      label: 'Işınlanmış ES (> 24 sa)',
      superK: 55,
      meqPerUnit: 5.5,
      risk: 'danger',
      note: 'Gama ışınlama K⁺ sızıntısını katlar! Işınlanmış ES mümkünse hemen verilmeli veya yıkanmalıdır.'
    }
  };
  const rbcInfo = rbcProfiles[rbcAgeKey];
  const totalExtracellularK = (rbcInfo.meqPerUnit * rbcUnits).toFixed(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Zap className="w-4 h-4 text-teal-500" />
        <h3 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          4 Yatakbaşı Potasyum Klinik Aracı (Hiperkalemi · pH Şift · İdrar K/Cr · Banka Kanı &amp; TR Oral)
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* TOOL A: Emergency Hyperkalemia Dose & TR Dextrose Preparer */}
        <div
          className={`rounded-2xl border p-4 space-y-3.5 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400">
                <Syringe className="w-4 h-4" />
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  1. Acil Hiperkalemi Doz &amp; TR Dekstroz Hazırlayıcı
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  KDIGO / ERC · KBY’de 5 Ü insülin hipoglisemi koruması + TR %10/%20/%30 dekstroz
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Ağırlık (kg)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={hkWeight}
                onChange={(e) => setHkWeight(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Bazal KŞ (mg/dL)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={hkGlucose}
                onChange={(e) => setHkGlucose(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setHkEcgChange((v) => !v)}
              className={`p-2 rounded-lg border font-bold cursor-pointer text-left ${
                hkEcgChange
                  ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                  : isDark
                    ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {hkEcgChange ? '🔴 EKG Değişikliği / K≥6,5: VAR' : '⚪ EKG Değişikliği: YOK'}
            </button>
            <button
              type="button"
              onClick={() => setHkLowEgfr((v) => !v)}
              className={`p-2 rounded-lg border font-bold cursor-pointer text-left ${
                hkLowEgfr
                  ? 'bg-amber-500/15 border-amber-500 text-amber-800 dark:text-amber-300'
                  : isDark
                    ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {hkLowEgfr ? '🫘 eGFR < 30 / ABH: EVET' : '🫘 Renal Fonksiyon: Normal'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            <div className="flex gap-1">
              {(['peripheral', 'central'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setHkAccess(r)}
                  className={`flex-1 py-1.5 px-2 rounded-lg border font-bold cursor-pointer ${
                    hkAccess === r
                      ? isDark
                        ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                        : 'bg-teal-50 border-teal-500 text-teal-900'
                      : isDark
                        ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {r === 'peripheral' ? 'Periferik Ven' : 'SVK / Arrest'}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {([10, 20, 30] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setHkDexConc(d)}
                  className={`flex-1 py-1.5 px-1.5 rounded-lg border font-mono font-bold cursor-pointer ${
                    hkDexConc === d
                      ? isDark
                        ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300'
                        : 'bg-indigo-50 border-indigo-500 text-indigo-900'
                      : isDark
                        ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  %{d} Dex
                </button>
              ))}
            </div>
          </div>

          {!validHkWeight || !validHkGlucose ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              Geçerli ağırlık (20–250 kg) ve kan şekeri (30–1200 mg/dL) giriniz.
            </div>
          ) : (
            <div className="space-y-2 text-xs">
              <div
                className={`p-2.5 rounded-xl border ${
                  hkEcgChange
                    ? isDark
                      ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                    : isDark
                      ? 'bg-slate-800/50 border-slate-700 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="font-bold">1) Membran Stabilizasyonu (1–3 dk · ΔK = 0):</div>
                {hkEcgChange ? (
                  <div className="mt-0.5">
                    {hkAccess === 'peripheral'
                      ? '%10 Kalsiyum Glukonat 10–30 mL (1–3 g) IV 2–5 dk yavaş (periferik güvenli).'
                      : '%10 Kalsiyum Klorür (CaCl₂) 10 mL (1 g — 3× güçlü!) SVK’dan 2–5 dk yavaş.'}
                  </div>
                ) : (
                  <div className="mt-0.5">EKG normalse ve K⁺ &lt; 6,5 ise rutin kalsiyum gerekmez; yakın EKG takibi yap.</div>
                )}
              </div>

              <div
                className={`p-2.5 rounded-xl border ${
                  isDark ? 'bg-indigo-950/25 border-indigo-800/60 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-950'
                }`}
              >
                <div className="font-bold">2) İntraselüler Şift (15–30 dk · ΔK −0,8 ila −1,5):</div>
                <ul className="mt-1 space-y-1 text-[11px] leading-snug">
                  <li>
                    • <strong>Regüler İnsülin:</strong> <strong>{insulinUnits} Ü IV</strong>{' '}
                    {highHypoRisk ? '(KBY / düşük kilo / KŞ < 120 → 5 Ü hipoglisemi koruyucu!)' : '(standart erişkin dozu)'}
                  </li>
                  <li>
                    • <strong>TR Dekstroz:</strong>{' '}
                    {skipDextrose ? (
                      <strong>Bazal KŞ ≥ 250 mg/dL → Ek dekstroz gerekmez!</strong>
                    ) : (
                      <>
                        <strong>{targetDexGrams} g Glukoz = %{hkDexConc} Dekstroz {dexVolumeMl} mL IV</strong>
                        {hkDexConc >= 20 && hkAccess === 'peripheral' ? ' (⚠ %20–30 için geniş/santral ven gerekir!)' : ''}
                      </>
                    )}
                  </li>
                  <li>• <strong>Salbutamol Nebül:</strong> <strong>10–20 mg</strong> (4–8 × 2,5 mg flakon, 10–15 dk’da — insülinle additif).</li>
                  <li className="text-amber-700 dark:text-amber-300 font-semibold">
                    • ⏱ İnsülin sonrası 1., 2., 3., 4. ve 6. saatlerde KŞ kontrolü ZORUNLUDUR!
                  </li>
                </ul>
              </div>

              <div
                className={`p-2.5 rounded-xl border text-[11px] ${
                  isDark ? 'bg-slate-800/60 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>3) Eliminasyon:</strong>{' '}
                {hkLowEgfr
                  ? 'eGFR < 30 / ABH’de acil Hemodiyaliz (HD) için nefrolojiyle hemen iletişime geç; idrar çıkışı varsa yüksek doz IV Furosemid (80–160 mg) dene.'
                  : 'İdrar çıkışı varsa IV Furosemid 40–80 mg (+ hipovolemikse %0,9 SF); postop/ileus yoksa GİS bağlayıcı değerlendir.'}
              </div>
            </div>
          )}
        </div>

        {/* TOOL B: pH-Potassium Shift Estimator */}
        <div
          className={`rounded-2xl border p-4 space-y-3.5 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-start gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <span className="p-1.5 rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-400">
              <FlaskConical className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                2. pH – Potasyum Düzeltme &amp; Asit-Baz Şift Tahmincisi
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Mineral asidoz (~0,6) vs Organik asidoz (DKA/Laktat) vs Alkaloz ayrımıyla pH 7,40 tahmini K⁺
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Ölçülen K⁺ (mEq/L)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={phK}
                onChange={(e) => setPhK(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Arteriyel pH (6,60–7,80)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={phVal}
                onChange={(e) => setPhVal(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
            {[
              { id: 'mineral' as const, label: 'Mineral Asidoz' },
              { id: 'organic' as const, label: 'Organik (DKA/Laktat)' },
              { id: 'alkalosis' as const, label: 'Alkaloz' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setAcidBaseMode(m.id)}
                className={`py-1.5 px-2 rounded-lg border font-bold cursor-pointer text-center ${
                  acidBaseMode === m.id
                    ? isDark
                      ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                      : 'bg-teal-50 border-teal-500 text-teal-900'
                    : isDark
                      ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {!validPhInputs ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              Geçerli serum K⁺ ve pH (6,60–7,80) değeri giriniz.
            </div>
          ) : (
            <div className="space-y-2.5">
              <div
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  estimatedK740 < 3.0
                    ? isDark
                      ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                    : estimatedK740 > 5.5
                      ? isDark
                        ? 'bg-amber-950/30 border-amber-800 text-amber-200'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                      : isDark
                        ? 'bg-emerald-950/25 border-emerald-800 text-emerald-200'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                }`}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase opacity-80">pH 7,40’taki Tahmini Gerçek K⁺</div>
                  <div className="text-[11px] mt-0.5">
                    Tahmini pH Şifti: <strong className="font-mono">{shiftDelta >= 0 ? `+${shiftDelta.toFixed(2)}` : shiftDelta.toFixed(2)} mEq/L</strong>
                  </div>
                </div>
                <div className="text-2xl font-black font-mono">
                  {Math.max(1.0, estimatedK740).toFixed(1)}
                  <span className="text-xs font-normal ml-1">mEq/L</span>
                </div>
              </div>

              <div className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <p>{phNote}</p>
                {estimatedK740 < 3.0 && (
                  <p className="mt-1.5 font-bold text-rose-600 dark:text-rose-400">
                    ⚠ GİZLİ AĞIR HİPOKALEMİ UYARISI: Asidemi düzeltildiğinde veya insülin verildiğinde serum K⁺ &lt; 3,0 mEq/L altına düşecektir — erken KCl replasmanı planla!
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* TOOL C: Spot Urine K+ / Creatinine Ratio */}
        <div
          className={`rounded-2xl border p-4 space-y-3.5 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-start gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <span className="p-1.5 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <Droplet className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                3. Spot İdrar K⁺ / Kreatinin Oranı (Renal vs Ekstrarenal)
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Hipokalemi etiyolojisinde modern standart (geçerliliğini yitiren TTKG yerine)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                Spot İdrar K⁺ (mEq/L)
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={uK}
                onChange={(e) => setUK(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Spot İdrar Kreatinin
                </label>
                <div className="inline-flex rounded border border-slate-300 dark:border-slate-700 overflow-hidden text-[10px]">
                  <button
                    type="button"
                    onClick={() => setUCrUnit('mgdl')}
                    className={`px-1.5 py-0.5 font-bold cursor-pointer ${
                      uCrUnit === 'mgdl' ? 'bg-sky-600 text-white' : 'text-slate-500'
                    }`}
                  >
                    mg/dL
                  </button>
                  <button
                    type="button"
                    onClick={() => setUCrUnit('mmoll')}
                    className={`px-1.5 py-0.5 font-bold cursor-pointer ${
                      uCrUnit === 'mmoll' ? 'bg-sky-600 text-white' : 'text-slate-500'
                    }`}
                  >
                    mmol/L
                  </button>
                </div>
              </div>
              <input
                type="text"
                inputMode="decimal"
                value={uCr}
                onChange={(e) => setUCr(e.target.value)}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono text-xs font-bold ${
                  isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>
          </div>

          {!validUrine ? (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              Geçerli spot idrar K⁺ ve kreatinin (&gt; 0) değerleri giriniz.
            </div>
          ) : (
            <div className="space-y-2">
              <div
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  isRenalLoss
                    ? isDark
                      ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                    : isDark
                      ? 'bg-emerald-950/25 border-emerald-800 text-emerald-200'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">
                    {isRenalLoss ? '🔴 UYGUNSUZ RENAL K⁺ KAYBI (≥ 13 mEq/g)' : '🟢 EKSTRARENAL KAYIP / ŞİFT (< 13 mEq/g)'}
                  </div>
                  <div className="text-[11px] font-mono mt-0.5 opacity-90">
                    {kCrMeqPerG.toFixed(1)} mEq/g Cr ({kCrMeqPerMmol.toFixed(2)} mEq/mmol Cr)
                  </div>
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {isRenalLoss
                  ? 'Böbrek hipokalemiye rağmen K⁺ atmaya devam ediyor: Loop/tiyazid diüretik, hipomagnezemi (ROMK), RTA Tip 1–2, kusma/NG (bikarbonatüri), Bartter/Gitelman veya hiperaldosteronizm/Cushing araştır!'
                  : 'Böbrek K⁺’yı uygun şekilde koruyor: GİS kaybı (diyare, laksatif), düşük alım veya transselüler şift (insülin, β₂-agonist, alkaloz, periyodik paralizi) düşün.'}
              </p>
            </div>
          )}
        </div>

        {/* TOOL D: Massive Transfusion PRBC K+ Load & TR Oral K+ Reference */}
        <div
          className={`rounded-2xl border p-4 space-y-3.5 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-start gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <span className="p-1.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Activity className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                4. Masif Transfüzyon ES K⁺ Yükü &amp; TR Oral Potasyum Referansı
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Banka kanı saklama/ışınlama süpernatant K⁺ riski + TR oral replasman seçenekleri
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(rbcProfiles) as Array<keyof typeof rbcProfiles>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setRbcAgeKey(key)}
                className={`px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                  rbcAgeKey === key
                    ? isDark
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-amber-50 border-amber-500 text-amber-900'
                    : isDark
                      ? 'bg-slate-800/60 border-slate-700 text-slate-400'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {rbcProfiles[key].label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">Hızlı ES Ünite Sayısı:</span>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={rbcUnits}
                onChange={(e) => setRbcUnits(parseInt(e.target.value, 10))}
                className="w-28 accent-amber-500 cursor-pointer"
              />
              <span className="font-mono font-black text-amber-600 dark:text-amber-400 w-14 text-right">
                {rbcUnits} Ünite
              </span>
            </div>
          </div>

          <div
            className={`p-3 rounded-xl border text-xs space-y-1 ${
              rbcInfo.risk === 'danger'
                ? isDark
                  ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
                : rbcInfo.risk === 'warn'
                  ? isDark
                    ? 'bg-amber-950/25 border-amber-800 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                  : isDark
                    ? 'bg-emerald-950/25 border-emerald-800 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-center justify-between font-mono font-bold">
              <span>Süpernatant K⁺: ~{rbcInfo.superK} mEq/L</span>
              <span>Ekstraselüler Yük: ~{totalExtracellularK} mEq</span>
            </div>
            <p className="text-[11px] leading-snug opacity-90">{rbcInfo.note}</p>
          </div>

          <div
            className={`p-2.5 rounded-xl border text-[11px] leading-relaxed ${
              isDark ? 'bg-teal-950/20 border-teal-900/60 text-teal-200' : 'bg-teal-50 border-teal-200 text-teal-950'
            }`}
          >
            <div className="font-bold flex items-center gap-1.5 mb-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
              <span>TR Oral / Enteral Hipokalemi Replasmanı (En Güvenli Yol):</span>
            </div>
            <div>
              • <strong>Kalinor® Efervesan Tablet:</strong> 1 tablet = <strong>40 mEq K⁺</strong> (potasyum sitrat/bikarbonat; asidozlu hipokalemide ekstra avantajlı, günde 1–2 tb suyla).
              <br />• <strong>Enteral KCl (NG/PEG):</strong> %7,5 KCl ampul (10 mL = 10 mEq) bol su/beslenme ile seyreltilerek verilebilir (mukozal irritasyonu önlemek için seyrelt!).
            </div>
          </div>
        </div>
      </div>

      {/* Bottom concise clinical caveat */}
      <div
        className={`p-3 rounded-xl border text-[11px] flex items-start gap-2 ${
          isDark ? 'bg-slate-900/70 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
        }`}
      >
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <span>
          <strong>Klinik Güvenlik Notu:</strong> Tüm hesaplayıcılar yatakbaşı karar desteğidir. Hiperkalemide her 1–2 saatte bir K⁺ ve 1–6 saat boyunca saatlik KŞ; hipokalemide her 20–40 mEq replasman sonrası kontrol K⁺ ve Mg²⁺ takibi esastır.
        </span>
      </div>
    </div>
  );
};
