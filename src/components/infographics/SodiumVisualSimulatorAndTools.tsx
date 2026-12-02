import React, { useState } from 'react';
import {
  Brain,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Droplet,
  FlaskConical,
  Info,
  RotateCcw
} from 'lucide-react';

interface SimulatorProps {
  isDark: boolean;
}

type DurationMode = 'acute' | 'chronic';

interface PresetConfig {
  id: string;
  label: string;
  na: number;
  duration: DurationMode;
  rate24h: number;
  highOds: boolean;
}

const BRAIN_SIM_PRESETS: PresetConfig[] = [
  {
    id: 'turp-acute',
    label: 'Akut TURP (Na 114)',
    na: 114,
    duration: 'acute',
    rate24h: 6,
    highOds: false
  },
  {
    id: 'chronic-safe',
    label: 'Kronik Güvenli (Na 118, +6/gün)',
    na: 118,
    duration: 'chronic',
    rate24h: 6,
    highOds: false
  },
  {
    id: 'ods-overcorrection',
    label: 'ODS Tuzağı (Na 104, +13/gün)',
    na: 104,
    duration: 'chronic',
    rate24h: 13,
    highOds: true
  },
  {
    id: 'hyper-acute',
    label: 'Akut DI (Na 158)',
    na: 158,
    duration: 'acute',
    rate24h: 10,
    highOds: false
  },
  {
    id: 'hyper-edema',
    label: 'Kronik Hızlı Düşüş (Na 164, −16/gün)',
    na: 164,
    duration: 'chronic',
    rate24h: 16,
    highOds: false
  }
];

export const BrainOsmoticSimulator: React.FC<SimulatorProps> = ({ isDark }) => {
  const [serumNa, setSerumNa] = useState<number>(118);
  const [duration, setDuration] = useState<DurationMode>('chronic');
  const [plannedRate24h, setPlannedRate24h] = useState<number>(6);
  const [highOdsRisk, setHighOdsRisk] = useState<boolean>(false);

  const isHypo = serumNa < 135;
  const isHyper = serumNa > 145;
  const isNormal = !isHypo && !isHyper;

  const autoHighOds = isHypo && serumNa <= 105;
  const effectiveHighOds = highOdsRisk || autoHighOds;
  const odsSafeLimit = effectiveHighOds ? 6 : 8;
  const odsHardLimit = effectiveHighOds ? 8 : 10;

  // Derived risk states
  const isOdsDanger = isHypo && duration === 'chronic' && plannedRate24h > odsHardLimit;
  const isOdsCaution =
    isHypo && duration === 'chronic' && plannedRate24h > odsSafeLimit && plannedRate24h <= odsHardLimit;
  const isAcuteSwellingDanger = isHypo && duration === 'acute' && serumNa <= 125;
  const isHyperEdemaDanger = isHyper && duration === 'chronic' && plannedRate24h > 12;
  const isHyperEdemaCaution = isHyper && duration === 'chronic' && plannedRate24h > 10 && plannedRate24h <= 12;
  const isHyperBleedRisk = isHyper && serumNa >= 158;

  // Compute brain parenchymal & astrocyte scale factor for visual fidelity
  let cellScale = 1.0;
  let waterFlowDirection: 'in' | 'out' | 'balanced' = 'balanced';
  let osmolyteCount = 8; // baseline intracellular organic osmolytes

  if (isHypo) {
    const severity = Math.min(1, (135 - serumNa) / 30);
    if (duration === 'acute') {
      cellScale = 1 + severity * 0.22; // marked swelling
      waterFlowDirection = 'in';
      osmolyteCount = 8; // not yet extruded
    } else {
      // Chronic: adapted via extrusion of idiogenic osmolytes
      osmolyteCount = Math.max(2, Math.round(8 - severity * 6));
      if (isOdsDanger) {
        // Rapid overcorrection shrinks osmolyte-depleted astrocyte/oligodendrocyte
        cellScale = 0.84;
        waterFlowDirection = 'out';
      } else {
        cellScale = 1 + severity * 0.05; // nearly normalized volume
        waterFlowDirection = 'balanced';
      }
    }
  } else if (isHyper) {
    const severity = Math.min(1, (serumNa - 145) / 30);
    if (duration === 'acute') {
      cellScale = 1 - severity * 0.18; // marked shrinkage
      waterFlowDirection = 'out';
      osmolyteCount = 8;
    } else {
      // Chronic: accumulated idiogenic osmolytes
      osmolyteCount = Math.min(16, Math.round(8 + severity * 8));
      if (isHyperEdemaDanger) {
        // Rapid free water influx into osmolyte-loaded brain -> cerebral edema!
        cellScale = 1.2;
        waterFlowDirection = 'in';
      } else {
        cellScale = 1 - severity * 0.04; // nearly normalized volume
        waterFlowDirection = 'balanced';
      }
    }
  }

  // Status banner logic (never color-only: icon + label + detailed guidance)
  let statusTone: 'danger' | 'caution' | 'safe' = 'safe';
  let statusTitle = 'Fizyolojik Ozmotik Denge (135–145 mEq/L)';
  let statusDetail =
    'Ekstraselüler tonisite ve beyin hücre hacmi dengededir. Perioperatif dönemde izotonik dengeli kristaloidlerle devam edilir.';

  if (isOdsDanger) {
    statusTone = 'danger';
    statusTitle = `KRİTİK ODS RİSKİ (+${plannedRate24h} mEq/L/24 sa > Tavan ${odsHardLimit})`;
    statusDetail =
      'Ozmolitlerini kaybetmiş kronik hiponatremik beyin hücreleri hızlı Na⁺ yükselişiyle büzüşür ve pontin/ekstrapontin miyelin parçalanır. Derhal Na⁺ sıvılarını durdurun, dDAVP 1–2 mcg IV + D5W 3–5 mL/kg/sa ile geri indirin!';
  } else if (isHyperEdemaDanger) {
    statusTone = 'danger';
    statusTitle = `KRİTİK SEREBRAL ÖDEM RİSKİ (−${plannedRate24h} mEq/L/24 sa > 12)`;
    statusDetail =
      'Kronik hipernatremide biriken idiogenik ozmolitler hızla yıkılamaz; hızlı hipotonik düşüş suyu beyin hücrelerine çekerek akut beyin ödemi ve herniasyona yol açar. Hızı ≤10 mEq/L/24 sa altına çekin!';
  } else if (isAcuteSwellingDanger) {
    statusTone = 'danger';
    statusTitle = `AKUT SEREBRAL ÖDEM & HERNİASYON TEHLİKESİ (Na⁺ ${serumNa}, <48 sa)`;
    statusDetail =
      'Beyin henüz ozmolit atamadığı için su hızla astrositlere girer. Şiddetli semptom (nöbet, koma, kusma) varsa beklemeden 100–150 mL %3 NaCl IV bolus (10–20 dk) ile +4–6 mEq/L hızlı yükseltme yapın.';
  } else if (isHyperBleedRisk && duration === 'acute') {
    statusTone = 'danger';
    statusTitle = `AKUT BEYİN BÜZÜŞMESİ & KÖPRÜ VENİ KANAMA RİSKİ (Na⁺ ${serumNa})`;
    statusDetail =
      'Hızlı intraselüler su kaybıyla parankim kalvaryumdan uzaklaşır ve dural köprü venleri gerilir (subdural/SAK riski). Akut (<24–48 sa) olduğundan ilk saatlerde 1–2 mEq/L/sa düşüş güvenlidir.';
  } else if (isOdsCaution) {
    statusTone = 'caution';
    statusTitle = `ÜST SINIRA YAKIN ODS DİKKAT (+${plannedRate24h} mEq/L/24 sa)`;
    statusDetail = effectiveHighOds
      ? 'Yüksek ODS riski (Na ≤105 / alkolizm / malnütrisyon / siroz / hipokalemi) nedeniyle hedef ≤4–6 mEq/L/24 sa tutulmalı, proaktif dDAVP clamp düşünülmelidir.'
      : '24 saatlik yükseliş 6–8 mEq/L sınırının üzerindedir; 2 saatte bir Na⁺ ve saatlik idrar çıkışı izlenerek hız düşürülmelidir.';
  } else if (isHyperEdemaCaution) {
    statusTone = 'caution';
    statusTitle = `SINIRDA HİPERNATREMİ DÜŞÜŞ HIZI (−${plannedRate24h} mEq/L/24 sa)`;
    statusDetail =
      'Güvenli tavan 10–12 mEq/L/24 sa (~0,5 mEq/L/sa) düzeyindedir. Kronik olguda su açığını en az 48–72 saate yayarak düşüşü ≤10 mEq/L/gün altında tutun.';
  } else if (isHypo) {
    statusTone = 'safe';
    statusTitle = `GÜVENLİ HİPONATREMİ DÜZELTME BANDI (+${plannedRate24h} mEq/L/24 sa)`;
    statusDetail =
      duration === 'chronic'
        ? `Kronik adaptasyon korunuyor (Hedef ≤${odsSafeLimit} mEq/L/24 sa). 2–4 saatte bir Na⁺ ve saatlik idrar çıkışı (>100 mL/sa akuarez alarmı) takip edilmelidir.`
        : 'Hafif akut hiponatremi; etyolojiyi ve perioperatif hipotonik sıvıları düzeltip 2–4 saatte bir Na⁺ kontrol edin.';
  } else if (isHyper) {
    statusTone = 'safe';
    statusTitle = `GÜVENLİ HİPERNATREMİ DÜŞÜŞ BANDI (−${plannedRate24h} mEq/L/24 sa)`;
    statusDetail =
      duration === 'chronic'
        ? 'İdiogenik ozmolitlerin güvenli temizlenmesine izin veren yavaş hız (≤10 mEq/L/24 sa). Şok yoksa D5W / NG su + devam eden kayıplar eklenerek 48–72 saatte düzeltin.'
        : 'Akut hipernatremide kontrollü serbest su replasmanı güvenli aralıktadır.';
  }

  const applyPreset = (p: PresetConfig) => {
    setSerumNa(p.na);
    setDuration(p.duration);
    setPlannedRate24h(p.rate24h);
    setHighOdsRisk(p.highOds);
  };

  // Precomputed osmolyte coordinates inside zoomed astrocyte circle (cx=295, cy=118, r~44*scale)
  const osmolyteOffsets = [
    [-22, -16], [18, -18], [-14, 16], [20, 14],
    [0, -24], [-26, 2], [26, 0], [0, 22],
    [-10, -6], [10, 6], [-18, 22], [16, -24],
    [-24, -10], [24, 10], [-6, 18], [8, -14]
  ];

  const brainRadiusX = 72 * cellScale;
  const brainRadiusY = 58 * cellScale;
  const cellRadius = 42 * cellScale;
  const isBridgingVeinStretched = cellScale < 0.92;
  const isHerniationPressure = cellScale > 1.12;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      {/* Header + Quick Clinical Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-2.5">
          <div
            className={`p-2 rounded-lg shrink-0 ${
              isDark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-50 text-teal-700'
            }`}
          >
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`text-sm sm:text-base font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Canlı Beyin Hücresi, İdiogenik Osmolit &amp; ODS / Ödem Simülatörü
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Serum Na⁺, süre (&lt;48 sa / ≥48 sa) ve 24 saatlik düzeltme hızının astrosit hacmi, köprü venleri ve miyelin kılıfına etkisini canlı görün
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSerumNa(118);
            setDuration('chronic');
            setPlannedRate24h(6);
            setHighOdsRisk(false);
          }}
          className={`self-start lg:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Sıfırla
        </button>
      </div>

      {/* Quick Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı Senaryolar:</span>
        {BRAIN_SIM_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              isDark
                ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-teal-500/60 hover:text-white'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-500 hover:bg-teal-50/50'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Two-Zone Educational Sandbox: Left Visual SVG Stage + Right Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT STAGE (7 cols): Live Dual-Panel SVG */}
        <div
          className={`lg:col-span-7 rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
            isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            <span>
              Na⁺: <strong className={isDark ? 'text-white' : 'text-slate-900'}>{serumNa} mEq/L</strong>
            </span>
            <span>
              Süre: <strong className={isDark ? 'text-white' : 'text-slate-900'}>{duration === 'acute' ? 'Akut (<48 sa)' : 'Kronik (≥48 sa)'}</strong>
            </span>
            <span>
              Plan: <strong className={isDark ? 'text-white' : 'text-slate-900'}>{isHyper ? '−' : isHypo ? '+' : '±'}{plannedRate24h} mEq/L/24 sa</strong>
            </span>
          </div>

          <svg
            viewBox="0 0 420 228"
            className="w-full h-auto max-h-[250px]"
            role="img"
            aria-label="Kafatası içi beyin hacmi, astrosit ozmolit yoğunluğu ve miyelin bütünlüğü canlı diyagramı"
          >
            {/* Panel 1: Cranial Vault & Bridging Veins */}
            <rect
              x="6"
              y="8"
              width="196"
              height="164"
              rx="10"
              fill={isDark ? '#0f172a' : '#ffffff'}
              stroke={isDark ? '#1e293b' : '#e2e8f0'}
            />
            <text
              x="16"
              y="25"
              fontSize="9.5"
              fontWeight="700"
              fill={isDark ? '#94a3b8' : '#475569'}
            >
              1. Kraniyal Hacim &amp; Köprü Venleri
            </text>

            {/* Fixed Skull / Dura outline */}
            <ellipse
              cx="104"
              cy="102"
              rx="82"
              ry="64"
              fill={isDark ? '#1e293b' : '#f1f5f9'}
              stroke={isHerniationPressure ? '#e11d48' : isDark ? '#475569' : '#94a3b8'}
              strokeWidth={isHerniationPressure ? '2.5' : '2'}
            />

            {/* Dural Bridging Veins (stretch & turn red in severe hypernatremia shrinkage) */}
            <line
              x1="58"
              y1="47"
              x2={104 - brainRadiusX * 0.52}
              y2={102 - brainRadiusY * 0.72}
              stroke={isBridgingVeinStretched ? '#e11d48' : '#0284c7'}
              strokeWidth={isBridgingVeinStretched ? '2.5' : '1.6'}
              strokeDasharray={isBridgingVeinStretched ? '3 2' : 'none'}
            />
            <line
              x1="150"
              y1="47"
              x2={104 + brainRadiusX * 0.52}
              y2={102 - brainRadiusY * 0.72}
              stroke={isBridgingVeinStretched ? '#e11d48' : '#0284c7'}
              strokeWidth={isBridgingVeinStretched ? '2.5' : '1.6'}
              strokeDasharray={isBridgingVeinStretched ? '3 2' : 'none'}
            />

            {/* Brain Parenchyma */}
            <ellipse
              cx="104"
              cy="102"
              rx={Math.min(80, brainRadiusX)}
              ry={Math.min(62, brainRadiusY)}
              fill={
                isHerniationPressure
                  ? isDark
                    ? 'rgba(225, 29, 72, 0.25)'
                    : 'rgba(254, 205, 211, 0.85)'
                  : isBridgingVeinStretched
                    ? isDark
                      ? 'rgba(245, 158, 11, 0.22)'
                      : 'rgba(254, 243, 199, 0.9)'
                    : isDark
                      ? 'rgba(20, 184, 166, 0.2)'
                      : 'rgba(204, 251, 241, 0.85)'
              }
              stroke={
                isHerniationPressure
                  ? '#e11d48'
                  : isBridgingVeinStretched
                    ? '#d97706'
                    : '#0d9488'
              }
              strokeWidth="2"
              style={{ transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {/* Midline falx / gyri hint */}
            <line
              x1="104"
              y1={102 - Math.min(54, brainRadiusY * 0.85)}
              x2="104"
              y2={102 + Math.min(48, brainRadiusY * 0.75)}
              stroke={isDark ? '#64748b' : '#94a3b8'}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Herniation downward arrows if critically swollen */}
            {isHerniationPressure && (
              <g fill="#e11d48">
                <text x="104" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700">
                  ↑ KİBAS / ÖDEM
                </text>
                <text x="104" y="156" textAnchor="middle" fontSize="9" fontWeight="700">
                  ▼ Herniasyon Riski
                </text>
              </g>
            )}
            {isBridgingVeinStretched && (
              <text x="104" y="105" textAnchor="middle" fontSize="9" fontWeight="700" fill="#d97706">
                Büzüşme · Ven Gerilmesi
              </text>
            )}
            {!isHerniationPressure && !isBridgingVeinStretched && (
              <text
                x="104"
                y="105"
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill={isDark ? '#cbd5e1' : '#334155'}
              >
                {duration === 'chronic' && !isNormal ? 'Hacim Kompanse' : 'Normal Parankim'}
              </text>
            )}

            {/* Panel 2: Astrocyte & Idiogenic Osmolytes */}
            <rect
              x="212"
              y="8"
              width="202"
              height="164"
              rx="10"
              fill={isDark ? '#0f172a' : '#ffffff'}
              stroke={isDark ? '#1e293b' : '#e2e8f0'}
            />
            <text
              x="222"
              y="25"
              fontSize="9.5"
              fontWeight="700"
              fill={isDark ? '#94a3b8' : '#475569'}
            >
              2. Astrosit &amp; İdiogenik Osmolitler
            </text>

            {/* Astrocyte Cell Membrane */}
            <circle
              cx="313"
              cy="102"
              r={Math.min(54, Math.max(28, cellRadius))}
              fill={
                isOdsDanger
                  ? isDark
                    ? 'rgba(225, 29, 72, 0.22)'
                    : 'rgba(255, 228, 230, 0.9)'
                  : isDark
                    ? 'rgba(14, 165, 233, 0.16)'
                    : 'rgba(224, 242, 254, 0.8)'
              }
              stroke={isOdsDanger ? '#e11d48' : '#0284c7'}
              strokeWidth="2"
              strokeDasharray={isOdsDanger ? '5 3' : 'none'}
              style={{ transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {/* Idiogenic Osmolyte Molecules inside cell */}
            {osmolyteOffsets.slice(0, osmolyteCount).map(([dx, dy], idx) => (
              <circle
                key={idx}
                cx={313 + dx * Math.min(1.05, cellScale)}
                cy={102 + dy * Math.min(1.05, cellScale)}
                r="3.2"
                fill="#0d9488"
                opacity="0.88"
              />
            ))}

            {/* Water direction indicators (H2O arrows) */}
            {waterFlowDirection === 'in' && (
              <g fill="#0284c7" fontSize="9" fontWeight="700">
                <text x="224" y="105">H₂O →</text>
                <text x="372" y="105">← H₂O</text>
              </g>
            )}
            {waterFlowDirection === 'out' && (
              <g fill="#d97706" fontSize="9" fontWeight="700">
                <text x="220" y="105">← H₂O</text>
                <text x="372" y="105">H₂O →</text>
              </g>
            )}
            {waterFlowDirection === 'balanced' && (
              <text
                x="313"
                y="162"
                textAnchor="middle"
                fontSize="8.5"
                fill={isDark ? '#94a3b8' : '#64748b'}
              >
                Osmolit yükü: {osmolyteCount} birim (Glutamat / İnozitol / Taurin)
              </text>
            )}
            {waterFlowDirection !== 'balanced' && (
              <text
                x="313"
                y="162"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="600"
                fill={waterFlowDirection === 'in' ? '#0284c7' : '#d97706'}
              >
                {waterFlowDirection === 'in'
                  ? 'Hücre içine ozmotik su akışı (Şişme)'
                  : 'Hücre dışına su çıkışı (Dehidratasyon)'}
              </text>
            )}

            {/* Panel 3 (Bottom Strip): Pontine Myelin Integrity Bar */}
            <rect
              x="6"
              y="180"
              width="408"
              height="42"
              rx="8"
              fill={
                isOdsDanger
                  ? isDark
                    ? 'rgba(136, 19, 55, 0.35)'
                    : '#fff1f2'
                  : isDark
                    ? '#0f172a'
                    : '#ffffff'
              }
              stroke={isOdsDanger ? '#e11d48' : isDark ? '#1e293b' : '#e2e8f0'}
            />
            <text
              x="16"
              y="197"
              fontSize="9"
              fontWeight="700"
              fill={isOdsDanger ? '#e11d48' : isDark ? '#94a3b8' : '#475569'}
            >
              3. Pontin &amp; Ekstrapontin Miyelin Kılıf Bütünlüğü:
            </text>
            {/* Axon line */}
            <line
              x1="16"
              y1="210"
              x2="246"
              y2="210"
              stroke={isDark ? '#64748b' : '#94a3b8'}
              strokeWidth="2.5"
            />
            {/* Myelin segments */}
            {[22, 68, 114, 160, 206].map((xPos, i) => (
              <rect
                key={xPos}
                x={xPos}
                y="204"
                width={isOdsDanger && (i === 1 || i === 3) ? 24 : 36}
                height="12"
                rx="4"
                fill={
                  isOdsDanger && (i === 1 || i === 3)
                    ? '#e11d48'
                    : isOdsCaution && i === 2
                      ? '#d97706'
                      : '#0d9488'
                }
                strokeDasharray={isOdsDanger && (i === 1 || i === 3) ? '3 2' : 'none'}
                opacity={isOdsDanger && (i === 1 || i === 3) ? 0.5 : 0.85}
              />
            ))}
            <text
              x="258"
              y="213"
              fontSize="9"
              fontWeight="700"
              fill={
                isOdsDanger
                  ? '#e11d48'
                  : isOdsCaution
                    ? '#d97706'
                    : isDark
                      ? '#5eead4'
                      : '#0f766e'
              }
            >
              {isOdsDanger
                ? 'ODS HASARI! (dDAVP + D5W)'
                : isOdsCaution
                  ? 'Eşikte — Hızı Azaltın'
                  : 'Miyelin Korunuyor'}
            </text>
          </svg>
        </div>

        {/* RIGHT CONTROL DECK (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Slider 1: Serum Na+ */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-serum-na" className="font-semibold text-slate-700 dark:text-slate-200">
                  Serum Na⁺ Düzeyi
                </label>
                <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400">
                  {serumNa} mEq/L
                </span>
              </div>
              <input
                id="sim-serum-na"
                type="range"
                min={100}
                max={175}
                step={1}
                value={serumNa}
                onChange={(e) => setSerumNa(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>100 (Derin Hipo)</span>
                <span>135–145</span>
                <span>175 (Ağır Hiper)</span>
              </div>
            </div>

            {/* Duration Toggle */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Gelişim Süresi (Adaptasyon Durumu)
              </span>
              <div
                className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setDuration('acute')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    duration === 'acute'
                      ? isDark
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Akut (&lt; 48 Saat)
                </button>
                <button
                  type="button"
                  onClick={() => setDuration('chronic')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    duration === 'chronic'
                      ? isDark
                        ? 'bg-teal-600 text-white'
                        : 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Kronik (≥ 48 sa / Belirsiz)
                </button>
              </div>
            </div>

            {/* Slider 2: 24h Correction Speed */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-rate-24h" className="font-semibold text-slate-700 dark:text-slate-200">
                  Planlanan 24 Saatlik ΔNa⁺ Hızı
                </label>
                <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                  {isHyper ? '−' : isHypo ? '+' : '±'}
                  {plannedRate24h} mEq/L / 24 sa
                </span>
              </div>
              <input
                id="sim-rate-24h"
                type="range"
                min={0}
                max={18}
                step={1}
                value={plannedRate24h}
                onChange={(e) => setPlannedRate24h(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>0</span>
                <span>{isHyper ? 'Tavan 10–12' : `Tavan ${odsSafeLimit}–${odsHardLimit}`}</span>
                <span>18 mEq/L/gün</span>
              </div>
            </div>

            {/* High ODS Risk Checkbox (only when hyponatremic) */}
            {isHypo && (
              <label
                className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer ${
                  effectiveHighOds
                    ? isDark
                      ? 'bg-amber-950/30 border-amber-700/70 text-amber-200'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={effectiveHighOds}
                  disabled={autoHighOds}
                  onChange={(e) => setHighOdsRisk(e.target.checked)}
                  className="mt-0.5 accent-amber-600 cursor-pointer"
                />
                <span>
                  <strong>Yüksek ODS Riski</strong>{' '}
                  {autoHighOds
                    ? '(Na ≤ 105: Otomatik Aktif)'
                    : '(Alkolizm, siroz, malnütrisyon, hipokalemi)'}
                </span>
              </label>
            )}
          </div>

          {/* Explicit Dual-Coded Status Callout */}
          <div
            className={`p-3.5 rounded-xl border space-y-1.5 text-xs ${
              statusTone === 'danger'
                ? isDark
                  ? 'bg-rose-950/35 border-rose-800 text-rose-100'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
                : statusTone === 'caution'
                  ? isDark
                    ? 'bg-amber-950/35 border-amber-800 text-amber-100'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                  : isDark
                    ? 'bg-emerald-950/25 border-emerald-800/80 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {statusTone === 'danger' ? (
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : statusTone === 'caution' ? (
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              <span>{statusTitle}</span>
            </div>
            <p className="leading-relaxed opacity-95">{statusDetail}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SodiumCompanionBedsideTools: React.FC<SimulatorProps> = ({ isDark }) => {
  // 1. Furst Ratio & Electrolyte-Free Water Clearance (EWC)
  const [urineNa, setUrineNa] = useState<string>('95');
  const [urineK, setUrineK] = useState<string>('45');
  const [plasmaNa, setPlasmaNa] = useState<string>('124');
  const [urineVol24h, setUrineVol24h] = useState<string>('1500');

  const uNa = Math.max(0, parseFloat(urineNa) || 0);
  const uK = Math.max(0, parseFloat(urineK) || 0);
  const pNa = Math.max(80, parseFloat(plasmaNa) || 124);
  const uVol = Math.max(0, parseFloat(urineVol24h) || 0);

  const furstRatio = (uNa + uK) / pNa;
  const ewcMlPerDay = uVol * (1 - furstRatio);

  let furstVerdict: { tone: 'safe' | 'caution' | 'danger'; title: string; advice: string } = {
    tone: 'safe',
    title: 'Sıvı Kısıtlaması Etkili (< 0,5)',
    advice:
      'İdrar elektrolitleri plazmadan belirgin düşük; böbrek net serbest su atıyor (EWC pozitif). 1000 mL/gün sıvı kısıtlaması genellikle yeterlidir.'
  };
  if (furstRatio >= 0.5 && furstRatio <= 1.0) {
    furstVerdict = {
      tone: 'caution',
      title: 'Kısmi Yanıt — Sıkı Kısıtlama Gerekir (0,5 – 1,0)',
      advice:
        'Serbest su atılımı sınırlıdır. 500 mL/gün sıkı sıvı kısıtlaması veya oral üre / tuz tableti + kıvrım diüretiği kombinasyonu gerekebilir.'
    };
  } else if (furstRatio > 1.0) {
    furstVerdict = {
      tone: 'danger',
      title: 'Sıvı Kısıtlaması BAŞARISIZ (> 1,0 · Net Su Tutulumu)',
      advice:
        'İdrar katyon toplamı (UNa+UK) plazma Na⁺’yı aşıyor (EWC negatif!). Tek başına sıvı kısıtlaması ve %0,9 SF etkisizdir; kontrollü %3 NaCl, oral üre veya altta yatan SIADH tedavisi gerekir.'
    };
  }

  // 2. Bedside %3 NaCl Preparation Calculator (exact algebraic mass balance)
  const [targetBagMl, setTargetBagMl] = useState<number>(500);
  const [stockType, setStockType] = useState<'ready3' | 'amp20_sf' | 'amp10_sf' | 'amp20_water'>('amp20_sf');

  const baseConc = stockType === 'amp20_water' ? 0 : 0.9;
  const ampConc = stockType === 'amp10_sf' ? 10 : 20;
  const ampVolMl =
    stockType === 'ready3' ? 0 : targetBagMl * ((3.0 - baseConc) / (ampConc - baseConc));
  const ampCount10Ml = ampVolMl / 10;
  const baseRemainingMl = targetBagMl - ampVolMl;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Tool A: Urine EWC & Furst Ratio */}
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
            <Droplet className="w-4 h-4" />
          </div>
          <div>
            <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Furst Oranı &amp; Elektrolitsiz Su Klirensi (EWC)
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              SIADH’de sıvı kısıtlamasının işe yarayıp yaramayacağını yatak başında öngörün
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              İdrar Na⁺ (mEq/L)
            </label>
            <input
              type="number"
              min="0"
              value={urineNa}
              onChange={(e) => setUrineNa(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border font-mono tabular-nums ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              İdrar K⁺ (mEq/L)
            </label>
            <input
              type="number"
              min="0"
              value={urineK}
              onChange={(e) => setUrineK(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border font-mono tabular-nums ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Plazma Na⁺ (mEq/L)
            </label>
            <input
              type="number"
              min="80"
              max="200"
              value={plasmaNa}
              onChange={(e) => setPlasmaNa(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border font-mono tabular-nums ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              24 Sa İdrar Hacmi (mL)
            </label>
            <input
              type="number"
              min="0"
              step="100"
              value={urineVol24h}
              onChange={(e) => setUrineVol24h(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border font-mono tabular-nums ${
                isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="text-slate-500 dark:text-slate-400">Furst Oranı (UNa+UK)/PNa</div>
            <div className="text-xl font-bold font-mono tabular-nums text-teal-600 dark:text-teal-400 mt-0.5">
              {furstRatio.toFixed(2)}
            </div>
          </div>
          <div
            className={`p-3 rounded-xl border ${
              isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="text-slate-500 dark:text-slate-400">24 Sa EWC (Serbest Su Atılımı)</div>
            <div
              className={`text-xl font-bold font-mono tabular-nums mt-0.5 ${
                ewcMlPerDay < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {ewcMlPerDay >= 0 ? `+${Math.round(ewcMlPerDay)}` : Math.round(ewcMlPerDay)} mL
            </div>
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border text-xs space-y-1 ${
            furstVerdict.tone === 'danger'
              ? isDark
                ? 'bg-rose-950/30 border-rose-800 text-rose-200'
                : 'bg-rose-50 border-rose-300 text-rose-900'
              : furstVerdict.tone === 'caution'
                ? isDark
                  ? 'bg-amber-950/30 border-amber-800 text-amber-200'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
                : isDark
                  ? 'bg-emerald-950/25 border-emerald-800 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-900'
          }`}
        >
          <div className="font-bold">{furstVerdict.title}</div>
          <p className="leading-relaxed opacity-90">{furstVerdict.advice}</p>
        </div>
      </div>

      {/* Tool B: TR Bedside %3 NaCl Preparation Calculator */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-start gap-2.5 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div
            className={`p-2 rounded-lg shrink-0 ${
              isDark ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-50 text-amber-700'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
          </div>
          <div>
            <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Türkiye Yatak Başı %3 NaCl (513 mEq/L) Hazırlayıcı
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Hazır %3 NaCl torbası yoksa %20 veya %10 NaCl ampulleriyle hatasız tam %3,0 hazırlama
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <span className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Hedef Hacim
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[150, 250, 500].map((vol) => (
                <button
                  key={vol}
                  type="button"
                  onClick={() => setTargetBagMl(vol)}
                  className={`py-2 px-3 rounded-lg border font-mono font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    targetBagMl === vol
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {vol} mL{vol === 150 ? ' (Bolus)' : ''}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Hastanedeki Mevcut Stok
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: 'ready3' as const, label: 'Hazır %3 NaCl Torbası (İlk Tercih)' },
                { id: 'amp20_sf' as const, label: '%20 NaCl (10 mL amp) + %0,9 SF' },
                { id: 'amp10_sf' as const, label: '%10 NaCl (10 mL amp) + %0,9 SF' },
                { id: 'amp20_water' as const, label: '%20 NaCl (10 mL amp) + Steril Su' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStockType(opt.id)}
                  className={`py-2 px-3 rounded-lg border text-left font-medium cursor-pointer transition-colors ${
                    stockType === opt.id
                      ? isDark
                        ? 'bg-teal-950/60 border-teal-500 text-teal-200'
                        : 'bg-teal-50 border-teal-600 text-teal-900'
                      : isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Exact Preparation Result */}
          <div
            className={`p-3.5 rounded-xl border space-y-2 ${
              isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}
          >
            {stockType === 'ready3' ? (
              <div className="space-y-1">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">
                  En Güvenli Seçenek: Hazır Ticari %3 NaCl ({targetBagMl} mL)
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Karıştırma hatasını sıfırlar. Acil semptomatik hiponatremi bolus dozajı:{' '}
                  <strong className="font-mono">100–150 mL IV / 10–20 dk</strong> (infüzyon pompasıyla).
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-teal-700 dark:text-teal-400">
                    Tam %3,0 NaCl (513 mEq/L) Reçetesi:
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">Toplam {targetBagMl} mL</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    <strong className="font-mono tabular-nums">{targetBagMl} mL</strong>{' '}
                    {stockType === 'amp20_water' ? 'enjeksiyonluk steril su' : '%0,9 SF'} şişesinden{' '}
                    <strong className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                      {ampVolMl.toFixed(1)} mL
                    </strong>{' '}
                    çekip boşaltın (kalan: <span className="font-mono">{baseRemainingMl.toFixed(1)} mL</span>).
                  </li>
                  <li>
                    Üzerine{' '}
                    <strong className="font-mono tabular-nums text-teal-700 dark:text-teal-300">
                      {ampVolMl.toFixed(1)} mL ({ampCount10Ml.toFixed(1)} ampul × 10 mL)
                    </strong>{' '}
                    {stockType === 'amp10_sf' ? '%10 NaCl' : '%20 NaCl'} ekleyin ve homojen çalkalayın.
                  </li>
                  <li>
                    Torbayı kırmızı yüksek risk etiketiyle <strong>"%3 NaCl — 513 mEq/L"</strong> olarak işaretleyip infüzyon pompasıyla verin.
                  </li>
                </ol>
              </div>
            )}

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-teal-500" />
              <span>
                Acil boluslarda santral kateter beklemeyin: geniş çaplı (18–20G) proksimal periferik venöz hattan %3 NaCl kısa süreli güvenle uygulanabilir; ekstravazasyon takibi yapın.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
