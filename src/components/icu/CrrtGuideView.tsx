import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Droplets,
  Printer,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { PortalLink } from '../common/PortalLink';

interface CrrtGuideViewProps {
  isDark: boolean;
  onBack: () => void;
}

type CrrtMode = 'sitrat' | 'dialisan';
type DoseWeightType = 'GVA' | 'AdjBW' | 'Kuru' | 'IBW';
type DialisanModality = 'CVVHDF' | 'CVVHD' | 'CVVH' | 'SCUF';
type DialisanSolution = 'BG0' | 'BG2' | 'BG4';
type SitratTab = 'start' | 'calcium' | 'bicarb' | 'accum' | 'pressures' | 'guide';
type DialisanTab = 'start' | 'heparin' | 'pressures' | 'guide';
type CaLevel = 'low' | 'normal' | 'high';

interface KalmarPreset {
  qb: number;
  pbp: number;
  dial: number;
  rep: number;
  kartDose: number;
}

const KALMAR_PRESETS: Record<number, KalmarPreset> = {
  50:  { qb: 100, pbp: 1000, dial: 1000, rep: 200,  kartDose: 37 },
  60:  { qb: 110, pbp: 1100, dial: 1100, rep: 400,  kartDose: 37 },
  70:  { qb: 120, pbp: 1200, dial: 1200, rep: 500,  kartDose: 35 },
  80:  { qb: 130, pbp: 1300, dial: 1300, rep: 500,  kartDose: 33 },
  90:  { qb: 140, pbp: 1400, dial: 1400, rep: 500,  kartDose: 31 },
  100: { qb: 150, pbp: 1500, dial: 1500, rep: 600,  kartDose: 31 },
  110: { qb: 160, pbp: 1600, dial: 1600, rep: 700,  kartDose: 30 },
  120: { qb: 170, pbp: 1700, dial: 1700, rep: 800,  kartDose: 30 },
  130: { qb: 180, pbp: 1800, dial: 1800, rep: 1000, kartDose: 30 },
};

const CA_MATRIX_RULES: Record<
  `${CaLevel}-${CaLevel}`,
  { action: string; tone: 'ok' | 'info' | 'warn' | 'danger'; tags: { label: string; kind: 'ok' | 'ca' | 'cit' }[] }
> = {
  'low-low': {
    action: 'Sitrat Dozunu 0,5 mmol/L AZALT ve Ca Kompanzasyonunu %5–10 ARTIR (Sistemik iCa < 0,90 ise acil IV Ca bolusu + akümülasyon kontrolü)',
    tone: 'danger',
    tags: [
      { label: 'Sitrat ↓ 0,5', kind: 'cit' },
      { label: 'Ca ↑ %5–10', kind: 'ca' },
    ],
  },
  'low-normal': {
    action: 'Sitrat Dozunu 0,5 mmol/L AZALT (Filtre aşırı antikoagüle; 2 saat sonra post-filtre iCa kontrolü)',
    tone: 'warn',
    tags: [{ label: 'Sitrat ↓ 0,5', kind: 'cit' }],
  },
  'low-high': {
    action: 'Ca Kompanzasyonunu %5–10 AZALT ve Sitrat Dozunu 0,5 mmol/L AZALT',
    tone: 'danger',
    tags: [
      { label: 'Ca ↓ %5–10', kind: 'ca' },
      { label: 'Sitrat ↓ 0,5', kind: 'cit' },
    ],
  },
  'normal-low': {
    action: 'Ca Kompanzasyonunu %5–10 ARTIR (Sistemik iCa < 0,90 ise IV Ca bolusu ve Total Ca / iCa oranı kontrolü)',
    tone: 'info',
    tags: [{ label: 'Ca ↑ %5–10', kind: 'ca' }],
  },
  'normal-normal': {
    action: 'HEDEF ARALIK — Değişiklik Yok (Stabil hastada 6–8 saatte bir takip)',
    tone: 'ok',
    tags: [{ label: 'HEDEF', kind: 'ok' }],
  },
  'normal-high': {
    action: 'Ca Kompanzasyonunu %5–10 AZALT',
    tone: 'warn',
    tags: [{ label: 'Ca ↓ %5–10', kind: 'ca' }],
  },
  'high-low': {
    action: 'Ca Kompanzasyonunu %5–10 ARTIR ve Sitrat Dozunu 0,5 mmol/L ARTIR',
    tone: 'danger',
    tags: [
      { label: 'Ca ↑ %5–10', kind: 'ca' },
      { label: 'Sitrat ↑ 0,5', kind: 'cit' },
    ],
  },
  'high-normal': {
    action: 'Sitrat Dozunu 0,5 mmol/L ARTIR (Filtre pıhtılaşma riskini azaltmak için 2 saat sonra tekrar iCa)',
    tone: 'warn',
    tags: [{ label: 'Sitrat ↑ 0,5', kind: 'cit' }],
  },
  'high-high': {
    action: 'Ca Kompanzasyonunu %5–10 AZALT (Sistemik Ca düştükten sonra post-filtre iCa > 0,50 sürerse sitratı +0,5 artır)',
    tone: 'warn',
    tags: [{ label: 'Ca ↓ %5–10', kind: 'ca' }],
  },
};

function parseTrNumber(value: string): number {
  const cleaned = String(value ?? '').trim().replace(',', '.');
  if (!cleaned) return Number.NaN;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function formatTr(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function getKalmarWeightKey(weight: number): number {
  const clamped = Math.max(50, Math.min(130, weight));
  return Math.round(clamped / 10) * 10;
}

function getDoseBand(dose: number, modality?: DialisanModality): {
  tone: 'ok' | 'warn' | 'danger' | 'info';
  title: string;
  detail: string;
} {
  if (modality === 'SCUF') {
    return {
      tone: 'info',
      title: 'SCUF — İzole Sıvı Çekimi',
      detail: 'SCUF solüt klirensi değil yalnızca hacim kontrolü (Net UF) hedefler; üremi/elektrolit klirensi için CVVHDF/CVVHD seçilmelidir.',
    };
  }
  if (!Number.isFinite(dose)) {
    return { tone: 'info', title: 'Doz Hesaplanamadı', detail: 'Geçerli ağırlık ve akım hızları giriniz.' };
  }
  if (dose < 20) {
    return {
      tone: 'danger',
      title: `Yetersiz Eflüent Dozu (${formatTr(dose, 1)} < 20 mL/kg/saat)`,
      detail: 'KDIGO teslim edilen hedef (20–25 mL/kg/saat) altındadır. Diyalizat veya replasman hızını artırınız.',
    };
  }
  if (dose < 25) {
    return {
      tone: 'ok',
      title: `KDIGO Teslim Hedefi (${formatTr(dose, 1)} mL/kg/saat)`,
      detail: 'KDIGO 20–25 mL/kg/saat aralığında. Set değişimi/alarm kaynaklı downtime (%10–20) için reçete dozunun 25–30 mL/kg/saat tutulması önerilir.',
    };
  }
  if (dose <= 35) {
    return {
      tone: 'ok',
      title: `Optimal Reçete Aralığı (${formatTr(dose, 1)} mL/kg/saat)`,
      detail: 'Downtime payıyla birlikte KDIGO 20–25 mL/kg/saat etkin klirens hedefini güvenli biçimde karşılar.',
    };
  }
  return {
    tone: 'warn',
    title: `Yüksek Eflüent Dozu (${formatTr(dose, 1)} > 35 mL/kg/saat)`,
    detail: 'RENAL/ATN çalışmalarında > 35 mL/kg/saat mortalite faydası göstermemiştir; hipofosfatemi, hipokalemi, aminoasit kaybı ve antibiyotik düzey düşüşü riskini artırır.',
  };
}

export const CrrtGuideView: React.FC<CrrtGuideViewProps> = ({ isDark, onBack }) => {
  // Core mode & tabs
  const [mode, setMode] = useState<CrrtMode>('sitrat');
  const [sitratTab, setSitratTab] = useState<SitratTab>('start');
  const [dialisanTab, setDialisanTab] = useState<DialisanTab>('start');
  const [toast, setToast] = useState<string | null>(null);

  // Weight & Anthropometry (shared)
  const [gvaInput, setGvaInput] = useState<string>('70');
  const [sex, setSex] = useState<'M' | 'F'>('M');
  const [heightInput, setHeightInput] = useState<string>('175');
  const [dryInput, setDryInput] = useState<string>('');
  const [doseType, setDoseType] = useState<DoseWeightType>('GVA');
  const [anthroOpen, setAnthroOpen] = useState<boolean>(false);

  // Mod 1 (Sitrat — Baxter Kalmar) editable flows & overrides
  const [sitratCustom, setSitratCustom] = useState<{
    qb?: string;
    citrateDose?: string;
    dial?: string;
    rep?: string;
  }>({});
  const [sUfInput, setSUfInput] = useState<string>('100');
  const [sHctInput, setSHctInput] = useState<string>('30');
  const [solOpen, setSolOpen] = useState<boolean>(false);

  // Mod 1 / Tab 2: Calcium 3x3
  const [caSysInput, setCaSysInput] = useState<string>('');
  const [caPostInput, setCaPostInput] = useState<string>('');
  const [pickedMatrix, setPickedMatrix] = useState<{ post: CaLevel; sys: CaLevel } | null>(null);

  // Mod 1 / Tab 3: Bicarb
  const [bHco3Input, setBHco3Input] = useState<string>('');
  const [bDialInput, setBDialInput] = useState<string>('');
  const [bRepInput, setBRepInput] = useState<string>('');
  const [bCitInput, setBCitInput] = useState<string>('');
  const [bAccumSuspected, setBAccumSuspected] = useState<boolean>(false);

  // Mod 1 / Tab 4: Citrate Accumulation
  const [accTotInput, setAccTotInput] = useState<string>('');
  const [accUnit, setAccUnit] = useState<'mg' | 'mmol'>('mg');
  const [accIcaInput, setAccIcaInput] = useState<string>('');
  const [accCompInput, setAccCompInput] = useState<string>('');
  const [accLacInput, setAccLacInput] = useState<string>('');

  // Mod 2 (Dialisan)
  const [dialMod, setDialMod] = useState<DialisanModality>('CVVHDF');
  const [dKInput, setDKInput] = useState<string>('');
  const [dSol, setDSol] = useState<DialisanSolution>('BG2');
  const [dQbInput, setDQbInput] = useState<string>('150');
  const [dDialInput, setDDialInput] = useState<string>('1000');
  const [dPreInput, setDPreInput] = useState<string>('500');
  const [dPostInput, setDPostInput] = useState<string>('500');
  const [dUfInput, setDUfInput] = useState<string>('100');
  const [dHctInput, setDHctInput] = useState<string>('30');
  const [hApttInput, setHApttInput] = useState<string>('');

  // Shared Pressures tab (TMP, dP, P_access, P_return)
  const [pTmpInput, setPTmpInput] = useState<string>('');
  const [pDpInput, setPDpInput] = useState<string>('');
  const [pAccessInput, setPAccessInput] = useState<string>('');
  const [pReturnInput, setPReturnInput] = useState<string>('');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2600);
  };

  // ==================== ANTHROPOMETRY ====================
  const anthro = useMemo(() => {
    const rawGva = parseTrNumber(gvaInput);
    const gva = Number.isFinite(rawGva) && rawGva > 0 ? rawGva : 70;
    const rawH = parseTrNumber(heightInput);
    const heightCm = Number.isFinite(rawH) && rawH > 50 ? rawH : 175;
    const heightM = heightCm / 100;
    const rawDry = parseTrNumber(dryInput);
    const hasDry = Number.isFinite(rawDry) && rawDry > 0;

    const bmi = gva / (heightM * heightM);
    const rawIbw = (sex === 'M' ? 50 : 45.5) + 0.91 * (heightCm - 152.4);
    const shortStatureWarning = heightCm < 152.4;
    const ibw = Math.max(30, rawIbw);
    const adjbw = ibw + 0.4 * (gva - ibw);

    const isObez = bmi >= 30;
    const isKasektik = bmi < 18.5;

    let recommended: DoseWeightType = 'GVA';
    let recText = 'Öneri: Standart/Kaşektik hastada GVA kullanımı uygundur.';
    if (hasDry) {
      recommended = 'Kuru';
      recText = 'Öneri: Masif ödemde Kuru Ağırlık kullanımı önerilir.';
    } else if (isObez) {
      recommended = 'AdjBW';
      recText = 'Öneri: Obezitede (BMI ≥ 30) aşırı eflüent/heparin yükünü önlemek için AdjBW önerilir.';
    }

    const effectiveType: DoseWeightType = doseType === 'Kuru' && !hasDry ? recommended : doseType;
    let activeWeight = gva;
    if (effectiveType === 'AdjBW') activeWeight = adjbw;
    else if (effectiveType === 'Kuru' && hasDry) activeWeight = rawDry;
    else if (effectiveType === 'IBW') activeWeight = ibw;

    return {
      gva,
      heightCm,
      dry: rawDry,
      hasDry,
      bmi,
      ibw,
      adjbw,
      isObez,
      isKasektik,
      shortStatureWarning,
      recommended,
      recText,
      effectiveType,
      activeWeight,
    };
  }, [gvaInput, heightInput, dryInput, sex, doseType]);

  // ==================== MOD 1: SITRAT CALCULATIONS ====================
  const sitratCalc = useMemo(() => {
    const key = getKalmarWeightKey(anthro.activeWeight);
    const preset = KALMAR_PRESETS[key];

    const qbParsed = parseTrNumber(sitratCustom.qb ?? '');
    const citParsed = parseTrNumber(sitratCustom.citrateDose ?? '');
    const dialParsed = parseTrNumber(sitratCustom.dial ?? '');
    const repParsed = parseTrNumber(sitratCustom.rep ?? '');

    const qb = Number.isFinite(qbParsed) && qbParsed >= 50 ? qbParsed : preset.qb;
    const citrateDose = Number.isFinite(citParsed) && citParsed >= 1.5 && citParsed <= 5.5 ? citParsed : 3.0;
    // Prismocitrate 18/0: PBP (mL/saat) = Qb (mL/dk) * Citrate (mmol/L) * (60 / 18)
    const pbp = Math.round((qb * citrateDose * 60) / 18);
    const dial = Number.isFinite(dialParsed) && dialParsed >= 0 ? dialParsed : preset.dial;
    const rep = Number.isFinite(repParsed) && repParsed >= 0 ? repParsed : preset.rep;

    const ufRaw = parseTrNumber(sUfInput);
    const uf = Number.isFinite(ufRaw) && ufRaw >= 0 ? ufRaw : 0;
    const hctRaw = parseTrNumber(sHctInput);
    const hct = Number.isFinite(hctRaw) ? Math.max(10, Math.min(65, hctRaw)) : 30;

    const qefl = pbp + dial + rep + uf;
    const grossDose = qefl / anthro.activeWeight;
    const qplazma = qb * 60 * (1 - hct / 100);
    const fdil = qplazma / (qplazma + pbp);
    const effDose = (qefl * fdil) / anthro.activeWeight;
    const ff = ((pbp + rep + uf) / (qplazma + pbp)) * 100;
    // Post-filter hematocrit estimate (after fluid loss pbp + rep + uf in filter, before post-rep returns)
    const qbHour = qb * 60;
    const rbcFlow = qbHour * (hct / 100);
    const filterExitFlow = Math.max(rbcFlow + 1, qbHour + pbp - (pbp + rep + uf));
    const hctPost = Math.min(85, (rbcFlow / filterExitFlow) * 100);

    const isCustomized = Boolean(
      sitratCustom.qb || sitratCustom.citrateDose || sitratCustom.dial || sitratCustom.rep
    );

    return {
      key,
      preset,
      qb,
      citrateDose,
      pbp,
      dial,
      rep,
      uf,
      hct,
      qefl,
      grossDose,
      qplazma,
      fdil,
      effDose,
      ff,
      hctPost,
      isCustomized,
      doseBand: getDoseBand(effDose),
    };
  }, [anthro.activeWeight, sitratCustom, sUfInput, sHctInput]);

  // ==================== MOD 1 / TAB 2: CALCIUM ====================
  const caEval = useMemo(() => {
    const sys = parseTrNumber(caSysInput);
    const post = parseTrNumber(caPostInput);
    const severeHypo = Number.isFinite(sys) && sys < 0.9;
    const postBorderlineHigh = Number.isFinite(post) && post > 0.4 && post <= 0.5;

    let activeCell = pickedMatrix;
    if (Number.isFinite(sys) && Number.isFinite(post)) {
      const sysCat: CaLevel = sys < 1.0 ? 'low' : sys <= 1.3 ? 'normal' : 'high';
      // User-confirmed band: 0,25 - 0,50 mmol/L
      const postCat: CaLevel = post < 0.25 ? 'low' : post <= 0.5 ? 'normal' : 'high';
      activeCell = { post: postCat, sys: sysCat };
    }

    const rule = activeCell ? CA_MATRIX_RULES[`${activeCell.post}-${activeCell.sys}`] : null;
    return { sys, post, severeHypo, postBorderlineHigh, activeCell, rule };
  }, [caSysInput, caPostInput, pickedMatrix]);

  // ==================== MOD 1 / TAB 3: BICARB ====================
  const bicarbEval = useMemo(() => {
    const v = parseTrNumber(bHco3Input);
    if (!Number.isFinite(v)) return null;

    let idx = 2;
    let dialDelta = 0;
    let repDelta = 0;
    let citDelta: number | null = 0;
    let repSuffix = '';
    let citNote = 'Değişiklik Yok';
    let status = 'Hedef Aralık (22,0 – 26,0 mmol/L)';
    let tone: 'ok' | 'warn' | 'danger' = 'ok';

    if (v < 20) {
      idx = 0;
      tone = 'danger';
      if (bAccumSuspected) {
        status = 'Ciddi Metabolik Asidoz (< 20) + Sitrat Akümülasyonu Şüphesi';
        dialDelta = 400;
        repDelta = 0;
        citDelta = null;
        repSuffix = ' (Klirensi Artır)';
        citNote = 'Q_b ↓ / Sitratı Kes';
      } else {
        status = 'Ciddi Metabolik Asidoz (< 20 mmol/L — Akümülasyon Dışlandı)';
        dialDelta = -400;
        repDelta = 400;
        citDelta = null;
        repSuffix = ' / IV NaHCO₃';
        citNote = 'TotCa/iCa mutlaka doğrula';
      }
    } else if (v < 22) {
      idx = 1;
      tone = 'warn';
      if (bAccumSuspected) {
        status = 'Hafif Metabolik Asidoz (20–21,9) + Akümülasyon Şüphesi';
        dialDelta = 200;
        repDelta = 0;
        citDelta = null;
        citNote = 'Q_b ↓ & TotCa/iCa Bak';
      } else {
        status = 'Hafif Metabolik Asidoz (20–21,9 mmol/L)';
        dialDelta = -200;
        repDelta = 200;
        citDelta = 0.2;
        citNote = '+0,2 mmol/L';
      }
    } else if (v <= 26) {
      idx = 2;
    } else if (v <= 28) {
      idx = 3;
      dialDelta = 200;
      repDelta = -200;
      citDelta = -0.2;
      citNote = '-0,2 mmol/L';
      status = 'Hafif Metabolik Alkaloz (26,1–28,0 mmol/L)';
      tone = 'warn';
    } else if (v <= 30) {
      idx = 4;
      dialDelta = 400;
      repDelta = -400;
      citDelta = -0.4;
      citNote = '-0,4 mmol/L';
      status = 'Orta Metabolik Alkaloz (28,1–30,0 mmol/L)';
      tone = 'warn';
    } else {
      idx = 5;
      dialDelta = 600;
      repDelta = -600;
      citDelta = null;
      citNote = 'Sitrat Aşırı Yükü / Filtre Tıkanma Riski';
      status = 'Belirgin Metabolik Alkaloz (> 30,0 mmol/L)';
      tone = 'danger';
    }

    const curDial = parseTrNumber(bDialInput);
    const curRep = parseTrNumber(bRepInput);
    const curCit = parseTrNumber(bCitInput);

    const newDial = Number.isFinite(curDial) ? Math.max(0, curDial + dialDelta) : Number.NaN;
    const rawNewRep = Number.isFinite(curRep) ? curRep + repDelta : Number.NaN;
    const repClampedToMin = Number.isFinite(rawNewRep) && rawNewRep < 200;
    const newRep = Number.isFinite(rawNewRep) ? Math.max(200, rawNewRep) : Number.NaN;
    const newCit =
      Number.isFinite(curCit) && citDelta !== null
        ? Math.max(2.0, Math.min(5.0, curCit + citDelta))
        : Number.NaN;

    return {
      v,
      idx,
      dialDelta,
      repDelta,
      citDelta,
      repSuffix,
      citNote,
      status,
      tone,
      newDial,
      newRep,
      repClampedToMin,
      newCit,
    };
  }, [bHco3Input, bDialInput, bRepInput, bCitInput, bAccumSuspected]);

  // ==================== MOD 1 / TAB 4: ACCUMULATION ====================
  const accumEval = useMemo(() => {
    const tot = parseTrNumber(accTotInput);
    const ica = parseTrNumber(accIcaInput);
    const comp = parseTrNumber(accCompInput);
    const lac = parseTrNumber(accLacInput);

    const flags: string[] = [];
    if (Number.isFinite(comp) && comp > 120) {
      flags.push(`Ca Kompanzasyonu yüksek (%${formatTr(comp)} > %120): Erken sitrat birikimi uyarısı.`);
    }
    if (Number.isFinite(lac) && lac > 4) {
      flags.push(`Laktat yüksek (${formatTr(lac, 1)} > 4,0 mmol/L): Hipoperfüzyon / hepatik klirens bozukluğu riski — laktat trendini izleyin.`);
    }

    if (!Number.isFinite(tot) || !Number.isFinite(ica) || ica <= 0) {
      return { ready: false as const, flags };
    }

    const totMmol = accUnit === 'mg' ? tot / 4 : tot;
    const ratio = totMmol / ica;
    const formula =
      accUnit === 'mg'
        ? `(${formatTr(tot, 2)} ÷ 4) ÷ ${formatTr(ica, 2)} = ${formatTr(totMmol, 2)} ÷ ${formatTr(ica, 2)}`
        : `${formatTr(tot, 2)} ÷ ${formatTr(ica, 2)}`;

    let tone: 'ok' | 'warn' | 'danger' = 'ok';
    let badge = 'NORMAL (< 2,1)';
    let message = 'Sitrat akümülasyonu lehine bulgu yok. Rutin takibe devam edilebilir.';

    if (ratio >= 2.5) {
      tone = 'danger';
      badge = 'SİTRAT AKÜMÜLASYONU (≥ 2,5)';
      message = 'Sitrat toksisitesi mevcuttur! Gecikmeden aşağıdaki yatak başı önlemleri uygulayın:';
    } else if (ratio >= 2.1) {
      tone = 'warn';
      badge = 'SINIRDA (2,1 – 2,49)';
      message = 'Erken uyarı bölgesi: Laktat, baz açığı ve Ca kompanzasyonu trendini izleyin; 2–4 saatte bir oranı tekrarlayın.';
    }

    return { ready: true as const, ratio, formula, tone, badge, message, flags };
  }, [accTotInput, accUnit, accIcaInput, accCompInput, accLacInput]);

  // ==================== MOD 2: DIALISAN ====================
  const dialisanCalc = useMemo(() => {
    const qbRaw = parseTrNumber(dQbInput);
    const qb = Number.isFinite(qbRaw) && qbRaw >= 50 ? qbRaw : 150;
    const dial = dialMod === 'CVVH' || dialMod === 'SCUF' ? 0 : Math.max(0, parseTrNumber(dDialInput) || 0);
    const pre = dialMod === 'CVVHD' || dialMod === 'SCUF' ? 0 : Math.max(0, parseTrNumber(dPreInput) || 0);
    const post = dialMod === 'CVVHD' || dialMod === 'SCUF' ? 0 : Math.max(0, parseTrNumber(dPostInput) || 0);
    const uf = Math.max(0, parseTrNumber(dUfInput) || 0);
    const hctRaw = parseTrNumber(dHctInput);
    const hct = Number.isFinite(hctRaw) ? Math.max(10, Math.min(65, hctRaw)) : 30;

    const qefl = dial + pre + post + uf;
    const grossDose = qefl / anthro.activeWeight;
    const qplazma = qb * 60 * (1 - hct / 100);
    const fdil = qplazma / (qplazma + pre);
    const effDose = (qefl * fdil) / anthro.activeWeight;
    const ff = ((pre + post + uf) / (qplazma + pre)) * 100;

    const qbHour = qb * 60;
    const rbcFlow = qbHour * (hct / 100);
    const filterExitFlow = Math.max(rbcFlow + 1, qbHour + pre - (pre + post + uf));
    const hctPost = Math.min(85, (rbcFlow / filterExitFlow) * 100);

    const kVal = parseTrNumber(dKInput);
    let kRecText = 'Serum K⁺ girin (BG 0 / BG 2 / BG 4 otomatik önerilir).';
    if (Number.isFinite(kVal)) {
      if (kVal > 5.5) kRecText = 'Öneri: Dialisan BG 0 (K⁺ > 5,5 — Hiperkalemi; 2–4 saatte bir K⁺ izleyin!)';
      else if (kVal >= 4.0) kRecText = 'Öneri: Dialisan BG 2 (K⁺ 4,0–5,5 — Standart)';
      else kRecText = 'Öneri: Dialisan BG 4 (K⁺ < 4,0 — Hipokalemi koruması)';
    }

    return {
      qb,
      dial,
      pre,
      post,
      uf,
      hct,
      qefl,
      grossDose,
      fdil,
      effDose,
      ff,
      hctPost,
      kRecText,
      doseBand: getDoseBand(effDose, dialMod),
    };
  }, [dQbInput, dDialInput, dPreInput, dPostInput, dUfInput, dHctInput, dKInput, dialMod, anthro.activeWeight]);

  // ==================== MOD 2 / HEPARIN ====================
  const heparinCalc = useMemo(() => {
    const w = anthro.activeWeight;
    const bolusMin = Math.round(w * 20);
    const bolusMax = Math.round(w * 30);
    const maintMin = Math.round(w * 5);
    const maintMax = Math.round(w * 10);

    const aptt = parseTrNumber(hApttInput);
    let apttRow = -1;
    let apttTone: 'info' | 'ok' | 'warn' | 'danger' = 'info';
    let apttMsg = 'aPTT değerini girin veya aşağıdaki titrasyon tablosunu inceleyin.';

    if (Number.isFinite(aptt)) {
      if (aptt < 35) {
        apttRow = 0;
        apttTone = 'warn';
        apttMsg = 'aPTT < 35 sn (Yetersiz Antikoagülasyon): 10–20 IU/kg bolus + idameyi +%20 artır (4 saat sonra kontrol).';
      } else if (aptt < 45) {
        apttRow = 1;
        apttTone = 'info';
        apttMsg = 'aPTT 35–44 sn (Hafif Düşük): İdameyi +%10 artır (4–6 saat sonra kontrol).';
      } else if (aptt <= 60) {
        apttRow = 2;
        apttTone = 'ok';
        apttMsg = 'aPTT 45–60 sn (Hedef Aralık): Değişiklik yok (6 saat sonra kontrol).';
      } else if (aptt <= 75) {
        apttRow = 3;
        apttTone = 'warn';
        apttMsg = 'aPTT 61–75 sn (Hafif Yüksek): İdameyi -%10–20 azalt (4 saat sonra kontrol).';
      } else {
        apttRow = 4;
        apttTone = 'danger';
        apttMsg = 'aPTT > 75 sn (Kanama Riski): İnfüzyonu 1 saat durdur, sonra -%25–30 ile devam et (2–4 saat sonra kontrol).';
      }
    }

    return {
      bolusMin,
      bolusMax,
      maintMin,
      maintMax,
      bolusCapWarn: bolusMax > 5000,
      maintCapWarn: maintMax > 1500,
      apttRow,
      apttTone,
      apttMsg,
    };
  }, [anthro.activeWeight, hApttInput]);

  // ==================== SHARED PRESSURES ====================
  const pressureEval = useMemo(() => {
    const tmp = parseTrNumber(pTmpInput);
    const dp = parseTrNumber(pDpInput);
    const acc = parseTrNumber(pAccessInput);
    const ret = parseTrNumber(pReturnInput);

    const items: { tone: 'ok' | 'warn' | 'danger'; title: string; text: string }[] = [];

    if (Number.isFinite(tmp)) {
      if (tmp > 250) {
        items.push({
          tone: 'danger',
          title: `TMP ${formatTr(tmp)} mmHg (KRİTİK > 250)`,
          text: 'Membran gözenek tıkanması (clogging) / aşırı FF%. Net UF ve replasmanı azaltın; M150 set değişimine hazırlanın.',
        });
      } else if (tmp >= 200) {
        items.push({
          tone: 'warn',
          title: `TMP ${formatTr(tmp)} mmHg (UYARI 200–250)`,
          text: 'Membran yükü artıyor; FF% (< %25), Net UF ve pre/post dağılımını gözden geçirin.',
        });
      } else {
        items.push({
          tone: 'ok',
          title: `TMP ${formatTr(tmp)} mmHg (Normal < 200)`,
          text: 'Transmembran basıncı güvenli aralıkta.',
        });
      }
    }

    if (Number.isFinite(dp)) {
      if (dp > 150) {
        items.push({
          tone: 'danger',
          title: `ΔP ${formatTr(dp)} mmHg (KRİTİK > 150)`,
          text: 'Filtre içi kapiller pıhtılaşma (clotting)! Kan geri verilebiliyorsa M150 seti gecikmeden değiştirin.',
        });
      } else if (dp >= 100) {
        items.push({
          tone: 'warn',
          title: `ΔP ${formatTr(dp)} mmHg (UYARI 100–150)`,
          text: 'Pıhtılaşma başlangıcı; post-filtre iCa²⁺ veya aPTT değerini ve kan akımını kontrol edin.',
        });
      } else {
        items.push({
          tone: 'ok',
          title: `ΔP ${formatTr(dp)} mmHg (Normal < 100)`,
          text: 'Filtre içi basınç düşüşü normal aralıkta.',
        });
      }
    }

    if (Number.isFinite(acc)) {
      const negAcc = acc > 0 ? -acc : acc;
      if (negAcc < -200) {
        items.push({
          tone: 'danger',
          title: `Erişim Basıncı ${formatTr(negAcc)} mmHg (KRİTİK < −200)`,
          text: 'Aşırı negatif erişim! Kateter kink, damar duvarına yapışma, pıhtı veya hipovolemi. Hasta baş/bacak pozisyonunu düzeltin, hattı SF ile kontrol edin, gerekirse Q_b düşürün veya lümenleri ters çevirin.',
        });
      } else if (negAcc < -150) {
        items.push({
          tone: 'warn',
          title: `Erişim Basıncı ${formatTr(negAcc)} mmHg (UYARI −150 ile −200)`,
          text: 'Erişim hattında direnç artışı; kateter pozisyonunu ve hasta intravasküler volümünü değerlendirin.',
        });
      } else {
        items.push({
          tone: 'ok',
          title: `Erişim Basıncı ${formatTr(negAcc)} mmHg (Normal)`,
          text: 'Erişim hattı akımı sorunsuz (−50 ile −150 mmHg ideal).',
        });
      }
    }

    if (Number.isFinite(ret)) {
      if (ret > 200) {
        items.push({
          tone: 'danger',
          title: `Venöz/Dönüş Basıncı +${formatTr(ret)} mmHg (KRİTİK > +200)`,
          text: 'Dönüş hattı direnci yüksek! Venöz hava tutucu (de-aerasyon) odasında pıhtı, venöz kateter lümen tıkanıklığı veya hat kinkini acil kontrol edin.',
        });
      } else if (ret > 150) {
        items.push({
          tone: 'warn',
          title: `Venöz/Dönüş Basıncı +${formatTr(ret)} mmHg (UYARI +150 ile +200)`,
          text: 'Venöz dönüşte direnç artıyor; hava tutucu odasını ve kateter venöz lümenini gözleyin.',
        });
      } else {
        items.push({
          tone: 'ok',
          title: `Venöz/Dönüş Basıncı +${formatTr(ret)} mmHg (Normal)`,
          text: 'Dönüş hattı basıncı güvenli aralıkta (+50 ile +150 mmHg ideal).',
        });
      }
    }

    return items;
  }, [pTmpInput, pDpInput, pAccessInput, pReturnInput]);

  // ==================== HANDLERS ====================
  const handleSelectDialModality = (m: DialisanModality) => {
    setDialMod(m);
    if (m === 'CVVHD') {
      setDPreInput('0');
      setDPostInput('0');
      setDDialInput('2000');
    } else if (m === 'CVVH') {
      setDDialInput('0');
      setDPreInput('1000');
      setDPostInput('1000');
    } else if (m === 'SCUF') {
      setDDialInput('0');
      setDPreInput('0');
      setDPostInput('0');
    } else {
      setDDialInput('1000');
      setDPreInput('500');
      setDPostInput('500');
    }
  };

  const handleDKChange = (val: string) => {
    setDKInput(val);
    const k = parseTrNumber(val);
    if (!Number.isFinite(k)) return;
    if (k > 5.5) setDSol('BG0');
    else if (k >= 4.0) setDSol('BG2');
    else setDSol('BG4');
  };

  const handleTransferToBicarb = () => {
    setBDialInput(String(sitratCalc.dial));
    setBRepInput(String(sitratCalc.rep));
    setBCitInput(formatTr(sitratCalc.citrateDose, 1));
    setSitratTab('bicarb');
    showToast(`${sitratCalc.key} kg (${sitratCalc.isCustomized ? 'Özel' : 'Kalmar'}) hızları Bikarbonat sekmesine aktarıldı.`);
  };

  const handleCopySummary = async () => {
    const lines = [
      `=== PRISMAFLEX CRRT ÖZETİ (${mode === 'sitrat' ? 'SİTRATLI CVVHDF · KALMAR' : `BAXTER DIALISAN · ${dialMod}`}) ===`,
      `Set: M150 (AN69 · 1,5 m²) | Dozaj Ağırlığı: ${formatTr(anthro.activeWeight, 1)} kg (${anthro.effectiveType}) | GVA: ${formatTr(anthro.gva, 1)} kg | BMI: ${formatTr(anthro.bmi, 1)}`,
    ];

    if (mode === 'sitrat') {
      lines.push(
        `Kart: ${sitratCalc.key} kg | Qb: ${formatTr(sitratCalc.qb)} mL/dk | Sitrat: ${formatTr(sitratCalc.citrateDose, 1)} mmol/L | PBP (18/0): ${formatTr(sitratCalc.pbp)} mL/saat | Diyalizat (B22): ${formatTr(sitratCalc.dial)} mL/saat | Post-Rep (B22): ${formatTr(sitratCalc.rep)} mL/saat | Net UF: ${formatTr(sitratCalc.uf)} mL/saat`
      );
      lines.push(
        `Toplam Eflüent: ${formatTr(sitratCalc.qefl)} mL/saat (${formatTr(sitratCalc.grossDose, 1)} mL/kg/saat) | Etkin Doz: ${formatTr(sitratCalc.effDose, 1)} mL/kg/saat | FF%: %${formatTr(sitratCalc.ff, 1)}`
      );
    } else {
      lines.push(
        `Solüsyon: Dialisan ${dSol} | Qb: ${formatTr(dialisanCalc.qb)} mL/dk | Diyalizat: ${formatTr(dialisanCalc.dial)} | Pre: ${formatTr(dialisanCalc.pre)} | Post: ${formatTr(dialisanCalc.post)} | Net UF: ${formatTr(dialisanCalc.uf)} mL/saat`
      );
      lines.push(
        `Etkin Doz: ${formatTr(dialisanCalc.effDose, 1)} mL/kg/saat | FF%: %${formatTr(dialisanCalc.ff, 1)} | UFH Bolus: ${formatTr(heparinCalc.bolusMin)}–${formatTr(heparinCalc.bolusMax)} IU | İdame: ${formatTr(heparinCalc.maintMin)}–${formatTr(heparinCalc.maintMax)} IU/saat`
      );
    }

    const text = lines.join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast('CRRT klinik özeti panoya kopyalandı.');
    } catch {
      showToast('Kopyalama başarısız oldu.');
    }
  };

  // ==================== THEME HELPERS ====================
  const isSitrat = mode === 'sitrat';
  const cardCls = isDark
    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900 shadow-2xs';
  const subBoxCls = isDark
    ? 'bg-slate-950/60 border-slate-800 text-slate-200'
    : 'bg-slate-50 border-slate-200 text-slate-800';
  const inputCls = isDark
    ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-teal-400'
    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-teal-600';

  const toneBox = (tone: 'ok' | 'info' | 'warn' | 'danger') => {
    if (tone === 'ok') {
      return isDark
        ? 'bg-emerald-950/50 border-emerald-800/70 text-emerald-200'
        : 'bg-emerald-50 border-emerald-200 text-emerald-900';
    }
    if (tone === 'warn') {
      return isDark
        ? 'bg-amber-950/50 border-amber-800/70 text-amber-200'
        : 'bg-amber-50 border-amber-200 text-amber-900';
    }
    if (tone === 'danger') {
      return isDark
        ? 'bg-rose-950/60 border-rose-800/80 text-rose-200'
        : 'bg-rose-50 border-rose-200 text-rose-900';
    }
    return isSitrat
      ? isDark
        ? 'bg-teal-950/50 border-teal-800/70 text-teal-200'
        : 'bg-teal-50 border-teal-200 text-teal-900'
      : isDark
        ? 'bg-indigo-950/50 border-indigo-800/70 text-indigo-200'
        : 'bg-indigo-50 border-indigo-200 text-indigo-900';
  };

  const accentBadge = isSitrat
    ? isDark
      ? 'bg-teal-500/15 border-teal-500/30 text-teal-300'
      : 'bg-teal-50 border-teal-200 text-teal-800'
    : isDark
      ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
      : 'bg-indigo-50 border-indigo-200 text-indigo-800';

  const sitratTabs: { id: SitratTab; label: string }[] = [
    { id: 'start', label: '1. Başlangıç & Doz/FF%' },
    { id: 'calcium', label: '2. Kalsiyum Matrisi (3×3)' },
    { id: 'bicarb', label: '3. Bikarbonat [HCO₃⁻(std)]' },
    { id: 'accum', label: '4. Sitrat Akümülasyonu' },
    { id: 'pressures', label: '5. Filtre Basınçları' },
    { id: 'guide', label: '6. M150 & Klinik İnciler' },
  ];

  const dialisanTabs: { id: DialisanTab; label: string }[] = [
    { id: 'start', label: '1. Dialisan & Akımlar' },
    { id: 'heparin', label: '2. Heparin & Antikoagülansız' },
    { id: 'pressures', label: '3. Filtre Basınçları' },
    { id: 'guide', label: '4. M150 & Klinik İnciler' },
  ];

  // ==================== SHARED SUB-VIEWS ====================
  const renderPressuresTab = () => (
    <div className="space-y-4">
      <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold">Filtre Basınçları &amp; Prismaflex Alarm Değerlendirici</h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              M150 seti için TMP, ΔP (P<sub>filtre</sub> − P<sub>venöz</sub>), Erişim (P<sub>access</sub>) ve Venöz/Dönüş (P<sub>return</sub>) basınç analizi
            </p>
          </div>
          <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${accentBadge}`}>
            Sitrat &amp; Dialisan Ortak
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold block">TMP (mmHg)</label>
            <input
              type="text"
              inputMode="decimal"
              value={pTmpInput}
              onChange={(e) => setPTmpInput(e.target.value)}
              placeholder="Örn: 120"
              className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
            />
            <span className="text-[11px] text-slate-500">Normal &lt;200 · Uyarı 200–250 · Kritik &gt;250</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold block">ΔP — Basınç Düşüşü (mmHg)</label>
            <input
              type="text"
              inputMode="decimal"
              value={pDpInput}
              onChange={(e) => setPDpInput(e.target.value)}
              placeholder="Örn: 80"
              className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
            />
            <span className="text-[11px] text-slate-500">Normal &lt;100 · Uyarı 100–150 · Kritik &gt;150</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold block">Erişim Basıncı — P<sub>access</sub> (mmHg)</label>
            <input
              type="text"
              inputMode="decimal"
              value={pAccessInput}
              onChange={(e) => setPAccessInput(e.target.value)}
              placeholder="Örn: -90"
              className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
            />
            <span className="text-[11px] text-slate-500">Normal −50/−150 · Kritik &lt; −200</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold block">Venöz Basınç — P<sub>return</sub> (mmHg)</label>
            <input
              type="text"
              inputMode="decimal"
              value={pReturnInput}
              onChange={(e) => setPReturnInput(e.target.value)}
              placeholder="Örn: 110"
              className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
            />
            <span className="text-[11px] text-slate-500">Normal +50/+150 · Kritik &gt; +200</span>
          </div>
        </div>

        {pressureEval.length === 0 ? (
          <div className={`rounded-xl border p-3.5 text-xs ${toneBox('info')}`}>
            Değerlendirme için Prismaflex ekranından bir veya daha fazla basınç değeri girin.
          </div>
        ) : (
          <div className="space-y-2">
            {pressureEval.map((item) => (
              <div key={item.title} className={`rounded-xl border p-3.5 text-xs ${toneBox(item.tone)}`}>
                <div className="font-bold">{item.title}</div>
                <p className="mt-0.5 leading-relaxed opacity-95">{item.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clogging vs Clotting Reference */}
      <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
        <h4 className="text-sm font-extrabold">Yatak Başı Ayrım: Membran Tıkanması (Clogging) vs Pıhtılaşma (Clotting)</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                <th className="p-2.5 text-left border-b border-slate-200 dark:border-slate-800">Tablo / Alarm</th>
                <th className="p-2.5 text-left border-b border-slate-200 dark:border-slate-800">Basınç Paterni</th>
                <th className="p-2.5 text-left border-b border-slate-200 dark:border-slate-800">Altta Yatan Neden</th>
                <th className="p-2.5 text-left border-b border-slate-200 dark:border-slate-800">Öncelikli Müdahale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="p-2.5 font-bold">Clogging (Gözenek Tıkanması)</td>
                <td className="p-2.5 font-mono">TMP ↑↑ (&gt;250), ΔP normal</td>
                <td className="p-2.5">Yüksek FF%, yüksek Hct, protein birikimi (sekonder membran)</td>
                <td className="p-2.5">FF% &lt;%25’e çek (Q<sub>b</sub> ↑, Net UF / post-rep ↓), set değişimine hazırlan</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">Clotting (Filtre İçi Pıhtı)</td>
                <td className="p-2.5 font-mono">ΔP ↑↑ (&gt;150), TMP normal/↑</td>
                <td className="p-2.5">Yetersiz antikoagülasyon (post-iCa &gt;0,50 / düşük aPTT), düşük Q<sub>b</sub></td>
                <td className="p-2.5">Antikoagülasyonu doğrula; ΔP &gt;150 ise kan geri verilebiliyorsa M150 seti değiştir</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">Access Extremely Negative</td>
                <td className="p-2.5 font-mono">P<sub>access</sub> &lt; −200 mmHg</td>
                <td className="p-2.5">Kateter kink, damar duvarına emilme, hipovolemi, arteriyel lümen trombüsü</td>
                <td className="p-2.5">Pozisyon/kink kontrolü, SF aspirasyon testi, geçici Q<sub>b</sub> ↓ veya lümen ters çevirme</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold">Return Extremely Positive</td>
                <td className="p-2.5 font-mono">P<sub>return</sub> &gt; +200 mmHg</td>
                <td className="p-2.5">Venöz hava tutucu (de-aerasyon) odası pıhtısı, venöz lümen pıhtısı/kinki</td>
                <td className="p-2.5">Hava tutucu odasını görsel kontrol et; post-rep ≥200 mL/saat olsun; lümen kontrolü</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderGuideTab = () => (
    <div className="space-y-4">
      {/* M150 Treatment Set Card */}
      <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accentBadge} border`}>
              <Droplets className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold">Prismaflex M150 Tedavi Seti (Ünite Standardı)</h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                AN69 (Akrilonitril-Sodyum Metanil Sülfonat) Yüksek Akımlı Membran
              </p>
            </div>
          </div>
          <span className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${accentBadge}`}>
            Maks. Kullanım Ömrü: 72 Saat
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className={`rounded-xl border p-3 ${subBoxCls}`}>
            <div className="text-[11px] text-slate-400">Membran Yüzeyi</div>
            <div className="text-base font-extrabold font-mono mt-0.5">1,5 m²</div>
          </div>
          <div className={`rounded-xl border p-3 ${subBoxCls}`}>
            <div className="text-[11px] text-slate-400">Set Kan Hacmi</div>
            <div className="text-base font-extrabold font-mono mt-0.5">~189 mL</div>
          </div>
          <div className={`rounded-xl border p-3 ${subBoxCls}`}>
            <div className="text-[11px] text-slate-400">Önerilen Hasta Ağırlığı</div>
            <div className="text-base font-extrabold font-mono mt-0.5">≥ 30 kg</div>
          </div>
          <div className={`rounded-xl border p-3 ${subBoxCls}`}>
            <div className="text-[11px] text-slate-400">Elektif Değişim</div>
            <div className="text-base font-extrabold font-mono mt-0.5">72 saat</div>
          </div>
        </div>

        <div className={`rounded-xl border p-3.5 text-xs ${toneBox('danger')}`}>
          <strong>AN69 Membran + ACE İnhibitörü Uyarısı:</strong> Negatif yüklü AN69 (M150) membranı ile temas eden kanda bradikinin üretimi artabilir. <strong>ACE inhibitörü</strong> kullanan hastalarda tedavi başlangıcında şiddetli anaflaktoid hipotansiyon gelişebilir; ACEi’ler CRRT öncesi kesilmelidir.
        </div>
      </div>

      {/* Indications, Weaning, Catheter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
          <h4 className="text-sm font-extrabold flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-rose-500" />
            CRRT Başlatma (AEIOU · STARRT-AKI) &amp; Kesme Kriterleri
          </h4>
          <div className="space-y-2 text-xs leading-relaxed">
            <div className={`rounded-xl border p-3 ${subBoxCls}`}>
              <div className="font-bold text-rose-500 mb-1">Acil Başlatma Endikasyonları (KDIGO)</div>
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Asidoz:</strong> Medikal tedaviye dirençli şiddetli metabolik asidoz (pH &lt; 7,15–7,20).</li>
                <li><strong>Elektrolit:</strong> Refrakter hiperkalemi (K⁺ &gt; 6,5 mmol/L veya EKG değişikliği).</li>
                <li><strong>İntoksikasyon:</strong> Diyalizabl toksinler (metanol, etilen glikol, lityum, salisilat, valproat).</li>
                <li><strong>Overload:</strong> Diüretiğe dirençli pulmoner ödem / ciddi sıvı yüklenmesi.</li>
                <li><strong>Üremi:</strong> Üremik perikardit, ensefalopati veya kanama.</li>
                <li className="text-[11px] opacity-85"><em>STARRT-AKI / AKIKI:</em> Acil endikasyon yoksa yalnızca yüksek kreatinin/oligüri için erken başlatma mortaliteyi azaltmaz.</li>
              </ul>
            </div>
            <div className={`rounded-xl border p-3 ${subBoxCls}`}>
              <div className="font-bold text-emerald-500 mb-1">CRRT Sonlandırma (Weaning) İpuçları</div>
              <ul className="list-disc pl-4 space-y-1">
                <li>Spontan diürez <strong>&gt; 400–500 mL/gün</strong> (diüretiksiz) veya <strong>&gt; 2.000 mL/gün</strong> (diüretikle).</li>
                <li>Hemodinami stabil (vazopresör ihtiyacı düşük/yok) ve sıvı-elektrolit dengesi yönetilebilir.</li>
                <li>Gerekirse 2 saatlik idrar kreatinin klirensi &gt; 15–20 mL/dk veya stabil hemodinamide IHD’ye geçiş.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
          <h4 className="text-sm font-extrabold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            Kateter, Elektrolit (Fosfat/Mg) &amp; Antibiyotik İncileri
          </h4>
          <div className="space-y-2 text-xs leading-relaxed">
            <div className={`rounded-xl border p-3 ${subBoxCls}`}>
              <div className="font-bold text-teal-500 mb-1">Vasküler Erişim Sıralaması (KDIGO — 12–14 Fr)</div>
              <ol className="list-decimal pl-4 space-y-1">
                <li><strong>1. Tercih — Sağ İnternal Jugüler (15–16 cm):</strong> En düşük resirkülasyon ve en uzun filtre ömrü.</li>
                <li><strong>2. Tercih — Femoral Ven (20–24 cm):</strong> Kısa kateter (&lt;20 cm) kullanılırsa resirkülasyon artar; obezde enfeksiyon riski.</li>
                <li><strong>3. Tercih — Sol İnternal Jugüler (19–20 cm):</strong> Uç kavoatriyal bileşkede olmalı.</li>
                <li><strong>Subklavyen Venden Kaçının:</strong> Kalıcı santral ven stenozu riski yüksektir.</li>
              </ol>
            </div>

            <div className={`rounded-xl border p-3 ${subBoxCls}`}>
              <div className="font-bold text-amber-500 mb-1">Hipofosfatemi &amp; Antibiyotik Dozajı</div>
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Fosfat &amp; Magnezyum:</strong> Prism0cal B22 ve Dialisan BG0/2/4 <strong>fosfatsızdır</strong>. &gt;24 saat CRRT’de hipofosfatemi (ventilatörden ayrılma güçlüğü, aritmi) çok sıktır; günde 1–2× serum PO₄ ve Mg²⁺ izleyip IV replase edin.</li>
                <li><strong>Antibiyotikler:</strong> Yükleme dozu <strong>ASLA azaltılmaz</strong>. 25–35 mL/kg/saat eflüentte hidrofilik ajanlar (meropenem, piperasilin-tazobaktam, sefepim, vankomisin) yüksek hızda temizlenir; terapötik altı kalmamak için idame dozlarını CRRT protokolüne göre düzenleyin.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-links to existing portal studios */}
      <div className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardCls}`}>
        <div className="text-xs">
          <span className="font-bold">Portal İçi İlgili Modüller:</span>
          <span className={`ml-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Yatak başı çapraz doğrulama için hızlı geçiş
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <PortalLink
            href="#infografik=calcium-disorders-icu"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
              isDark ? 'bg-sky-500/10 border-sky-500/30 text-sky-300 hover:bg-sky-500/20' : 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
            }`}
          >
            <span>Kalsiyum Bozuklukları Stüdyosu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </PortalLink>
          <PortalLink
            href="#arac=abg"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
              isDark ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 hover:bg-teal-500/20' : 'bg-teal-50 border-teal-200 text-teal-700 hover:bg-teal-100'
            }`}
          >
            <span>Yatak Başı AKG Analizi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </PortalLink>
          <PortalLink
            href="#arac=treatments"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
              isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20' : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
            }`}
          >
            <span>Antibiyotik &amp; İlaç Doz Rehberi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </PortalLink>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 print:hidden">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
            isDark
              ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Yoğun Bakım Kataloğuna Dön</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Özeti Kopyala</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isSitrat
                ? 'bg-teal-600 hover:bg-teal-700 border-teal-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 border-indigo-600 text-white'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Yazdır</span>
          </button>
          <ShareLinkButton
            type="arac"
            id="icu&sub=crrt"
            title="Prismaflex CRRT Takip Rehberi Bağlantısını Kopyala"
            isDark={isDark}
          />
        </div>
      </div>

      {/* Main Header + Mode Switcher + Compact Weight Bar */}
      <div className={`rounded-2xl border overflow-hidden ${cardCls}`}>
        <div className={`p-4 sm:p-5 border-b space-y-4 ${isDark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50/70'}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-sm text-white shrink-0 transition-colors ${
                  isSitrat ? 'bg-teal-600' : 'bg-indigo-600'
                }`}
              >
                CRRT
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-black tracking-tight">
                    Prismaflex CRRT Takip Rehberi &amp; Hesaplayıcı
                  </h2>
                  <span className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${accentBadge}`}>
                    M150 Set · KDIGO / ADQI
                  </span>
                </div>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {isSitrat
                    ? 'Mod 1: Sitratlı CVVHDF — Baxter Kalmar (Prismocitrate 18/0 + Prism0cal B22)'
                    : `Mod 2: Heparinli / Antikoagülansız — Baxter Dialisan (${dSol} · ${dialMod})`}
                </p>
              </div>
            </div>
          </div>

          {/* 2-Mode Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:hidden">
            <button
              type="button"
              onClick={() => setMode('sitrat')}
              className={`p-3 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                isSitrat
                  ? isDark
                    ? 'bg-teal-950/50 border-teal-500 text-teal-200'
                    : 'bg-teal-50 border-teal-600 text-teal-900 shadow-2xs'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Sitratlı CVVHDF (Baxter Kalmar)</div>
                <div className="text-[11px] opacity-80 mt-0.5">Prismocitrate 18/0 + Prism0cal B22 · M150</div>
              </div>
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isSitrat ? 'bg-teal-500' : 'bg-slate-400/50'}`} />
            </button>

            <button
              type="button"
              onClick={() => setMode('dialisan')}
              className={`p-3 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                !isSitrat
                  ? isDark
                    ? 'bg-indigo-950/50 border-indigo-500 text-indigo-200'
                    : 'bg-indigo-50 border-indigo-600 text-indigo-900 shadow-2xs'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold">Heparinli / Antikoagülansız (Baxter Dialisan)</div>
                <div className="text-[11px] opacity-80 mt-0.5">Dialisan BG 0 / BG 2 / BG 4 · CVVHDF / CVVHD / CVVH / SCUF</div>
              </div>
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${!isSitrat ? 'bg-indigo-500' : 'bg-slate-400/50'}`} />
            </button>
          </div>
        </div>

        {/* Compact Weight Bar */}
        <div className={`px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 ${isDark ? 'bg-slate-900/50' : 'bg-white'}`}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold">Hasta Ağırlığı (GVA):</span>
            <div className="inline-flex items-center gap-1.5">
              <input
                type="text"
                inputMode="decimal"
                value={gvaInput}
                onChange={(e) => {
                  setGvaInput(e.target.value);
                  setDoseType('GVA');
                }}
                aria-label="Hasta Ağırlığı"
                className={`w-18 px-2.5 py-1.5 rounded-lg border text-sm font-extrabold text-center outline-none ${inputCls}`}
              />
              <span className="text-xs text-slate-500">kg</span>
            </div>
            <input
              type="range"
              min={40}
              max={150}
              step={1}
              value={Math.max(40, Math.min(150, Math.round(anthro.gva)))}
              onChange={(e) => {
                setGvaInput(e.target.value);
                setDoseType('GVA');
              }}
              className={`w-28 sm:w-32 cursor-pointer print:hidden ${isSitrat ? 'accent-teal-600' : 'accent-indigo-600'}`}
            />
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold ${accentBadge}`}>
              Aktif Dozaj: {formatTr(anthro.activeWeight, anthro.activeWeight % 1 ? 1 : 0)} kg · {anthro.effectiveType}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAnthroOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed text-xs font-bold transition-colors cursor-pointer print:hidden ${accentBadge}`}
          >
            <span>Obez / Kaşektik / Ödem? Antropometrik Hesapla</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${anthroOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Collapsible Anthropometry Drawer */}
        {anthroOpen && (
          <div className={`p-4 sm:p-5 border-t space-y-4 ${isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold">Hasta Ağırlığı Tipi &amp; Antropometrik Dozaj Ağırlığı</h3>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Obez, kaşektik veya masif ödemli hastalarda KDIGO/ADQI uyumlu dozaj ağırlığı
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                <span className={`px-2.5 py-0.5 rounded-full border ${!anthro.isObez && !anthro.isKasektik && !anthro.hasDry ? accentBadge : isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
                  Standart (BMI 18,5–29,9)
                </span>
                <span className={`px-2.5 py-0.5 rounded-full border ${anthro.isObez ? accentBadge : isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
                  Obez (BMI ≥ 30)
                </span>
                <span className={`px-2.5 py-0.5 rounded-full border ${anthro.isKasektik ? accentBadge : isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
                  Kaşektik (BMI &lt; 18,5)
                </span>
                <span className={`px-2.5 py-0.5 rounded-full border ${anthro.hasDry ? accentBadge : isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
                  Masif Ödem / Kuru
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Cinsiyet</label>
                <select
                  value={sex}
                  onChange={(e) => setSex(e.target.value as 'M' | 'F')}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                >
                  <option value="M">Erkek</option>
                  <option value="F">Kadın</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Boy (cm)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Gerçek Ağırlık — GVA (kg)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={gvaInput}
                  onChange={(e) => setGvaInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  Kuru Ağırlık (kg) <span className="font-normal text-slate-400">Opsiyonel</span>
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={dryInput}
                  onChange={(e) => {
                    setDryInput(e.target.value);
                    const d = parseTrNumber(e.target.value);
                    if (Number.isFinite(d) && d > 0) setDoseType('Kuru');
                  }}
                  placeholder="Örn: 68"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Vücut Kitle İndeksi (BMI)</div>
                <div className="text-lg font-extrabold font-mono mt-0.5">
                  {formatTr(anthro.bmi, 1)} <span className="text-xs font-normal text-slate-400">kg/m²</span>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Devine İdeal Ağırlık (IBW)</div>
                <div className="text-lg font-extrabold font-mono mt-0.5">
                  {formatTr(anthro.ibw, 1)} <span className="text-xs font-normal text-slate-400">kg</span>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${accentBadge}`}>
                <div className="text-[11px] opacity-80">Düzeltilmiş Ağırlık (AdjBW)</div>
                <div className="text-lg font-extrabold font-mono mt-0.5">
                  {formatTr(anthro.adjbw, 1)} <span className="text-xs font-normal opacity-80">kg</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold mr-1">Kullanılacak Dozaj Ağırlığı:</span>
                {(['GVA', 'AdjBW', 'Kuru', 'IBW'] as DoseWeightType[]).map((t) => {
                  const disabled = t === 'Kuru' && !anthro.hasDry;
                  const active = anthro.effectiveType === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={disabled}
                      onClick={() => setDoseType(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        active
                          ? isSitrat
                            ? 'bg-teal-600 border-teal-600 text-white'
                            : 'bg-indigo-600 border-indigo-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {t === 'AdjBW' ? 'AdjBW (Obez)' : t === 'Kuru' ? 'Kuru Ağırlık' : t}
                    </button>
                  );
                })}
              </div>
              <div className={`text-xs font-semibold ${isSitrat ? 'text-teal-600 dark:text-teal-400' : 'text-indigo-600 dark:text-indigo-400'}`}>
                {anthro.recText}
              </div>
            </div>

            {anthro.shortStatureWarning && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                <strong>Kısa Boy Notu (&lt; 152,4 cm):</strong> Devine IBW formülü 152,4 cm altında düşük hesaplama verebilir; IBW alt sınırı 30 kg ile korunmuştur — bu grupta GVA veya Kuru Ağırlık tercih edilmelidir.
              </div>
            )}
            {anthro.isObez && anthro.effectiveType === 'GVA' && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                <strong>Klinik Uyarı:</strong> BMI ≥ 30 obez hastada GVA seçili! Aşırı diyaliz/heparin yükünü önlemek için <strong>AdjBW</strong> seçmeniz önerilir.
              </div>
            )}
            {anthro.isKasektik && anthro.effectiveType === 'IBW' && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                <strong>Klinik Uyarı:</strong> Kaşektik (BMI &lt; 18,5) hastada IBW gerçek vücut kütlesinden yüksektir; <strong>GVA</strong> seçmeniz önerilir.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 print:hidden">
        {(isSitrat ? sitratTabs : dialisanTabs).map((t) => {
          const active = isSitrat ? sitratTab === t.id : dialisanTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => (isSitrat ? setSitratTab(t.id as SitratTab) : setDialisanTab(t.id as DialisanTab))}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? isSitrat
                    ? isDark
                      ? 'bg-teal-950/70 border-teal-500/60 text-teal-300 shadow-xs'
                      : 'bg-teal-50 border-teal-300 text-teal-800 shadow-2xs'
                    : isDark
                      ? 'bg-indigo-950/70 border-indigo-500/60 text-indigo-300 shadow-xs'
                      : 'bg-indigo-50 border-indigo-300 text-indigo-800 shadow-2xs'
                  : isDark
                    ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ==================== MOD 1: SITRAT ==================== */}
      {isSitrat && sitratTab === 'start' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold">Baxter Kalmar Başlangıç &amp; Canlı Akım Simülatörü</h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Prismocitrate 18/0 (PBP) + Prism0cal B22 (Diyalizat &amp; Post-Filtre Replasman) · M150 Set
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${accentBadge}`}>
                  Uygulanan Kart: {sitratCalc.key} kg {sitratCalc.isCustomized ? '(Özel)' : ''}
                </span>
                {sitratCalc.isCustomized && (
                  <button
                    type="button"
                    onClick={() => setSitratCustom({})}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${
                      isDark ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Karta Sıfırla</span>
                  </button>
                )}
              </div>
            </div>

            {Math.abs(anthro.activeWeight - sitratCalc.key) >= 0.5 && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('info')}`}>
                Aktif dozaj ağırlığı (<strong>{formatTr(anthro.activeWeight, 1)} kg</strong>) için en yakın Baxter Kalmar kartı olan <strong>{sitratCalc.key} kg</strong> başlangıç hızları baz alınmıştır. Aşağıdan akımları doğrudan düzenleyerek simülasyon yapabilirsiniz.
              </div>
            )}

            {/* Editable Flow Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold block">Kan Akımı Q<sub>b</sub> (mL/dk)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sitratCustom.qb ?? String(sitratCalc.preset.qb)}
                  onChange={(e) => setSitratCustom((p) => ({ ...p, qb: e.target.value }))}
                  className={`w-full px-2.5 py-2 rounded-lg border text-sm font-extrabold font-mono outline-none ${inputCls}`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold block">Sitrat Dozu (mmol/L)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sitratCustom.citrateDose ?? '3,0'}
                  onChange={(e) => setSitratCustom((p) => ({ ...p, citrateDose: e.target.value }))}
                  className={`w-full px-2.5 py-2 rounded-lg border text-sm font-extrabold font-mono outline-none ${inputCls}`}
                />
              </div>

              <div className={`rounded-xl border px-3 py-2 flex flex-col justify-between ${accentBadge}`}>
                <span className="text-[11px] font-bold opacity-85">PBP Sitrat (18/0)</span>
                <div className="text-base font-black font-mono">
                  {formatTr(sitratCalc.pbp)} <span className="text-[10px] font-normal">mL/saat</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold block">Diyalizat B22 (mL/sa)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sitratCustom.dial ?? String(sitratCalc.preset.dial)}
                  onChange={(e) => setSitratCustom((p) => ({ ...p, dial: e.target.value }))}
                  className={`w-full px-2.5 py-2 rounded-lg border text-sm font-extrabold font-mono outline-none ${inputCls}`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold block">Post-Rep B22 (mL/sa)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sitratCustom.rep ?? String(sitratCalc.preset.rep)}
                  onChange={(e) => setSitratCustom((p) => ({ ...p, rep: e.target.value }))}
                  className={`w-full px-2.5 py-2 rounded-lg border text-sm font-extrabold font-mono outline-none ${inputCls}`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold block">Net UF (mL/saat)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sUfInput}
                  onChange={(e) => setSUfInput(e.target.value)}
                  className={`w-full px-2.5 py-2 rounded-lg border text-sm font-extrabold font-mono outline-none ${inputCls}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Hematokrit — Hct (%)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={sHctInput}
                  onChange={(e) => setSHctInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
                <span className="text-[11px] text-slate-500">Q<sub>plazma</sub>, FF% ve post-filtre Hct hesabı için</span>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Brüt Eflüent Dozu (Q<sub>efl</sub> / kg)</div>
                <div className="text-lg font-black font-mono mt-0.5">
                  {formatTr(sitratCalc.grossDose, 1)} <span className="text-xs font-normal text-slate-400">mL/kg/saat</span>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Tahmini Post-Filtre Hct</div>
                <div className={`text-lg font-black font-mono mt-0.5 ${sitratCalc.hctPost > 45 ? 'text-rose-500' : ''}`}>
                  %{formatTr(sitratCalc.hctPost, 1)}{' '}
                  <span className="text-xs font-normal text-slate-400">(Kart dozu: {sitratCalc.preset.kartDose})</span>
                </div>
              </div>
            </div>

            {/* Live 4-Step Formula Box */}
            <div className={`rounded-xl border p-4 space-y-2 ${subBoxCls}`}>
              <div className="text-xs font-extrabold text-teal-600 dark:text-teal-400">
                Canlı 4 Adımlı Doz &amp; Filtrasyon Fraksiyonu Hesabı
              </div>
              <div className="divide-y divide-dashed divide-slate-200 dark:divide-slate-800 text-xs">
                <div className="py-1.5 flex flex-wrap justify-between gap-2">
                  <div>
                    <strong>1. Toplam Eflüent (Q<sub>efl</sub>)</strong>{' '}
                    <span className="font-mono text-[11px] text-slate-500">
                      = {formatTr(sitratCalc.pbp)} + {formatTr(sitratCalc.dial)} + {formatTr(sitratCalc.rep)} + {formatTr(sitratCalc.uf)}
                    </span>
                  </div>
                  <strong className="font-mono">{formatTr(sitratCalc.qefl)} mL/saat</strong>
                </div>
                <div className="py-1.5 flex flex-wrap justify-between gap-2">
                  <div>
                    <strong>2. Pre-dilüsyon Faktörü (F<sub>dil</sub>)</strong>{' '}
                    <span className="font-mono text-[11px] text-slate-500">
                      = {formatTr(sitratCalc.qplazma)} / ({formatTr(sitratCalc.qplazma)} + {formatTr(sitratCalc.pbp)})
                    </span>
                  </div>
                  <strong className="font-mono">{formatTr(sitratCalc.fdil, 2)}</strong>
                </div>
                <div className="py-1.5 flex flex-wrap justify-between gap-2">
                  <div>
                    <strong>3. Plazma Düzeltmeli Etkin Doz</strong>{' '}
                    <span className="font-mono text-[11px] text-slate-500">
                      = ({formatTr(sitratCalc.qefl)} × {formatTr(sitratCalc.fdil, 2)}) / {formatTr(anthro.activeWeight, 1)} kg
                    </span>
                  </div>
                  <strong className="font-mono text-teal-600 dark:text-teal-400">
                    {formatTr(sitratCalc.effDose, 1)} mL/kg/saat
                  </strong>
                </div>
                <div className="py-1.5 flex flex-wrap justify-between gap-2">
                  <div>
                    <strong>4. Filtrasyon Fraksiyonu (FF%)</strong>{' '}
                    <span className="font-mono text-[11px] text-slate-500">
                      = ({formatTr(sitratCalc.pbp + sitratCalc.rep + sitratCalc.uf)}) / ({formatTr(sitratCalc.qplazma + sitratCalc.pbp)}) × 100
                    </span>
                  </div>
                  <strong className={`font-mono ${sitratCalc.ff > 25 ? 'text-rose-500' : sitratCalc.ff > 20 ? 'text-amber-500' : ''}`}>
                    %{formatTr(sitratCalc.ff, 1)}
                  </strong>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                <strong>Formül Notu:</strong> PBP hızı <code>Q<sub>b</sub> × Sitrat × (60/18)</code> ile otomatik hesaplanır. Baxter kart dozu tam kan pre-dilüsyonu (UF=0) bazlı iken, yukarıdaki etkin doz plazma pre-dilüsyonu ve Net UF’yi içerir.
              </p>
            </div>

            {/* KDIGO Dose Band & FF Alerts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className={`rounded-xl border p-3.5 text-xs ${toneBox(sitratCalc.doseBand.tone)}`}>
                <div className="font-bold">{sitratCalc.doseBand.title}</div>
                <p className="mt-0.5 leading-relaxed">{sitratCalc.doseBand.detail}</p>
              </div>

              {sitratCalc.ff > 25 ? (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('danger')}`}>
                  <div className="font-bold">Kritik FF% (%{formatTr(sitratCalc.ff, 1)} &gt; %25)</div>
                  <p className="mt-0.5 leading-relaxed">
                    Hemokonsantrasyon ve M150 filtre pıhtılaşma riski yüksek! Q<sub>b</sub> artırmayı veya Net UF / post-replasmanı azaltmayı değerlendirin.
                  </p>
                </div>
              ) : sitratCalc.ff > 20 ? (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('warn')}`}>
                  <div className="font-bold">Dikkat — FF% (%{formatTr(sitratCalc.ff, 1)} · %20–25)</div>
                  <p className="mt-0.5 leading-relaxed">
                    %25 üst sınırına yaklaşılıyor; yüksek Hct (&gt;%35) veya artan TMP durumunda FF%’yi düşürün.
                  </p>
                </div>
              ) : (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('ok')}`}>
                  <div className="font-bold">Filtrasyon Fraksiyonu Güvenli (%{formatTr(sitratCalc.ff, 1)} ≤ %20)</div>
                  <p className="mt-0.5 leading-relaxed">
                    Hemokonsantrasyon riski düşük; başlangıç antikoagülasyon: Sitrat {formatTr(sitratCalc.citrateDose, 1)} mmol/L · Ca Kompanzasyonu %100.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                <strong>Başlangıç Antikoagülasyon:</strong> Sitrat {formatTr(sitratCalc.citrateDose, 1)} mmol/L · Kalsiyum Kompanzasyonu %100
              </span>
              <button
                type="button"
                onClick={handleTransferToBicarb}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${accentBadge}`}
              >
                <span>Bu hızları Bikarbonat sekmesine aktar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Collapsible Solution Reference Table (Corrected Osmolarities) */}
          <div className={`rounded-2xl border overflow-hidden ${cardCls}`}>
            <button
              type="button"
              onClick={() => setSolOpen((v) => !v)}
              className="w-full px-5 py-3.5 flex items-center justify-between text-left text-sm font-extrabold cursor-pointer"
            >
              <span>Solüsyon İçerikleri Referans Tablosu (mmol/L) &amp; Terazi Renk Kodları</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${solOpen ? 'rotate-180' : ''}`} />
            </button>
            {solOpen && (
              <div className={`px-5 pb-5 pt-3 border-t space-y-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                        <th className="p-2.5 text-left">Bileşen</th>
                        <th className="p-2.5 text-left">Prismocitrate 18/0</th>
                        <th className="p-2.5 text-left">Prism0cal B22</th>
                        <th className="p-2.5 text-left">Normal Serum</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr><td className="p-2 font-semibold">Sodyum (Na⁺)</td><td className="p-2 font-mono">140</td><td className="p-2 font-mono">140</td><td className="p-2">135–145 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Potasyum (K⁺)</td><td className="p-2 font-mono">—</td><td className="p-2 font-mono">4,0</td><td className="p-2">3,5–5,0 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Kalsiyum (Ca²⁺)</td><td className="p-2 font-mono">—</td><td className="p-2 font-mono">— (Kalsiyumsuz)</td><td className="p-2">Total 2,10–2,60 / iCa 1,10–1,30</td></tr>
                      <tr><td className="p-2 font-semibold">Magnezyum (Mg²⁺)</td><td className="p-2 font-mono">—</td><td className="p-2 font-mono">0,75</td><td className="p-2">0,70–1,05 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Klorür (Cl⁻)</td><td className="p-2 font-mono">86</td><td className="p-2 font-mono">120,5</td><td className="p-2">98–106 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Bikarbonat (HCO₃⁻)</td><td className="p-2 font-mono">—</td><td className="p-2 font-mono">22</td><td className="p-2">22–26 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Glukoz / Laktat</td><td className="p-2 font-mono">— / —</td><td className="p-2 font-mono">6,1 / 3,0</td><td className="p-2">3,9–5,5 / 0,5–2,0 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Sitrat</td><td className="p-2 font-mono font-bold text-teal-600 dark:text-teal-400">18</td><td className="p-2 font-mono">—</td><td className="p-2">&lt; 0,15 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Fosfat (HPO₄²⁻)</td><td className="p-2 font-mono">—</td><td className="p-2 font-mono text-amber-600 dark:text-amber-400 font-semibold">— (Fosfatsız)</td><td className="p-2">0,80–1,45 mmol/L</td></tr>
                      <tr><td className="p-2 font-semibold">Ozmolarite (Teorik)</td><td className="p-2 font-mono font-bold">244 mOsm/L</td><td className="p-2 font-mono font-bold">296 mOsm/L</td><td className="p-2">275–295 mOsm/L</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                  <strong>Fosfat Uyarısı:</strong> Prism0cal B22 fosfat içermez. 24–48 saati aşan CRRT’de hipofosfatemi gelişimini önlemek için serum fosfatı günde 1–2 kez izlenmeli ve gerektiğinde IV fosfat replase edilmelidir.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                    <div className="font-bold">PBP (Beyaz Terazi)</div>
                    <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">
                      Kan pompası öncesi Prismocitrate 18/0 verir. İyonize kalsiyumu şelatlayarak filtre içi rejyonel antikoagülasyon sağlar.
                    </p>
                  </div>
                  <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400">Diyalizat (Yeşil Terazi)</div>
                    <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">
                      Prism0cal B22 difüzyonla küçük molekülleri ve Ca-sitrat komplekslerini temizler; hızı asit-baz dengesini yönetir.
                    </p>
                  </div>
                  <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                    <div className="font-bold text-violet-600 dark:text-violet-400">Replasman (Mor Terazi)</div>
                    <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">
                      Post-filtre Prism0cal B22 konvektif klirensi destekler ve hava tutucu (de-aerasyon) odasını seyreltip pıhtıyı önler (min. 200 mL/saat).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MOD 1 / TAB 2: CALCIUM 3x3 ==================== */}
      {isSitrat && sitratTab === 'calcium' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
            <div>
              <h3 className="text-base font-extrabold">Kalsiyum Yönetimi (3×3 Baxter Kalmar Matrisi)</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Arteriyel ve post-filtre iCa²⁺ değerlerini girin veya doğrudan matris hücresine tıklayın
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Hasta Sistemik iCa²⁺ (mmol/L)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={caSysInput}
                  onChange={(e) => setCaSysInput(e.target.value)}
                  placeholder="Örn: 1,15"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
                <span className="text-[11px] text-slate-500">Hedef: 1,0 – 1,3 mmol/L (Arteriyel hat)</span>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">Post-Filtre iCa²⁺ (mmol/L)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={caPostInput}
                  onChange={(e) => setCaPostInput(e.target.value)}
                  placeholder="Örn: 0,35"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
                <span className="text-[11px] text-slate-500">Hedef: 0,25 – 0,50 mmol/L (Mavi post-filtre port)</span>
              </div>
            </div>

            {caEval.severeHypo && (
              <div className={`rounded-xl border p-3.5 text-xs space-y-2 ${toneBox('danger')}`}>
                <div>
                  <strong>ACİL UYARI — Ciddi Hipokalsemi (&lt; 0,90 mmol/L):</strong> Acil IV kalsiyum bolusu (ayrı santral hattan), EKG / QTc takibi ve Sitrat Akümülasyonu değerlendirmesi gereklidir!
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAccIcaInput(caSysInput);
                      setSitratTab('accum');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                  >
                    Sitrat Akümülasyonu Hesapla →
                  </button>
                  <PortalLink
                    href="#infografik=calcium-disorders-icu"
                    className={`px-3 py-1.5 rounded-lg border font-bold text-xs ${
                      isDark ? 'border-rose-500/40 bg-rose-950/60 text-rose-200' : 'border-rose-300 bg-white text-rose-800'
                    }`}
                  >
                    Kalsiyum Bolus / EKG Rehberi →
                  </PortalLink>
                </div>
              </div>
            )}

            {caEval.postBorderlineHigh && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('info')}`}>
                <strong>İnce Not (Post-filtre 0,41–0,50 mmol/L):</strong> Hedef aralıktadır; ancak M150 filtre basınçlarında (ΔP) artış eğilimi varsa antikoagülasyonu güçlendirmek için sitrat +0,5 mmol/L artırılabilir.
              </div>
            )}

            <div className={`rounded-xl border p-3.5 text-xs ${toneBox(caEval.rule?.tone ?? 'info')}`}>
              <strong>Önerilen Aksiyon:</strong>{' '}
              {caEval.rule ? caEval.rule.action : 'Değerleri girin veya matristen ilgili hücreyi seçin. (Ca ±%5–10 · Sitrat ±0,5 mmol/L)'}
            </div>

            {/* 3x3 Interactive Matrix */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse text-center">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-2.5 border border-slate-200 dark:border-slate-700">Post-Filtre \ Hasta iCa</th>
                    <th className="p-2.5 border border-slate-200 dark:border-slate-700">Düşük (&lt; 1,0)</th>
                    <th className="p-2.5 border border-slate-200 dark:border-slate-700">Normal (1,0 – 1,3)</th>
                    <th className="p-2.5 border border-slate-200 dark:border-slate-700">Yüksek (&gt; 1,3)</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      { key: 'low' as CaLevel, label: 'Düşük (< 0,25)' },
                      { key: 'normal' as CaLevel, label: 'Normal (0,25 – 0,50)' },
                      { key: 'high' as CaLevel, label: 'Yüksek (> 0,50)' },
                    ]
                  ).map((row) => (
                    <tr key={row.key}>
                      <th className={`p-2.5 border border-slate-200 dark:border-slate-700 font-bold ${isDark ? 'bg-slate-800/60' : 'bg-slate-50'}`}>
                        {row.label}
                      </th>
                      {(['low', 'normal', 'high'] as CaLevel[]).map((col) => {
                        const cellRule = CA_MATRIX_RULES[`${row.key}-${col}`];
                        const isSelected = caEval.activeCell?.post === row.key && caEval.activeCell?.sys === col;
                        return (
                          <td
                            key={col}
                            onClick={() => setPickedMatrix({ post: row.key, sys: col })}
                            className={`p-2.5 border border-slate-200 dark:border-slate-700 cursor-pointer transition-all ${
                              isSelected
                                ? isDark
                                  ? 'bg-teal-950/70 ring-2 ring-inset ring-teal-400'
                                  : 'bg-teal-50 ring-2 ring-inset ring-teal-600'
                                : isDark
                                  ? 'hover:bg-slate-800/60'
                                  : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex flex-wrap justify-center gap-1">
                              {cellRule.tags.map((tg) => (
                                <span
                                  key={tg.label}
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                                    tg.kind === 'ok'
                                      ? 'bg-emerald-600 text-white'
                                      : tg.kind === 'cit'
                                        ? isDark
                                          ? 'bg-amber-500/20 text-amber-300'
                                          : 'bg-amber-100 text-amber-900'
                                        : isDark
                                          ? 'bg-slate-700 text-slate-100'
                                          : 'bg-slate-200 text-slate-900'
                                  }`}
                                >
                                  {tg.label}
                                </span>
                              ))}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calcium Infusion Safety & Monitoring Schedule */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`rounded-2xl border p-4 space-y-2 text-xs ${cardCls}`}>
              <div className="font-extrabold text-teal-600 dark:text-teal-400">Kalsiyum İnfüzyonu &amp; Hat Güvenliği</div>
              <ul className="list-disc pl-4 space-y-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                <li><strong>%10 CaCl₂ (0,68 mmol/mL)</strong> vs <strong>%10 Ca-Glukonat (0,225 mmol/mL — 3 kat seyreltik)</strong>; cihaz şırınga pompasında seçili konsantrasyon mutlaka doğrulanmalıdır.</li>
                <li>Kalsiyum infüzyonu <strong>ayrı bir santral venöz lümenden</strong> (veya 3 lümenli diyaliz kateterinin 3. lümeninden) verilir; asla bikarbonat/fosfat hattıyla birleştirilmez.</li>
                <li>CRRT başlamadan önce bazal sistemik iCa²⁺ <strong>&lt; 1,0 mmol/L</strong> ise önce IV kalsiyum ile düzeltin.</li>
              </ul>
            </div>
            <div className={`rounded-2xl border p-4 space-y-2 text-xs ${cardCls}`}>
              <div className="font-extrabold text-teal-600 dark:text-teal-400">Kan Gazı &amp; Numune İzlem Takvimi</div>
              <ul className="list-disc pl-4 space-y-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                <li><strong>Ölçüm zamanları:</strong> 0. saat (bazal) → 1–2. saat → her sitrat/Ca değişikliğinden 2 saat sonra → stabilken 6–8 saatte bir; <strong>Total Ca günde 1–2 kez</strong>.</li>
                <li><strong>Doğru örnekleme:</strong> Post-filtre numunesi mavi porttan ölü boşluk aspire edilerek alınır; sistemik iCa asla kalsiyum infüzyonu yapılan hattan alınmaz.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MOD 1 / TAB 3: BICARBONATE ==================== */}
      {isSitrat && sitratTab === 'bicarb' && (
        <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold">Bikarbonat [HCO₃⁻(std)] Takibi &amp; Asit-Baz Titrasyonu</h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Eflüent dozunu koruyarak diyalizat ve post-replasman hızlarını zıt yönlü ayarlar
              </p>
            </div>
            <PortalLink
              href="#arac=abg"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold ${accentBadge}`}
            >
              <span>AKG Analizi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </PortalLink>
          </div>

          <div className={`rounded-xl border p-3.5 text-xs ${toneBox('info')}`}>
            <strong>Neden HCO₃⁻(std)?</strong> Standart bikarbonat, PaCO₂ dalgalanmalarından bağımsız saf metabolik durumu yansıtır. Mekanik ventilatördeki hastalarda HCO₃⁻(act) yanıltıcı olabileceğinden <strong>HCO₃⁻(std)</strong> kullanılmalıdır.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold block">HCO₃⁻(std) (mmol/L)</label>
              <input
                type="text"
                inputMode="decimal"
                value={bHco3Input}
                onChange={(e) => setBHco3Input(e.target.value)}
                placeholder="Örn: 24,0"
                className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
              />
              <span className="text-[11px] text-slate-500">Hedef: 22,0 – 26,0 mmol/L</span>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold block">Mevcut Diyalizat <span className="font-normal text-slate-400">Opsiyonel</span></label>
              <input
                type="text"
                inputMode="decimal"
                value={bDialInput}
                onChange={(e) => setBDialInput(e.target.value)}
                placeholder="mL/saat"
                className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold block">Mevcut Post-Rep <span className="font-normal text-slate-400">Opsiyonel</span></label>
              <input
                type="text"
                inputMode="decimal"
                value={bRepInput}
                onChange={(e) => setBRepInput(e.target.value)}
                placeholder="mL/saat"
                className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold block">Mevcut Sitrat Dozu <span className="font-normal text-slate-400">Opsiyonel</span></label>
              <input
                type="text"
                inputMode="decimal"
                value={bCitInput}
                onChange={(e) => setBCitInput(e.target.value)}
                placeholder="Örn: 3,0"
                className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
              />
            </div>
          </div>

          {/* CRITICAL SAFETY BRANCH WHEN ACIDOTIC (<22) */}
          {bicarbEval && bicarbEval.v < 22 && (
            <div className={`rounded-xl border p-3.5 space-y-2.5 ${toneBox('danger')}`}>
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Kritik Güvenlik Kontrolü: Sitrat Akümülasyonu (Total Ca / iCa ≥ 2,5) Var mı?</span>
              </div>
              <p className="text-xs leading-relaxed">
                Akümülasyon varken diyalizatı azaltmak sitrat klirensini düşürüp asidozu ağırlaştırır! Önce <strong>Total Ca / iCa</strong> durumunu seçin:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setBAccumSuspected(false)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                    !bAccumSuspected
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200'
                        : 'bg-white border-slate-300 text-slate-800'
                  }`}
                >
                  Hayır — Akümülasyon Yok (TotCa/iCa &lt; 2,5)
                </button>
                <button
                  type="button"
                  onClick={() => setBAccumSuspected(true)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                    bAccumSuspected
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200'
                        : 'bg-white border-slate-300 text-slate-800'
                  }`}
                >
                  Evet / Şüpheli — Akümülasyon Var (TotCa/iCa ≥ 2,5)
                </button>
                <button
                  type="button"
                  onClick={() => setSitratTab('accum')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                    isDark ? 'border-rose-500/40 bg-rose-950/60 text-rose-200' : 'border-rose-300 bg-white text-rose-800'
                  }`}
                >
                  Oran Hesaplayıcıya Git →
                </button>
              </div>
            </div>
          )}

          {/* 6-Segment Visual Scale */}
          <div className="space-y-1.5">
            <div className="grid grid-cols-6 gap-1 text-[11px] font-bold text-center text-slate-500">
              <div>&lt; 20</div>
              <div>20–22</div>
              <div className="text-emerald-600 dark:text-emerald-400">22–26</div>
              <div>26–28</div>
              <div>28–30</div>
              <div>&gt; 30</div>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {['bg-orange-500', 'bg-amber-500', 'bg-emerald-500', 'bg-amber-500', 'bg-orange-500', 'bg-rose-600'].map(
                (color, idx) => (
                  <div
                    key={idx}
                    className={`h-3.5 rounded transition-all ${color} ${
                      bicarbEval?.idx === idx ? 'opacity-100 scale-y-125 ring-2 ring-slate-900 dark:ring-white' : 'opacity-25'
                    }`}
                  />
                )
              )}
            </div>
          </div>

          {!bicarbEval ? (
            <div className={`rounded-xl border p-3.5 text-xs ${toneBox('info')}`}>
              Öneri için HCO₃⁻(std) değerini girin.
            </div>
          ) : (
            <>
              <div className={`rounded-xl border p-3.5 text-xs ${toneBox(bicarbEval.tone)}`}>
                <strong>Durum:</strong> {bicarbEval.status}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`rounded-xl border p-3.5 ${subBoxCls}`}>
                  <div className="text-[11px] text-slate-400">Diyalizat Hızı</div>
                  <div className="text-base font-extrabold mt-0.5">
                    {bicarbEval.dialDelta === 0
                      ? 'Değişiklik Yok'
                      : `${bicarbEval.dialDelta > 0 ? '+' : ''}${formatTr(bicarbEval.dialDelta)} mL/saat`}
                  </div>
                  {Number.isFinite(bicarbEval.newDial) && (
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">
                      Yeni: {formatTr(bicarbEval.newDial)} mL/saat
                    </div>
                  )}
                </div>

                <div className={`rounded-xl border p-3.5 ${subBoxCls}`}>
                  <div className="text-[11px] text-slate-400">Post-Filtre Replasman</div>
                  <div className="text-base font-extrabold mt-0.5">
                    {bicarbEval.repDelta === 0
                      ? 'Değişiklik Yok'
                      : `${bicarbEval.repDelta > 0 ? '+' : ''}${formatTr(bicarbEval.repDelta)} mL/saat`}
                    {bicarbEval.repSuffix}
                  </div>
                  {Number.isFinite(bicarbEval.newRep) && (
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">
                      Yeni: {formatTr(bicarbEval.newRep)} mL/saat
                    </div>
                  )}
                </div>

                <div className={`rounded-xl border p-3.5 ${subBoxCls}`}>
                  <div className="text-[11px] text-slate-400">Sitrat Dozu / Uyarı</div>
                  <div className="text-base font-extrabold mt-0.5">{bicarbEval.citNote}</div>
                  {Number.isFinite(bicarbEval.newCit) && (
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 mt-1">
                      Yeni: {formatTr(bicarbEval.newCit, 1)} mmol/L
                    </div>
                  )}
                </div>
              </div>

              {bicarbEval.repClampedToMin && (
                <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                  <strong>Minimum Post-Replasman Sınırı (200 mL/saat):</strong> Hava tutucu (de-aerasyon) odasında pıhtı oluşumunu önlemek için post-filtre replasman 200 mL/saat altına düşürülmemiştir; diyalizat artışı nedeniyle toplam eflüent hızı hafif artacaktır.
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ==================== MOD 1 / TAB 4: CITRATE ACCUMULATION ==================== */}
      {isSitrat && sitratTab === 'accum' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold">Sitrat Akümülasyonu Hesaplayıcısı</h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Total Kalsiyum (mmol/L) / Sistemik İyonize Kalsiyum (mmol/L) Oranı
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${accentBadge}`}>
                Kritik Eşik: ≥ 2,5
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Total Kalsiyum</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={accTotInput}
                    onChange={(e) => setAccTotInput(e.target.value)}
                    placeholder="Örn: 9,6"
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                  />
                  <select
                    value={accUnit}
                    onChange={(e) => setAccUnit(e.target.value as 'mg' | 'mmol')}
                    className={`w-24 px-2 py-2 rounded-lg border text-xs font-bold outline-none ${inputCls}`}
                  >
                    <option value="mg">mg/dL</option>
                    <option value="mmol">mmol/L</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">Sistemik iCa²⁺ (mmol/L)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={accIcaInput}
                  onChange={(e) => setAccIcaInput(e.target.value)}
                  placeholder="Örn: 1,10"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  Ca Kompanzasyonu (%) <span className="font-normal text-slate-400">Opsiyonel</span>
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={accCompInput}
                  onChange={(e) => setAccCompInput(e.target.value)}
                  placeholder="Örn: 115"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
                <span className="text-[11px] text-slate-500">&gt;%120 erken yatak başı uyarıdır</span>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold block">
                  Laktat (mmol/L) <span className="font-normal text-slate-400">Opsiyonel</span>
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={accLacInput}
                  onChange={(e) => setAccLacInput(e.target.value)}
                  placeholder="Örn: 2,5"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
                <span className="text-[11px] text-slate-500">&gt;4,0 ve yükselen trend risk göstergesidir</span>
              </div>
            </div>

            <div className={`rounded-xl border p-4 space-y-2.5 text-xs ${toneBox(accumEval.ready ? accumEval.tone : 'info')}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-bold uppercase opacity-80">Total Ca / Sistemik iCa Oranı</div>
                  <div className="text-2xl font-black font-mono mt-0.5">
                    {accumEval.ready ? formatTr(accumEval.ratio, 2) : '—'}
                  </div>
                  {accumEval.ready && <div className="font-mono text-[11px] opacity-80">{accumEval.formula}</div>}
                </div>
                {accumEval.ready && (
                  <span className={`px-3 py-1 rounded-full border font-extrabold text-xs ${accentBadge}`}>
                    {accumEval.badge}
                  </span>
                )}
              </div>

              <p className="leading-relaxed">
                {accumEval.ready
                  ? accumEval.message
                  : 'Hesaplama için Total Kalsiyum ve Sistemik iCa²⁺ değerlerini girin.'}
              </p>

              {accumEval.flags.length > 0 && (
                <ul className="list-disc pl-4 space-y-1 font-semibold">
                  {accumEval.flags.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}

              {accumEval.ready && accumEval.ratio >= 2.5 && (
                <div className="pt-2.5 border-t border-rose-500/30 space-y-2">
                  <div className="font-extrabold">Acil Yatak Başı Müdahale Listesi:</div>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li>Kan akımını (Q<sub>b</sub>) 20–30 mL/dk düşürün (sitrat yükünü azaltır).</li>
                    <li>Diyalizat / Replasman akımını artırın (Ca-sitrat kompleks klirensini yükseltir).</li>
                    <li>Post-filtre iCa²⁺ hedefini 0,35–0,50 mmol/L üst bandına gevşetin (sitrat dozunu azaltın).</li>
                    <li>Düzelmezse sitratı kesin; Dialisan (heparinli veya antikoagülansız) moda geçin.</li>
                  </ol>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('dialisan');
                      setDialisanTab('start');
                    }}
                    className="mt-1 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs cursor-pointer"
                  >
                    Dialisan (Heparinli / Antikoagülansız) Moduna Geç →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Citrate Accumulation vs Citrate Overload Comparison */}
          <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
            <h4 className="text-sm font-extrabold">Klinik Ayrım: Sitrat Akümülasyonu vs Sitrat Aşırı Yükü (Overload)</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-2.5 text-left">Parametre</th>
                    <th className="p-2.5 text-left text-rose-600 dark:text-rose-400">Sitrat Akümülasyonu (Toksisite)</th>
                    <th className="p-2.5 text-left text-amber-600 dark:text-amber-400">Sitrat Aşırı Yükü (Overload)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="p-2.5 font-bold">Mekanizma</td>
                    <td className="p-2.5">Karaciğer/kas Krebs döngüsü yetersiz (şok, karaciğer yetmezliği)</td>
                    <td className="p-2.5">Metabolizma sağlam; 1 mol sitrat → 3 mol HCO₃⁻ aşırı üretimi</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Asit-Baz Tablosu</td>
                    <td className="p-2.5 font-semibold">Yüksek AG Metabolik Asidoz (HCO₃⁻ ↓)</td>
                    <td className="p-2.5 font-semibold">Metabolik Alkaloz (HCO₃⁻ ↑ &gt; 26–30)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Total Ca / iCa Oranı</td>
                    <td className="p-2.5 font-mono font-bold text-rose-500">≥ 2,5 (Yüksek)</td>
                    <td className="p-2.5 font-mono font-bold text-emerald-500">&lt; 2,1 (Normal)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Ca Kompanzasyonu</td>
                    <td className="p-2.5">Hızla yükselir (&gt; %120)</td>
                    <td className="p-2.5">Stabil (%90–110)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Çözüm</td>
                    <td className="p-2.5">Q<sub>b</sub> ↓, <strong>Diyalizat ↑</strong>, düzelmezse sitratı kes</td>
                    <td className="p-2.5"><strong>Diyalizat ↑</strong>, post-rep ↓ (min. 200), gerekirse Q<sub>b</sub>/sitrat ↓</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              <strong>Laktat Kinetiği Notu:</strong> Tek başına başlangıç laktatı &gt; 4 mmol/L mutlak sitrat kontrendikasyonu değildir (KDIGO/ADQI); laktatın <em>düşüş göstermemesi veya yükselmesi</em> + artan Ca kompanzasyonu akümülasyon açısından belirleyicidir.
            </p>
          </div>
        </div>
      )}

      {isSitrat && sitratTab === 'pressures' && renderPressuresTab()}
      {isSitrat && sitratTab === 'guide' && renderGuideTab()}

      {/* ==================== MOD 2: DIALISAN ==================== */}
      {!isSitrat && dialisanTab === 'start' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold">Baxter Dialisan Başlangıç &amp; Akım Ayarları</h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Kalsiyumlu standart bikarbonatlı CRRT solüsyonu (BG 0 / BG 2 / BG 4) · M150 Set
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['CVVHDF', 'CVVHD', 'CVVH', 'SCUF'] as DialisanModality[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleSelectDialModality(m)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                      dialMod === m
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Hasta Serum K⁺ (mmol/L)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={dKInput}
                  onChange={(e) => handleDKChange(e.target.value)}
                  placeholder="Örn: 4,6"
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Seçilen Solüsyon</label>
                <select
                  value={dSol}
                  onChange={(e) => setDSol(e.target.value as DialisanSolution)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
                >
                  <option value="BG0">Dialisan BG 0 (K⁺: 0 mmol/L)</option>
                  <option value="BG2">Dialisan BG 2 (K⁺: 2 mmol/L)</option>
                  <option value="BG4">Dialisan BG 4 (K⁺: 4 mmol/L)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Otomatik Öneri</label>
                <div className={`rounded-lg border px-3 py-2 text-xs font-semibold ${toneBox('info')}`}>
                  {dialisanCalc.kRecText}
                </div>
              </div>
            </div>

            {dSol === 'BG0' && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                <strong>Dialisan BG 0 (K⁺ = 0) Güvenlik Uyarısı:</strong> Potasyumsuz solüsyon hızlı K⁺ düşüşü ve aritmiye yol açabilir. <strong>2–4 saatte bir</strong> kan gazı/K⁺ takip edin; serum K⁺ <strong>&lt; 4,5 mmol/L</strong> indiğinde <strong>BG 2</strong>’ye geçin.
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold block">Kan Akımı Q<sub>b</sub> (mL/dk)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={dQbInput}
                  onChange={(e) => setDQbInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Diyalizat Hızı (mL/saat)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={dialMod === 'CVVH' || dialMod === 'SCUF'}
                  value={dialMod === 'CVVH' || dialMod === 'SCUF' ? '0' : dDialInput}
                  onChange={(e) => setDDialInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none disabled:opacity-45 disabled:cursor-not-allowed ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Pre-Filtre Replasman (mL/saat)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={dialMod === 'CVVHD' || dialMod === 'SCUF'}
                  value={dialMod === 'CVVHD' || dialMod === 'SCUF' ? '0' : dPreInput}
                  onChange={(e) => setDPreInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none disabled:opacity-45 disabled:cursor-not-allowed ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Post-Filtre Replasman (mL/saat)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={dialMod === 'CVVHD' || dialMod === 'SCUF'}
                  value={dialMod === 'CVVHD' || dialMod === 'SCUF' ? '0' : dPostInput}
                  onChange={(e) => setDPostInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none disabled:opacity-45 disabled:cursor-not-allowed ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Net UF (mL/saat)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={dUfInput}
                  onChange={(e) => setDUfInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none ${inputCls}`}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold block">Hematokrit (%)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={dHctInput}
                  onChange={(e) => setDHctInput(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm font-bold font-mono outline-none ${inputCls}`}
                />
              </div>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Toplam Eflüent</div>
                <div className="text-lg font-black font-mono mt-0.5">
                  {formatTr(dialisanCalc.qefl)} <span className="text-[10px] font-normal">mL/sa</span>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Pre-dilüsyon (F<sub>dil</sub>)</div>
                <div className="text-lg font-black font-mono mt-0.5">{formatTr(dialisanCalc.fdil, 2)}</div>
              </div>
              <div className={`rounded-xl border p-3 ${accentBadge}`}>
                <div className="text-[11px] opacity-85">Etkin Doz</div>
                <div className="text-lg font-black font-mono mt-0.5">
                  {formatTr(dialisanCalc.effDose, 1)} <span className="text-[10px] font-normal">mL/kg/sa</span>
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Filtrasyon Fraks. (FF%)</div>
                <div className={`text-lg font-black font-mono mt-0.5 ${dialisanCalc.ff > 25 ? 'text-rose-500' : dialisanCalc.ff > 20 ? 'text-amber-500' : ''}`}>
                  %{formatTr(dialisanCalc.ff, 1)}
                </div>
              </div>
              <div className={`rounded-xl border p-3 ${subBoxCls}`}>
                <div className="text-[11px] text-slate-400">Post-Filtre Hct</div>
                <div className={`text-lg font-black font-mono mt-0.5 ${dialisanCalc.hctPost > 45 ? 'text-rose-500' : ''}`}>
                  %{formatTr(dialisanCalc.hctPost, 1)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className={`rounded-xl border p-3.5 text-xs ${toneBox(dialisanCalc.doseBand.tone)}`}>
                <div className="font-bold">{dialisanCalc.doseBand.title}</div>
                <p className="mt-0.5 leading-relaxed">{dialisanCalc.doseBand.detail}</p>
              </div>
              {dialisanCalc.ff > 25 ? (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('danger')}`}>
                  <div className="font-bold">Kritik FF% (%{formatTr(dialisanCalc.ff, 1)} &gt; %25)</div>
                  <p className="mt-0.5 leading-relaxed">
                    Yüksek pıhtılaşma riski! Q<sub>b</sub> artırın veya post-filtre replasmanı pre-filtreye kaydırın.
                  </p>
                </div>
              ) : dialisanCalc.ff > 20 ? (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('warn')}`}>
                  <div className="font-bold">Dikkat — FF% (%{formatTr(dialisanCalc.ff, 1)} &gt; %20)</div>
                  <p className="mt-0.5 leading-relaxed">
                    Özellikle antikoagülansız modda %20 altı hedeflenmelidir.
                  </p>
                </div>
              ) : (
                <div className={`rounded-xl border p-3.5 text-xs ${toneBox('ok')}`}>
                  <div className="font-bold">FF% Güvenli (%{formatTr(dialisanCalc.ff, 1)} ≤ %20)</div>
                  <p className="mt-0.5 leading-relaxed">Antikoagülansız ve heparinli mod için ideal hemokonsantrasyon bandı.</p>
                </div>
              )}
            </div>
          </div>

          {/* Dialisan Electrolyte Table */}
          <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
            <h4 className="text-sm font-extrabold">Baxter Dialisan Elektrolit İçerik Tablosu (mmol/L)</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-2.5 text-left">Bileşen</th>
                    <th className="p-2.5 text-left">Dialisan BG 0</th>
                    <th className="p-2.5 text-left">Dialisan BG 2</th>
                    <th className="p-2.5 text-left">Dialisan BG 4</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr><td className="p-2 font-semibold">Potasyum (K⁺)</td><td className="p-2 font-mono font-bold">0</td><td className="p-2 font-mono font-bold">2,0</td><td className="p-2 font-mono font-bold">4,0</td></tr>
                  <tr><td className="p-2 font-semibold">Sodyum (Na⁺)</td><td className="p-2 font-mono">140</td><td className="p-2 font-mono">140</td><td className="p-2 font-mono">140</td></tr>
                  <tr><td className="p-2 font-semibold">Kalsiyum (Ca²⁺)</td><td className="p-2 font-mono">1,75</td><td className="p-2 font-mono">1,75</td><td className="p-2 font-mono">1,75</td></tr>
                  <tr><td className="p-2 font-semibold">Magnezyum (Mg²⁺)</td><td className="p-2 font-mono">0,5</td><td className="p-2 font-mono">0,5</td><td className="p-2 font-mono">0,5</td></tr>
                  <tr><td className="p-2 font-semibold">Klorür (Cl⁻)</td><td className="p-2 font-mono">109,5</td><td className="p-2 font-mono">111,5</td><td className="p-2 font-mono">113,5</td></tr>
                  <tr><td className="p-2 font-semibold">Bikarbonat (HCO₃⁻)</td><td className="p-2 font-mono">32</td><td className="p-2 font-mono">32</td><td className="p-2 font-mono">32</td></tr>
                  <tr><td className="p-2 font-semibold">Glukoz / Laktat</td><td className="p-2 font-mono">6,1 / 3,0</td><td className="p-2 font-mono">6,1 / 3,0</td><td className="p-2 font-mono">6,1 / 3,0</td></tr>
                  <tr><td className="p-2 font-semibold">Fosfat (HPO₄²⁻)</td><td className="p-2 font-mono text-amber-600 dark:text-amber-400 font-semibold">0 (Fosfatsız)</td><td className="p-2 font-mono text-amber-600 dark:text-amber-400 font-semibold">0 (Fosfatsız)</td><td className="p-2 font-mono text-amber-600 dark:text-amber-400 font-semibold">0 (Fosfatsız)</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MOD 2 / TAB 2: HEPARIN & NO-ANTICOAG ==================== */}
      {!isSitrat && dialisanTab === 'heparin' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 space-y-4 ${cardCls}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold">Unfraksiyone Heparin (UFH) Doz &amp; aPTT Titrasyonu</h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Aktif dozaj ağırlığına göre otomatik hesaplanır (Hedef aPTT: 45–60 sn)
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${accentBadge}`}>
                Dozaj: {formatTr(anthro.activeWeight, 1)} kg ({anthro.effectiveType})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className={`rounded-xl border p-4 ${accentBadge}`}>
                <div className="text-xs font-bold opacity-85">Başlangıç IV Bolus (20 – 30 IU/kg)</div>
                <div className="text-xl font-black font-mono mt-1">
                  {formatTr(heparinCalc.bolusMin)} – {formatTr(heparinCalc.bolusMax)}{' '}
                  <span className="text-xs font-normal">IU</span>
                </div>
                <div className="text-[11px] opacity-80 mt-1">Kanama riski yüksekse bolussuz başlanabilir</div>
              </div>
              <div className={`rounded-xl border p-4 ${subBoxCls}`}>
                <div className="text-xs font-bold text-slate-400">İdame İnfüzyonu (5 – 10 IU/kg/saat)</div>
                <div className="text-xl font-black font-mono mt-1">
                  {formatTr(heparinCalc.maintMin)} – {formatTr(heparinCalc.maintMax)}{' '}
                  <span className="text-xs font-normal text-slate-400">IU/saat</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Pre-filtre heparin hattından sürekli infüzyon</div>
              </div>
            </div>

            {(heparinCalc.bolusCapWarn || heparinCalc.maintCapWarn) && (
              <div className={`rounded-xl border p-3 text-xs ${toneBox('warn')}`}>
                <strong>Üst Sınır Uyarısı:</strong>{' '}
                {heparinCalc.bolusCapWarn && 'Tek seferde bolus genellikle maks. 5.000 IU ile sınırlandırılır. '}
                {heparinCalc.maintCapWarn && 'Başlangıç idame hızı 1.500 IU/saat üzerine çıkmamalı, aPTT ile titre edilmelidir.'}
              </div>
            )}

            <div className="max-w-xs space-y-1">
              <label className="text-xs font-bold block">Ölçülen aPTT (saniye)</label>
              <input
                type="text"
                inputMode="decimal"
                value={hApttInput}
                onChange={(e) => setHApttInput(e.target.value)}
                placeholder="Örn: 52"
                className={`w-full px-3 py-2 rounded-lg border text-sm font-bold outline-none ${inputCls}`}
              />
            </div>

            <div className={`rounded-xl border p-3.5 text-xs ${toneBox(heparinCalc.apttTone)}`}>
              {heparinCalc.apttMsg}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/80 text-slate-200' : 'bg-slate-100 text-slate-700'}>
                    <th className="p-2.5 text-left">aPTT (sn)</th>
                    <th className="p-2.5 text-left">Durum</th>
                    <th className="p-2.5 text-left">Heparin Aksiyonu</th>
                    <th className="p-2.5 text-left">Kontrol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {[
                    { range: '< 35', status: 'Yetersiz Antikoagülasyon', act: '10–20 IU/kg bolus + İdameyi +%20 artır', chk: '4 saat' },
                    { range: '35 – 44', status: 'Hafif Düşük', act: 'İdameyi +%10 artır', chk: '4–6 saat' },
                    { range: '45 – 60', status: 'Hedef Aralık', act: 'Değişiklik yok', chk: '6 saat' },
                    { range: '61 – 75', status: 'Hafif Yüksek', act: 'İdameyi -%10–20 azalt', chk: '4 saat' },
                    { range: '> 75', status: 'Kanama Riski', act: 'İnfüzyonu 1 saat durdur, sonra -%25–30 ile devam', chk: '2–4 saat' },
                  ].map((r, i) => (
                    <tr
                      key={r.range}
                      className={
                        heparinCalc.apttRow === i
                          ? isDark
                            ? 'bg-indigo-950/60 font-bold'
                            : 'bg-indigo-50 font-bold'
                          : ''
                      }
                    >
                      <td className="p-2.5 font-mono font-bold">{r.range}</td>
                      <td className="p-2.5">{r.status}</td>
                      <td className="p-2.5">{r.act}</td>
                      <td className="p-2.5">{r.chk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`rounded-2xl border p-4 space-y-2 text-xs ${cardCls}`}>
              <div className="font-extrabold text-rose-500">Heparin Kontrendikasyonları &amp; HIT Uyarısı</div>
              <ul className="list-disc pl-4 space-y-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                <li>Aktif kanama, trombosit &lt; 50.000/mm³, INR &gt; 2,0 veya son 48 saat içinde intrakraniyal/spinal cerrahi varlığında UFH’den kaçının.</li>
                <li><strong>HIT Şüphesi (4T Skoru):</strong> Trombositlerde ≥%50 düşüş veya beklenmedik tekrarlayan filtre pıhtılaşmasında tüm heparinleri (flush dahil) <strong>DERHAL kesin</strong>; sitrat (RCA) veya antikoagülansız moda geçin.</li>
              </ul>
            </div>

            <div className={`rounded-2xl border p-4 space-y-2 text-xs ${cardCls}`}>
              <div className="font-extrabold text-indigo-600 dark:text-indigo-400">Antikoagülansız (Heparinsiz) CRRT Kuralları</div>
              <ul className="list-disc pl-4 space-y-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                <li><strong>Kan akımını (Q<sub>b</sub>) yüksek tutun</strong> (180–200 mL/dk) — stazı azaltıp M150 filtre ömrünü uzatır.</li>
                <li><strong>Pre-dilüsyon ağırlıklı</strong> replasman kullanın ve <strong>FF% &lt; %20</strong> hedefleyin.</li>
                <li>Kateter akım sorunlarını erken giderin; opsiyonel saatlik 100 mL %0,9 NaCl flush (Net UF’ye eklenerek) değerlendirilebilir.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {!isSitrat && dialisanTab === 'pressures' && renderPressuresTab()}
      {!isSitrat && dialisanTab === 'guide' && renderGuideTab()}

      {/* Disclaimer Footer */}
      <div
        className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isDark ? 'bg-slate-900/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
        }`}
      >
        <span>
          <strong>Kaynak:</strong> Baxter Prismaflex (Kalmar Protokolü, M150 Set &amp; Dialisan) · KDIGO / ADQI CRRT Rehberleri
        </span>
        <span>Ünite içi klinik karar destek aracıdır; nihai tedavi kararı sorumlu hekime aittir.</span>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-xl border border-slate-700 flex items-center gap-2 print:hidden">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};
