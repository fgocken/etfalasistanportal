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

function buildPrematureAtrialContractionsPath(): string {
  // Prematüre Atriyal Kontraksiyon (PAC / AES) — Derivasyon II:
  // Bazal sinüs ritmi: KH = 75/dk (R-R = 160 px = 800 ms = 4,0 büyük kare)
  // 1. & 2. vurular normal sinüs (R1 = 104, R2 = 264)
  // 3. vuru ERKEN PAC: farklı morfolojide (sivri-bifazik) ektopik P' (x = 336) + dar supraventriküler QRS (R3 = 376; R2-R3 = 560 ms)
  // 4. vuru NON-KOMPANSATUAR DURAKLAMA sonrası sinüs (R4 = 548; R2-R4 = 1420 ms < 2×800 = 1600 ms → SA düğüm reset!)
  // 5. vuru normal sinüs ritmine dönüş (R5 = 708; R4-R5 = 800 ms)
  const segments: string[] = [CAL_PULSE_PATH];

  const pushSinusBeat = (x0: number, shortT = false) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms (32 px)
    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 14;
    const tEnd = shortT ? tStart + 22 : tStart + 32;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 8} ${BASE_Y - 24}, ${tEnd - 8} ${BASE_Y - 24}, ${tEnd} ${BASE_Y}`
    );
  };

  // Beat 1 & Beat 2: Normal Sinüs (R1 = 104, R2 = 264; R-R = 160 px = 800 ms)
  pushSinusBeat(64);
  pushSinusBeat(224);

  // Beat 3: Erken PAC — Ektopik sivri-bifazik P' (x = 336..356) + Dar QRS (R3 = 376)
  const pacX = 336;
  const pacQ = pacX + 32; // PR = 160 ms (32 px)
  segments.push(
    `L ${pacX} ${BASE_Y}`,
    `Q ${pacX + 6} ${BASE_Y - 22}, ${pacX + 11} ${BASE_Y}`,
    `Q ${pacX + 15} ${BASE_Y + 8}, ${pacX + 19} ${BASE_Y}`,
    `L ${pacQ} ${BASE_Y}`,
    `L ${pacQ + 2} ${BASE_Y + 5}`,
    `L ${pacQ + 8} 36`,
    `L ${pacQ + 13} ${BASE_Y + 15}`,
    `L ${pacQ + 16} ${BASE_Y}`,
    `L ${pacQ + 30} ${BASE_Y}`,
    `C ${pacQ + 38} ${BASE_Y - 24}, ${pacQ + 54} ${BASE_Y - 24}, ${pacQ + 62} ${BASE_Y}`
  );

  // Beat 4 (Non-kompansatuar duraklama sonrası: R4 = 548) & Beat 5 (Normal sinüs devamı: R5 = 708)
  pushSinusBeat(508);
  pushSinusBeat(668, true);

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildSvtAvnrtPath(): string {
  // Supraventriküler Taşikardi (Tipik Yavaş-Hızlı AVNRT) — Derivasyon II:
  // KH = 188/dk (R-R = 64 px = 8 küçük kare = 320 ms = 1,6 büyük kare → tamamen düzenli!)
  // QRS önünde görülebilir sinüs P dalgası YOK; dar QRS (80 ms = 16 px) sonunda retrograd P' ("pseudo-S") çentiği
  const beats = [64, 128, 192, 256, 320, 384, 448, 512, 576, 640, 704];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((qStart) => {
    const qDip = qStart + 2;
    const rPeak = qStart + 7;
    const sDip = qStart + 12; // Dar QRS + belirgin retrograd P' (pseudo-S) defleksiyonu
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 6;
    const tEnd = tStart + 22; // T bitişi qStart + 44 → sonraki QRS'e 20 px düz izoelektrik çizgi (sinüs P yok!)
    segments.push(
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 4}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 18}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 6} ${BASE_Y - 21}, ${tEnd - 6} ${BASE_Y - 21}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildWpwPreexcitationPath(): string {
  // Wolff-Parkinson-White (WPW) Bazal Sinüs Ritmi — Derivasyon II / V5:
  // KH = 75/dk (R-R = 160 px = 800 ms)
  // Klasik WPW Triadı:
  // 1) Kısa PR = 100 ms (20 px = 2,5 küçük kare → düz PR segmenti YOK!)
  // 2) Delta (Δ) dalgası: QRS başlangıcında belirgin eğik/yavaş çıkış (12 px = 60 ms)
  // 3) Geniş QRS = 140 ms (28 px > 120 ms) + sekonder diskordan ST-T depresyonu / T negatifliği
  const beats = [72, 232, 392, 552];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    const pEnd = x0 + 18;
    const deltaStart = x0 + 20; // PR = 100 ms (20 px)
    const deltaEnd = x0 + 32; // Belirgin eğik Delta (Δ) dalgası (60 ms)
    const rPeak = x0 + 38; // Normal hızlı His-Purkinje çıkışı
    const sDip = x0 + 44;
    const jPt = x0 + 48; // Geniş QRS = 28 px = 140 ms
    const tStart = x0 + 54;
    const tEnd = x0 + 96; // Sekonder diskordan negatif T dalgası
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 4} ${BASE_Y - 14}, ${x0 + 14} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${deltaStart} ${BASE_Y}`,
      `Q ${deltaStart + 6} ${BASE_Y - 12}, ${deltaEnd} ${BASE_Y - 36}`,
      `L ${rPeak} 34`,
      `L ${sDip} ${BASE_Y + 9}`,
      `L ${jPt} ${BASE_Y + 4}`,
      `L ${tStart} ${BASE_Y + 6}`,
      `C ${tStart + 12} ${BASE_Y + 26}, ${tEnd - 10} ${BASE_Y + 24}, ${tEnd} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildWpwPreexcitedAfPath(): string {
  // Pre-Eksite Atriyal Fibrilasyon ("FBI": Fast · Broad · Irregular) — Derivasyon II:
  // Düzensiz düzensiz R-R, çok hızlı (en kısa pre-eksite R-R = 220 ms < 250 ms → VF RİSKİ!),
  // P dalgası yok, atımdan atıma genişlik ve amplitüdü değişen geniş füzyon QRS kompleksleri!
  const beats: Array<{ x: number; w: number; peakY: number; sY: number }> = [
    { x: 64, w: 30, peakY: 42, sY: 144 },
    { x: 122, w: 34, peakY: 34, sY: 148 },
    { x: 172, w: 26, peakY: 52, sY: 138 },
    { x: 248, w: 34, peakY: 36, sY: 150 },
    { x: 302, w: 30, peakY: 44, sY: 144 },
    { x: 344, w: 34, peakY: 32, sY: 152 }, // Beat 5 (r=316) → Beat 6 (r=360) = 44 px = 220 ms (<250 ms SPERRI!)
    { x: 408, w: 28, peakY: 48, sY: 140 },
    { x: 486, w: 36, peakY: 34, sY: 150 },
    { x: 538, w: 30, peakY: 40, sY: 146 },
    { x: 586, w: 34, peakY: 34, sY: 150 },
    { x: 656, w: 28, peakY: 46, sY: 142 },
    { x: 706, w: 32, peakY: 38, sY: 146 },
  ];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach(({ x, w, peakY, sY }, idx) => {
    const deltaX = x + Math.round(w * 0.36);
    const rX = x + Math.round(w * 0.48);
    const sX = x + Math.round(w * 0.78);
    const jX = x + w;
    // Fibrilatuar düzensiz taban çizgisi (P dalgası yok)
    if (idx > 0) {
      const prevEnd = beats[idx - 1].x + beats[idx - 1].w;
      const mid = Math.round((prevEnd + x) / 2);
      if (x - prevEnd > 14) {
        segments.push(`Q ${mid - 4} ${BASE_Y + 4}, ${mid} ${BASE_Y - 3}`, `Q ${mid + 4} ${BASE_Y + 3}, ${x} ${BASE_Y}`);
      } else {
        segments.push(`L ${x} ${BASE_Y}`);
      }
    } else {
      segments.push(`L ${x} ${BASE_Y}`);
    }
    segments.push(
      `Q ${x + 5} ${BASE_Y - 14}, ${deltaX} ${BASE_Y - 34}`,
      `L ${rX} ${peakY}`,
      `L ${sX} ${sY}`,
      `L ${jX} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildMultifocalAtrialTachycardiaPath(): string {
  // Multifokal Atriyal Taşikardi (MAT) — Derivasyon II:
  // KH ≈ 125/dk (düzensiz düzensiz R-R: 420–530 ms), dar QRS (80 ms)
  // Aynı derivasyonda ≥ 3 belirgin farklı P' morfolojisi + değişken PR + aralarında düz izoelektrik çizgi (f-dalgası yok!):
  //   tip 1 (P1): Sivri/yüksek P' (PR = 130 ms = 26 px)
  //   tip 2 (P2): Geniş alçak kubbe P' (PR = 180 ms = 36 px)
  //   tip 3 (P3): Negatif / ters P' (PR = 110 ms = 22 px)
  const beats: Array<{ pStart: number; pType: 1 | 2 | 3 }> = [
    { pStart: 62, pType: 1 },
    { pStart: 152, pType: 2 },
    { pStart: 250, pType: 3 },
    { pStart: 352, pType: 1 },
    { pStart: 440, pType: 3 },
    { pStart: 524, pType: 2 },
    { pStart: 640, pType: 1 },
  ];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach(({ pStart, pType }) => {
    let qStart = pStart + 26;
    segments.push(`L ${pStart} ${BASE_Y}`);
    if (pType === 1) {
      // P1: Sivri, yüksek P' (PR = 130 ms = 26 px)
      qStart = pStart + 26;
      segments.push(`L ${pStart + 8} ${BASE_Y - 21}`, `L ${pStart + 16} ${BASE_Y}`);
    } else if (pType === 2) {
      // P2: Alçak, geniş kubbe P' (PR = 180 ms = 36 px)
      qStart = pStart + 36;
      segments.push(`C ${pStart + 5} ${BASE_Y - 10}, ${pStart + 15} ${BASE_Y - 10}, ${pStart + 20} ${BASE_Y}`);
    } else {
      // P3: Negatif (ters) ektopik P' (PR = 110 ms = 22 px)
      qStart = pStart + 22;
      segments.push(`C ${pStart + 4} ${BASE_Y + 13}, ${pStart + 12} ${BASE_Y + 13}, ${pStart + 16} ${BASE_Y}`);
    }

    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 8;
    const tEnd = tStart + 24;
    segments.push(
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 38`,
      `L ${sDip} ${BASE_Y + 14}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 7} ${BASE_Y - 20}, ${tEnd - 7} ${BASE_Y - 20}, ${tEnd} ${BASE_Y}`
    );
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildAtrialFibrillationPath(): string {
  // Atriyal Fibrilasyon (AF — Hızlı Ventrikül Yanıtlı / RVR) — Derivasyon II:
  // Ortalama KH ≈ 115/dk · Tamamen düzensiz düzensiz R-R (380 · 590 · 430 · 720 · 400 · 600 ms)
  // Sinüs P dalgası YOK — taban çizgisinde sürekli ince kaotik fibrilasyon (f) dalgaları + dar QRS (80 ms)
  const qStarts = [72, 148, 266, 352, 496, 576, 696];
  const segments: string[] = [CAL_PULSE_PATH];

  // İki nokta arasına düzensiz fibrilasyon (f) dalgaları çizer (P dalgası yok!)
  const pushFibrillatoryBaseline = (xFrom: number, xTo: number, seed: number) => {
    let x = xFrom;
    let i = seed;
    const offsets = [-4, 3, -5, 4, -3, 5, -4, 2, -5, 3];
    while (x + 10 < xTo) {
      const step = i % 3 === 0 ? 11 : 9;
      const nextX = Math.min(x + step, xTo);
      const midX = (x + nextX) / 2;
      const dy = offsets[i % offsets.length];
      segments.push(`Q ${midX} ${BASE_Y + dy}, ${nextX} ${BASE_Y + (dy > 0 ? -1 : 1)}`);
      x = nextX;
      i++;
    }
    segments.push(`L ${xTo} ${BASE_Y}`);
  };

  let cursorX = 54;
  qStarts.forEach((qStart, idx) => {
    pushFibrillatoryBaseline(cursorX, qStart, idx * 3 + 1);
    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 8;
    const tEnd = tStart + 20;
    segments.push(
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 6} ${BASE_Y - 21}, ${tEnd - 6} ${BASE_Y - 21}, ${tEnd} ${BASE_Y}`
    );
    cursorX = tEnd;
  });

  pushFibrillatoryBaseline(cursorX, VIEW_W - 8, 5);
  return segments.join(' ');
}

function buildAtrialFlutterPath(): string {
  // Tipik Atriyal Flutter (4:1 İletim) — Derivasyon II:
  // Atriyal hız = 300/dk (her testere dişi F dalgası = 40 px = 200 ms = 1,0 büyük kare!)
  // Ventrikül hızı = 75/dk (R-R = 160 px = 800 ms = 4,0 büyük kare; her QRS arasında 3 net negatif testere dişi F dalgası!)
  const segments: string[] = [CAL_PULSE_PATH, `L 60 ${BASE_Y - 7}`];
  const qrsCycles = new Set([1, 5, 9, 13]);

  for (let c = 0; c < 17; c++) {
    const x0 = 60 + c * 40;
    if (qrsCycles.has(c)) {
      // Dar QRS (80 ms = 16 px) testere dişi taban üzerine biner, ardından F çıkışı sürer
      segments.push(
        `L ${x0} ${BASE_Y}`,
        `L ${x0 + 2} ${BASE_Y + 5}`,
        `L ${x0 + 8} 36`,
        `L ${x0 + 13} ${BASE_Y + 15}`,
        `L ${x0 + 16} ${BASE_Y + 4}`,
        `L ${x0 + 26} ${BASE_Y + 15}`,
        `L ${x0 + 40} ${BASE_Y - 7}`
      );
    } else {
      // Klasik DII negatif testere dişi F dalgası (yavaş iniş → keskin çıkış, izoelektrik çizgi yok!)
      segments.push(
        `Q ${x0 + 14} ${BASE_Y + 2}, ${x0 + 26} ${BASE_Y + 15}`,
        `L ${x0 + 40} ${BASE_Y - 7}`
      );
    }
  }
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildAtrialFlutter2to1Path(): string {
  // 2:1 Atriyal Flutter ("150/dk Tuzağı!") — Derivasyon II:
  // Atriyal hız = 300/dk (F-F = 40 px = 200 ms) · Ventrikül hızı = TAM 150/dk (R-R = 80 px = 400 ms = 2,0 büyük kare!)
  // Her 2 testere dişi F dalgasının 1'i QRS içine gizlenir, diğeri ST-T arasında keskin çentik oluşturur
  const segments: string[] = [CAL_PULSE_PATH, `L 60 ${BASE_Y - 7}`];
  const qrsCycles = new Set([1, 3, 5, 7, 9, 11, 13, 15]);

  for (let c = 0; c < 17; c++) {
    const x0 = 60 + c * 40;
    if (qrsCycles.has(c)) {
      segments.push(
        `L ${x0} ${BASE_Y}`,
        `L ${x0 + 2} ${BASE_Y + 5}`,
        `L ${x0 + 8} 36`,
        `L ${x0 + 13} ${BASE_Y + 15}`,
        `L ${x0 + 16} ${BASE_Y + 3}`,
        `L ${x0 + 26} ${BASE_Y + 14}`,
        `L ${x0 + 40} ${BASE_Y - 8}`
      );
    } else {
      segments.push(
        `Q ${x0 + 14} ${BASE_Y + 2}, ${x0 + 26} ${BASE_Y + 15}`,
        `L ${x0 + 40} ${BASE_Y - 7}`
      );
    }
  }
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildPrematureVentricularComplexesPath(): string {
  // Prematüre Ventriküler Kompleks (PVC / VES) — Derivasyon II:
  // Bazal sinüs ritmi: KH = 75/dk (R-R = 160 px = 800 ms = 4,0 büyük kare; 2×R-R = 320 px = 1600 ms)
  // Beat 1 (R1 = 104) & Beat 2 (R2 = 264): Normal dar QRS'li sinüs vuruları
  // Beat 3 (PVC, x = 342..374): Önde P YOK · Geniş çentikli garip QRS (160 ms = 32 px) + derin diskordan negatif T!
  // Beat 4 (R4 = 584): TAM KOMPANSATUAR DURAKLAMA (R2–R4 = 584 − 264 = 320 px = 1600 ms = TAM 2×R-R!)
  const segments: string[] = [CAL_PULSE_PATH];

  const pushSinusBeat = (x0: number) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms
    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms
    const tStart = jPt + 14;
    const tEnd = tStart + 32;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 8} ${BASE_Y - 24}, ${tEnd - 8} ${BASE_Y - 24}, ${tEnd} ${BASE_Y}`
    );
  };

  // Beat 1 (R1 = 104) & Beat 2 (R2 = 264)
  pushSinusBeat(64);
  pushSinusBeat(224);

  // Beat 3: Erken PVC (x = 342 → 374 = 32 px = 160 ms geniş garip QRS · önde P yok · derin diskordan T!)
  segments.push(
    `L 342 ${BASE_Y}`,
    `Q 349 ${BASE_Y - 28}, 354 32`,
    `L 360 46`,
    `L 365 28`,
    `L 374 ${BASE_Y + 14}`,
    `Q 388 ${BASE_Y + 38}, 404 ${BASE_Y + 30}`,
    `Q 416 ${BASE_Y + 18}, 426 ${BASE_Y}`
  );

  // Beat 4: Tam Kompansatuar Duraklama sonrası Sinüs (x0 = 544 → R4 = 584; R2–R4 = 320 px = 1600 ms = 2×800 ms!)
  pushSinusBeat(544);

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildVtMonomorphicPath(): string {
  // Monomorfik Ventriküler Taşikardi (VT) — Derivasyon II:
  // KH = 188/dk (R-R = 64 px = 320 ms = 1,6 büyük kare → tamamen düzenli!)
  // Tek tip geniş, garip QRS (160 ms = 32 px > 120 ms) + derin diskordan ST-T çukuru
  // 5. vuru sonrası çukurda bağımsız P dalgası çentiği (AV Disosiasyonu — VT için patognomonik!)
  const beats = [64, 128, 192, 256, 320, 384, 448, 512, 576, 640, 704];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach((x0, idx) => {
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `Q ${x0 + 7} ${BASE_Y - 34}, ${x0 + 14} 34`,
      `L ${x0 + 22} 44`,
      `L ${x0 + 32} ${BASE_Y + 22}`
    );
    if (idx === 4) {
      // AV Disosiasyonu: bağımsız sinüs P çentiği (x = 368..378)
      segments.push(
        `Q ${x0 + 40} ${BASE_Y + 34}, ${x0 + 46} ${BASE_Y + 14}`,
        `Q ${x0 + 51} ${BASE_Y - 3}, ${x0 + 56} ${BASE_Y + 12}`,
        `L ${x0 + 64} ${BASE_Y}`
      );
    } else if (idx < beats.length - 1) {
      segments.push(`Q ${x0 + 44} ${BASE_Y + 36}, ${x0 + 56} ${BASE_Y + 8}`);
    } else {
      segments.push(`Q ${x0 + 40} ${BASE_Y + 32}, ${x0 + 44} ${BASE_Y}`);
    }
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildVtPolymorphicPath(): string {
  // Polimorfik Ventriküler Taşikardi (PMVT / Torsades benzeri değişken aks) — Derivasyon II:
  // Hızlı (~220–260/dk), düzensiz, atımdan atıma genişliği, amplitüdü ve ekseni dönen geniş QRS kompleksleri!
  const cycles: Array<[number, number, number, number, number]> = [
    [60, 84, 108, 44, 148],
    [108, 130, 152, 32, 154],
    [152, 176, 200, 46, 146],
    [200, 222, 244, 78, 138],
    [244, 266, 288, 98, 148],
    [288, 312, 336, 90, 162],
    [336, 360, 384, 84, 166],
    [384, 406, 428, 92, 152],
    [428, 452, 476, 58, 142],
    [476, 500, 524, 32, 152],
    [524, 548, 572, 38, 150],
    [572, 594, 616, 74, 140],
    [616, 640, 664, 92, 162],
    [664, 688, 712, 86, 164],
    [712, 728, 744, 62, 142],
  ];
  const segments: string[] = [CAL_PULSE_PATH, `L 60 ${BASE_Y}`];
  cycles.forEach(([x0, xm, x1, yPeak, yTrough]) => {
    const q1 = Math.round((x0 + xm) / 2);
    const q2 = Math.round((xm + x1) / 2);
    segments.push(
      `Q ${q1} ${yPeak}, ${xm} ${Math.round((yPeak + yTrough) / 2)}`,
      `Q ${q2} ${yTrough}, ${x1} ${BASE_Y}`
    );
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildVfCoarsePath(): string {
  // Kaba Ventriküler Fibrilasyon (Coarse VF) — Derivasyon II:
  // Organize P, QRS veya T dalgası YOK · Yüksek amplitüdlü (> 3 mm / 0,3 mV) tamamen kaotik düzensiz dalgalanma!
  const pts: Array<[number, number, number, number]> = [
    [68, 62, 82, 148],
    [94, 166, 108, 76],
    [122, 42, 138, 136],
    [150, 168, 164, 88],
    [176, 52, 192, 152],
    [206, 164, 218, 64],
    [232, 38, 248, 142],
    [262, 170, 276, 82],
    [292, 48, 306, 146],
    [320, 162, 334, 72],
    [348, 40, 364, 154],
    [378, 168, 392, 86],
    [406, 56, 422, 144],
    [436, 166, 450, 62],
    [464, 44, 480, 150],
    [496, 164, 510, 78],
    [526, 46, 542, 148],
    [556, 170, 570, 84],
    [584, 50, 600, 142],
    [614, 162, 628, 68],
    [642, 40, 658, 152],
    [674, 166, 688, 80],
    [704, 54, 720, 144],
    [734, 158, 748, 114],
  ];
  const segments: string[] = [CAL_PULSE_PATH, `L 58 ${BASE_Y}`];
  pts.forEach(([cx, cy, ex, ey]) => {
    segments.push(`Q ${cx} ${cy}, ${ex} ${ey}`);
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildVfFinePath(): string {
  // İnce Ventriküler Fibrilasyon (Fine VF — "Asistol Tuzağı!") — Derivasyon II:
  // Çok düşük amplitüdlü (1–2 mm / 0,1–0,2 mV) kaotik düzensiz titreşim — tek derivasyonda asistol sanılabilir!
  const pts: Array<[number, number, number, number]> = [
    [66, 108, 78, 128],
    [90, 134, 102, 112],
    [114, 104, 126, 126],
    [138, 133, 150, 114],
    [164, 107, 176, 130],
    [188, 135, 200, 110],
    [214, 105, 226, 128],
    [238, 134, 250, 113],
    [262, 108, 276, 129],
    [288, 134, 300, 111],
    [314, 106, 326, 127],
    [340, 133, 352, 112],
    [364, 107, 378, 130],
    [390, 135, 402, 114],
    [416, 106, 428, 128],
    [442, 134, 454, 111],
    [468, 105, 480, 129],
    [492, 133, 506, 113],
    [518, 108, 530, 128],
    [544, 135, 556, 112],
    [570, 106, 582, 129],
    [594, 134, 608, 113],
    [620, 107, 632, 128],
    [646, 134, 658, 112],
    [672, 106, 684, 129],
    [698, 133, 710, 114],
    [724, 108, 738, 126],
  ];
  const segments: string[] = [CAL_PULSE_PATH, `L 58 ${BASE_Y}`];
  pts.forEach(([cx, cy, ex, ey]) => {
    segments.push(`Q ${cx} ${cy}, ${ex} ${ey}`);
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildSinusBradycardiaPath(): string {
  // Sinüs Bradikardisi — Derivasyon II:
  // KH = 43 atım/dk (< 60/dk · R-R = 280 px = 1400 ms = TAM 7,0 büyük kare!)
  // Her dar QRS (80 ms = 16 px) öncesinde pozitif normal sinüs P dalgası ve sabit normal PR (160 ms = 32 px), 1:1 iletim
  const beats = [64, 344, 624];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms (32 px)
    const qDip = qStart + 2;
    const rPeak = qStart + 8;
    const sDip = qStart + 13;
    const jPt = qStart + 16; // Dar QRS = 80 ms (16 px)
    const tStart = jPt + 14;
    const tEnd = tStart + 32;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qDip} ${BASE_Y + 5}`,
      `L ${rPeak} 36`,
      `L ${sDip} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 8} ${BASE_Y - 24}, ${tEnd - 8} ${BASE_Y - 24}, ${tEnd} ${BASE_Y}`
    );
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildSickSinusSyndromePath(): string {
  // Hasta Sinüs Sendromu (SSS — Sinüs Duraklaması / Arresti + Kavşak Kaçış Vurusu) — Derivasyon II:
  // Beat 1 (R1 = 104) & Beat 2 (R2 = 244, R-R = 700 ms): Normal sinüs vuruları
  // Ardından > 2,0 saniyelik düz izoelektrik SİNÜS DURAKLAMASI (P dalgası YOK! x = 298 → 640; R2-R3 = 2020 ms!)
  // Beat 3 (qStart = 640, R3 = 648): Önde P dalgası olmayan dar QRS'li KAVŞAK KAÇIŞ VURUSU!
  const segments: string[] = [CAL_PULSE_PATH];

  const pushSinusBeat = (x0: number) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qStart + 2} ${BASE_Y + 5}`,
      `L ${qStart + 8} 36`,
      `L ${qStart + 13} ${BASE_Y + 15}`,
      `L ${qStart + 16} ${BASE_Y}`,
      `L ${qStart + 30} ${BASE_Y}`,
      `C ${qStart + 38} ${BASE_Y - 24}, ${qStart + 54} ${BASE_Y - 24}, ${qStart + 62} ${BASE_Y}`
    );
  };

  pushSinusBeat(64);
  pushSinusBeat(204);

  // Uzun düz izoelektrik sinüs duraklaması / arresti (x = 298 → 640, P YOK!)
  // Beat 3: Kavşak kaçış vurusu (önde P yok, dar QRS qStart = 640 → R3 = 648)
  const escQ = 640;
  segments.push(
    `L ${escQ} ${BASE_Y}`,
    `L ${escQ + 2} ${BASE_Y + 5}`,
    `L ${escQ + 8} 38`,
    `L ${escQ + 13} ${BASE_Y + 15}`,
    `L ${escQ + 16} ${BASE_Y}`,
    `L ${escQ + 30} ${BASE_Y}`,
    `C ${escQ + 38} ${BASE_Y - 22}, ${escQ + 54} ${BASE_Y - 22}, ${escQ + 62} ${BASE_Y}`,
    `L ${VIEW_W - 8} ${BASE_Y}`
  );
  return segments.join(' ');
}

function buildLongQtBaselinePath(): string {
  // Uzun QT Sendromu (Bazal Sinüs Ritmi — QTc = 540 ms > 500 ms) — Derivasyon II:
  // KH = 60/dk (R-R = 200 px = 1000 ms = 5,0 büyük kare → QTc = QT / √1,0 = QT!)
  // Her vuruda belirgin uzun izoelektrik ST + geniş gecikmiş T dalgası: QT = 108 px = 540 ms (> ½ R-R!)
  const beats = [64, 264, 464];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms
    const jPt = qStart + 16; // Dar QRS = 80 ms
    const tStart = qStart + 64; // Uzun düz ST segmenti!
    const tEnd = qStart + 108; // QT = 108 px = 540 ms (R-R = 1000 ms → QTc = 540 ms!)
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 14}, ${x0 + 15} ${BASE_Y - 14}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${qStart + 2} ${BASE_Y + 5}`,
      `L ${qStart + 8} 36`,
      `L ${qStart + 13} ${BASE_Y + 15}`,
      `L ${jPt} ${BASE_Y}`,
      `L ${tStart} ${BASE_Y}`,
      `C ${tStart + 11} ${BASE_Y - 26}, ${tEnd - 11} ${BASE_Y - 26}, ${tEnd} ${BASE_Y}`
    );
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildTorsadesLongQtPath(): string {
  // Torsades de Pointes ("Noktaların Dönüşü") — Derivasyon II:
  // 1. vuru: Uzun QT'li sinüs vurusu (qStart = 92, gecikmiş T tepesi x = 172)
  // x = 184: Uzun T dalgasının inen koluna düşen R-on-T PVC → dönen iğcik (spindle) şeklinde Torsades de Pointes!
  const segments: string[] = [
    CAL_PULSE_PATH,
    `L 60 ${BASE_Y}`,
    `C 65 ${BASE_Y - 14}, 75 ${BASE_Y - 14}, 80 ${BASE_Y}`,
    `L 92 ${BASE_Y}`,
    `L 94 ${BASE_Y + 5}`,
    `L 100 36`,
    `L 105 ${BASE_Y + 15}`,
    `L 108 ${BASE_Y}`,
    `L 150 ${BASE_Y}`,
    `Q 168 ${BASE_Y - 28}, 182 ${BASE_Y - 14}`, // R-on-T: T dalgası bitmeden erken PVC!
  ];

  // İğcik şeklinde ekseni dönen Torsades kompleksleri (x = 182 → 746)
  const spindles: Array<[number, number, number, number, number]> = [
    [182, 206, 230, 34, 152],
    [230, 254, 278, 30, 156],
    [278, 300, 322, 54, 144],
    [322, 344, 366, 86, 138], // 1. Düğüm (twist!)
    [366, 388, 410, 96, 152],
    [410, 434, 458, 86, 166],
    [458, 482, 506, 84, 168], // Negatif dominant iğcik
    [506, 528, 550, 92, 150],
    [550, 572, 594, 72, 140], // 2. Düğüm (twist!)
    [594, 618, 642, 38, 150],
    [642, 666, 690, 30, 156],
    [690, 714, 738, 44, 148],
  ];
  spindles.forEach(([x0, xm, x1, yP, yT]) => {
    const q1 = Math.round((x0 + xm) / 2);
    const q2 = Math.round((xm + x1) / 2);
    segments.push(
      `Q ${q1} ${yP}, ${xm} ${Math.round((yP + yT) / 2)}`,
      `Q ${q2} ${yT}, ${x1} ${BASE_Y}`
    );
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildBrugadaType1Path(): string {
  // Brugada Sendromu Tip 1 (Tanısal Koved / Çadır Tarzı ST Elevasyonu) — Sağ Prekordiyal V1–V2:
  // KH = 60/dk (R-R = 200 px = 1000 ms)
  // Patognomonik Tip 1 triad: rSr' benzeri yüksek J noktası (≥ 2 mm; burada ~4 mm / y = 84) +
  // dışbükey eğik inen "Koved" ST elevasyonu + derin simetrik negatif T dalgası!
  const beats = [76, 276, 476];
  const segments: string[] = [CAL_PULSE_PATH];

  beats.forEach((x0) => {
    const pEnd = x0 + 20;
    const qStart = x0 + 32; // PR = 160 ms
    const rPeak = qStart + 7; // İlk r tepesi
    const notchX = qStart + 13;
    const jPeakX = qStart + 20; // Yüksek J noktası (y = 84 → bazalden 36 px = 4,5 mm > 2 mm!)
    const stMidX = qStart + 42;
    const tTroughX = qStart + 62; // Derin simetrik negatif T (y = 148)
    const tEnd = qStart + 82;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `C ${x0 + 5} ${BASE_Y - 12}, ${x0 + 15} ${BASE_Y - 12}, ${pEnd} ${BASE_Y}`,
      `L ${qStart} ${BASE_Y}`,
      `L ${rPeak} 64`,
      `L ${notchX} 96`,
      `Q ${jPeakX - 3} 80, ${jPeakX} 84`, // Yüksek koved J noktası (≥ 2 mm!)
      `Q ${stMidX} 94, ${tTroughX} 148`, // Dışbükey (coved) inen ST → derin negatif T!
      `Q ${tEnd - 10} 146, ${tEnd} ${BASE_Y}`
    );
  });

  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildCiedDualChamberPacedBeat(x0: number): string {
  // Çift odacıklı (DDD) normal capture: A-Spike (x0) → küçük P → AV gecikme 160 ms (32 px)
  // → V-Spike (x0+32) → geniş RV-apikal paced QRS (160 ms = 32 px, DII'de baskın negatif geniş S) → diskordan pozitif T
  const vSpike = x0 + 32;
  const qrsStart = vSpike + 3;
  const jPt = qrsStart + 32; // Geniş QRS: 160 ms (4 küçük kare)
  const tEnd = jPt + 38;
  return [
    `L ${x0} ${BASE_Y}`,
    `L ${x0 + 1} 86`,
    `L ${x0 + 2} 128`,
    `L ${x0 + 3} ${BASE_Y}`,
    `C ${x0 + 7} ${BASE_Y - 12}, ${x0 + 16} ${BASE_Y - 12}, ${x0 + 21} ${BASE_Y}`,
    `L ${vSpike} ${BASE_Y}`,
    `L ${vSpike + 1} 72`,
    `L ${vSpike + 2} 134`,
    `L ${qrsStart} ${BASE_Y}`,
    `L ${qrsStart + 4} 108`,
    `L ${qrsStart + 12} 166`,
    `L ${qrsStart + 18} 154`,
    `L ${qrsStart + 24} 162`,
    `L ${jPt} 114`,
    `C ${jPt + 12} 90, ${tEnd - 12} 90, ${tEnd} ${BASE_Y}`,
  ].join(' ');
}

function buildCiedDualChamberPacedPath(): string {
  // Düzenli 75/dk (R-R = 160 px = 800 ms), 4 tam capture'lı DDD paced vuru
  const beats = [76, 236, 396, 556];
  const segments: string[] = [CAL_PULSE_PATH];
  beats.forEach((x0) => {
    segments.push(buildCiedDualChamberPacedBeat(x0));
  });
  segments.push(`L ${VIEW_W - 8} ${BASE_Y}`);
  return segments.join(' ');
}

function buildCiedFailureToCapturePath(): string {
  // İlk 2 vuru (76, 236) normal DDD capture;
  // 3. ve 4. vuruda (396, 556) A-Spike + P sonrası V-Spike (428, 588) ateşleniyor ANCAK QRS YOK (Failure to Capture / Ventriküler Asistol!)
  const segments: string[] = [
    CAL_PULSE_PATH,
    buildCiedDualChamberPacedBeat(76),
    buildCiedDualChamberPacedBeat(236),
  ];
  [396, 556].forEach((x0) => {
    const vSpike = x0 + 32;
    segments.push(
      `L ${x0} ${BASE_Y}`,
      `L ${x0 + 1} 86`,
      `L ${x0 + 2} 128`,
      `L ${x0 + 3} ${BASE_Y}`,
      `C ${x0 + 7} ${BASE_Y - 12}, ${x0 + 16} ${BASE_Y - 12}, ${x0 + 21} ${BASE_Y}`,
      `L ${vSpike} ${BASE_Y}`,
      `L ${vSpike + 1} 72`,
      `L ${vSpike + 2} 134`,
      `L ${vSpike + 3} ${BASE_Y}`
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
    case 'premature-atrial-contractions':
      return buildPrematureAtrialContractionsPath();
    case 'svt-avnrt':
      return buildSvtAvnrtPath();
    case 'wpw-preexcitation':
      return buildWpwPreexcitationPath();
    case 'wpw-preexcited-af':
      return buildWpwPreexcitedAfPath();
    case 'multifocal-atrial-tachycardia':
      return buildMultifocalAtrialTachycardiaPath();
    case 'atrial-fibrillation':
      return buildAtrialFibrillationPath();
    case 'atrial-flutter':
      return buildAtrialFlutterPath();
    case 'atrial-flutter-2to1':
      return buildAtrialFlutter2to1Path();
    case 'premature-ventricular-complexes':
      return buildPrematureVentricularComplexesPath();
    case 'vt-monomorphic':
      return buildVtMonomorphicPath();
    case 'vt-polymorphic':
      return buildVtPolymorphicPath();
    case 'vf-coarse':
      return buildVfCoarsePath();
    case 'vf-fine':
      return buildVfFinePath();
    case 'sinus-bradycardia':
      return buildSinusBradycardiaPath();
    case 'sick-sinus-syndrome':
      return buildSickSinusSyndromePath();
    case 'long-qt-baseline':
      return buildLongQtBaselinePath();
    case 'torsades-long-qt':
      return buildTorsadesLongQtPath();
    case 'brugada-type-1':
      return buildBrugadaType1Path();
    case 'cied-dual-chamber-paced':
      return buildCiedDualChamberPacedPath();
    case 'cied-failure-to-capture':
      return buildCiedFailureToCapturePath();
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

  if (patternId === 'premature-atrial-contractions') {
    return (
      <g>
        {/* 1. ve 2. Sinüs R Tepeleri Arası Bazal R-R (x = 104 → 264 = 160 px = 800 ms → 75/dk) */}
        <circle cx={234} cy={98} r={7.5} fill={amberBg} stroke={amberColor} strokeWidth={1} />
        <text x={234} y={101.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
          P
        </text>
        <line x1={104} y1={136} x2={104} y2={166} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={264} y1={136} x2={264} y2={166} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={106} y1={160} x2={262} y2={160} stroke={rrColor} strokeWidth={1.6} />
        <polygon points="104,160 110,157 110,163" fill={rrColor} />
        <polygon points="264,160 258,157 258,163" fill={rrColor} />
        <rect x={110} y={168} width={146} height={20} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={183} y={181.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={rrColor}>
          Sinüs R–R = 800 ms
        </text>

        {/* 3. Vuru: Erken PAC vurgusu (Ektopik P' x = 336..356 + Dar QRS R3 = 376) */}
        <rect x={332} y={32} width={68} height={112} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="3 2" />
        <circle cx={345} cy={86} r={8.5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={345} y={89.5} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          P’
        </text>
        <rect x={274} y={168} width={168} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={358} y={181.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Erken P’ (560 ms) · Dar QRS
        </text>

        {/* 3. → 4. Vuru: Non-Kompansatuar Duraklama (R3 = 376 → R4 = 548; R2–R4 = 1420 ms < 2×800 ms) */}
        <line x1={376} y1={144} x2={376} y2={160} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={548} y1={136} x2={548} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={378} y1={156} x2={546} y2={156} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="376,156 382,153 382,159" fill={amberColor} />
        <polygon points="548,156 542,153 542,159" fill={amberColor} />
        <rect x={456} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={574} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={amberText}>
          Non-Kompansatuar Duraklama (&lt; 2×R–R)
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={110} y={8} width={554} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={387} y={20.8} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          PAC / AES: Erken Farklı P’ · Genellikle Dar QRS · SA Düğüm Reset (Non-Kompansatuar)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'svt-avnrt') {
    return (
      <g>
        {/* 2. Vuru Önünde Sinüs P Dalgası Yok Vurgusu (x = 108 → 128) */}
        <rect x={109} y={96} width={18} height={34} rx={3} fill={amberBg} stroke={amberColor} strokeWidth={1} strokeDasharray="2 2" />
        <text x={118} y={90} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
          P Yok
        </text>

        {/* 3. ve 4. R Tepeleri Arası Sabit R-R (x = 199 → 263 = 64 px = 320 ms → 188/dk!) */}
        <line x1={199} y1={138} x2={199} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={263} y1={138} x2={263} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={201} y1={160} x2={261} y2={160} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="199,160 205,157 205,163" fill={roseColor} />
        <polygon points="263,160 257,157 257,163" fill={roseColor} />
        <rect x={122} y={168} width={218} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={231} y={181.5} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={roseText}>
          Düzenli R–R = 320 ms (KH: 188/dk)
        </text>

        {/* 7. Vuru: Dar QRS (80 ms) + Retrograd Pseudo-S (sDip = 460, y = 138) */}
        <circle cx={460} cy={137} r={8.5} fill={amberBg} stroke={amberColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <line x1={460} y1={146} x2={460} y2={168} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={374} y={168} width={274} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={511} y={181.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
          Dar QRS (80 ms) · Retrograd Pseudo-S (AVNRT)
        </text>

        {/* Üst uyarı şeridi */}
        <rect x={92} y={8} width={584} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          SVT (Tipik AVNRT): Düzenli Dar QRS · Önde Sinüs P Yok · Vagal → Adenozin 6→12 mg / İnstabil = Şok!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'wpw-preexcitation') {
    return (
      <g>
        {/* 1. Vuru: Kısa PR Aralığı (x = 72 → 92 = 20 px = 100 ms < 120 ms) */}
        <rect x={72} y={96} width={20} height={42} rx={3} fill={amberBg} />
        <line x1={72} y1={96} x2={72} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={92} y1={96} x2={92} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={74} y1={160} x2={90} y2={160} stroke={amberColor} strokeWidth={1.6} />
        <rect x={54} y={168} width={144} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={126} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={amberText}>
          Kısa PR = 100 ms (&lt; 120)
        </text>

        {/* 2. Vuru: Delta (Δ) Dalgası (x = 252 → 264, eğik QRS başlangıcı) */}
        <circle cx={258} cy={102} r={13} fill={roseBg} stroke={roseColor} strokeWidth={1.2} strokeDasharray="2.5 2" />
        <circle cx={239} cy={83} r={8.5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={239} y={86.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={roseText}>
          Δ
        </text>
        <line x1={258} y1={115} x2={258} y2={168} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={212} y={168} width={174} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={299} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          Delta (Δ) Dalgası (Pre-Eksitasyon)
        </text>

        {/* 3. Vuru: Geniş QRS (412 → 440 = 28 px = 140 ms) + Diskordan ST-T */}
        <line x1={412} y1={126} x2={412} y2={166} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={440} y1={126} x2={440} y2={166} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={414} y1={160} x2={438} y2={160} stroke={skyColor} strokeWidth={1.6} />
        <rect x={402} y={168} width={246} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={525} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={skyColor}>
          Geniş QRS (140 ms) + Diskordan ST–T
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={98} y={8} width={572} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={roseText}>
          WPW Paterni (Sinüs): Kısa PR (&lt; 120 ms) + Eğik Delta (Δ) Dalgası + Geniş QRS (&gt; 120 ms)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'wpw-preexcited-af') {
    return (
      <g>
        {/* 3. → 4. Vuru: Düzensiz R-R & Değişken Geniş QRS */}
        <line x1={184} y1={142} x2={184} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={264} y1={142} x2={264} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={186} y1={160} x2={262} y2={160} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="184,160 190,157 190,163" fill={amberColor} />
        <polygon points="264,160 258,157 258,163" fill={amberColor} />
        <rect x={88} y={168} width={196} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={186} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          Düzensiz R–R · Değişken Geniş QRS
        </text>

        {/* 5. → 6. Vuru: En Kısa Pre-Eksite R-R (SPERRI = 44 px = 220 ms < 250 ms = VF Riski!) */}
        <rect x={298} y={30} width={84} height={126} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="3 2" />
        <line x1={316} y1={148} x2={316} y2={166} stroke={roseColor} strokeWidth={1.3} strokeDasharray="3 2" />
        <line x1={360} y1={152} x2={360} y2={166} stroke={roseColor} strokeWidth={1.3} strokeDasharray="3 2" />
        <line x1={318} y1={160} x2={358} y2={160} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="316,160 322,157 322,163" fill={roseColor} />
        <polygon points="360,160 354,157 354,163" fill={roseColor} />
        <rect x={298} y={168} width={256} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={426} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          En Kısa R–R = 220 ms (&lt; 250 ms = VF Riski!)
        </text>

        {/* Sağ acil uyarı kutusu */}
        <rect x={568} y={168} width={178} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={657} y={181.5} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          AV Bloker = VF! → ŞOK
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Pre-Eksite AF (“FBI”: Hızlı · Geniş · Düzensiz) — AV Bloker &amp; IV Amiodaron YASAK! → KARDİYOVERSİYON!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'multifocal-atrial-tachycardia') {
    return (
      <g>
        {/* 3 Farklı P' Morfolojisi (P1 Sivri · P2 Kubbe · P3 Negatif) */}
        <circle cx={70} cy={83} r={8.5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} />
        <text x={70} y={86.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={amberText}>
          P₁
        </text>
        <circle cx={162} cy={94} r={8.5} fill={skyBg} stroke={skyColor} strokeWidth={1.1} />
        <text x={162} y={97.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={skyColor}>
          P₂
        </text>
        <circle cx={258} cy={145} r={8.5} fill={roseBg} stroke={roseColor} strokeWidth={1.1} />
        <text x={258} y={148.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={roseText}>
          P₃
        </text>
        <rect x={56} y={168} width={242} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={177} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          ≥ 3 Farklı P’ Morfolojisi + Değişken PR
        </text>

        {/* Düzensiz R-R karşılaştırması: Beat 4→5 (R4=386 → R5=470 = 420 ms) vs Beat 6→7 (R6=568 → R7=674 = 530 ms) */}
        <line x1={386} y1={136} x2={386} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={470} y1={136} x2={470} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={388} y1={159} x2={468} y2={159} stroke={roseColor} strokeWidth={1.6} />
        <polygon points="386,159 392,156 392,162" fill={roseColor} />
        <polygon points="470,159 464,156 464,162" fill={roseColor} />
        <text x={428} y={154} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          420 ms
        </text>
        <rect x={316} y={168} width={218} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={425} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          Düzensiz R–R (≠ AF: Net P’ Var!)
        </text>

        <line x1={568} y1={136} x2={568} y2={165} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={674} y1={136} x2={674} y2={165} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={570} y1={159} x2={672} y2={159} stroke={skyColor} strokeWidth={1.6} />
        <polygon points="568,159 574,156 574,162" fill={skyColor} />
        <polygon points="674,159 668,156 668,162" fill={skyColor} />
        <text x={621} y={154} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={skyColor}>
          530 ms
        </text>
        <rect x={550} y={168} width={196} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={648} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={skyColor}>
          DC Şok Etkisiz! → KOAH / Mg²⁺
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={78} y={8} width={612} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          MAT (KH ≈ 125/dk): ≥ 3 Farklı P’ · Değişken PR · Düzensiz R–R — DC ŞOK ETKİSİZ, ÖNCE KOAH / O₂ / Mg²⁺!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'atrial-fibrillation') {
    return (
      <g>
        {/* Düzensiz Düzensiz R-R karşılaştırması: R1=80 → R2=156 (380 ms) vs R2=156 → R3=274 (590 ms) */}
        <line x1={80} y1={136} x2={80} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={156} y1={136} x2={156} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={82} y1={159} x2={154} y2={159} stroke={roseColor} strokeWidth={1.6} />
        <polygon points="80,159 86,156 86,162" fill={roseColor} />
        <polygon points="156,159 150,156 150,162" fill={roseColor} />
        <text x={118} y={154} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          380 ms
        </text>

        <line x1={274} y1={136} x2={274} y2={165} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={158} y1={159} x2={272} y2={159} stroke={skyColor} strokeWidth={1.6} />
        <polygon points="156,159 162,156 162,162" fill={skyColor} />
        <polygon points="274,159 268,156 268,162" fill={skyColor} />
        <text x={215} y={154} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={skyColor}>
          590 ms
        </text>

        <rect x={60} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={178} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          Düzensiz Düzensiz R–R (380 · 590 ms)
        </text>

        {/* Beat 4 → Beat 5 arası kaotik fibrilasyon (f) dalgaları vurgusu (x = 398 → 494) */}
        <rect x={398} y={104} width={96} height={32} rx={5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <text x={446} y={97} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
          P Yok · Kaotik f-Dalgaları
        </text>
        <line x1={446} y1={136} x2={446} y2={168} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={314} y={168} width={244} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={436} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          P Dalgası Yok · Fibrilasyon (f) Tabanı
        </text>

        {/* Dar QRS & Hız etiketi */}
        <line x1={584} y1={136} x2={584} y2={168} stroke={skyColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={574} y={168} width={172} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={660} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={skyColor}>
          Dar QRS (80 ms) · ≈115/dk
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={86} y={8} width={596} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Atriyal Fibrilasyon (AF): P Yok · Kaotik f-Dalgaları · Düzensiz Düzensiz R–R · Dar QRS (KH ≈ 115/dk)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'atrial-flutter') {
    return (
      <g>
        {/* 3 ardışık negatif testere dişi F-dalgası vurgusu (Beat 1 → Beat 2 arası: x = 140..256) */}
        <rect x={140} y={104} width={116} height={38} rx={5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        {[166, 206, 246].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy={95} r={7.5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
            <text x={cx} y={98.2} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
              F
            </text>
          </g>
        ))}
        {/* F-F Aralığı (166 → 206 = 40 px = 200 ms = 1 büyük kare → 300/dk!) */}
        <line x1={166} y1={136} x2={166} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={206} y1={136} x2={206} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={168} y1={159} x2={204} y2={159} stroke={amberColor} strokeWidth={1.6} />
        <rect x={76} y={168} width={256} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={204} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          F–F = 200 ms (Atriyal 300/dk · Testere Dişi)
        </text>

        {/* 4:1 R-R Aralığı: Beat 3 (R3 = 428) → Beat 4 (R4 = 588) = 160 px = 800 ms (KH: 75/dk) */}
        <line x1={428} y1={136} x2={428} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={588} y1={136} x2={588} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={430} y1={159} x2={586} y2={159} stroke={roseColor} strokeWidth={1.6} />
        <polygon points="428,159 434,156 434,162" fill={roseColor} />
        <polygon points="588,159 582,156 582,162" fill={roseColor} />
        <rect x={392} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={510} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          4:1 İletim · R–R = 800 ms (KH: 75/dk)
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={86} y={8} width={596} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Tipik Atriyal Flutter (4:1): DII Negatif Testere Dişi F-Dalgaları (300/dk) · İzoelektrik Çizgi Yok!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'atrial-flutter-2to1') {
    return (
      <g>
        {/* 2:1 R-R Aralığı: Beat 2 (R2 = 188) → Beat 3 (R3 = 268) = 80 px = 400 ms = TAM 150/dk! */}
        <line x1={188} y1={136} x2={188} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={268} y1={136} x2={268} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={190} y1={159} x2={266} y2={159} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="188,159 194,156 194,162" fill={roseColor} />
        <polygon points="268,159 262,156 262,162" fill={roseColor} />
        <rect x={96} y={168} width={262} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={227} y={181.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Düzenli R–R = 400 ms = TAM 150/dk!
        </text>

        {/* 2:1 Gizli & Görünür F-dalgaları (Beat 5→6 arası: x = 466 görünür, x = 506 QRS içi gizli) */}
        <circle cx={466} cy={135} r={8} fill={amberBg} stroke={amberColor} strokeWidth={1.2} />
        <text x={466} y={102} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
          F₁
        </text>
        <circle cx={506} cy={135} r={8} fill={roseBg} stroke={roseColor} strokeWidth={1.2} strokeDasharray="2 2" />
        <text x={506} y={102} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          F₂ (Gizli)
        </text>
        <line x1={486} y1={144} x2={486} y2={168} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={382} y={168} width={334} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={549} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          2:1 F-Dalgası (1’i Gizli!) → Vagal / Adenozinle Açar!
        </text>

        {/* Üst uyarı şeridi */}
        <rect x={78} y={8} width={612} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          2:1 Atriyal Flutter (“150/dk Tuzağı”): Sabit ~150/dk Dar QRS’te MUTLAKA Flutter Dışla! (50–100 J Şok!)
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'premature-ventricular-complexes') {
    return (
      <g>
        {/* 1. → 2. Vuru: Bazal Sinüs R-R (104 → 264 = 160 px = 800 ms → 75/dk) */}
        <line x1={104} y1={136} x2={104} y2={165} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={264} y1={136} x2={264} y2={165} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={106} y1={159} x2={262} y2={159} stroke={rrColor} strokeWidth={1.6} />
        <polygon points="104,159 110,156 110,162" fill={rrColor} />
        <polygon points="264,159 258,156 258,162" fill={rrColor} />
        <rect x={92} y={168} width={164} height={20} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={174} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="700" fill={rrColor}>
          Sinüs R–R = 800 ms
        </text>

        {/* 3. Vuru: PVC vurgusu (P Yok · Geniş çentikli QRS 160 ms · Derin diskordan negatif T) */}
        <rect x={338} y={27} width={90} height={130} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <text x={332} y={108} textAnchor="end" fontSize="8.6" fontWeight="800" fill={roseText}>
          P Yok
        </text>
        <rect x={270} y={168} width={202} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={371} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          PVC: QRS 160 ms + Diskordan T
        </text>

        {/* Tam Kompansatuar Duraklama: R2 (264) → R4 (584) = 320 px = 1600 ms = TAM 2×R-R! */}
        <line x1={584} y1={136} x2={584} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={362} y1={159} x2={582} y2={159} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="360,159 366,156 366,162" fill={amberColor} />
        <polygon points="584,159 578,156 578,162" fill={amberColor} />
        <rect x={484} y={168} width={262} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={615} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          Tam Kompansatuar (R₂–R₄ = 2×R–R)
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={82} y={8} width={604} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          PVC / VES: Önde P Yok · Geniş Garip QRS (&gt; 120 ms) · Diskordan ST–T · Tam Kompansatuar Duraklama
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'vt-monomorphic') {
    return (
      <g>
        {/* 2. Vuru: Geniş QRS = 32 px = 160 ms (> 120 ms) */}
        <rect x={128} y={32} width={32} height={114} rx={4} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="2.5 2" />
        <line x1={128} y1={146} x2={128} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={160} y1={146} x2={160} y2={166} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={130} y1={160} x2={158} y2={160} stroke={roseColor} strokeWidth={1.6} />
        <rect x={60} y={168} width={182} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={151} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          Geniş QRS = 160 ms (&gt; 120)
        </text>

        {/* 3. → 4. Vuru: Düzenli Monomorfik R-R = 64 px = 320 ms (188/dk) + 5. vuru sonrası AV Disosiasyonu P çentiği */}
        <line x1={206} y1={144} x2={206} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={270} y1={144} x2={270} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={208} y1={159} x2={268} y2={159} stroke={amberColor} strokeWidth={1.6} />
        <polygon points="206,159 212,156 212,162" fill={amberColor} />
        <polygon points="270,159 264,156 264,162" fill={amberColor} />
        <circle cx={371} cy={124} r={8.5} fill={amberBg} stroke={amberColor} strokeWidth={1.2} />
        <text x={371} y={108} textAnchor="middle" fontSize="8.6" fontWeight="800" fill={amberText}>
          AV Disos. P
        </text>
        <rect x={256} y={168} width={212} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={362} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          Düzenli Monomorfik · KH: 188/dk
        </text>

        {/* Acil şok özeti */}
        <rect x={482} y={168} width={264} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={614} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          Nabızsız = 200 J Defib · İnstabil = 100 J Şok
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Monomorfik VT: Geniş Tek Tip QRS (&gt; 120 ms) · Hızlı (188/dk) · AV Disosiasyonu — VERAPAMİL YASAK!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'vt-polymorphic') {
    return (
      <g>
        {/* İğcik / dönen aks vurguları */}
        <rect x={242} y={76} width={144} height={92} rx={6} fill={amberBg} stroke={amberColor} strokeWidth={1} strokeDasharray="3 2" />
        <text x={314} y={70} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
          Sürekli Dönen Aks &amp; Amplitüd
        </text>

        <rect x={58} y={168} width={218} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={167} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          Değişken Geniş QRS (220–260/dk)
        </text>

        <rect x={288} y={168} width={228} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={402} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={amberText}>
          Normal QT → İskemi · Uzun QT → TdP
        </text>

        <rect x={528} y={168} width={218} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={637} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          ANINDA DEFİBRİLASYON (200 J)!
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Polimorfik VT: Düzensiz Değişken Geniş QRS — Saniyeler İçinde VF’ye Döner! ASENKRON 200 J DEFİBRİLASYON!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'vf-coarse') {
    return (
      <g>
        {/* Yüksek amplitüdlü kaotik dalgalanma kutusu (> 3 mm / > 0,3 mV) */}
        <rect x={214} y={34} width={166} height={134} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="3 2" />

        <rect x={56} y={168} width={226} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={169} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          P / QRS / T Yok · Kaotik (&gt; 3 mm)
        </text>

        <rect x={294} y={168} width={218} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={403} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          Nabız YOK · Arter Trasesi Düz
        </text>

        <rect x={524} y={168} width={222} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={635} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          SYNC KAPALI → 200 J DEFİB!
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Kaba VF (Coarse VF): ANINDA 200 J ASENKRON DEFİBRİLASYON + KESİNTİSİZ KPR + VOLATİLİ KAPAT!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'vf-fine') {
    return (
      <g>
        {/* Düşük amplitüdlü (1–2 mm) kaotik titreşim bandı */}
        <rect x={160} y={100} width={244} height={40} rx={6} fill={amberBg} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <text x={282} y={92} textAnchor="middle" fontSize="9" fontWeight="800" fill={amberText}>
          Düşük Amplitüd (1–2 mm) — Düz Çizgi (Asistol) Değil!
        </text>

        <rect x={56} y={168} width={220} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={166} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          Kablo · Kazanç · ≥ 2 Derivasyon Bak!
        </text>

        <rect x={288} y={168} width={226} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={401} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={skyColor}>
          Kaliteli KPR (Miyokardı Perfüze Et!)
        </text>

        <rect x={526} y={168} width={220} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={636} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          Şoklanabilir İnce VF → 200 J!
        </text>

        {/* Üst uyarı şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
          İnce VF (“Asistol Tuzağı!”): Tek Derivasyonda Asistol Sanma — Kazanç &amp; 2. Derivasyonla Doğrula!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'sinus-bradycardia') {
    return (
      <g>
        {/* 1. Vuru: Pozitif Sinüs P + Normal Sabit PR (160 ms) + Dar QRS (80 ms) */}
        <circle cx={74} cy={98} r={7.5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} />
        <text x={74} y={101.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
          P
        </text>
        <circle cx={354} cy={98} r={7.5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} />
        <text x={354} y={101.5} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={amberText}>
          P
        </text>
        <rect x={64} y={96} width={32} height={38} rx={3} fill={amberBg} />
        <line x1={64} y1={134} x2={64} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={96} y1={134} x2={96} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={58} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={176} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={amberText}>
          1:1 Sinüs P · PR 160 ms · Dar QRS (80 ms)
        </text>

        {/* 2. → 3. Vuru: Uzun Düzenli R-R = 280 px = 1400 ms (7,0 Büyük Kare → KH: 43/dk!) */}
        <line x1={384} y1={136} x2={384} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={664} y1={136} x2={664} y2={165} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={386} y1={159} x2={662} y2={159} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="384,159 390,156 390,162" fill={roseColor} />
        <polygon points="664,159 658,156 658,162" fill={roseColor} />
        <rect x={370} y={168} width={308} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={524} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          Düzenli Uzun R–R = 1400 ms (7 Büyük Kare → 43/dk)
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={80} y={8} width={608} height={19} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={skyColor}>
          Sinüs Bradikardisi (43/dk &lt; 60): 1:1 Sinüs P · Normal PR — Asemptomatik = İZLE · İnstabil = ATROPİN 1 mg / TCP!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'sick-sinus-syndrome') {
    return (
      <g>
        {/* Normal Sinüs R1 (104) → R2 (244) = 700 ms */}
        <line x1={104} y1={136} x2={104} y2={165} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={244} y1={136} x2={244} y2={165} stroke={rrColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={106} y1={159} x2={242} y2={159} stroke={rrColor} strokeWidth={1.6} />
        <rect x={76} y={168} width={174} height={20} rx={5} fill={pillFill} stroke={rrColor} strokeWidth={1} />
        <text x={163} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={rrColor}>
          Sinüs R–R = 700 ms
        </text>

        {/* Sinüs Duraklaması / Arresti (x = 298 → 638 · R2–R3 = 2020 ms > 2,0 sn · P Yok!) */}
        <rect x={300} y={96} width={334} height={44} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <text x={467} y={114} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          SİNÜS DURAKLAMASI / ARRESTİ (P Dalgası YOK!)
        </text>
        <line x1={246} y1={159} x2={646} y2={159} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="244,159 250,156 250,162" fill={roseColor} />
        <polygon points="648,159 642,156 642,162" fill={roseColor} />
        <rect x={274} y={168} width={246} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={397} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          Uzun Duraklama = 2020 ms (&gt; 2,0 sn!)
        </text>

        {/* Kavşak Kaçış Vurusu (R3 = 648 · Önde P Yok · Dar QRS) */}
        <line x1={648} y1={136} x2={648} y2={166} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={538} y={168} width={208} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={642} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          Kavşak Kaçışı (P Yok · Dar QRS)
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={80} y={8} width={608} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          Hasta Sinüs Sendromu (SSS): Ani Sinüs Arresti / Duraklama + Kaçış Vurusu — Pacemakersız TCP Pedi Yapıştır!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'long-qt-baseline') {
    return (
      <g>
        {/* 2. Vuru: Belirgin Uzun QT = 108 px = 540 ms (qStart = 296 → tEnd = 404) */}
        <rect x={296} y={88} width={108} height={52} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <line x1={296} y1={140} x2={296} y2={165} stroke={roseColor} strokeWidth={1.3} strokeDasharray="3 2" />
        <line x1={404} y1={120} x2={404} y2={165} stroke={roseColor} strokeWidth={1.3} strokeDasharray="3 2" />
        <line x1={298} y1={159} x2={402} y2={159} stroke={roseColor} strokeWidth={1.7} />
        <polygon points="296,159 302,156 302,162" fill={roseColor} />
        <polygon points="404,159 398,156 398,162" fill={roseColor} />
        <rect x={222} y={168} width={248} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={346} y={181.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={roseText}>
          QT = 540 ms (&gt; ½ R–R · QTc = 540 ms!)
        </text>

        {/* 1. → 2. Vuru: R-R = 200 px = 1000 ms (60/dk → QTc = QT) */}
        <line x1={104} y1={136} x2={104} y2={165} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <line x1={106} y1={159} x2={294} y2={159} stroke={amberColor} strokeWidth={1.5} strokeDasharray="4 2" />
        <rect x={58} y={168} width={150} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1} />
        <text x={133} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={amberText}>
          R–R = 1000 ms (60/dk)
        </text>

        {/* Sağ güvenlik kutusu */}
        <rect x={486} y={168} width={260} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={616} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={skyColor}>
          Propofol TIVA · Sugammadeks · K⁺ ≥ 4,5
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={78} y={8} width={612} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Uzun QT Sendromu (ORPHA:768): QTc = 540 ms (&gt; 500 ms Yüksek TdP Riski!) — CredibleMeds &amp; Propofol TIVA!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'torsades-long-qt') {
    return (
      <g>
        {/* R-on-T tetikleyici noktası (x = 182) */}
        <circle cx={182} cy={106} r={11} fill={amberBg} stroke={amberColor} strokeWidth={1.3} strokeDasharray="2.5 2" />
        <line x1={182} y1={117} x2={182} y2={168} stroke={amberColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={60} y={168} width={196} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={158} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          Uzun T Üzerine R-on-T Tetikleyici!
        </text>

        {/* Dönen iğcik (twist) düğümü vurgusu */}
        <rect x={320} y={76} width={192} height={90} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1} strokeDasharray="3 2" />
        <text x={416} y={70} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          İğcik Aks Dönüşü (“Torsades de Pointes”)
        </text>
        <rect x={268} y={168} width={232} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={384} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          IV MgSO₄ 2 g (30 mg/kg) + K⁺ ≥ 4,5
        </text>

        <rect x={512} y={168} width={234} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={629} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          Amiodaron YASAK! · Nabızsız = 200 J
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Torsades de Pointes (TdP): 1. İlaç IV MgSO₄ 2 g + Overdrive Pacing · Nabızsız = 200 J · AMİODARON VERME!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'brugada-type-1') {
    return (
      <g>
        {/* 2. Vuru: V1–V2 Tip 1 Koved ST Elevasyonu (jPeak x = 328, y = 84 → bazalden ≥ 2 mm!) + Negatif T (x = 370) */}
        <rect x={306} y={60} width={88} height={94} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1.1} strokeDasharray="3 2" />
        {/* J-noktası elevasyon dikey kaliperi (y = 84 ↔ BASE_Y = 120) */}
        <line x1={328} y1={84} x2={328} y2={120} stroke={amberColor} strokeWidth={1.7} />
        <circle cx={328} cy={84} r={3.5} fill={roseColor} />
        <text x={358} y={76} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          Koved ST ≥ 2 mm
        </text>
        <line x1={328} y1={154} x2={328} y2={168} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />

        <rect x={58} y={168} width={220} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={168} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          V1–V2: Koved ST (≥ 2 mm) + Negatif T
        </text>

        <rect x={290} y={168} width={228} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={404} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={amberText}>
          ATEŞ · Bupivakain · Neostigmin YASAK!
        </text>

        <rect x={530} y={168} width={216} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={638} y={181.5} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={skyColor}>
          Sevofluran · Kriz = IV İzoproterenol!
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={roseText}>
          Brugada Tip 1 (ORPHA:130 · V1–V2): Koved ST Elevasyonu ≥ 2 mm + Negatif T — Normotermi &amp; IV İzoproterenol!
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'cied-dual-chamber-paced') {
    return (
      <g>
        {/* 2. Vuru: A-Spike (x = 237), V-Spike (x = 269), Geniş RV Paced QRS (271..303 = 160 ms) */}
        <line x1={237} y1={52} x2={237} y2={82} stroke={skyColor} strokeWidth={1.5} strokeDasharray="2 2" />
        <text x={237} y={48} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={skyColor}>
          A-Spike
        </text>

        <line x1={269} y1={42} x2={269} y2={68} stroke={amberColor} strokeWidth={1.6} strokeDasharray="2 2" />
        <text x={282} y={38} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={amberText}>
          V-Spike (AV 160 ms)
        </text>

        {/* Geniş RV-paced QRS vurgusu */}
        <rect x={267} y={66} width={40} height={102} rx={5} fill={amberBg} stroke={amberColor} strokeWidth={1.1} strokeDasharray="3 2" />
        <text x={450} y={56} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={skyColor}>
          %100 Atriyal &amp; Ventriküler Capture (75/dk · QRS 160 ms)
        </text>

        <rect x={58} y={168} width={206} height={20} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.1} />
        <text x={161} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={skyColor}>
          A-Spike + V-Spike → Geniş QRS
        </text>

        <rect x={274} y={168} width={258} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={403} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={amberText}>
          Mıknatıs: PM → Asenkron · ICD → SADECE Şok!
        </text>

        <rect x={542} y={168} width={206} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.1} />
        <text x={645} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={roseText}>
          Nabız Doğrula: SpO₂ Plet / Arter!
        </text>

        {/* Üst bilgi şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={skyColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={skyColor}>
          Normal Çift Odacıklı (DDD) Pacing: A-Spike → P → 160 ms → V-Spike → Geniş RV-Paced QRS + Diskordan T
        </text>
        <text x={30} y={33} textAnchor="middle" fontSize="9" fontWeight="700" fill={skyColor}>
          1 mV
        </text>
      </g>
    );
  }

  if (patternId === 'cied-failure-to-capture') {
    return (
      <g>
        {/* Capture kaybı bölgesi: 3. ve 4. V-Spike (429 ve 589) sonrası QRS YOK! */}
        <rect x={418} y={64} width={240} height={82} rx={6} fill={roseBg} stroke={roseColor} strokeWidth={1.2} strokeDasharray="3 2" />
        <circle cx={429} cy={72} r={3.5} fill={roseColor} />
        <circle cx={589} cy={72} r={3.5} fill={roseColor} />
        <text x={538} y={56} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={roseText}>
          CAPTURE KAYBI: V-Spike Var, QRS &amp; Nabız YOK!
        </text>
        <text x={510} y={138} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={roseText}>
          Ventriküler Asistol (Düz İzoelektrik Hat!)
        </text>

        <rect x={58} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={176} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={roseText}>
          Hiperkalemi · İskemi · LA · Lead Kayması!
        </text>

        <rect x={304} y={168} width={236} height={20} rx={5} fill={pillFill} stroke={amberColor} strokeWidth={1.1} />
        <text x={422} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={amberText}>
          EKG Spikeları “75/dk” Sayabilir! (Tuzak)
        </text>

        <rect x={550} y={168} width={198} height={20} rx={5} fill={roseBg} stroke={roseColor} strokeWidth={1.2} />
        <text x={649} y={181.5} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={roseText}>
          ACİL: TCP Pacing + K⁺ / İskemi Düzelt!
        </text>

        {/* Üst alarm şeridi */}
        <rect x={76} y={8} width={616} height={19} rx={5} fill={pillFill} stroke={roseColor} strokeWidth={1.2} />
        <text x={384} y={20.8} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={roseText}>
          CIED Malfunction (Failure to Capture): Spikelar Görünse Bile Pletismografi / Arter Trasesi Düzse HASTA NABIZSIZDIR!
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
