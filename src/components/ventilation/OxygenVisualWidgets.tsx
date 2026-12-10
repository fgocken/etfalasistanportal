import React, { useMemo, useState } from 'react';
import { ArrowRight, GitBranch, RotateCcw, Sliders } from 'lucide-react';
import { PortalLink } from '../common/PortalLink';

interface WidgetProps {
  isDark: boolean;
}

// ==================== 1. OXYGEN CASCADE SVG ====================
export const OxygenCascadeWidget: React.FC<WidgetProps> = ({ isDark }) => {
  const steps = [
    { label: 'Kuru Hava', short: 'P_O₂', value: 159, note: '%21 × 760 mmHg', tone: '#0284c7' },
    { label: 'Trakeal (Nemli)', short: 'P_IO₂', value: 149, note: '0,21 × (760 − 47)', tone: '#0ea5e9' },
    { label: 'Alveoler', short: 'P_AO₂', value: 100, note: '149 − (40 / 0,8)', tone: '#0d9488' },
    { label: 'Arteriyel', short: 'P_aO₂', value: 95, note: 'A–a ≈ 5–15 mmHg', tone: '#10b981' },
    { label: 'Kapiller / Venöz', short: 'P_v̄O₂', value: 40, note: 'SvO₂ ~%75', tone: '#f59e0b' },
    { label: 'Mitokondri', short: 'Pasteur', value: 3, note: '1–3 mmHg (Aerobik eşik)', tone: '#e11d48' },
  ];

  const textCol = isDark ? '#e2e8f0' : '#0f172a';
  const mutedCol = isDark ? '#94a3b8' : '#475569';
  const gridCol = isDark ? '#1e293b' : '#e2e8f0';
  const panelBg = isDark ? '#020617' : '#ffffff';

  const chartLeft = 48;
  const chartTop = 20;
  const chartWidth = 610;
  const chartHeight = 150;
  const colW = chartWidth / steps.length;

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Oksijen Kaskadı (Atmosferden Mitokondriye · Nunn&apos;s &amp; West&apos;s)
          </h4>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Deniz seviyesinde oda havasında (%21 O₂) parsiyel oksijen basıncının basamaklı düşüşü
          </p>
        </div>
        <PortalLink
          href="#arac=abg"
          className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
        >
          <span>AKG &amp; A–a Gradyenti Hesapla</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </PortalLink>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 680 225"
          className="w-full min-w-[540px] max-w-4xl mx-auto h-auto"
          role="img"
          aria-label="Oksijen kaskadı grafiği: 159 mmHg atmosferden 1-3 mmHg mitokondri Pasteur noktasına düşüş"
        >
          <rect x="0" y="0" width="680" height="225" rx="10" fill={panelBg} />
          {[0, 40, 80, 120, 160].map((tick) => {
            const y = chartTop + chartHeight - (tick / 170) * chartHeight;
            return (
              <g key={tick}>
                <line x1={chartLeft} y1={y} x2={chartLeft + chartWidth} y2={y} stroke={gridCol} strokeDasharray="3 3" />
                <text x={chartLeft - 8} y={y + 4} textAnchor="end" fontSize="10" fill={mutedCol}>
                  {tick}
                </text>
              </g>
            );
          })}
          <text x="14" y={chartTop + chartHeight / 2} transform={`rotate(-90 14 ${chartTop + chartHeight / 2})`} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={mutedCol}>
            PO₂ (mmHg)
          </text>

          {/* Step staircase bars */}
          {steps.map((s, i) => {
            const x = chartLeft + i * colW + 10;
            const barW = colW - 20;
            const barH = Math.max(8, (s.value / 170) * chartHeight);
            const y = chartTop + chartHeight - barH;
            const nextStep = steps[i + 1];
            const nextY = nextStep ? chartTop + chartHeight - Math.max(8, (nextStep.value / 170) * chartHeight) : y;

            return (
              <g key={s.label}>
                <rect x={x} y={y} width={barW} height={barH} rx="5" fill={s.tone} fillOpacity={isDark ? 0.78 : 0.85} />
                {nextStep && (
                  <line
                    x1={x + barW}
                    y1={y}
                    x2={chartLeft + (i + 1) * colW + 10}
                    y2={nextY}
                    stroke={mutedCol}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
                <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="800" fill={textCol}>
                  {s.value === 3 ? '1–3' : s.value}
                </text>
                <text x={x + barW / 2} y={chartTop + chartHeight + 16} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={textCol}>
                  {s.label}
                </text>
                <text x={x + barW / 2} y={chartTop + chartHeight + 30} textAnchor="middle" fontSize="9" fill={mutedCol}>
                  {s.note}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
        <div className={`rounded-lg border px-3 py-2 font-mono ${isDark ? 'bg-slate-900 border-slate-800 text-sky-300' : 'bg-white border-slate-200 text-sky-800'}`}>
          <strong>Alveoler Gaz Denklemi:</strong> P<sub>A</sub>O<sub>2</sub> = FiO<sub>2</sub> × (760 − 47) − (P<sub>a</sub>CO<sub>2</sub> / 0,8)
        </div>
        <div className={`rounded-lg border px-3 py-2 font-mono ${isDark ? 'bg-slate-900 border-slate-800 text-emerald-300' : 'bg-white border-slate-200 text-emerald-800'}`}>
          <strong>Beklenen Normal A–a Gradyenti:</strong> (Yaş / 4) + 4 mmHg (Oda havasında)
        </div>
      </div>
    </div>
  );
};

// ==================== 2. INTERACTIVE ODC (P50) SIMULATOR ====================
export const OdcSimulatorWidget: React.FC<WidgetProps> = ({ isDark }) => {
  const [ph, setPh] = useState<number>(7.4);
  const [temp, setTemp] = useState<number>(37.0);
  const [pco2, setPco2] = useState<number>(40);
  const [dpgShift, setDpgShift] = useState<number>(0); // -6 (banka kanı / COHb / HbF) to +6 (kronik anemi/hipoksi)
  const [presetNote, setPresetNote] = useState<string>('Normal fizyolojik bazal eğri (P₅₀ ≈ 26,6 mmHg)');

  // Kelman / Severinghaus simplified P50 shift model
  const p50 = useMemo(() => {
    const phFactor = Math.pow(10, -0.48 * (ph - 7.4));
    const tempFactor = Math.pow(10, 0.024 * (temp - 37.0));
    const co2Factor = Math.pow(10, 0.0013 * (pco2 - 40));
    const raw = 26.6 * phFactor * tempFactor * co2Factor + dpgShift;
    return Math.max(14, Math.min(42, raw));
  }, [ph, temp, pco2, dpgShift]);

  // Hill equation (n = 2.7) for physiological ODC curve
  const satAt = (po2: number, curP50: number) => {
    if (po2 <= 0) return 0;
    const n = 2.7;
    const pn = Math.pow(po2, n);
    const p50n = Math.pow(curP50, n);
    return (pn / (pn + p50n)) * 100;
  };

  const buildPath = (curP50: number) => {
    const pts: string[] = [];
    for (let po2 = 0; po2 <= 100; po2 += 2) {
      const s = satAt(po2, curP50);
      const x = 48 + (po2 / 100) * 320;
      const y = 185 - (s / 100) * 160;
      pts.push(`${po2 === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const normalPath = useMemo(() => buildPath(26.6), []);
  const currentPath = useMemo(() => buildPath(p50), [p50]);

  const sat60 = satAt(60, p50);
  const sat40 = satAt(40, p50);
  const shiftDir = p50 > 27.6 ? 'right' : p50 < 25.6 ? 'left' : 'normal';

  const applyPreset = (
    p: { ph: number; temp: number; pco2: number; dpg: number; note: string }
  ) => {
    setPh(p.ph);
    setTemp(p.temp);
    setPco2(p.pco2);
    setDpgShift(p.dpg);
    setPresetNote(p.note);
  };

  const p50X = 48 + (p50 / 100) * 320;
  const p50Y = 185 - 0.5 * 160;
  const panelBg = isDark ? '#020617' : '#ffffff';
  const gridCol = isDark ? '#1e293b' : '#e2e8f0';
  const textCol = isDark ? '#e2e8f0' : '#0f172a';
  const mutedCol = isDark ? '#94a3b8' : '#64748b';
  const curveCol = shiftDir === 'right' ? '#10b981' : shiftDir === 'left' ? '#f59e0b' : '#0284c7';

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <Sliders className="w-4 h-4 text-sky-500 shrink-0" />
            <span>Canlı Oksihemoglobin Disosiyasyon Eğrisi (ODC) &amp; P₅₀ Simülatörü</span>
          </h4>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Bohr etkisi, plato (&gt;60 mmHg) vs dik uçurum (&lt;60 mmHg) ve 30–60–90 kuralı
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Normal', ph: 7.4, temp: 37, pco2: 40, dpg: 0, note: 'Normal bazal eğri (P₅₀ ≈ 26,6 mmHg)' },
            { label: 'Asidoz + Ateş (Sağa)', ph: 7.2, temp: 39.5, pco2: 60, dpg: 2, note: 'Sağa kayma (P₅₀ ↑): Hb afinitesi düşer → dokuya O₂ boşaltımı kolaylaşır!' },
            { label: 'Hipotermi + Alkaloz (Sola)', ph: 7.56, temp: 34, pco2: 28, dpg: -2, note: 'Sola kayma (P₅₀ ↓): SpO₂ yüksek görünse bile dokuya O₂ bırakımı zorlaşır!' },
            { label: 'Beklemiş Kan / COHb', ph: 7.42, temp: 36, pco2: 38, dpg: -7, note: '↓2,3-DPG veya COHb/HbF sola kayması: P₅₀ keskin düşer → doku hipoksisi riski!' },
          ].map((pr) => (
            <button
              key={pr.label}
              type="button"
              onClick={() => applyPreset(pr)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border cursor-pointer transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-500'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-sky-500'
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Live SVG Curve */}
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 400 220"
            className="w-full h-auto rounded-lg border border-slate-200 dark:border-slate-800"
            role="img"
            aria-label="Canlı Oksihemoglobin Disosiyasyon Eğrisi simülatörü"
          >
            <rect x="0" y="0" width="400" height="220" fill={panelBg} />
            {/* Steep cliff zone (<60 mmHg) vs Plateau zone (>60 mmHg) */}
            <rect x="48" y="25" width={0.6 * 320} height="160" fill={isDark ? 'rgba(244,63,94,0.06)' : 'rgba(244,63,94,0.05)'} />
            <rect x={48 + 0.6 * 320} y="25" width={0.4 * 320} height="160" fill={isDark ? 'rgba(16,185,129,0.06)' : 'rgba(16,185,129,0.06)'} />
            <text x="144" y="39" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e11d48">
              Dik Düşüş Bölgesi (&lt;60 mmHg)
            </text>
            <text x="304" y="39" textAnchor="middle" fontSize="9" fontWeight="700" fill="#10b981">
              Plato (&gt;60)
            </text>

            {/* Grid lines */}
            {[0, 25, 50, 75, 90, 100].map((s) => {
              const y = 185 - (s / 100) * 160;
              return (
                <g key={s}>
                  <line x1="48" y1={y} x2="368" y2={y} stroke={gridCol} strokeDasharray={s === 50 || s === 90 ? '4 2' : '2 3'} />
                  <text x="42" y={y + 3} textAnchor="end" fontSize="9" fill={mutedCol}>
                    %{s}
                  </text>
                </g>
              );
            })}
            {[0, 20, 40, 60, 80, 100].map((p) => {
              const x = 48 + (p / 100) * 320;
              return (
                <g key={p}>
                  <line x1={x} y1="25" x2={x} y2="185" stroke={gridCol} strokeDasharray="2 3" />
                  <text x={x} y="199" textAnchor="middle" fontSize="9" fill={mutedCol}>
                    {p}
                  </text>
                </g>
              );
            })}

            {/* Normal reference curve (dashed) */}
            <path d={normalPath} fill="none" stroke={mutedCol} strokeWidth="1.6" strokeDasharray="5 4" opacity="0.7" />
            {/* Active shifted curve */}
            <path d={currentPath} fill="none" stroke={curveCol} strokeWidth="3" />

            {/* Active P50 marker */}
            <line x1={p50X} y1={p50Y} x2={p50X} y2="185" stroke={curveCol} strokeWidth="1.4" strokeDasharray="3 2" />
            <circle cx={p50X} cy={p50Y} r="4.5" fill={curveCol} stroke={panelBg} strokeWidth="1.5" />
            <text x={Math.min(320, Math.max(85, p50X + 8))} y={p50Y - 6} fontSize="10" fontWeight="800" fill={curveCol}>
              P₅₀ = {p50.toFixed(1).replace('.', ',')} mmHg
            </text>

            {/* 60 mmHg reference dot */}
            <circle
              cx={48 + 0.6 * 320}
              cy={185 - (sat60 / 100) * 160}
              r="3.5"
              fill={textCol}
            />

            <text x="208" y="214" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={mutedCol}>
              PaO₂ (mmHg) — Kesikli çizgi: Normal (P₅₀ 26,6)
            </text>
          </svg>
        </div>

        {/* Sliders & Live Readouts */}
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-[10px] text-slate-500">Aktif P₅₀</div>
              <div className={`text-base font-mono font-black ${shiftDir === 'right' ? 'text-emerald-500' : shiftDir === 'left' ? 'text-amber-500' : 'text-sky-500'}`}>
                {p50.toFixed(1).replace('.', ',')}
              </div>
              <div className="text-[10px] text-slate-400">
                {shiftDir === 'right' ? 'Sağa Kayma' : shiftDir === 'left' ? 'Sola Kayma' : 'Normal'}
              </div>
            </div>
            <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-[10px] text-slate-500">PaO₂ 60’da SaO₂</div>
              <div className="text-base font-mono font-black text-sky-600 dark:text-sky-400">
                %{sat60.toFixed(0)}
              </div>
              <div className="text-[10px] text-slate-400">Normal: ~%90</div>
            </div>
            <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="text-[10px] text-slate-500">PaO₂ 40’ta SaO₂</div>
              <div className="text-base font-mono font-black text-teal-600 dark:text-teal-400">
                %{sat40.toFixed(0)}
              </div>
              <div className="text-[10px] text-slate-400">Normal: ~%75</div>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Arteriyel pH</span>
                <span className="font-mono">{ph.toFixed(2).replace('.', ',')}</span>
              </div>
              <input
                type="range"
                min={7.1}
                max={7.6}
                step={0.02}
                value={ph}
                onChange={(e) => {
                  setPh(parseFloat(e.target.value));
                  setPresetNote('Özel manuel parametre');
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Vücut Sıcaklığı (°C)</span>
                <span className="font-mono">{temp.toFixed(1).replace('.', ',')} °C</span>
              </div>
              <input
                type="range"
                min={32}
                max={41}
                step={0.5}
                value={temp}
                onChange={(e) => {
                  setTemp(parseFloat(e.target.value));
                  setPresetNote('Özel manuel parametre');
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>PaCO₂ (mmHg)</span>
                <span className="font-mono">{pco2} mmHg</span>
              </div>
              <input
                type="range"
                min={20}
                max={80}
                step={2}
                value={pco2}
                onChange={(e) => {
                  setPco2(parseInt(e.target.value, 10));
                  setPresetNote('Özel manuel parametre');
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>2,3-DPG / COHb / HbF Etkisi</span>
                <span className="font-mono">{dpgShift > 0 ? `+${dpgShift}` : dpgShift} mmHg</span>
              </div>
              <input
                type="range"
                min={-8}
                max={6}
                step={1}
                value={dpgShift}
                onChange={(e) => {
                  setDpgShift(parseInt(e.target.value, 10));
                  setPresetNote('Özel manuel parametre');
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          <div
            className={`rounded-lg border px-3 py-2 text-[11px] leading-relaxed ${
              shiftDir === 'right'
                ? isDark
                  ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : shiftDir === 'left'
                  ? isDark
                    ? 'bg-amber-950/30 border-amber-700/60 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                  : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <strong>30–60–90 Kuralı:</strong> PaO₂ 27 → %50 · PaO₂ 40 → %75 · PaO₂ 60 → %90. {presetNote}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== 3. BENUMOF SAFE APNEA DURATION SVG ====================
const BENUMOF_PROFILES = [
  {
    id: 'healthy',
    label: 'Sağlıklı 70 kg Erişkin',
    t90: 8.0,
    t80: 8.7,
    t60: 9.4,
    color: '#10b981',
    note: 'Normal FRC (~2.300 mL) ve bazal VO₂ (~250 mL/dk) ile %100 preoksijenasyon sonrası ~8 dk güvenli apne.',
  },
  {
    id: 'ill-pregnant',
    label: 'Orta Hasta / Gebe (Term)',
    t90: 4.5,
    t80: 5.1,
    t60: 5.7,
    color: '#0ea5e9',
    note: 'Gebelikte büyüyen uterus FRC’yi %20 azaltır, VO₂ %20–30 artar → güvenli apne yarıya (~4–5 dk) düşer.',
  },
  {
    id: 'child',
    label: '10 kg Çocuk',
    t90: 3.5,
    t80: 3.9,
    t60: 4.3,
    color: '#8b5cf6',
    note: 'Çocukta ağırlığa göre VO₂ erişkinin 2 katı (~6–7 mL/kg/dk) olduğundan desatürasyon hızla gelişir.',
  },
  {
    id: 'obese',
    label: 'Morbid Obez (127 kg)',
    t90: 2.7,
    t80: 3.1,
    t60: 3.5,
    color: '#f59e0b',
    note: 'Supin pozisyonda FRC kapanma kapasitesi altına iner → 20–25° Ramped pozisyon + NIV (PREOXI) + NODESAT şarttır!',
  },
  {
    id: 'critical',
    label: 'Kritik Hasta / ARDS / Sepsis',
    t90: 1.2,
    t80: 1.5,
    t60: 1.8,
    color: '#e11d48',
    note: 'Şant + yüksek VO₂ + azalmış FRC: Saniyeler içinde < %90’a düşer! PREOXI NIV + apneik O₂ hayat kurtarıcıdır.',
  },
] as const;

export const BenumofApneaChart: React.FC<WidgetProps> = ({ isDark }) => {
  const [selectedId, setSelectedId] = useState<string>('obese');
  const activeProfile = BENUMOF_PROFILES.find((p) => p.id === selectedId) || BENUMOF_PROFILES[0];

  const panelBg = isDark ? '#020617' : '#ffffff';
  const gridCol = isDark ? '#1e293b' : '#e2e8f0';
  const mutedCol = isDark ? '#94a3b8' : '#64748b';

  const makeApneaPath = (t90: number, t80: number, t60: number) => {
    const pts: [number, number][] = [
      [0, 100],
      [Math.max(0.2, t90 * 0.72), 99],
      [Math.max(0.3, t90 * 0.88), 96],
      [t90, 90],
      [t80, 80],
      [t60, 60],
      [Math.min(10, t60 + 0.35), 40],
    ];
    return pts
      .map(([t, s], idx) => {
        const x = 48 + (t / 10) * 580;
        const y = 20 + ((100 - s) / 60) * 155;
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h4 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Güvenli Apne Süresi — Benumof Desatürasyon Eğrisi (%100 Preoksijenasyon Sonrası)
          </h4>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Hasta fenotipini seçin: SpO₂ %90 eşiği geçildikten sonra düşüş saniyeler içinde dikleşir (ODC uçurumu!).
          </p>
        </div>
        <span className="text-[11px] font-mono text-slate-500">Benumof 1997 · Miller&apos;s Anesthesia</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {BENUMOF_PROFILES.map((p) => {
          const active = p.id === selectedId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all flex items-center gap-1.5 ${
                active
                  ? isDark
                    ? 'bg-slate-800 border-sky-500 text-white'
                    : 'bg-white border-sky-600 text-slate-900 shadow-2xs'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    : 'bg-white/70 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
              <span>{p.label}</span>
              <span className="font-mono text-[10px] opacity-80">~{p.t90.toFixed(1).replace('.', ',')} dk</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 660 212"
          className="w-full min-w-[520px] max-w-4xl mx-auto h-auto rounded-lg border border-slate-200 dark:border-slate-800"
          role="img"
          aria-label="Benumof güvenli apne süresi desatürasyon eğrisi"
        >
          <rect x="0" y="0" width="660" height="212" fill={panelBg} />
          {/* Danger zone below 90% */}
          <rect x="48" y={20 + (10 / 60) * 155} width="580" height={(50 / 60) * 155} fill={isDark ? 'rgba(225,29,72,0.08)' : 'rgba(225,29,72,0.05)'} />

          {[100, 90, 80, 70, 60, 50, 40].map((s) => {
            const y = 20 + ((100 - s) / 60) * 155;
            return (
              <g key={s}>
                <line
                  x1="48"
                  y1={y}
                  x2="628"
                  y2={y}
                  stroke={s === 90 ? '#e11d48' : gridCol}
                  strokeWidth={s === 90 ? 1.5 : 1}
                  strokeDasharray={s === 90 ? '6 4' : '2 3'}
                />
                <text x="42" y={y + 3} textAnchor="end" fontSize="9.5" fontWeight={s === 90 ? '800' : '500'} fill={s === 90 ? '#e11d48' : mutedCol}>
                  %{s}
                </text>
              </g>
            );
          })}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => {
            const x = 48 + (m / 10) * 580;
            return (
              <g key={m}>
                <line x1={x} y1="20" x2={x} y2="175" stroke={gridCol} strokeDasharray="2 3" />
                <text x={x} y="190" textAnchor="middle" fontSize="9.5" fill={mutedCol}>
                  {m} dk
                </text>
              </g>
            );
          })}

          {BENUMOF_PROFILES.map((p) => {
            const isSel = p.id === selectedId;
            return (
              <g key={p.id}>
                <path
                  d={makeApneaPath(p.t90, p.t80, p.t60)}
                  fill="none"
                  stroke={p.color}
                  strokeWidth={isSel ? 3.5 : 1.7}
                  opacity={isSel ? 1 : 0.42}
                />
                <circle
                  cx={48 + (p.t90 / 10) * 580}
                  cy={20 + (10 / 60) * 155}
                  r={isSel ? 5 : 3}
                  fill={p.color}
                />
              </g>
            );
          })}

          <text x="338" y="206" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={mutedCol}>
            Apne Süresi (dakika) — Kırmızı kesikli çizgi: SpO₂ %90 Kritik Eşiği
          </text>
        </svg>
      </div>

      <div
        className={`rounded-lg border p-3 text-xs leading-relaxed flex flex-wrap items-center justify-between gap-2 ${
          isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        <div>
          <span className="font-bold" style={{ color: activeProfile.color }}>
            {activeProfile.label} (SpO₂ %90’a iniş ~{activeProfile.t90.toFixed(1).replace('.', ',')} dk):{' '}
          </span>
          <span>{activeProfile.note}</span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">
          Oda havasında (preoksijenasyonsuz) sağlıklı erişkin: yalnızca ~1–1,5 dk!
        </span>
      </div>
    </div>
  );
};

// ==================== 4. 3-STEP OXYGEN DEVICE DECISION WIZARD ====================
export const OxygenDeviceWizard: React.FC<WidgetProps> = ({ isDark }) => {
  const [special, setSpecial] = useState<'none' | 'co' | 'bleo' | 'fire'>('none');
  const [hypercapniaRisk, setHypercapniaRisk] = useState<'no' | 'yes'>('no');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('mild');

  const recommendation = useMemo(() => {
    if (special === 'co') {
      return {
        tone: 'rose' as const,
        device: 'Sıkı Oturan Rezervuarlı Maske (NRBM 15 L/dk) veya Entübe FiO₂ 1,00',
        target: 'COHb temizlenene kadar %100 O₂ (Standart SpO₂ güvenilmez!)',
        note: 'KO-oksimetri ile COHb/MetHb doğrulayın; bilinç kaybı, iskemi veya gebede COHb > %15 ise HBOT değerlendirin.',
        crossLink: { href: '#arac=abg', label: 'AKG Analizini Aç' },
      };
    }
    if (special === 'bleo') {
      return {
        tone: 'amber' as const,
        device: 'Oda Havası (%21) — Yalnızca SpO₂ < %85 ise 1–2 L/dk Nazal Kanül veya %24 Ventüri',
        target: 'Hedef SpO₂: %85 – %88 (BTS 2017 Öneri F16)',
        note: 'Bleomisin akciğer hasarı veya parakuat zehirlenmesinde gereksiz oksijen fatal pulmoner fibrozisi hızlandırır!',
        crossLink: null,
      };
    }
    if (special === 'fire') {
      return {
        tone: 'rose' as const,
        device: 'Tıbbi Hava ile Seyreltilmiş Kapalı Devre (FiO₂ < %30) veya Lazer Dirençli ETT',
        target: 'Güvenli minimum (Genellikle %90–95) · N₂O KESİNLİKLE YASAK',
        note: 'Koter/lazer öncesi FiO₂ < %30 yapıp ≥ 1–3 dk bekleyin; HFNC/THRIVE ve açık maske altında koter kullanmayın.',
        crossLink: null,
      };
    }

    if (hypercapniaRisk === 'yes') {
      if (severity === 'severe') {
        return {
          tone: 'rose' as const,
          device: 'Acil %28 Ventüri (SS > 30 ise 6 L/dk) + Acil AKG → pH < 7,35 ise BiPAP (NIV)!',
          target: 'Hedef SpO₂: %88 – %92 (Oksijeni asla aniden kesme!)',
          note: 'Ağır hipoksemi (SpO₂ < %85) varsa geçici NRBM ile kurtarıp dakikalar içinde %88–92’ye titre edin ve NIV hazırlayın.',
          crossLink: { href: '#arac=mechanical-ventilation&sub=niv', label: 'NIV (BiPAP) Modülüne Git' },
        };
      }
      return {
        tone: 'amber' as const,
        device:
          severity === 'mild'
            ? 'Ventüri %24 (2–3 L/dk) veya 1–2 L/dk Nazal Kanül'
            : 'Ventüri %28 (4 L/dk · SS > 30/dk ise 6 L/dk)',
        target: 'Hedef SpO₂: %88 – %92 (AKG PaCO₂ normalse %94–98’e yükselt)',
        note: 'Sabit performanslı Ventüri (HAFOE), KOAH/OHS hastasında kontrolsüz FiO₂ dalgalanmasını önler; 30–60 dk içinde kontrol AKG alın.',
        crossLink: { href: '#arac=mechanical-ventilation&sub=niv', label: 'Asidozda NIV Rehberine Git' },
      };
    }

    if (severity === 'mild') {
      return {
        tone: 'emerald' as const,
        device: 'Nazal Kanül (2–4 L/dk; maks. 6 L/dk)',
        target: 'Hedef SpO₂: %94 – %98',
        note: 'Yüksek hasta konforu, konuşma ve beslenmeye izin verir. > 6 L/dk mukozal kuruluk yapar; yetmiyorsa basit maskeye veya Ventüriye geçin.',
        crossLink: null,
      };
    }
    if (severity === 'moderate') {
      return {
        tone: 'sky' as const,
        device: 'Basit Yüz Maskesi (5–10 L/dk — MİN 5 L/dk!) veya Ventüri %35–40',
        target: 'Hedef SpO₂: %94 – %98',
        note: 'Taşipne (SS > 30/dk) varsa sabit FiO₂ için Ventüri (%40 @ 15 L/dk) veya artan iş yükünde HFNC düşünün.',
        crossLink: { href: '#arac=mechanical-ventilation&sub=hfnc', label: 'HFNO / HFNC Modülüne Git' },
      };
    }
    return {
      tone: 'rose' as const,
      device: 'Rezervuarlı Maske (NRBM 15 L/dk, torba tam şiş) → Hızlıca HFNC (50–60 L/dk) / NIV / IMV',
      target: 'Acil resüsitasyon → Stabilizasyonda %94 – %98',
      note: 'Ağır Tip 1 hipoksemide (SpO₂ < %85 veya yüksek solunum işi) ERS 2022 HFNC’yi konvansiyonel O₂’ye üstün önerir; ROX takibi başlatın.',
      crossLink: { href: '#arac=mechanical-ventilation&sub=hfnc', label: 'HFNO & ROX Stüdyosuna Git' },
    };
  }, [special, hypercapniaRisk, severity]);

  const toneBox = {
    emerald: isDark ? 'bg-emerald-950/35 border-emerald-700/60 text-emerald-100' : 'bg-emerald-50 border-emerald-200 text-emerald-950',
    sky: isDark ? 'bg-sky-950/35 border-sky-700/60 text-sky-100' : 'bg-sky-50 border-sky-200 text-sky-950',
    amber: isDark ? 'bg-amber-950/35 border-amber-700/60 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-950',
    rose: isDark ? 'bg-rose-950/35 border-rose-700/60 text-rose-100' : 'bg-rose-50 border-rose-200 text-rose-950',
  }[recommendation.tone];

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <GitBranch className="w-4 h-4 text-sky-500 shrink-0" />
          <span>Hangi O₂ Cihazını Seçmeliyim? (3 Adımlı Hızlı Karar Sihirbazı)</span>
        </h4>
        <button
          type="button"
          onClick={() => {
            setSpecial('none');
            setHypercapniaRisk('no');
            setSeverity('mild');
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
            isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-white border-slate-300 text-slate-600'
          }`}
        >
          <RotateCcw className="w-3 h-3" />
          <span>Sıfırla</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="space-y-1.5">
          <div className="font-bold text-slate-500 dark:text-slate-400">1. Özel Klinik Durum Var mı?</div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'none', label: 'Yok (Standart)' },
                { id: 'co', label: 'CO / Siyanür' },
                { id: 'bleo', label: 'Bleomisin/Parakuat' },
                { id: 'fire', label: 'Koter / Lazer' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSpecial(opt.id)}
                className={`px-2 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  special === opt.id
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-300'
                      : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`space-y-1.5 ${special !== 'none' ? 'opacity-45 pointer-events-none' : ''}`}>
          <div className="font-bold text-slate-500 dark:text-slate-400">2. Hiperkapni Riski (KOAH / OHS)?</div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'no', label: 'Hayır (Normal)' },
                { id: 'yes', label: 'Evet (Tip 2 Risk)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHypercapniaRisk(opt.id)}
                className={`px-2 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  hypercapniaRisk === opt.id
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-300'
                      : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`space-y-1.5 ${special !== 'none' ? 'opacity-45 pointer-events-none' : ''}`}>
          <div className="font-bold text-slate-500 dark:text-slate-400">3. Hipoksemi / Dispne Şiddeti?</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'mild', label: 'Hafif (90–93%)' },
                { id: 'moderate', label: 'Orta (85–89%)' },
                { id: 'severe', label: 'Ağır (<85%)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSeverity(opt.id)}
                className={`px-2 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  severity === opt.id
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-300'
                      : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${toneBox}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-extrabold text-sm">{recommendation.device}</div>
          <span className="font-mono font-bold text-[11px]">{recommendation.target}</span>
        </div>
        <p className="leading-relaxed opacity-95">{recommendation.note}</p>
        {recommendation.crossLink && (
          <div className="pt-1">
            <PortalLink
              href={recommendation.crossLink.href}
              className="inline-flex items-center gap-1 font-bold underline"
            >
              <span>{recommendation.crossLink.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </PortalLink>
          </div>
        )}
      </div>
    </div>
  );
};
