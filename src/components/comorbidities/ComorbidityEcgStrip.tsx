import React, { useState } from 'react';
import { Activity, Eye, EyeOff, Monitor, FileText } from 'lucide-react';
import { ComorbidityEcgStripConfig, EcgStripPatternId } from '../../types/comorbidities';

interface ComorbidityEcgStripProps {
  config: ComorbidityEcgStripConfig;
  isDark: boolean;
}

type StripTheme = 'paper' | 'monitor';

/**
 * 1 küçük kare (1 mm = 40 ms / 0,1 mV) = 8 px
 * 1 büyük kare (5 mm = 200 ms / 0,5 mV) = 40 px
 * ViewBox: 760 x 200 (19 büyük kare = 3,8 saniye · 5 büyük kare yükseklik)
 * İzoelektrik hat: y = 120
 */
const VIEW_W = 760;
const VIEW_H = 200;
const BASE_Y = 120;

/** 1 mV (10 mm = 80 px) standart kalibrasyon pulsu */
const CAL_PULSE_PATH = `M 8 ${BASE_Y} L 20 ${BASE_Y} L 20 40 L 40 40 L 40 ${BASE_Y} L 56 ${BASE_Y}`;

function buildFirstDegreeAvBlockPath(): string {
  // HR = 68/dk → R-R = 880 ms = 22 küçük kare = 176 px (tamamen düzenli)
  // PR = 280 ms = 7 küçük kare = 56 px (> 200 ms [5 küçük kare = 40 px], tüm vurularda SABİT)
  // QRS = 80 ms = 2 küçük kare = 16 px (dar QRS), 1:1 P-QRS iletimi, düşen vuru YOK
  const beats = [64, 240, 416, 592];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach((x0, idx) => {
    const pEnd = x0 + 20; // P dalgası: 100 ms (2,5 küçük kare)
    const qStart = x0 + 56; // PR toplamı: 280 ms (7 küçük kare = 56 px!)
    const qDip = x0 + 59;
    const rPeak = x0 + 64; // R tepesi: +10,5 mm (84 px → y = 36)
    const sDip = x0 + 69;
    const jPt = x0 + 72; // QRS: 80 ms (2 küçük kare = 16 px)
    const tStart = x0 + 92; // ST segmenti: 100 ms
    const tEnd = x0 + 124; // T dalgası: 160 ms (4 küçük kare)
    const nextX = idx < beats.length - 1 ? beats[idx + 1] : VIEW_W - 8;

    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 15}, ${x0 + 15} ${BASE_Y - 15}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 6}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 16}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 10} ${BASE_Y - 26}, ${tEnd - 10} ${BASE_Y - 26}, ${tEnd} ${BASE_Y}`,
      `L ${nextX} ${BASE_Y}`
    );
  });

  return segments.join(' ');
}

function renderPatternAnnotations(patternId: EcgStripPatternId, theme: StripTheme): React.ReactNode {
  const isMonitor = theme === 'monitor';
  const caliperColor = isMonitor ? '#fbbf24' : '#b45309';
  const caliperBg = isMonitor ? 'rgba(251, 191, 36, 0.14)' : 'rgba(245, 158, 11, 0.14)';
  const labelText = isMonitor ? '#fde68a' : '#78350f';
  const waveText = isMonitor ? '#7dd3fc' : '#0369a1';
  const rrColor = isMonitor ? '#34d399' : '#047857';
  const pillFill = isMonitor ? '#0f172a' : '#ffffff';
  const pillStroke = isMonitor ? '#f59e0b' : '#d97706';

  if (patternId === 'first-degree-av-block') {
    return (
      <g>
        {/* 1. Vuru PR aralığı vurgulu bant (x = 64 → 120 = 56 px = 7 küçük kare = 280 ms) */}
        <rect x={64} y={88} width={56} height={58} rx={3} fill={caliperBg} />
        <line x1={64} y1={90} x2={64} y2={166} stroke={caliperColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={120} y1={90} x2={120} y2={166} stroke={caliperColor} strokeWidth={1.2} strokeDasharray="3 2" />
        {/* 1. Vuru PR kaliper oku */}
        <line x1={66} y1={160} x2={118} y2={160} stroke={caliperColor} strokeWidth={1.6} />
        <polygon points="64,160 70,157 70,163" fill={caliperColor} />
        <polygon points="120,160 114,157 114,163" fill={caliperColor} />
        <rect x={36} y={168} width={116} height={20} rx={5} fill={pillFill} stroke={pillStroke} strokeWidth={1} />
        <text x={94} y={181.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={labelText}>
          PR = 280 ms (&gt;200)
        </text>

        {/* 2. Vuru dalga etiketleri + sabit PR vurgusu */}
        <rect x={240} y={88} width={56} height={58} rx={3} fill={caliperBg} />
        <line x1={240} y1={90} x2={240} y2={166} stroke={caliperColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={296} y1={90} x2={296} y2={166} stroke={caliperColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={242} y1={160} x2={294} y2={160} stroke={caliperColor} strokeWidth={1.6} />
        <polygon points="240,160 246,157 246,163" fill={caliperColor} />
        <polygon points="296,160 290,157 290,163" fill={caliperColor} />
        <rect x={218} y={168} width={100} height={20} rx={5} fill={pillFill} stroke={pillStroke} strokeWidth={1} />
        <text x={268} y={181.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={labelText}>
          PR = 280 ms (Sabit)
        </text>

        {/* Dalga isimleri (2. Vuru) */}
        <text x={250} y={96} textAnchor="middle" fontSize="11" fontWeight="800" fill={waveText}>
          P
        </text>
        <text x={304} y={29} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={waveText}>
          QRS
        </text>
        <text x={348} y={88} textAnchor="middle" fontSize="11" fontWeight="800" fill={waveText}>
          T
        </text>

        {/* 3. ve 4. Vuru arasında R-R düzenlilik + 1:1 iletim kaliperi */}
        <line x1={480} y1={16} x2={480} y2={34} stroke={rrColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={656} y1={16} x2={656} y2={34} stroke={rrColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={482} y1={22} x2={654} y2={22} stroke={rrColor} strokeWidth={1.6} />
        <polygon points="480,22 486,19 486,25" fill={rrColor} />
        <polygon points="656,22 650,19 650,25" fill={rrColor} />
        <rect
          x={498}
          y={10}
          width={140}
          height={18}
          rx={5}
          fill={pillFill}
          stroke={rrColor}
          strokeWidth={1}
        />
        <text x={568} y={22.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={rrColor}>
          R–R Düzenli · 1:1 İletim
        </text>

        {/* 1 mV kalibrasyon etiketi */}
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={waveText}>
          1 mV
        </text>
      </g>
    );
  }

  return null;
}

function getWaveformPath(patternId: EcgStripPatternId): string {
  switch (patternId) {
    case 'first-degree-av-block':
      return buildFirstDegreeAvBlockPath();
    default:
      return buildFirstDegreeAvBlockPath();
  }
}

export const ComorbidityEcgStrip: React.FC<ComorbidityEcgStripProps> = ({ config, isDark }) => {
  const [theme, setTheme] = useState<StripTheme>(isDark ? 'monitor' : 'paper');
  const [showCalipers, setShowCalipers] = useState(true);

  const smallGridId = `ecg-small-${config.patternId}-${theme}`;
  const largeGridId = `ecg-large-${config.patternId}-${theme}`;

  const isMonitor = theme === 'monitor';
  const waveformPath = getWaveformPath(config.patternId);

  return (
    <div
      className={`rounded-2xl border overflow-hidden ${
        isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50/70 border-slate-200/90'
      }`}
    >
      {/* Üst Başlık ve Görünüm Kontrolleri */}
      <div
        className={`px-3.5 sm:px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${
          isDark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200/80 bg-white/90'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
              isDark
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-50 border-rose-200 text-rose-600'
            }`}
          >
            <Activity className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {config.title}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                  isDark
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {config.keyFinding}
              </span>
            </div>
            <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {config.leadLabel} · {config.heartRateLabel}
            </div>
          </div>
        </div>

        {/* Kontroller: Kaliper Aç/Kapat + Kağıt / Monitör Tema */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowCalipers((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
              showCalipers
                ? isDark
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                  : 'bg-amber-50 border-amber-300 text-amber-900'
                : isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            title="Ölçüm kaliperlerini göster veya gizle (kendini test etmek için)"
          >
            {showCalipers ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Kaliper</span>
          </button>

          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <button
              type="button"
              onClick={() => setTheme('paper')}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                theme === 'paper'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3 h-3" />
              <span>Kağıt</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('monitor')}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                theme === 'monitor'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Monitör</span>
            </button>
          </div>
        </div>
      </div>

      {/* Kalibreli Millimetrik EKG SVG Alanı */}
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="w-full min-w-[540px] h-auto block select-none"
          role="img"
          aria-label={`${config.title} — ${config.leadLabel}`}
        >
          <defs>
            {/* 1 mm küçük kare = 8 px (40 ms x 0,1 mV) */}
            <pattern id={smallGridId} width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke={isMonitor ? '#0d2635' : '#fecdd3'}
                strokeWidth="0.65"
              />
            </pattern>
            {/* 5 mm büyük kare = 40 px (200 ms x 0,5 mV) */}
            <pattern id={largeGridId} width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill={`url(#${smallGridId})`} />
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke={isMonitor ? '#16425b' : '#fda4af'}
                strokeWidth="1.2"
              />
            </pattern>
          </defs>

          {/* Arka plan + ızgara */}
          <rect width={VIEW_W} height={VIEW_H} fill={isMonitor ? '#06111c' : '#fff5f5'} />
          <rect width={VIEW_W} height={VIEW_H} fill={`url(#${largeGridId})`} />

          {/* Monitör modunda yumuşak fosfor parıltısı */}
          {isMonitor && (
            <path
              d={waveformPath}
              fill="none"
              stroke="#10b981"
              strokeWidth="4.2"
              strokeOpacity="0.22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Ana kalibreli EKG trasesi */}
          <path
            d={waveformPath}
            fill="none"
            stroke={isMonitor ? '#34d399' : '#0f172a'}
            strokeWidth={isMonitor ? '2.1' : '1.9'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Opsiyonel kaliper ve dalga açıklamaları */}
          {showCalipers && renderPatternAnnotations(config.patternId, theme)}

          {/* Sağ alt ölçek dipnotu */}
          <text
            x={VIEW_W - 10}
            y={VIEW_H - 8}
            textAnchor="end"
            fontSize="9.5"
            fontWeight="600"
            fill={isMonitor ? '#64748b' : '#9f1239'}
            opacity="0.85"
          >
            25 mm/sn · 10 mm/mV · 1 küçük kare = 40 ms · 1 büyük kare = 200 ms
          </text>
        </svg>
      </div>

      {/* Alt EKG Ölçüm Şeridi */}
      <div
        className={`px-3.5 sm:px-4 py-2.5 border-t space-y-2 ${
          isDark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200/80 bg-white/80'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {config.metrics.map((m, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] ${
                m.highlight
                  ? isDark
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 font-bold'
                    : 'bg-amber-50 border-amber-300 text-amber-900 font-bold'
                  : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300 font-semibold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 font-semibold'
              }`}
            >
              <span className={m.highlight ? '' : isDark ? 'text-slate-400' : 'text-slate-500'}>
                {m.label}:
              </span>
              <span>{m.value}</span>
            </div>
          ))}
        </div>

        {config.caption && (
          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {config.caption}
          </p>
        )}
      </div>
    </div>
  );
};
