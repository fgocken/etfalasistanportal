import React, { useState, useMemo, useEffect, useId } from 'react';
import {
  Activity,
  Sliders,
  RotateCcw,
  Calculator,
  ArrowRightLeft,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  Droplets,
  ShieldAlert
} from 'lucide-react';
import { CalciumPathwayId, ECG_PH_PRESETS } from './calciumDisordersData';

interface CalciumVisualSimulatorAndToolsProps {
  isDark: boolean;
  activeDisorder: CalciumPathwayId;
}

function fmtTR(num: number, digits = 2): string {
  if (!Number.isFinite(num)) return '—';
  return num.toFixed(digits).replace('.', ',');
}

/**
 * Generates an SVG ECG waveform path where ST segment duration (QTc) and Osborn (J) wave
 * dynamically respond to the simulated ionized calcium level (mmol/L).
 */
function buildEcgPath(iCa: number): {
  pathD: string;
  qtcMs: number;
  qStart: number;
  tEnd: number;
  hasOsborn: boolean;
} {
  const deltaFromNormal = 1.2 - iCa;
  const rawQtc = Math.round(415 + deltaFromNormal * 205);
  const qtcMs = Math.max(300, Math.min(580, rawQtc));

  const stLen = Math.max(14, Math.min(118, Math.round(54 + deltaFromNormal * 105)));
  const hasOsborn = iCa >= 1.65;
  const osbornAmp = hasOsborn ? Math.min(18, Math.round((iCa - 1.6) * 55)) : 0;

  const baseY = 92;
  const beatStarts = [30, 345];
  const segments: string[] = [`M 0 ${baseY}`];

  let firstQStart = 0;
  let firstTEnd = 0;

  beatStarts.forEach((x0, beatIdx) => {
    const pStart = x0;
    const pPeak = x0 + 18;
    const pEnd = x0 + 36;
    const prShift = iCa > 1.55 ? Math.min(14, Math.round((iCa - 1.55) * 35)) : 0;
    const qStart = pEnd + 16 + prShift;
    const qX = qStart + 6;
    const rX = qStart + 14;
    const sX = qStart + 22;
    const jX = qStart + 29;
    const stEnd = jX + stLen;
    const tPeak = stEnd + 22;
    const tEnd = stEnd + 46;

    if (beatIdx === 0) {
      firstQStart = qStart;
      firstTEnd = tEnd;
    }

    segments.push(`L ${pStart} ${baseY}`);
    segments.push(`Q ${pPeak} ${baseY - 16} ${pEnd} ${baseY}`);
    segments.push(`L ${qStart} ${baseY}`);
    segments.push(`L ${qX} ${baseY + 11}`);
    segments.push(`L ${rX} ${baseY - 64}`);
    segments.push(`L ${sX} ${baseY + 18}`);
    segments.push(`L ${jX} ${baseY}`);

    if (hasOsborn) {
      const jMid = jX + 6;
      const jReturn = jX + 12;
      segments.push(`Q ${jMid} ${baseY - osbornAmp} ${jReturn} ${baseY}`);
      segments.push(`L ${Math.max(jReturn + 2, stEnd)} ${baseY}`);
    } else {
      segments.push(`L ${stEnd} ${baseY}`);
    }

    const tAmp = iCa < 0.85 ? 24 : iCa > 1.55 ? 20 : 28;
    segments.push(`Q ${tPeak} ${baseY - tAmp} ${tEnd} ${baseY}`);
  });

  segments.push(`L 640 ${baseY}`);

  return {
    pathD: segments.join(' '),
    qtcMs,
    qStart: firstQStart,
    tEnd: firstTEnd,
    hasOsborn
  };
}

type PrepSourceType = 'cacl2' | 'cagluconate' | 'tr-amp';

export const CalciumVisualSimulatorAndTools: React.FC<CalciumVisualSimulatorAndToolsProps> = ({
  isDark,
  activeDisorder
}) => {
  const svgUid = useId().replace(/:/g, '');
  const minorGridId = `${svgUid}-caEcgMinor`;
  const majorGridId = `${svgUid}-caEcgMajor`;

  // 1. Visual ECG + pH-iCa2+ Simulator State
  const [baseICa, setBaseICa] = useState<number>(activeDisorder === 'hiperkalsemi' ? 1.72 : 0.78);
  const [startPh, setStartPh] = useState<number>(activeDisorder === 'hiperkalsemi' ? 7.36 : 7.28);
  const [targetPh, setTargetPh] = useState<number>(activeDisorder === 'hiperkalsemi' ? 7.36 : 7.40);
  const [activePresetId, setActivePresetId] = useState<string | null>(
    activeDisorder === 'hiperkalsemi' ? 'hypercalcemic-crisis' : 'massive-tx'
  );
  const [showAllCalculators, setShowAllCalculators] = useState<boolean>(false);

  // Sync default ECG preset when top-level Hipokalsemi / Hiperkalsemi switcher changes
  useEffect(() => {
    const defaultPresetId = activeDisorder === 'hiperkalsemi' ? 'hypercalcemic-crisis' : 'massive-tx';
    const preset = ECG_PH_PRESETS.find((p) => p.id === defaultPresetId);
    if (preset) {
      setBaseICa(preset.baseICa);
      setStartPh(preset.startPh);
      setTargetPh(preset.targetPh);
      setActivePresetId(preset.id);
    }
  }, [activeDisorder]);

  // 2. Hypocalcemia Infusion Calculator State
  const [weightKg, setWeightKg] = useState<number>(70);
  const [targetRateMgKgHr, setTargetRateMgKgHr] = useState<number>(1.0);
  const [infusionRoute, setInfusionRoute] = useState<'central' | 'peripheral'>('central');

  // 3. Hypocalcemia TR Ampoule Equivalence Converter State
  const [sourcePrep, setSourcePrep] = useState<PrepSourceType>('cacl2');
  const [sourceQty, setSourceQty] = useState<number>(1);
  const [sourceQtyDraft, setSourceQtyDraft] = useState<string>('1');

  // 4. Hypocalcemia RCA-CRRT Citrate Accumulation Calculator State
  const [totalCaInput, setTotalCaInput] = useState<string>('11.2');
  const [totalCaUnit, setTotalCaUnit] = useState<'mg/dL' | 'mmol/L'>('mg/dL');
  const [systemicICaInput, setSystemicICaInput] = useState<string>('1.05');

  // 5. Hypercalcemia Severity, Albumin Correction & Preop Deferral Calculator State
  const [hyperTotalCa, setHyperTotalCa] = useState<string>('13.8');
  const [hyperAlbumin, setHyperAlbumin] = useState<string>('2.8');
  const [hyperICa, setHyperICa] = useState<string>('1.62');

  // 6. Hypercalcemia ICU Hydration, Calcitonin & CrCl Antiresorptive Dosing State
  const [hyperWeightKg, setHyperWeightKg] = useState<number>(75);
  const [hyperCrCl, setHyperCrCl] = useState<number>(42);
  const [hyperEtiology, setHyperEtiology] = useState<'pth-malignancy' | 'calcitriol-lymphoma'>('pth-malignancy');

  const handleApplyPreset = (presetId: string) => {
    const preset = ECG_PH_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setBaseICa(preset.baseICa);
    setStartPh(preset.startPh);
    setTargetPh(preset.targetPh);
    setActivePresetId(preset.id);
  };

  const handleResetSimulator = () => {
    const defaultPresetId = activeDisorder === 'hiperkalsemi' ? 'hypercalcemic-crisis' : 'massive-tx';
    handleApplyPreset(defaultPresetId);
  };

  // Derived pH & iCa2+ calculations
  const sim = useMemo(() => {
    const dPh = targetPh - startPh;
    const dCaLow = -dPh * 0.40;
    const dCaHigh = -dPh * 0.50;
    const estMid = Math.max(0.45, Math.min(2.1, baseICa - dPh * 0.45));
    const rawMin = Math.min(baseICa + dCaLow, baseICa + dCaHigh);
    const rawMax = Math.max(baseICa + dCaLow, baseICa + dCaHigh);
    const estMin = Math.max(0.45, Math.min(2.1, rawMin));
    const estMax = Math.max(0.45, Math.min(2.1, rawMax));

    // Reflect absolute target pH relative to physiological 7.40 so acidosis/alkalosis fraction shift is accurate even when ΔpH = 0
    const freeShiftPct = -(targetPh - 7.40) * 18;
    const freePct = Math.max(32, Math.min(60, Math.round(47 + freeShiftPct)));
    const complexPct = 13;
    const albuminPct = 100 - freePct - complexPct;

    const ecg = buildEcgPath(estMid);

    let zone: 'severe-hypo' | 'mild-hypo' | 'normal' | 'mild-hyper' | 'crisis-hyper' = 'normal';
    let zoneLabel = 'Normal İyonize Kalsiyum';
    let ecgLabel = 'Normal ST / QTc';
    let clinicalAction =
      'Fizyolojik aralıkta (1,10–1,30 mmol/L). Standart perioperatif ve YBÜ izlemi yeterlidir.';

    if (estMid < 0.85) {
      zone = 'severe-hypo';
      zoneLabel = 'Ağır Hipokalsemi (< 0,85)';
      ecgLabel = 'Belirgin QTc Uzaması · Torsades Riski';
      clinicalAction =
        'Kesin IV replasman endikasyonu (1–2 ampul TR yavaş IV; şok/arrestte 3 ampul). Hiperventilasyondan kaçın, Mg²⁺ (< 2,0 mg/dL) düzelt, non-depolarizan NMB için TOF izle.';
    } else if (estMid < 1.10) {
      zone = 'mild-hypo';
      zoneLabel = 'Hafif–Orta Hipokalsemi (0,85–1,09)';
      ecgLabel = 'Sınırda / Uzamış QTc';
      clinicalAction =
        'Semptom, QTc uzaması veya iCa²⁺ < 0,90 varsa elektif cerrahiyi ertele ve IV optimize et. Stabil sepsiste (> 0,80) rutin agresif bolus verme (Marino Kuralı).';
    } else if (estMid > 1.65) {
      zone = 'crisis-hyper';
      zoneLabel = 'Hiperkalsemik Kriz (> 1,65)';
      ecgLabel = ecg.hasOsborn ? 'QTc Kısalması + Osborn (J) · AV Blok Riski' : 'QTc Kısalması · Digoksin Toksisitesi';
      clinicalAction =
        'Elektif cerrahi kesin kontrendike! %0,9 NaCl 200–300 mL/saat başla (Ringer Laktat YOK), hipoventilasyondan kaçın, Kalsitonin + Zoledronik asit / Denosumab veya diyaliz planla.';
    } else if (estMid > 1.30) {
      zone = 'mild-hyper';
      zoneLabel =
        estMid > 1.50
          ? 'Orta–Ağır Hiperkalsemi (1,51–1,65 · Cerrahiyi Ertele)'
          : 'Hafif Hiperkalsemi (1,31–1,50)';
      ecgLabel = estMid > 1.50 ? 'Belirgin QTc Kısalması' : 'QTc Kısalma Eğilimi';
      clinicalAction =
        estMid > 1.50
          ? 'iCa²⁺ > 1,50 mmol/L (veya Total Ca > 12 mg/dL) elektif cerrahi erteleme eşiğidir. %0,9 NaCl hidrasyonu + antirezorptif planla; hipoventilasyondan (asidoz) kaçın ve digoksin/NMB izle.'
          : 'Asemptomatik ve EKG normalse %0,9 NaCl ile övolemi sağla; asidozdan (hipoventilasyon) ve Ringer Laktattan kaçın, digoksin/NMB etkileşimini izle.';
    }

    return {
      dPh,
      estMid,
      estMin,
      estMax,
      freePct,
      albuminPct,
      complexPct,
      ecg,
      zone,
      zoneLabel,
      ecgLabel,
      clinicalAction
    };
  }, [baseICa, startPh, targetPh]);

  // Derived TR Infusion Calculations (SVK concentrated vs Peripheral FDA DailyMed diluted)
  const infusionCalc = useMemo(() => {
    const safeKg = Math.max(20, Math.min(200, weightKg || 0));
    const isCentral = infusionRoute === 'central';
    const conc = isCentral ? 4.75 : 0.95;
    const totalVolMl = isCentral ? 200 : 1000;
    const diluentMl = isCentral ? 100 : 900;
    const mgHrLow = safeKg * 0.5;
    const mgHrHigh = safeKg * 1.5;
    const mlHrLow = mgHrLow / conc;
    const mlHrHigh = mgHrHigh / conc;

    const selectedMgHr = safeKg * targetRateMgKgHr;
    const selectedMlHr = selectedMgHr / conc;
    const ampsPer24h = (selectedMgHr * 24) / 95;

    return {
      safeKg,
      isCentral,
      conc,
      totalVolMl,
      diluentMl,
      mgHrLow,
      mgHrHigh,
      mlHrLow,
      mlHrHigh,
      selectedMgHr,
      selectedMlHr,
      ampsPer24h
    };
  }, [weightKg, targetRateMgKgHr, infusionRoute]);

  // Derived Prep Equivalence Calculations
  const equivCalc = useMemo(() => {
    const qty = Math.max(0.5, Math.min(20, sourceQty || 0));
    const mgPerUnit: Record<PrepSourceType, number> = {
      cacl2: 272,
      cagluconate: 93,
      'tr-amp': 95
    };
    const totalMg = qty * mgPerUnit[sourcePrep];
    const totalMmol = totalMg / 40.08;
    const totalMeq = totalMmol * 2;
    const trAmpoules = totalMg / 95;
    const caCl2Amps = totalMg / 272;
    const caGlucAmps = totalMg / 93;

    return {
      qty,
      totalMg,
      totalMmol,
      totalMeq,
      trAmpoules,
      caCl2Amps,
      caGlucAmps
    };
  }, [sourcePrep, sourceQty]);

  // Derived RCA-CRRT Citrate Accumulation Ratio
  const citrateCalc = useMemo(() => {
    const rawTotal = parseFloat(totalCaInput.replace(',', '.'));
    const rawICa = parseFloat(systemicICaInput.replace(',', '.'));
    if (!Number.isFinite(rawTotal) || !Number.isFinite(rawICa) || rawTotal <= 0 || rawICa <= 0) {
      return { valid: false as const };
    }
    const totalMmol = totalCaUnit === 'mg/dL' ? rawTotal / 4.0 : rawTotal;
    const ratio = totalMmol / rawICa;
    const isToxic = ratio > 2.5;
    const isBorderline = !isToxic && ratio >= 2.2;
    return {
      valid: true as const,
      totalMmol,
      iCaMmol: rawICa,
      ratio,
      isToxic,
      isBorderline
    };
  }, [totalCaInput, totalCaUnit, systemicICaInput]);

  // Derived Hypercalcemia Severity & Preop Deferral Calculator (Prioritizes iCa2+ when provided)
  const hyperSeverityCalc = useMemo(() => {
    const tCa = parseFloat(hyperTotalCa.replace(',', '.'));
    const alb = parseFloat(hyperAlbumin.replace(',', '.'));
    const iCa = parseFloat(hyperICa.replace(',', '.'));
    const hasTCaAlb = Number.isFinite(tCa) && Number.isFinite(alb) && tCa > 0 && alb > 0;
    const hasICa = hyperICa.trim() !== '' && Number.isFinite(iCa) && iCa > 0;

    if (!hasTCaAlb && !hasICa) {
      return { valid: false as const };
    }

    const correctedCa = hasTCaAlb ? tCa + 0.8 * (4.0 - alb) : NaN;

    let severity: 'hypo' | 'normal' | 'pseudo' | 'mild' | 'moderate' | 'crisis' = 'normal';
    let label = 'Normokalsemi';
    let surgeryDecision = 'Kalsiyum fizyolojik aralıktadır; elektif cerrahi ertelemesi gerekmez.';

    if (hasICa) {
      if (iCa < 1.10) {
        severity = 'hypo';
        label = `Hipokalsemi (iCa²⁺ ${fmtTR(iCa, 2)} < 1,10 mmol/L)`;
        surgeryDecision =
          'Bu hasta hiperkalsemik değil, HİPOKALSEMİKTİR! Kalsiyum düşürücü tedavi vermeyin; üstteki Hipokalsemi sekmesine geçip replasman ve QTc açısından değerlendirin.';
      } else if (iCa <= 1.30) {
        if (hasTCaAlb && (tCa > 10.5 || correctedCa > 10.5)) {
          severity = 'pseudo';
          label = 'Psödohiperkalsemi Şüphesi (iCa²⁺ Normal: 1,10–1,30)';
          surgeryDecision =
            'Total/Düzeltilmiş Ca yüksek olsa da biyolojik aktif iCa²⁺ NORMALDİR! Agresif kalsiyum düşürücü tedavi VERMEYİN; hiperalbüminemi, paraproteinemi (miyelom) veya numune stazı açısından doğrulayın.';
        } else {
          severity = 'normal';
          label = 'Normokalsemi (iCa²⁺ 1,10–1,30 mmol/L)';
          surgeryDecision =
            'İyonize kalsiyum fizyolojik aralıktadır. Kalsiyum kaynaklı elektif cerrahi ertelemesi gerekmez.';
        }
      } else if (iCa <= 1.50) {
        severity = 'mild';
        label = 'Hafif Hiperkalsemi (iCa²⁺ 1,31–1,50 mmol/L)';
        surgeryDecision =
          'Asemptomatik ve EKG normalse %0,9 NaCl ile övolemi sağlanarak cerrahi değerlendirilebilir; hipoventilasyon (asidoz) ve Ringer Laktattan kaçının.';
      } else if (iCa <= 1.65) {
        severity = 'moderate';
        label = 'Orta–Ağır Hiperkalsemi (iCa²⁺ 1,51–1,65 mmol/L)';
        surgeryDecision =
          'ELEKTİF CERRAHİ ERTELENMELİ! Preoperatif intravenöz %0,9 NaCl hidrasyonu ve kalsiyum düşürücü tedavi ile iCa²⁺ ≤ 1,50 mmol/L (Total Ca < 12 mg/dL) hedeflenmelidir.';
      } else {
        severity = 'crisis';
        label = 'Ağır Hiperkalsemik Kriz (iCa²⁺ > 1,65 mmol/L)';
        surgeryDecision =
          'ELEKTİF CERRAHİ KESİN KONTRENDİKE! Acil YBÜ yatışı, %0,9 NaCl 200–300 mL/saat, Kalsitonin + Antirezorptif / Diyaliz başlanmalı.';
      }
    } else {
      // Fallback to albumin-corrected calcium only when iCa2+ is not entered
      if (correctedCa < 8.5) {
        severity = 'hypo';
        label = 'Hipokalsemi (Düzeltilmiş Ca < 8,5 mg/dL)';
        surgeryDecision =
          'Düzeltilmiş kalsiyum düşük — hiperkalsemi değil! Doğrudan kan gazı iCa²⁺ ile doğrulayıp Hipokalsemi protokolüne geçin.';
      } else if (correctedCa <= 10.5) {
        severity = 'normal';
        label = 'Normokalsemi (Düzeltilmiş Ca 8,5–10,5 mg/dL)';
        surgeryDecision =
          'Düzeltilmiş kalsiyum normal aralıktadır; kritik/cerrahi hastada doğrudan kan gazı iCa²⁺ teyidi önerilir.';
      } else if (correctedCa <= 12.0) {
        severity = 'mild';
        label = 'Hafif Hiperkalsemi (Düzeltilmiş Ca 10,6–12,0 mg/dL)';
        surgeryDecision =
          'Asemptomatik ve EKG normalse %0,9 NaCl ile övolemi sağlanarak cerrahi değerlendirilebilir; karar öncesi kan gazı iCa²⁺ teyidi önerilir.';
      } else if (correctedCa <= 14.0) {
        severity = 'moderate';
        label = 'Orta–Ağır Hiperkalsemi (Düzeltilmiş Ca 12,1–14,0 mg/dL)';
        surgeryDecision =
          'ELEKTİF CERRAHİ ERTELENMELİ! Preoperatif %0,9 NaCl hidrasyonu ve kalsiyum düşürücü tedavi ile < 12 mg/dL hedeflenmeli; kan gazı iCa²⁺ ile doğrulanmalıdır.';
      } else {
        severity = 'crisis';
        label = 'Ağır Hiperkalsemik Kriz (Düzeltilmiş Ca > 14,0 mg/dL)';
        surgeryDecision =
          'ELEKTİF CERRAHİ KESİN KONTRENDİKE! Acil YBÜ yatışı, %0,9 NaCl 200–300 mL/saat, Kalsitonin + Antirezorptif / Diyaliz başlanmalı; iCa²⁺ derhal doğrulanmalıdır.';
      }
    }

    return {
      valid: true as const,
      hasTCaAlb,
      tCa,
      alb,
      correctedCa,
      hasICa,
      iCa,
      severity,
      label,
      surgeryDecision
    };
  }, [hyperTotalCa, hyperAlbumin, hyperICa]);

  // Derived Hypercalcemia ICU Dosing Calculator
  const hyperDoseCalc = useMemo(() => {
    const safeKg = Math.max(30, Math.min(180, hyperWeightKg || 70));
    const calcitoninLow = Math.round(safeKg * 4);
    const calcitoninHigh = Math.round(safeKg * 8);

    let antiresorptiveTitle = 'Zoledronik Asit 4 mg IV (Tam Doz) veya Denosumab';
    let antiresorptiveDetail =
      '100 mL %0,9 NaCl içinde ≥ 15–30 dk IV infüzyon (Pamidronat seçilirse 60–90 mg IV ≥ 2–4 saat). Etki 24–72 saatte başlar; dirençli vakada Denosumab 120 mg SC.';
    let renalTone: 'ok' | 'warn' | 'danger' = 'ok';

    if (hyperCrCl < 30) {
      antiresorptiveTitle = 'Zoledronik Asit KONTRENDİKE → Denosumab (60–120 mg SC · FDA Uyarısı)';
      antiresorptiveDetail =
        'CrCl < 30 mL/dk’da bisfosfonatlar akut tübüler nekroz yapar! Renal klirensten bağımsız Denosumab tercih edilir; ancak FDA kara kutu uyarısı gereği bu grupta ağır/uzamış/ölümcül hipokalsemi riski yüksektir — azaltılmış doz (60 mg veya 0,3 mg/kg SC) değerlendirin, 25-OH-D ölçün ve 2–4 hafta yakın iCa²⁺ izleyin. Oligüri/KY/krizde düşük Ca (0–1,25 mmol/L) diyalizatla HD/CRRT.';
      renalTone = 'danger';
    } else if (hyperCrCl < 60) {
      const chronicReduced = hyperCrCl >= 50 ? '3,5 mg' : hyperCrCl >= 40 ? '3,3 mg' : '3,0 mg';
      antiresorptiveTitle = 'Akut HCM Tek Doz Zoledronik Asit 4 mg IV (veya Denosumab)';
      antiresorptiveDetail = `FDA akut HCM tek doz ruhsatı CrCl ≥ 30 (Cr < 4,5 mg/dL) için tam rehidratasyon sonrası 4 mg IV (≥ 15–30 dk)’dır; tekrarlayan/kronik dozlarda veya temkinli CKD3b yaklaşımında ${chronicReduced} IV, Pamidronat 60–90 mg IV (≥ 2–4 saat) ya da Denosumab (Endocrine Society 2023) seçilebilir.`;
      renalTone = 'warn';
    }

    return {
      safeKg,
      calcitoninLow,
      calcitoninHigh,
      antiresorptiveTitle,
      antiresorptiveDetail,
      renalTone
    };
  }, [hyperWeightKg, hyperCrCl]);

  const zoneTone =
    sim.zone === 'severe-hypo' || sim.zone === 'crisis-hyper'
      ? {
          stroke: '#e11d48',
          box: isDark
            ? 'bg-rose-950/35 border-rose-500/40 text-rose-200'
            : 'bg-rose-50 border-rose-200 text-rose-900',
          label: 'text-rose-600 dark:text-rose-400'
        }
      : sim.zone === 'mild-hypo' || sim.zone === 'mild-hyper'
        ? {
            stroke: '#d97706',
            box: isDark
              ? 'bg-amber-950/35 border-amber-500/40 text-amber-200'
              : 'bg-amber-50 border-amber-200 text-amber-900',
            label: 'text-amber-700 dark:text-amber-400'
          }
        : {
            stroke: '#0d9488',
            box: isDark
              ? 'bg-teal-950/35 border-teal-500/40 text-teal-200'
              : 'bg-teal-50 border-teal-200 text-teal-900',
            label: 'text-teal-700 dark:text-teal-400'
          };

  const showHypoCalcs = activeDisorder === 'hipokalsemi' || showAllCalculators;
  const showHyperCalcs = activeDisorder === 'hiperkalsemi' || showAllCalculators;

  return (
    <div className="space-y-6">
      {/* SECTION A: INTERACTIVE ECG (QTc) & pH-iCa2+ VISUAL SIMULATOR (TWO-ZONE SANDBOX) */}
      <div
        className={`rounded-2xl border overflow-hidden ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50/70 border-slate-200'
          }`}
        >
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <span>
                {activeDisorder === 'hipokalsemi' ? 'Hipokalsemi Odaklı' : 'Hiperkalsemi Odaklı'} Görsel Simülatör
              </span>
              <span aria-hidden="true">·</span>
              <span>Canlı SVG EKG &amp; Albümin–H⁺ Yarışması</span>
            </div>
            <h3 className={`text-base font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              İnteraktif EKG (QTc / Osborn) ve pH–iCa²⁺ Etkileşim Simülatörü
            </h3>
          </div>

          <button
            type="button"
            onClick={handleResetSimulator}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılana Dön</span>
          </button>
        </div>

        {/* Quick Clinical Presets (Highlighting active disorder presets first) */}
        <div
          className={`px-5 py-3 border-b flex flex-wrap items-center gap-2 ${
            isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50/40 border-slate-200'
          }`}
        >
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
            Hızlı Klinik Senaryolar:
          </span>
          {ECG_PH_PRESETS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            const matchesDisorder =
              preset.disorder === activeDisorder || preset.disorder === 'both';
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? isDark
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-sky-600 border-sky-700 text-white'
                    : matchesDisorder
                      ? isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                      : isDark
                        ? 'bg-slate-950/50 border-slate-800 text-slate-500 hover:bg-slate-900'
                        : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Two-Zone Sandbox Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT STAGE (7/12): Live SVG ECG + Plasma Calcium Fraction Visualizer */}
          <div
            className={`lg:col-span-7 p-4 sm:p-5 space-y-5 lg:border-r ${
              isDark ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            {/* Telemetry Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              <div
                className={`p-3 rounded-xl border ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Tahmini Yeni iCa²⁺
                </div>
                <div className={`text-lg font-bold font-mono tabular-nums mt-0.5 ${zoneTone.label}`}>
                  {fmtTR(sim.estMid, 2)} <span className="text-xs font-normal">mmol/L</span>
                </div>
                <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Aralık: {fmtTR(sim.estMin, 2)}–{fmtTR(sim.estMax, 2)}
                </div>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Tahmini QTc Süresi
                </div>
                <div className={`text-lg font-bold font-mono tabular-nums mt-0.5 ${zoneTone.label}`}>
                  {sim.ecg.qtcMs} <span className="text-xs font-normal">ms</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Normal: 360–440 ms
                </div>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  pH Kayması (ΔpH)
                </div>
                <div
                  className={`text-lg font-bold font-mono tabular-nums mt-0.5 ${
                    sim.dPh > 0.01
                      ? 'text-amber-600 dark:text-amber-400'
                      : sim.dPh < -0.01
                        ? 'text-sky-600 dark:text-sky-400'
                        : isDark
                          ? 'text-slate-200'
                          : 'text-slate-800'
                  }`}
                >
                  {sim.dPh >= 0 ? '+' : ''}
                  {fmtTR(sim.dPh, 2)}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {sim.dPh > 0.005
                    ? 'Alkaloz → iCa²⁺ düşer'
                    : sim.dPh < -0.005
                      ? 'Asidoz → iCa²⁺ artar'
                      : 'pH sabit'}
                </div>
              </div>
            </div>

            {/* Live SVG ECG Monitor */}
            <div
              className={`rounded-xl border overflow-hidden ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="px-3.5 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <Activity className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Lead II Simülasyonu (25 mm/sn)</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono tabular-nums">
                  <span className="text-slate-400">QTc {sim.ecg.qtcMs} ms</span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span
                    className={
                      sim.zone === 'severe-hypo' || sim.zone === 'crisis-hyper'
                        ? 'text-rose-400 font-semibold'
                        : sim.zone === 'mild-hypo' || sim.zone === 'mild-hyper'
                          ? 'text-amber-400 font-semibold'
                          : 'text-teal-400 font-semibold'
                    }
                  >
                    {sim.ecgLabel}
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 640 148"
                className="w-full h-36 sm:h-40 block"
                role="img"
                aria-label={`Simüle edilmiş EKG trasesi: iCa2+ ${fmtTR(sim.estMid)} mmol/L, tahmini QTc ${sim.ecg.qtcMs} ms`}
              >
                <defs>
                  <pattern id={minorGridId} width="16" height="16" patternUnits="userSpaceOnUse">
                    <path
                      d="M 16 0 L 0 0 0 16"
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.12)"
                      strokeWidth="0.6"
                    />
                  </pattern>
                  <pattern id={majorGridId} width="80" height="80" patternUnits="userSpaceOnUse">
                    <rect width="80" height="80" fill={`url(#${minorGridId})`} />
                    <path
                      d="M 80 0 L 0 0 0 80"
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.24)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="640" height="148" fill={`url(#${majorGridId})`} />

                <line
                  x1={sim.ecg.qStart}
                  y1="122"
                  x2={sim.ecg.tEnd}
                  y2="122"
                  stroke={zoneTone.stroke}
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <line
                  x1={sim.ecg.qStart}
                  y1="115"
                  x2={sim.ecg.qStart}
                  y2="129"
                  stroke={zoneTone.stroke}
                  strokeWidth="1.8"
                />
                <line
                  x1={sim.ecg.tEnd}
                  y1="115"
                  x2={sim.ecg.tEnd}
                  y2="129"
                  stroke={zoneTone.stroke}
                  strokeWidth="1.8"
                />
                <text
                  x={(sim.ecg.qStart + sim.ecg.tEnd) / 2}
                  y="140"
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="11"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  QTc ≈ {sim.ecg.qtcMs} ms
                </text>

                {sim.ecg.hasOsborn && (
                  <text
                    x={sim.ecg.qStart + 44}
                    y="24"
                    fill="#fb7185"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    ▲ Osborn (J) Dalgası
                  </text>
                )}

                <path
                  d={sim.ecg.pathD}
                  fill="none"
                  stroke={zoneTone.stroke}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Plasma Calcium Fraction & Albumin Competition Bar */}
            <div
              className={`p-3.5 sm:p-4 rounded-xl border space-y-3 ${
                isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={`text-xs font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  Plazma Kalsiyum Fraksiyonları (Hedef pH {fmtTR(targetPh, 2)})
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Alb–Ca²⁺ + H⁺ ⇌ Alb–H⁺ + Ca²⁺
                </span>
              </div>

              <div className="h-7 w-full rounded-lg overflow-hidden flex border border-slate-300/60 dark:border-slate-700 font-mono text-[10px] sm:text-[11px] font-semibold">
                <div
                  style={{ width: `${sim.freePct}%` }}
                  className="bg-sky-600 text-white flex items-center justify-center transition-all duration-200 px-1 truncate"
                  title="İyonize (Serbest, Biyolojik Aktif)"
                >
                  iCa²⁺ %{sim.freePct}
                </div>
                <div
                  style={{ width: `${sim.albuminPct}%` }}
                  className="bg-amber-500 text-slate-950 flex items-center justify-center transition-all duration-200 px-1 truncate"
                  title="Albümine Bağlı"
                >
                  Alb %{sim.albuminPct}
                </div>
                <div
                  style={{ width: `${sim.complexPct}%` }}
                  className="bg-slate-500 text-white flex items-center justify-center px-1 truncate"
                  title="Sitrat, Fosfat, Laktat, HCO3 Kompleks"
                >
                  %{sim.complexPct}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                <span>
                  <strong className="text-sky-600 dark:text-sky-400">İyonize (%45–50):</strong> Biyolojik aktif serbest Ca²⁺
                </span>
                <span>
                  <strong className="text-amber-600 dark:text-amber-400">Albümine bağlı (~%40):</strong> pH’ya duyarlı
                </span>
                <span>
                  <strong>Kompleks (%10–15):</strong> Sitrat, fosfat, laktat, HCO₃⁻
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CONTROL DECK (5/12): Parameter Sliders & Clinical Verdict */}
          <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                <Sliders className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Simülasyon Parametreleri</span>
              </div>

              {/* Slider 1: Base iCa2+ */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sim-ica" className="font-semibold text-slate-700 dark:text-slate-200">
                    Mevcut Kan Gazı iCa²⁺
                  </label>
                  <span className="font-mono tabular-nums font-bold text-sky-700 dark:text-sky-300">
                    {fmtTR(baseICa, 2)} mmol/L
                  </span>
                </div>
                <input
                  id="sim-ica"
                  type="range"
                  min={0.55}
                  max={1.90}
                  step={0.01}
                  value={baseICa}
                  onChange={(e) => {
                    setBaseICa(parseFloat(e.target.value));
                    setActivePresetId(null);
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>0,55 (Ağır Hipo)</span>
                  <span>1,10–1,30 (Normal)</span>
                  <span>1,90 (Kriz)</span>
                </div>
              </div>

              {/* Slider 2: Start pH */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sim-ph1" className="font-semibold text-slate-700 dark:text-slate-200">
                    Mevcut Kan Gazı pH
                  </label>
                  <span className="font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
                    {fmtTR(startPh, 2)}
                  </span>
                </div>
                <input
                  id="sim-ph1"
                  type="range"
                  min={7.00}
                  max={7.65}
                  step={0.01}
                  value={startPh}
                  onChange={(e) => {
                    setStartPh(parseFloat(e.target.value));
                    setActivePresetId(null);
                  }}
                  className="w-full accent-slate-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>7,00 (Asidoz)</span>
                  <span>7,40</span>
                  <span>7,65 (Alkaloz)</span>
                </div>
              </div>

              {/* Slider 3: Target pH */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <label htmlFor="sim-ph2" className="font-semibold text-slate-700 dark:text-slate-200">
                    Hedef / Yeni pH (Ventilasyon / NaHCO₃)
                  </label>
                  <span className="font-mono tabular-nums font-bold text-amber-700 dark:text-amber-300 shrink-0">
                    {fmtTR(targetPh, 2)}
                  </span>
                </div>
                <input
                  id="sim-ph2"
                  type="range"
                  min={7.00}
                  max={7.65}
                  step={0.01}
                  value={targetPh}
                  onChange={(e) => {
                    setTargetPh(parseFloat(e.target.value));
                    setActivePresetId(null);
                  }}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>7,00 (Hipoventilasyon)</span>
                  <span>7,40</span>
                  <span>7,65 (Hiperventilasyon)</span>
                </div>
              </div>
            </div>

            {/* Live Clinical Verdict Box */}
            <div className={`p-4 rounded-xl border space-y-2 ${zoneTone.box}`}>
              <div className="flex items-center gap-2 text-xs font-bold">
                {sim.zone === 'normal' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{sim.zoneLabel}</span>
              </div>
              <p className="text-xs leading-relaxed opacity-95">{sim.clinicalAction}</p>
              <div className="text-[11px] font-mono opacity-80 pt-1 border-t border-current/15">
                Kural: +0,10 pH artışı → iCa²⁺ yaklaşık −0,04 ile −0,05 mmol/L düşer.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION B HEADER: DISORDER-SHAPED BEDSIDE CALCULATORS */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Yatak Başı Klinik Hesaplayıcılar
          </div>
          <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {showAllCalculators
              ? 'Tüm Kalsiyum Yatak Başı Hesaplayıcıları (Hipokalsemi + Hiperkalsemi)'
              : activeDisorder === 'hipokalsemi'
                ? 'Hipokalsemi Hesaplayıcıları (TR İnfüzyon, Ampul Eşdeğerliği & RCA-CRRT Sitrat Oranı)'
                : 'Hiperkalsemi Hesaplayıcıları (Preop Erteleme/Şiddet & CrCl Bazlı Hidrasyon–Antirezorptif Doz)'}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setShowAllCalculators((prev) => !prev)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
            showAllCalculators
              ? isDark
                ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                : 'bg-teal-600 border-teal-700 text-white'
              : isDark
                ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {showAllCalculators ? 'Yalnızca Seçili Bozukluğu Göster' : 'Tüm Hesaplayıcıları Göster (5)'}
        </button>
      </div>

      {/* HYPERCALCEMIA CALCULATORS (Shown when Hiperkalsemi is selected or Show All) */}
      {showHyperCalcs && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Hypercalcemia Calculator 1: Severity, Albumin Correction & Elective Surgery Deferral */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                    Hiperkalsemi Hesaplayıcı 1 · Preop Anestezi &amp; Kriz Kararı
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Hiperkalsemi Şiddet, Düzeltilmiş Ca &amp; Elektif Cerrahi Kararı
                  </h4>
                </div>
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label htmlFor="hyper-tca" className="text-xs font-medium text-slate-600 dark:text-slate-300 block">
                    Total Ca (mg/dL)
                  </label>
                  <input
                    id="hyper-tca"
                    type="text"
                    inputMode="decimal"
                    value={hyperTotalCa}
                    onChange={(e) => setHyperTotalCa(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-mono tabular-nums ${
                      isDark
                        ? 'bg-slate-950 border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hyper-alb" className="text-xs font-medium text-slate-600 dark:text-slate-300 block">
                    Albümin (g/dL)
                  </label>
                  <input
                    id="hyper-alb"
                    type="text"
                    inputMode="decimal"
                    value={hyperAlbumin}
                    onChange={(e) => setHyperAlbumin(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-mono tabular-nums ${
                      isDark
                        ? 'bg-slate-950 border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hyper-ica" className="text-xs font-medium text-slate-600 dark:text-slate-300 block">
                    iCa²⁺ (mmol/L · Öncelikli)
                  </label>
                  <input
                    id="hyper-ica"
                    type="text"
                    inputMode="decimal"
                    placeholder="Boş bırakılabilir"
                    value={hyperICa}
                    onChange={(e) => setHyperICa(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-mono tabular-nums ${
                      isDark
                        ? 'bg-slate-950 border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>
            </div>

            {hyperSeverityCalc.valid ? (
              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  hyperSeverityCalc.severity === 'crisis'
                    ? isDark
                      ? 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                    : hyperSeverityCalc.severity === 'moderate' || hyperSeverityCalc.severity === 'mild'
                      ? isDark
                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-100'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                      : hyperSeverityCalc.severity === 'hypo' || hyperSeverityCalc.severity === 'pseudo'
                        ? isDark
                          ? 'bg-sky-950/40 border-sky-500/40 text-sky-100'
                          : 'bg-sky-50 border-sky-200 text-sky-950'
                        : isDark
                          ? 'bg-teal-950/35 border-teal-500/40 text-teal-100'
                          : 'bg-teal-50 border-teal-200 text-teal-950'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-bold">{hyperSeverityCalc.label}</span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs font-bold font-mono tabular-nums">
                    {hyperSeverityCalc.hasICa && (
                      <span>iCa²⁺: {fmtTR(hyperSeverityCalc.iCa, 2)} mmol/L</span>
                    )}
                    {hyperSeverityCalc.hasTCaAlb && (
                      <span>Düzeltilmiş Ca: {fmtTR(hyperSeverityCalc.correctedCa, 1)} mg/dL</span>
                    )}
                  </div>
                </div>
                <p className="text-xs leading-relaxed">{hyperSeverityCalc.surgeryDecision}</p>
                <div className="text-[11px] opacity-85 pt-1.5 border-t border-current/15">
                  {hyperSeverityCalc.hasICa
                    ? 'Karar öncelikle doğrudan kan gazı iCa²⁺ değerine göre verilmiştir (psödohiperkalsemi ve albümin/pH hatalarını dışlar).'
                    : 'iCa²⁺ boş bırakıldığı için Düzeltilmiş Ca kullanıldı; miyelom paraproteinemisi veya pH kaymalarında mutlaka kan gazı iCa²⁺ ile doğrulayın.'}
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl border text-xs text-slate-500">
                Geçerli kan gazı iCa²⁺ veya Total Ca + Albümin değeri giriniz.
              </div>
            )}
          </div>

          {/* Hypercalcemia Calculator 2: Hydration, Calcitonin & CrCl-Guided Antiresorptive Dosing */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                    Hiperkalsemi Hesaplayıcı 2 · YBÜ 6 Basamaklı Doz Rehberi
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Hidrasyon, Kalsitonin &amp; CrCl Bazlı Antirezorptif Dozlayıcı
                  </h4>
                </div>
                <Droplets className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="hyper-kg" className="font-medium text-slate-600 dark:text-slate-300">
                        Hasta Kilosu
                      </label>
                      <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                        {hyperDoseCalc.safeKg} kg
                      </span>
                    </div>
                    <input
                      id="hyper-kg"
                      type="range"
                      min={35}
                      max={150}
                      step={1}
                      value={hyperWeightKg}
                      onChange={(e) => setHyperWeightKg(parseInt(e.target.value, 10) || 75)}
                      className="w-full accent-rose-600 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="hyper-crcl" className="font-medium text-slate-600 dark:text-slate-300">
                        Kreatinin Klirensi (CrCl)
                      </label>
                      <span
                        className={`font-mono tabular-nums font-bold ${
                          hyperCrCl < 30
                            ? 'text-rose-600 dark:text-rose-400'
                            : hyperCrCl < 60
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-teal-600 dark:text-teal-400'
                        }`}
                      >
                        {hyperCrCl} mL/dk
                      </span>
                    </div>
                    <input
                      id="hyper-crcl"
                      type="range"
                      min={10}
                      max={110}
                      step={2}
                      value={hyperCrCl}
                      onChange={(e) => setHyperCrCl(parseInt(e.target.value, 10) || 40)}
                      className="w-full accent-rose-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'pth-malignancy' as const, label: 'PHPT / PTHrP / Osteolitik Malignite' },
                    { id: 'calcitriol-lymphoma' as const, label: 'Lenfoma / Sarkoidoz / D Vit Toksisitesi' }
                  ].map((et) => (
                    <button
                      key={et.id}
                      type="button"
                      onClick={() => setHyperEtiology(et.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        hyperEtiology === et.id
                          ? isDark
                            ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                            : 'bg-rose-600 border-rose-700 text-white'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {et.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-2 text-xs ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">1. %0,9 NaCl Hidrasyon &amp; İdrar Hedefi:</span>
                <span className="font-mono font-bold text-sky-700 dark:text-sky-300">
                  200–300 mL/sa → İdrar 100–150 mL/sa
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">2. Kalsitonin (4–8 IU/kg 12 saatte bir):</span>
                <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                  {hyperDoseCalc.calcitoninLow}–{hyperDoseCalc.calcitoninHigh} IU SC/IM (maks 48 sa)
                </span>
              </div>
              <div
                className={`p-2.5 rounded-lg border space-y-1 ${
                  hyperDoseCalc.renalTone === 'danger'
                    ? isDark
                      ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                    : hyperDoseCalc.renalTone === 'warn'
                      ? isDark
                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-200'
                        : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="font-bold">3. Antirezorptif Seçimi: {hyperDoseCalc.antiresorptiveTitle}</div>
                <div className="text-[11px] leading-relaxed">{hyperDoseCalc.antiresorptiveDetail}</div>
              </div>
              {hyperEtiology === 'calcitriol-lymphoma' && (
                <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300 pt-0.5">
                  + Kalsitriol aracılı etiyoloji: <strong>Hidrokortizon 200–400 mg/gün IV</strong> (veya Prednizolon 40–60 mg/gün PO) ekleyin.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HYPOCALCEMIA CALCULATORS (Shown when Hipokalsemi is selected or Show All) */}
      {showHypoCalcs && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Calculator 1: TR Continuous Infusion Calculator */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-teal-600 dark:text-teal-400">
                    Hipokalsemi Hesaplayıcı 1 · TR Standart Ampul
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Sürekli IV Kalsiyum İnfüzyonu
                  </h4>
                </div>
                <Calculator className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              </div>

              <div className="space-y-3">
                {/* Access Route Toggle (SVK vs Peripheral FDA DailyMed) */}
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Damar Yolu &amp; Seyreltme
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      {
                        id: 'central' as const,
                        title: 'SVK Konsantre',
                        sub: '200 mL · 4,75 mg/mL'
                      },
                      {
                        id: 'peripheral' as const,
                        title: 'Periferik (FDA)',
                        sub: '1.000 mL · 0,95 mg/mL'
                      }
                    ].map((rt) => (
                      <button
                        key={rt.id}
                        type="button"
                        onClick={() => setInfusionRoute(rt.id)}
                        className={`px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          infusionRoute === rt.id
                            ? isDark
                              ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                              : 'bg-teal-600 border-teal-700 text-white'
                            : isDark
                              ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="text-xs font-bold leading-tight">{rt.title}</div>
                        <div className="text-[10px] font-mono opacity-85 mt-0.5">{rt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="calc-kg" className="font-medium text-slate-600 dark:text-slate-300">
                      Hasta Kilosu
                    </label>
                    <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                      {infusionCalc.safeKg} kg
                    </span>
                  </div>
                  <input
                    id="calc-kg"
                    type="range"
                    min={30}
                    max={160}
                    step={1}
                    value={weightKg}
                    onChange={(e) => setWeightKg(parseInt(e.target.value, 10) || 70)}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="calc-rate" className="font-medium text-slate-600 dark:text-slate-300">
                      Hedef Elementel Ca Hızı
                    </label>
                    <span className="font-mono tabular-nums font-bold text-teal-700 dark:text-teal-300">
                      {fmtTR(targetRateMgKgHr, 1)} mg/kg/saat
                    </span>
                  </div>
                  <input
                    id="calc-rate"
                    type="range"
                    min={0.5}
                    max={1.5}
                    step={0.1}
                    value={targetRateMgKgHr}
                    onChange={(e) => setTargetRateMgKgHr(parseFloat(e.target.value))}
                    className="w-full accent-teal-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>0,5 (Düşük)</span>
                    <span>1,0 (Standart)</span>
                    <span>1,5 (Yüksek)</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-2 ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Çözelti:{' '}
                <strong>
                  10 ampul TR (100 mL) + {infusionCalc.diluentMl} mL = {infusionCalc.totalVolMl} mL
                </strong>{' '}
                ({fmtTR(infusionCalc.conc, 2)} mg/mL)
              </div>
              <div className="flex items-baseline justify-between gap-2 pt-1">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Pompa Hızı ({fmtTR(targetRateMgKgHr, 1)} mg/kg/sa)
                </span>
                <span className="text-lg font-bold font-mono tabular-nums text-teal-700 dark:text-teal-300 shrink-0">
                  {fmtTR(infusionCalc.selectedMlHr, 1)} mL/sa
                </span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-200 dark:border-slate-800 pt-2">
                <div>
                  Tam aralık (0,5–1,5): <strong>{fmtTR(infusionCalc.mlHrLow, 1)}–{fmtTR(infusionCalc.mlHrHigh, 1)} mL/saat</strong>
                </div>
                <div>
                  Elementel doz: {fmtTR(infusionCalc.selectedMgHr, 1)} mg/sa (~{fmtTR(infusionCalc.ampsPer24h, 1)} ampul/24 sa)
                </div>
              </div>
              <div
                className={`text-[11px] font-medium pt-1.5 border-t border-slate-200 dark:border-slate-800 leading-relaxed ${
                  infusionCalc.isCentral
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-amber-700 dark:text-amber-300'
                }`}
              >
                {infusionCalc.isCentral
                  ? 'Yalnızca SVK! Konsantre (4,75 mg/mL) çözeltinin periferikten sürekli infüzyonu kalsinozis kutis ve doku nekrozu yapar.'
                  : 'FDA DailyMed periferik dilüsyonu (≈ 10 mg/mL Ca-glukonat ≈ 0,95 mg/mL elementel Ca): geniş periferik damar seçin, ekstravazasyon açısından sık izleyin.'}
              </div>
            </div>
          </div>

          {/* Calculator 2: Foreign <-> TR Ampoule Equivalence Converter */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-sky-600 dark:text-sky-400">
                    Hipokalsemi Hesaplayıcı 2 · Doz Güvenliği
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Yurtdışı ↔ TR Ampul Dönüştürücü
                  </h4>
                </div>
                <ArrowRightLeft className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Kılavuzda / Siparişte Geçen Preparat
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: 'cacl2' as PrepSourceType, label: '%10 CaCl₂ · 1 g / 10 mL (272 mg Ca)' },
                    { id: 'cagluconate' as PrepSourceType, label: '%10 Ca-Glukonat · 1 g / 10 mL (93 mg Ca)' },
                    { id: 'tr-amp' as PrepSourceType, label: 'TR Standart Ampul · 10 mL (~95 mg Ca)' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSourcePrep(opt.id)}
                      className={`px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-colors cursor-pointer ${
                        sourcePrep === opt.id
                          ? isDark
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-sky-600 border-sky-700 text-white'
                          : isDark
                            ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  <label htmlFor="equiv-qty" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Ampul / Gram Sayısı
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((presetQty) => (
                      <button
                        key={presetQty}
                        type="button"
                        onClick={() => {
                          setSourceQty(presetQty);
                          setSourceQtyDraft(String(presetQty));
                        }}
                        className={`px-2.5 py-1 rounded-md border text-xs font-mono font-bold cursor-pointer ${
                          sourceQty === presetQty
                            ? isDark
                              ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                              : 'bg-sky-50 border-sky-400 text-sky-800'
                            : isDark
                              ? 'bg-slate-800 border-slate-700 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {presetQty}
                      </button>
                    ))}
                    <input
                      id="equiv-qty"
                      type="text"
                      inputMode="decimal"
                      value={sourceQtyDraft}
                      onChange={(e) => {
                        const next = e.target.value;
                        setSourceQtyDraft(next);
                        const parsed = parseFloat(next.replace(',', '.'));
                        if (Number.isFinite(parsed) && parsed > 0) {
                          setSourceQty(Math.max(0.5, Math.min(20, parsed)));
                        }
                      }}
                      onBlur={() => {
                        const parsed = parseFloat(sourceQtyDraft.replace(',', '.'));
                        const clamped = Number.isFinite(parsed) && parsed > 0
                          ? Math.max(0.5, Math.min(20, parsed))
                          : 1;
                        setSourceQty(clamped);
                        setSourceQtyDraft(String(clamped));
                      }}
                      className={`w-16 px-2 py-1 rounded-md border text-xs font-mono tabular-nums text-center ${
                        isDark
                          ? 'bg-slate-950 border-slate-700 text-white'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border space-y-2 ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  TR Standart Ampul Eşdeğeri
                </span>
                <span className="text-lg font-bold font-mono tabular-nums text-sky-700 dark:text-sky-300 shrink-0">
                  ≈ {fmtTR(equivCalc.trAmpoules, 1)} ampul
                </span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-200 dark:border-slate-800 pt-2">
                <div>
                  Elementel Ca: <strong>{Math.round(equivCalc.totalMg)} mg</strong> · {fmtTR(equivCalc.totalMmol, 2)} mmol · {fmtTR(equivCalc.totalMeq, 2)} mEq
                </div>
                <div>
                  CaCl₂ karşılığı: {fmtTR(equivCalc.caCl2Amps, 2)} amp · Ca-Glukonat: {fmtTR(equivCalc.caGlucAmps, 1)} amp
                </div>
              </div>
              {sourcePrep === 'cacl2' && (
                <div className="text-[11px] text-amber-700 dark:text-amber-300 font-medium pt-1">
                  Uyarı: ACLS’deki 1 g CaCl₂ dozu TR’de 1 değil ~3 ampule eşdeğerdir; CaCl₂ santral hat gerektirir.
                </div>
              )}
            </div>
          </div>

          {/* Calculator 3: RCA-CRRT Citrate Accumulation Ratio */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
                    Hipokalsemi Hesaplayıcı 3 · YBÜ RCA-CRRT
                  </div>
                  <h4 className={`text-sm font-bold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Sitrat Birikimi (Total Ca / iCa²⁺)
                  </h4>
                </div>
                <Gauge className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="crrt-total" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Total Kalsiyum
                    </label>
                    <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 overflow-hidden text-[11px]">
                      {(['mg/dL', 'mmol/L'] as const).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => {
                            if (u === totalCaUnit) return;
                            const val = parseFloat(totalCaInput.replace(',', '.'));
                            if (Number.isFinite(val) && val > 0) {
                              setTotalCaInput(
                                u === 'mmol/L' ? (val / 4).toFixed(2) : (val * 4).toFixed(1)
                              );
                            }
                            setTotalCaUnit(u);
                          }}
                          className={`px-2 py-0.5 font-mono font-semibold cursor-pointer ${
                            totalCaUnit === u
                              ? 'bg-amber-600 text-white'
                              : isDark
                                ? 'bg-slate-800 text-slate-300'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    id="crrt-total"
                    type="text"
                    inputMode="decimal"
                    value={totalCaInput}
                    onChange={(e) => setTotalCaInput(e.target.value)}
                    placeholder={totalCaUnit === 'mg/dL' ? 'örn. 11.2' : 'örn. 2.80'}
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-mono tabular-nums ${
                      isDark
                        ? 'bg-slate-950 border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="crrt-ica" className="text-xs font-medium text-slate-600 dark:text-slate-300 block">
                    Sistemik Kan Gazı iCa²⁺ (mmol/L)
                  </label>
                  <input
                    id="crrt-ica"
                    type="text"
                    inputMode="decimal"
                    value={systemicICaInput}
                    onChange={(e) => setSystemicICaInput(e.target.value)}
                    placeholder="örn. 1.05"
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-mono tabular-nums ${
                      isDark
                        ? 'bg-slate-950 border-slate-700 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>
            </div>

            {citrateCalc.valid ? (
              <div
                className={`p-3.5 rounded-xl border space-y-1.5 ${
                  citrateCalc.isToxic
                    ? isDark
                      ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                    : citrateCalc.isBorderline
                      ? isDark
                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                      : isDark
                        ? 'bg-teal-950/35 border-teal-500/40 text-teal-200'
                        : 'bg-teal-50 border-teal-200 text-teal-900'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold">
                    Oran (mmol / mmol)
                  </span>
                  <span className="text-lg font-bold font-mono tabular-nums">
                    {fmtTR(citrateCalc.ratio, 2)}
                  </span>
                </div>
                <div className="text-[11px] font-mono">
                  Total Ca: {fmtTR(citrateCalc.totalMmol, 2)} mmol/L ÷ iCa²⁺: {fmtTR(citrateCalc.iCaMmol, 2)} mmol/L
                </div>
                <p className="text-[11px] leading-relaxed pt-1 border-t border-current/15">
                  {citrateCalc.isToxic
                    ? 'SİTRAT BİRİKİMİ (> 2,5)! Gerçek toksisiteyi artan anyon açıklı metabolik asidoz + artan Ca infüzyon ihtiyacı triadıyla doğrulayın. Kan akımını (Qb) düşürün, diyalizat/eflüent akımını (Qd/Qeff) artırın veya sitratsız moda geçin — tek başına Ca infüzyonunu artırmak Total Ca’yı daha da şişirir.'
                    : citrateCalc.isBorderline
                      ? 'Sınırda oran (2,2–2,5): Anyon açığı, laktat ve sistemik iCa²⁺ eğilimini yakından izleyin.'
                      : 'Güvenli aralık (< 2,2): Sitrat karaciğerde etkin metabolize ediliyor.'}
                </p>
              </div>
            ) : (
              <div
                className={`p-3.5 rounded-xl border text-xs ${
                  isDark ? 'bg-slate-950/70 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                Oranı hesaplamak için geçerli Total Ca ve sistemik iCa²⁺ değerleri giriniz.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
