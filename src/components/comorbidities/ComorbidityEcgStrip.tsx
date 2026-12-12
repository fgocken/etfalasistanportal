import React, { useState, useEffect } from 'react';
import { Activity, Eye, EyeOff, Monitor, FileText } from 'lucide-react';
import { ComorbidityEcgStripConfig, EcgStripPatternId } from '../../types/comorbidities';

interface ComorbidityEcgStripProps {
  strips: ComorbidityEcgStripConfig[];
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
const CAL_PULSE_PATH = `M 8 ${BASE_Y} L 20 ${BASE_Y} L 20 40 L 40 40 L 40 ${BASE_Y} L 54 ${BASE_Y}`;

function buildNarrowBeat(x0: number, prPx: number): string {
  const pEnd = x0 + 20; // P dalgası: 100 ms (2,5 küçük kare)
  const qStart = x0 + prPx;
  const qDip = qStart + 3;
  const rPeak = qStart + 8; // +10,5 mm (y = 36)
  const sDip = qStart + 13;
  const jPt = qStart + 16; // Dar QRS: 80 ms (2 küçük kare)
  const tStart = jPt + 16;
  const tEnd = tStart + 30; // T dalgası: 150 ms
  return [
    `L ${x0} ${BASE_Y}`,
    `C ${x0 + 5} ${BASE_Y - 15}, ${x0 + 15} ${BASE_Y - 15}, ${pEnd} ${BASE_Y}`,
    `L ${qStart} ${BASE_Y}`,
    `L ${qDip} ${BASE_Y + 6}`,
    `L ${rPeak} 36`,
    `L ${sDip} ${BASE_Y + 16}`,
    `L ${jPt} ${BASE_Y}`,
    `L ${tStart} ${BASE_Y}`,
    `C ${tStart + 9} ${BASE_Y - 25}, ${tEnd - 9} ${BASE_Y - 25}, ${tEnd} ${BASE_Y}`,
  ].join(' ');
}

function buildWideBeat(x0: number, prPx: number): string {
  // Geniş (infra-Hisiyen) QRS: 140 ms = 3,5 küçük kare = 28 px + hafif çentikli R/S + diskordan T
  const pEnd = x0 + 20;
  const qStart = x0 + prPx;
  const r1 = qStart + 8;
  const notch = qStart + 13;
  const r2 = qStart + 18;
  const sDip = qStart + 24;
  const jPt = qStart + 28; // QRS = 140 ms (28 px)
  const tStart = jPt + 10;
  const tEnd = tStart + 34;
  return [
    `L ${x0} ${BASE_Y}`,
    `C ${x0 + 5} ${BASE_Y - 15}, ${x0 + 15} ${BASE_Y - 15}, ${pEnd} ${BASE_Y}`,
    `L ${qStart} ${BASE_Y}`,
    `L ${qStart + 3} ${BASE_Y + 4}`,
    `L ${r1} 44`,
    `L ${notch} 62`,
    `L ${r2} 40`,
    `L ${sDip} ${BASE_Y + 18}`,
    `L ${jPt} ${BASE_Y + 2}`,
    `L ${tStart} ${BASE_Y + 3}`,
    `C ${tStart + 10} ${BASE_Y + 22}, ${tEnd - 10} ${BASE_Y + 22}, ${tEnd} ${BASE_Y}`,
  ].join(' ');
}

function buildBlockedPWave(x0: number): string {
  const pEnd = x0 + 20;
  return [
    `L ${x0} ${BASE_Y}`,
    `C ${x0 + 5} ${BASE_Y - 15}, ${x0 + 15} ${BASE_Y - 15}, ${pEnd} ${BASE_Y}`,
  ].join(' ');
}

function buildFirstDegreeAvBlockPath(): string {
  // HR = 68/dk (R-R = 176 px = 880 ms), PR = 280 ms (56 px = 7 küçük kare) SABİT
  const beats = [64, 240, 416, 592];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    segments.push(buildNarrowBeat(x0, 56));
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildMobitz1Path(): string {
  // Mobitz Tip I (Wenckebach — 4:3): P-P = 148 px (740 ms · Atriyal hız 81/dk)
  // P1(60): PR 200 ms (40 px) → P2(208): PR 280 ms (56 px) → P3(356): PR 340 ms (68 px)
  // → P4(504): DÜŞEN VURU (QRS yok!) → P5(652): Reset PR 200 ms (40 px)
  const segments: string[] = [
    CAL_PULSE_PATH,
    buildNarrowBeat(60, 40),
    buildNarrowBeat(208, 56),
    buildNarrowBeat(356, 68),
    buildBlockedPWave(504),
    buildNarrowBeat(652, 40),
    `L ${VIEW_W - 8} ${BASE_Y}`,
  ];
  return segments.join(' ');
}

function buildMobitz2Path(): string {
  // Mobitz Tip II (İnfra-Hisiyen): P-P = 156 px (780 ms · Atriyal hız 77/dk)
  // PR = 160 ms (32 px = 4 küçük kare) TAMAMEN SABİT! Geniş QRS (140 ms = 28 px)
  // P1(60): iletildi → P2(216): iletildi → P3(372): ANİ DÜŞEN P → P4(528): iletildi → P5(684): ANİ DÜŞEN P
  const segments: string[] = [
    CAL_PULSE_PATH,
    buildWideBeat(60, 32),
    buildWideBeat(216, 32),
    buildBlockedPWave(372),
    buildWideBeat(528, 32),
    buildBlockedPWave(684),
    `L ${VIEW_W - 8} ${BASE_Y}`,
  ];
  return segments.join(' ');
}

function buildThirdDegreeAvBlockPath(): string {
  // 3. Derece (Tam) AV Blok — AV DİSOSİYASYON!
  // P dalgaları tamamen düzenli: P-P = 148 px (740 ms → Atriyal hız 81/dk): x = 60, 208, 356, 504, 652
  // Geniş ventriküler kaçış QRS'leri (140 ms = 28 px) tamamen bağımsız ve yavaş: R-R = 320 px (1600 ms → KH 38/dk):
  // QRS1 başlangıç x = 112 (T1 bitiş 184), QRS2 başlangıç x = 432 (T2 bitiş 502 — P4 hemen peşinde x=504!)
  const buildWideEscapeOnly = (qStart: number): string => {
    const r1 = qStart + 8;
    const notch = qStart + 13;
    const r2 = qStart + 18;
    const sDip = qStart + 24;
    const jPt = qStart + 28;
    const tStart = jPt + 10;
    const tEnd = tStart + 32;
    return [
      `L ${qStart} ${BASE_Y}`,
      `L ${qStart + 3} ${BASE_Y + 4}`,
      `L ${r1} 44`,
      `L ${notch} 62`,
      `L ${r2} 40`,
      `L ${sDip} ${BASE_Y + 18}`,
      `L ${jPt} ${BASE_Y + 2}`,
      `L ${tStart} ${BASE_Y + 3}`,
      `C ${tStart + 9} ${BASE_Y + 22}, ${tEnd - 9} ${BASE_Y + 22}, ${tEnd} ${BASE_Y}`,
    ].join(' ');
  };

  const segments: string[] = [
    CAL_PULSE_PATH,
    buildBlockedPWave(60),
    buildWideEscapeOnly(112),
    buildBlockedPWave(208),
    buildBlockedPWave(356),
    buildWideEscapeOnly(432),
    buildBlockedPWave(504),
    buildBlockedPWave(652),
    `L ${VIEW_W - 8} ${BASE_Y}`,
  ];
  return segments.join(' ');
}

function buildLbbbV6Path(): string {
  // LBBB — Derivasyon V6 (Lateral): HR = 72/dk (R-R = 168 px = 840 ms)
  // PR = 160 ms (32 px), Septal Q YOK, Geniş çentikli monofazik R-R' ("M"): QRS = 148 ms (30 px ≥ 120 ms!)
  // Uygun diskordan ST depresyonu + derin negatif T dalgası
  const beats = [64, 232, 400, 568];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms
    const r1 = qStart + 8;
    const notch = qStart + 14;
    const r2 = qStart + 21;
    const jPt = qStart + 30; // QRS = 148 ms (30 px)
    const tMid1 = jPt + 18;
    const tMid2 = jPt + 34;
    const tEnd = jPt + 46;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${r1} 42`,
      `L ${notch} 56`,
      `L ${r2} 38`,
      `L ${jPt} ${BASE_Y + 8}`,
      `L ${jPt + 10} ${BASE_Y + 12}`,
      `C ${tMid1} ${BASE_Y + 34}, ${tMid2} ${BASE_Y + 34}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildLbbbV1Path(): string {
  // LBBB — Derivasyon V1 (Sağ Prekordiyal): HR = 72/dk (R-R = 168 px = 840 ms)
  // PR = 160 ms (32 px), Küçük r + derin geniş çentikli S ("W"): QRS = 148 ms (30 px)
  // Uygun diskordan hafif ST elevasyonu (+1,5 mm) + dik pozitif T dalgası
  const beats = [64, 232, 400, 568];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32;
    const rTiny = qStart + 3;
    const s1 = qStart + 11;
    const sNotch = qStart + 17;
    const s2 = qStart + 22;
    const jPt = qStart + 30; // QRS = 148 ms (30 px)
    const tEnd = jPt + 48;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 10}, ${x0 + 15} ${BASE_Y - 10}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${rTiny} ${BASE_Y - 6}`,
      `L ${s1} 186`,
      `L ${sNotch} 174`,
      `L ${s2} 184`,
      `L ${jPt} ${BASE_Y - 11}`,
      `C ${jPt + 14} ${BASE_Y - 30}, ${jPt + 32} ${BASE_Y - 34}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildRbbbV1Path(): string {
  // RBBB — Derivasyon V1 (“M” / Tavşan Kulağı rsR'): HR = 72/dk (R-R = 168 px = 840 ms)
  // PR = 160 ms (32 px), QRS = 144 ms (29 px ≥ 120 ms): dar r → keskin s → yüksek geniş R' + diskordan T↓
  const beats = [64, 232, 400, 568];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32;
    const r1 = qStart + 5;
    const sDip = qStart + 10;
    const rPrime = qStart + 19; // Sağ tavşan kulağı (R' > r!)
    const jPt = qStart + 29; // QRS = 144 ms (29 px)
    const tEnd = jPt + 42;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 11}, ${x0 + 15} ${BASE_Y - 11}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${r1} 84`,
      `L ${sDip} 132`,
      `L ${rPrime} 36`,
      `L ${jPt} ${BASE_Y + 4}`,
      `C ${jPt + 13} ${BASE_Y + 30}, ${jPt + 29} ${BASE_Y + 30}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildRbbbV6Path(): string {
  // RBBB — Derivasyon V6 / I (“W” · Geniş Künt Terminal S Dalgası qRs): HR = 72/dk
  // Normal septal q + keskin R + geniş künt terminal S (> 40 ms) + izoelektrik ST ve dik T (İskemi maskelenmez!)
  const beats = [64, 232, 400, 568];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32;
    const qDip = qStart + 3;
    const rPeak = qStart + 9;
    const sDeep = qStart + 15;
    const sSlur = qStart + 24;
    const jPt = qStart + 29; // QRS = 144 ms (29 px)
    const tStart = jPt + 14;
    const tEnd = tStart + 30;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 6}`,
      `L ${rPeak} 38`,
      `L ${sDeep} 154`,
      `L ${sSlur} 146`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 9} ${BASE_Y - 24}, ${tEnd - 9} ${BASE_Y - 24}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildSinusTachycardiaPath(): string {
  // Sinüs Taşikardisi — Derivasyon II: HR = 136/dk (R-R = 88 px = 11 küçük kare = 440 ms = 2,2 büyük kare!)
  // Her dar QRS (80 ms = 16 px) önünde pozitif sinüs P dalgası (PR = 140 ms = 28 px), tamamen düzenli 1:1 iletim
  const beats = [60, 148, 236, 324, 412, 500, 588, 676];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 16;
    const qStart = x0 + 28; // PR = 140 ms (28 px)
    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 10;
    const tEnd = tStart + 24;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 4} ${BASE_Y - 14}, ${x0 + 12} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 7} ${BASE_Y - 22}, ${tEnd - 7} ${BASE_Y - 22}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function getWaveformPath(patternId: EcgStripPatternId): string {
  switch (patternId) {
    case 'first-degree-av-block':
      return buildFirstDegreeAvBlockPath();
    case 'mobitz-1-av-block':
      return buildMobitz1Path();
    case 'mobitz-2-av-block':
      return buildMobitz2Path();
    case 'third-degree-av-block':
      return buildThirdDegreeAvBlockPath();
    case 'lbbb-v6':
      return buildLbbbV6Path();
    case 'lbbb-v1':
      return buildLbbbV1Path();
    case 'rbbb-v1':
      return buildRbbbV1Path();
    case 'rbbb-v6':
      return buildRbbbV6Path();
    case 'sinus-tachycardia':
      return buildSinusTachycardiaPath();
    default:
      return buildFirstDegreeAvBlockPath();
  }
}

function renderPatternAnnotations(patternId: EcgStripPatternId, theme: StripTheme): React.ReactNode {
  const isMonitor = theme === 'monitor';
  const amberColor = isMonitor ? '#fbbf24' : '#b45309';
  const amberBg = isMonitor ? 'rgba(251, 191, 36, 0.14)' : 'rgba(245, 158, 11, 0.14)';
  const amberText = isMonitor ? '#fde68a' : '#78350f';
  const roseColor = isMonitor ? '#fb7185' : '#be123c';
  const roseBg = isMonitor ? 'rgba(244, 63, 94, 0.18)' : 'rgba(225, 29, 72, 0.13)';
  const roseText = isMonitor ? '#fecdd3' : '#9f1239';
  const skyColor = isMonitor ? '#38bdf8' : '#0369a1';
  const skyBg = isMonitor ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.12)';
  const rrColor = isMonitor ? '#34d399' : '#047857';
  const pillFill = isMonitor ? '#0f172a' : '#ffffff';

  if (patternId === 'first-degree-av-block') {
    return (
      <g>
        <rect x={64} y={88} width={56} height={58} rx={3} fill={amberBg} />
        <line x1={64} y1={90} x2={64} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={120} y1={90} x2={120} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={66} y1={160} x2={118} y2={160} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="64,160 70,157 70,163" fill={amberColor} />
        <polygon points="120,160 114,157 114,163" fill={amberColor} />
        <rect x={36} y={168} width={116} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={94} y={181.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={amberText}>
          PR = 280 ms (&gt;200)
        </text>

        <rect x={240} y={88} width={56} height={58} rx={3} fill={amberBg} />
        <line x1={240} y1={90} x2={240} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={296} y1={90} x2={296} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={242} y1={160} x2={294} y2={160} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="240,160 246,157 246,163" fill={amberColor} />
        <polygon points="296,160 290,157 290,163" fill={amberColor} />
        <rect x={218} y={168} width={100} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={268} y={181.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={amberText}>
          PR = 280 ms (Sabit)
        </text>

        <text x={250} y={96} textAnchor="middle" fontSize="11" fontWeight="800" fill={skyColor}>
          P
        </text>
        <text x={304} y={29} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={skyColor}>
          QRS
        </text>
        <text x={348} y={88} textAnchor="middle" fontSize="11" fontWeight="800" fill={skyColor}>
          T
        </text>

        <line x1={480} y1={16} x2={480} y2={34} stroke={rrColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={656} y1={16} x2={656} y2={34} stroke={rrColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={482} y1={22} x2={654} y2={22} stroke={rrColor} strokeWidth={1.6} />
        <polygon points="480,22 486,19 486,25" fill={rrColor} />
        <polygon points="656,22 650,19 650,25" fill={rrColor} />
        <rect x={498} y={10} width={140} height={18} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={568} y={22.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={rrColor}>
          R–R Düzenli · 1:1 İletim
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'mobitz-1-av-block') {
    const prBars = [
      { x: 60, w: 40, label: 'PR₁: 200 ms' },
      { x: 208, w: 56, label: 'PR₂: 280 ms ↑' },
      { x: 356, w: 68, label: 'PR₃: 340 ms ↑↑' },
      { x: 652, w: 40, label: 'Reset: 200' },
    ];
    return (
      <g>
        {prBars.map((b, i) => {
          const cx = b.x + b.w / 2;
          const pillW = i === 2 ? 92 : i === 3 ? 68 : 82;
          const pillX = Math.min(Math.max(cx - pillW / 2, 12), VIEW_W - pillW - 10);
          return (
            <g key={i}>
              <rect x={b.x} y={92} width={b.w} height={54} rx={3} fill={amberBg} />
              <line x1={b.x} y1={94} x2={b.x} y2={164} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
              <line x1={b.x + b.w} y1={94} x2={b.x + b.w} y2={164} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
              <line x1={b.x + 2} y1={159} x2={b.x + b.w - 2} y2={159} stroke={amberColor} strokeWidth={1.5} />
              <polygon points={`${b.x},159 ${b.x + 5},156 ${b.x + 5},162`} fill={amberColor} />
              <polygon points={`${b.x + b.w},159 ${b.x + b.w - 5},156 ${b.x + b.w - 5},162`} fill={amberColor} />
              <rect x={pillX} y={167} width={pillW} height={19} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
              <text x={pillX + pillW / 2} y={179.8} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={amberText}>
                {b.label}
              </text>
            </g>
          );
        })}

        {/* Düşen P4 dalgası vurgusu (x = 504) */}
        <rect x={498} y={88} width={118} height={58} rx={4} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="3 2" />
        <text x={514} y={99} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={roseColor}>
          P₄
        </text>
        <rect x={500} y={167} width={118} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={559} y={179.8} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          DÜŞEN VURU (QRS Yok!)
        </text>

        {/* Üst özet şeridi */}
        <rect x={156} y={9} width={356} height={19} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={334} y={21.8} textAnchor="middle" fontSize="10" fontWeight="700" fill={amberText}>
          Wenckebach (4:3): PR Progresif Uzar (200 → 280 → 340) → Düşen QRS · Dar QRS
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'mobitz-2-av-block') {
    const fixedBars = [
      { x: 60, w: 32, label: 'PR: 160 (Sabit)' },
      { x: 216, w: 32, label: 'PR: 160 (Sabit)' },
      { x: 528, w: 32, label: 'PR: 160 (Sabit)' },
    ];
    const droppedPs = [
      { x: 372, w: 120, pLabel: 'P₃', badge: 'ANİ DÜŞEN P (Uyarısız!)' },
      { x: 684, w: 66, pLabel: 'P₅', badge: 'DÜŞEN P!' },
    ];
    return (
      <g>
        {fixedBars.map((b, i) => {
          const cx = b.x + b.w / 2;
          const pillW = 88;
          const pillX = Math.max(cx - pillW / 2, 16);
          return (
            <g key={i}>
              <rect x={b.x} y={92} width={b.w} height={54} rx={3} fill={skyBg} />
              <line x1={b.x} y1={94} x2={b.x} y2={164} stroke={skyColor} strokeWidth={1.1} strokeDasharray="3 2" />
              <line x1={b.x + b.w} y1={94} x2={b.x + b.w} y2={164} stroke={skyColor} strokeWidth={1.1} strokeDasharray="3 2" />
              <line x1={b.x + 2} y1={159} x2={b.x + b.w - 2} y2={159} stroke={skyColor} strokeWidth={1.5} />
              <polygon points={`${b.x},159 ${b.x + 5},156 ${b.x + 5},162`} fill={skyColor} />
              <polygon points={`${b.x + b.w},159 ${b.x + b.w - 5},156 ${b.x + b.w - 5},162`} fill={skyColor} />
              <rect x={pillX} y={167} width={pillW} height={19} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1} />
              <text x={pillX + pillW / 2} y={179.8} textAnchor="middle" fontSize="9.4" fontWeight="700" fill={skyColor}>
                {b.label}
              </text>
            </g>
          );
        })}

        {droppedPs.map((d, i) => (
          <g key={i}>
            <rect
              x={d.x - 4}
              y={88}
              width={d.w}
              height={58}
              rx={4}
              fill={roseBg}
              stroke={roseColor}
              strokeWidth={1.1}
              strokeDasharray="3 2"
            />
            <text x={d.x + 10} y={99} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={roseColor}>
              {d.pLabel}
            </text>
            <rect
              x={i === 0 ? d.x - 8 : d.x - 6}
              y={167}
              width={i === 0 ? 128 : 68}
              height={19}
              rx={5}
              fill={pillFill}
              stroke={roseColor}
              strokeWidth={1.2}
            />
            <text
              x={i === 0 ? d.x + 56 : d.x + 28}
              y={179.8}
              textAnchor="middle"
              fontSize="9.4"
              fontWeight="800"
              fill={roseText}
            >
              {d.badge}
            </text>
          </g>
        ))}

        {/* Geniş QRS vurgusu */}
        <text x={106} y={34} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={roseColor}>
          Geniş QRS (140 ms)
        </text>

        {/* Üst uyarı şeridi */}
        <rect x={182} y={9} width={384} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={374} y={21.8} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseText}>
          Mobitz Tip II: PR SABİT (Uzama Yok!) · Ani Düşen P · İnfra-Hisiyen (Class I Pace!)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'third-degree-av-block') {
    const pPositions = [70, 218, 366, 514, 662];
    return (
      <g>
        {/* Tüm P dalgalarını vurgula (kendi düzeninde bağımsız yürüyen P-P = 740 ms) */}
        {pPositions.map((px, i) => (
          <g key={i}>
            <circle cx={px} cy={98} r={8.5} fill={amberBg} stroke={amberColor} strokeWidth={1} />
            <text x={px} y={101.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
              P{i + 1}
            </text>
          </g>
        ))}

        {/* Üstte P-P düzenli kaliper oku (P2 → P3: 218 → 366 = 148 px = 740 ms = 81/dk) */}
        <line x1={218} y1={24} x2={218} y2={88} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <line x1={366} y1={24} x2={366} y2={88} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <line x1={220} y1={28} x2={364} y2={28} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="218,28 224,25 224,31" fill={amberColor} />
        <polygon points="366,28 360,25 360,31" fill={amberColor} />
        <rect x={224} y={8} width={136} height={18} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={292} y={20.5} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={amberText}>
          P–P Düzenli (81/dk)
        </text>

        {/* İkinci P-P eşliği (P4 → P5) */}
        <line x1={514} y1={28} x2={662} y2={28} stroke={amberColor} strokeWidth={1.3} strokeDasharray="4 2" />
        <rect x={516} y={8} width={144} height={18} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={588} y={20.5} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={roseText}>
          AV DİSOSİYASYON (P ≠ QRS)
        </text>

        {/* Altta R-R bağımsız yavaş kaçış kaliperi (QRS1 x=126 → QRS2 x=446 = 320 px = 1600 ms = 38/dk) */}
        <line x1={126} y1={138} x2={126} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={446} y1={138} x2={446} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={128} y1={160} x2={444} y2={160} stroke={roseColor} strokeWidth={1.8} />
        <polygon points="126,160 132,157 132,163" fill={roseColor} />
        <polygon points="446,160 440,157 440,163" fill={roseColor} />
        <rect x={154} y={168} width={264} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={286} y={181.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseText}>
          R–R Düzenli ama YAVAŞ (38/dk · Geniş Kaçış QRS)
        </text>

        {/* Kaçış QRS etiketleri */}
        <text x={126} y={34} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseColor}>
          Kaçış QRS₁
        </text>
        <text x={446} y={34} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseColor}>
          Kaçış QRS₂
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'lbbb-v6') {
    return (
      <g>
        {/* 1. Vuruda QRS genişlik kaliperi (x = 96 → 126 = 30 px = 148 ms ≥ 120 ms!) */}
        <rect x={96} y={34} width={30} height={122} rx={3} fill={roseBg} />
        <line x1={96} y1={140} x2={96} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={126} y1={140} x2={126} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={98} y1={160} x2={124} y2={160} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="96,160 101,157 101,163" fill={roseColor} />
        <polygon points="126,160 121,157 121,163" fill={roseColor} />
        <rect x={54} y={168} width={118} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={113} y={181.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseText}>
          QRS = 148 ms (≥120)
        </text>

        {/* 2. Vuruda Çentikli R ("M") ve Septal Q yokluğu + Diskordan ST↓ / T↓ */}
        <text x={279} y={29} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseColor}>
          Çentikli R–R’ (“M” · Q Yok!)
        </text>
        <rect x={294} y={120} width={48} height={42} rx={4} fill={amberBg} stroke={amberColor} strokeWidth={1} strokeDasharray="3 2" />
        <rect x={252} y={168} width={144} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={324} y={181.5} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={amberText}>
          Uygun Diskordan ST↓ / T↓
        </text>

        {/* Üst özet şeridi */}
        <rect x={410} y={9} width={334} height={19} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1} />
        <text x={577} y={21.8} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={skyColor}>
          V6 (WiLLiaM): Geniş Çentikli R · Septal Q Yok · ST İskemisi Maskelenir!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'lbbb-v1') {
    return (
      <g>
        {/* 1. Vuruda derin geniş S (QRS = 148 ms: x = 96 → 126) */}
        <rect x={96} y={104} width={30} height={86} rx={3} fill={roseBg} />
        <line x1={96} y1={24} x2={96} y2={114} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <line x1={126} y1={24} x2={126} y2={114} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <rect x={54} y={8} width={118} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={113} y={20.8} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseText}>
          Derin Geniş rS (148 ms)
        </text>

        {/* 2. Vuruda Diskordan ST↑ / T↑ (STEMI ile karıştırma — Sgarbossa < %25!) */}
        <rect x={294} y={78} width={48} height={42} rx={4} fill={amberBg} stroke={amberColor} strokeWidth={1} strokeDasharray="3 2" />
        <rect x={228} y={44} width={186} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={321} y={57.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={amberText}>
          Diskordan ST↑ (+1,5 mm · Normal!)
        </text>

        {/* Üst özet şeridi */}
        <rect x={414} y={8} width={330} height={19} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={579} y={20.8} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={amberText}>
          V1 (“W”): Diskordan ST↑ Normaldir · Sgarbossa ST/S ≥ %25 = Akut MI!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'rbbb-v1') {
    return (
      <g>
        {/* 1. Vuruda QRS genişlik kaliperi (x = 96 → 125 = 29 px = 144 ms ≥ 120 ms!) */}
        <rect x={96} y={32} width={29} height={116} rx={3} fill={skyBg} />
        <line x1={96} y1={136} x2={96} y2={166} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={125} y1={136} x2={125} y2={166} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={98} y1={160} x2={123} y2={160} stroke={skyColor} strokeWidth={1.7} />
        <polygon points="96,160 101,157 101,163" fill={skyColor} />
        <polygon points="125,160 120,157 120,163" fill={skyColor} />
        <rect x={54} y={168} width={118} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={113} y={181.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={skyColor}>
          QRS = 144 ms (≥120)
        </text>

        {/* 2. Vuruda rsR' (“M” / Tavşan Kulağı) + Normal Diskordan T↓ */}
        <text x={278} y={29} textAnchor="middle" fontSize="10" fontWeight="800" fill={skyColor}>
          rsR’ (“M” · Tavşan Kulağı)
        </text>
        <rect x={294} y={120} width={44} height={38} rx={4} fill={amberBg} stroke={amberColor} strokeWidth={1} strokeDasharray="3 2" />
        <rect x={246} y={168} width={144} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={318} y={181.5} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={amberText}>
          V1–V3 Diskordan T↓ Normal
        </text>

        {/* Üst özet şeridi */}
        <rect x={410} y={9} width={334} height={19} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1} />
        <text x={577} y={21.8} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={skyColor}>
          V1 (MaRRoW): rsR’ · Kubbe ST↑ Yok (Varsa Brugada Tip 1 Dışla!)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'rbbb-v6') {
    return (
      <g>
        {/* 1. Vuruda Geniş Künt Terminal S Dalgası (x = 111 → 125 = 14 px ≈ 70 ms!) */}
        <rect x={108} y={120} width={18} height={42} rx={3} fill={amberBg} stroke={amberColor} strokeWidth={1} />
        <rect x={48} y={168} width={142} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={119} y={181.5} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={amberText}>
          Geniş Künt Terminal S (&gt;40 ms)
        </text>

        {/* 2. Vuruda Normal Septal q + İzoelektrik ST ve Dik T */}
        <text x={273} y={29} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={rrColor}>
          Normal qR + İzoelektrik ST!
        </text>
        <rect x={254} y={168} width={156} height={20} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={332} y={181.5} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={rrColor}>
          LBBB’den Farkı: STEMI Maskelenmez!
        </text>

        {/* Üst özet şeridi */}
        <rect x={414} y={9} width={330} height={19} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={579} y={21.8} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={rrColor}>
          V6 / DI (“W”): Geniş Künt S · Normal ST–T (Brugada’da Bu S Yoktur!)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'sinus-tachycardia') {
    return (
      <g>
        {/* 2. ve 3. Vurularda Pozitif Sinüs P + Sabit PR (140 ms) vurgusu */}
        {[148, 236].map((x0, i) => (
          <g key={i}>
            <circle cx={x0 + 8} cy={100} r={7.5} fill={amberBg} stroke={amberColor} strokeWidth={1} />
            <text x={x0 + 8} y={103.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
              P
            </text>
          </g>
        ))}
        <rect x={116} y={168} width={164} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={198} y={181.5} textAnchor="middle" fontSize="9.6" fontWeight="700" fill={amberText}>
          1:1 Sinüs P · PR 140 ms · Dar QRS
        </text>

        {/* 4. ve 5. R tepeleri arası (x = 360 → 448 = 88 px = 440 ms = 2,2 büyük kare → 136/dk!) */}
        <line x1={360} y1={136} x2={360} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={448} y1={136} x2={448} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={362} y1={160} x2={446} y2={160} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="360,160 366,157 366,163" fill={roseColor} />
        <polygon points="448,160 442,157 442,163" fill={roseColor} />
        <rect x={324} y={168} width={182} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={415} y={181.5} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          R–R = 440 ms (KH: 136/dk &gt;100)
        </text>

        {/* Üst uyarı şeridi */}
        <rect x={122} y={8} width={526} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={385} y={20.8} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          Sinüs Taşikardisi: ÖNCE ALTTA YATAN NEDENİ TEDAVİ ET! (KH ≈ 150’de 2:1 Flutter Dışla!)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  return null;
}

export const ComorbidityEcgStrip: React.FC<ComorbidityEcgStripProps> = ({ strips, isDark }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [theme, setTheme] = useState<StripTheme>(isDark ? 'monitor' : 'paper');
  const [showCalipers, setShowCalipers] = useState(true);

  const stripsKey = strips.map((s) => s.patternId).join('|');
  useEffect(() => {
    setActiveIdx(0);
  }, [stripsKey]);

  const config = strips[activeIdx] || strips[0];
  if (!config) return null;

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
      {/* Çoklu Şerit Sekme Barı (örn. Mobitz Tip I vs Mobitz Tip II) */}
      {strips.length > 1 && (
        <div
          className={`px-3.5 sm:px-4 pt-2.5 pb-2 border-b flex flex-wrap items-center gap-1.5 ${
            isDark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200/80 bg-slate-100/70'
          }`}
        >
          <span className={`text-[11px] font-bold mr-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            EKG Karşılaştırma:
          </span>
          {strips.map((strip, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={strip.patternId}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200 shadow-xs'
                      : 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                    : isDark
                      ? 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                }`}
              >
                {strip.tabLabel || strip.title}
              </button>
            );
          })}
        </div>
      )}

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
            <pattern id={smallGridId} width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke={isMonitor ? '#0d2635' : '#fecdd3'}
                strokeWidth="0.65"
              />
            </pattern>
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

          <rect width={VIEW_W} height={VIEW_H} fill={isMonitor ? '#06111c' : '#fff5f5'} />
          <rect width={VIEW_W} height={VIEW_H} fill={`url(#${largeGridId})`} />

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

          <path
            d={waveformPath}
            fill="none"
            stroke={isMonitor ? '#34d399' : '#0f172a'}
            strokeWidth={isMonitor ? '2.1' : '1.9'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {showCalipers && renderPatternAnnotations(config.patternId, theme)}

          <text
            x={VIEW_W - 10}
            y={VIEW_H - 6}
            textAnchor="end"
            fontSize="9"
            fontWeight="600"
            fill={isMonitor ? '#64748b' : '#9f1239'}
            opacity="0.85"
          >
            25 mm/sn · 10 mm/mV · 1 küçük kare = 40 ms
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
