export type AlbuminUnit = 'g/dL' | 'g/L';
export type LactateUnit = 'mmol/L' | 'mg/dL';
export type GlucoseUnit = 'mg/dL' | 'mmol/L';
export type UreaMode = 'urea' | 'bun';
export type SampleType = 'abg' | 'vbg';
export type RespChronicity = 'acute' | 'chronic';

export interface AbgInputValues {
  sampleType: SampleType;
  ph: string;
  pco2: string;
  hco3: string;
  sbe: string;
  na: string;
  k: string;
  cl: string;
  alb: string;
  albUnit: AlbuminUnit;
  lac: string;
  lacUnit: LactateUnit;
  pao2: string;
  fio2: string;
  age: string;
  peep: string;
  hb: string;
  sao2: string;
  glucose: string;
  glucoseUnit: GlucoseUnit;
  bun: string;
  ureaMode: UreaMode;
  measuredOsm: string;
  tempC: string;
  urna: string;
  urk: string;
  urcl: string;
  respChronicity: RespChronicity;
  barometricPressure: string;
  rq: string;
}

export interface AbgPreset {
  id: string;
  label: string;
  summary: string;
  values: Partial<AbgInputValues>;
}

export const DEFAULT_ABG_INPUTS: AbgInputValues = {
  sampleType: 'abg',
  ph: '7.40',
  pco2: '40',
  hco3: '',
  sbe: '',
  na: '140',
  k: '4.2',
  cl: '104',
  alb: '42',
  albUnit: 'g/L',
  lac: '1.0',
  lacUnit: 'mmol/L',
  pao2: '95',
  fio2: '0.21',
  age: '40',
  peep: '',
  hb: '13.5',
  sao2: '98',
  glucose: '',
  glucoseUnit: 'mg/dL',
  bun: '',
  ureaMode: 'urea',
  measuredOsm: '',
  tempC: '37.0',
  urna: '',
  urk: '',
  urcl: '',
  respChronicity: 'acute',
  barometricPressure: '',
  rq: ''
};

export const ABG_PRESETS: AbgPreset[] = [
  {
    id: 'normal',
    label: 'Normal AKG',
    summary: 'Fizyolojik referans değerler',
    values: { ...DEFAULT_ABG_INPUTS, age: '35' }
  },
  {
    id: 'dka',
    label: 'Diyabetik Ketoasidoz',
    summary: 'HAGMA + Kussmaul hiperventilasyonu + hiperglisemi',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.18',
      pco2: '22',
      hco3: '8',
      sbe: '',
      na: '134',
      k: '5.4',
      cl: '96',
      alb: '42',
      lac: '2.1',
      pao2: '100',
      fio2: '0.21',
      age: '28',
      glucose: '480',
      ureaMode: 'urea',
      bun: '56',
      respChronicity: 'acute'
    }
  },
  {
    id: 'sepsis',
    label: 'Sepsis · Laktik Asidoz',
    summary: 'Laktat yüksekliği + hipoksemi + hipoalbüminemi',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.21',
      pco2: '30',
      hco3: '12',
      sbe: '-14',
      na: '138',
      k: '4.8',
      cl: '100',
      alb: '26',
      lac: '6.5',
      pao2: '72',
      fio2: '0.40',
      peep: '8',
      hb: '10.4',
      sao2: '93',
      age: '62',
      respChronicity: 'acute'
    }
  },
  {
    id: 'copd',
    label: 'Kronik KOAH Alevlenme',
    summary: 'Kronik hiperkapni + renal kompansasyon',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.32',
      pco2: '60',
      hco3: '31',
      sbe: '',
      na: '141',
      k: '4.4',
      cl: '98',
      alb: '38',
      lac: '1.2',
      pao2: '62',
      fio2: '0.28',
      age: '68',
      hb: '15.2',
      sao2: '90',
      respChronicity: 'chronic'
    }
  },
  {
    id: 'vomiting',
    label: 'Kusma · Metabolik Alkaloz',
    summary: 'Hipokloremik, hipopotasemik, klora yanıtlı alkaloz',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.52',
      pco2: '48',
      hco3: '38',
      sbe: '',
      na: '136',
      k: '3.0',
      cl: '84',
      alb: '40',
      lac: '1.0',
      pao2: '90',
      fio2: '0.21',
      age: '45',
      urcl: '8',
      respChronicity: 'acute'
    }
  },
  {
    id: 'diarrhea',
    label: 'İshal · Normal AG Asidoz',
    summary: 'Hiperkloremik metabolik asidoz (NAGMA) · Negatif UAG',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.28',
      pco2: '26',
      hco3: '12',
      sbe: '',
      na: '136',
      k: '3.1',
      cl: '112',
      alb: '40',
      lac: '1.0',
      pao2: '95',
      fio2: '0.21',
      age: '30',
      urna: '45',
      urk: '25',
      urcl: '95',
      respChronicity: 'acute'
    }
  },
  {
    id: 'hidden-mixed',
    label: 'Gizli: HAGMA + Alkaloz',
    summary: 'Normal pH/HCO₃⁻ arkasında gizli yüksek anyon açığı',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.40',
      pco2: '40',
      hco3: '24',
      sbe: '',
      na: '140',
      k: '3.6',
      cl: '92',
      alb: '40',
      lac: '1.0',
      pao2: '95',
      fio2: '0.21',
      age: '55',
      respChronicity: 'acute'
    }
  },
  {
    id: 'salicylate',
    label: 'Salisilat Zehirlenmesi',
    summary: 'Eş zamanlı respiratuar alkaloz + HAGMA',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.46',
      pco2: '18',
      hco3: '13',
      sbe: '',
      na: '138',
      k: '3.9',
      cl: '106',
      alb: '40',
      lac: '1.5',
      pao2: '98',
      fio2: '0.21',
      age: '24',
      respChronicity: 'acute'
    }
  },
  {
    id: 'massive-hemorrhage',
    label: 'İntraop Masif Kanama',
    summary: 'Ciddi laktik asidoz + düşük CaO₂ + dilüsyonel hipoalbüminemi',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.19',
      pco2: '34',
      hco3: '13',
      sbe: '-14.5',
      na: '142',
      k: '5.6',
      cl: '110',
      alb: '21',
      lac: '5.8',
      pao2: '145',
      fio2: '0.60',
      peep: '6',
      hb: '6.8',
      sao2: '98',
      age: '58',
      tempC: '35.2',
      respChronicity: 'acute'
    }
  },
  {
    id: 'opioid-hypovent',
    label: 'Saf Hipoventilasyon (Opioid)',
    summary: 'Akut respiratuar asidoz + Normal A–a gradiyentli hipoksemi',
    values: {
      ...DEFAULT_ABG_INPUTS,
      ph: '7.26',
      pco2: '64',
      hco3: '28',
      sbe: '',
      na: '140',
      k: '4.1',
      cl: '102',
      alb: '40',
      lac: '1.1',
      pao2: '58',
      fio2: '0.21',
      age: '38',
      sao2: '89',
      respChronicity: 'acute'
    }
  }
];

export type SeverityTone = 'ok' | 'warn' | 'bad' | 'neutral';

export type DisorderKey = 'mA' | 'mK' | 'rA' | 'rK';

export interface DisorderTag {
  key: DisorderKey;
  role: 'primary' | 'extra';
  label: string;
}

export interface StewartRow {
  label: string;
  value: number;
  detail?: string;
}

export interface AbgStepSubItem {
  label: string;
  metric?: string;
  text: string;
  tone?: SeverityTone;
}

export interface AbgStewartStepBreakdown {
  rows: {
    label: string;
    value: number;
    direction: 'acid' | 'alkali' | 'neutral';
    note?: string;
  }[];
  warnings: string[];
}

export interface AbgStep {
  tone: SeverityTone;
  title: string;
  body: string;
  subItems?: AbgStepSubItem[];
  stewartBreakdown?: AbgStewartStepBreakdown;
}

export interface UrineAnionGapAnalysis {
  una: number;
  uk: number;
  ucl: number;
  uag: number;
  category: 'negative' | 'positive' | 'borderline';
  tone: SeverityTone;
  summary: string;
  detail: string;
}

export interface AbgComparisonSnapshot {
  capturedAt: string;
  sampleType: SampleType;
  ph: number;
  pco2: number;
  hco3: number;
  sbe: number;
  lactate: number | null;
  pfRatio: number | null;
  hb: number | null;
  cag: number | null;
}

export interface AnionGapAnalysis {
  ag: number;
  rawDeltaAg: number;
  deltaHco3: number;
  rawDeltaGap: number;
  rawPredictedHco3: number;
  rawDeltaRatio: number | null;
  hasAlbumin: boolean;
  cag: number | null;
  corrDeltaAg: number | null;
  corrDeltaGap: number | null;
  corrPredictedHco3: number | null;
  corrDeltaRatio: number | null;
  highRawAg: boolean;
  highCorrAg: boolean;
  hiddenByHypoalbuminemia: boolean;
  interpretation: string;
}

export interface AlveolarOxygenAnalysis {
  pb: number;
  pbCustom: boolean;
  rq: number;
  rqCustom: boolean;
  fio2Pct: number;
  pio2: number;
  pao2Alveolar: number;
  pao2Arterial: number;
  aaGradient: number;
  expectedAaRoomAir: number | null;
  adjustedAaUpper: number;
  isAaElevated: boolean;
  isNegativeAa: boolean;
  pfRatio: number;
  pao2AlvPct: number;
  pao2ArtPct: number;
  aaBarPct: number;
  diffTone: SeverityTone;
  diffCategory: string;
  diffDetail: string;
}

export interface AbgAnalysisResult {
  valid: boolean;
  errorMessage?: string;
  sampleType: SampleType;
  ph: number;
  pco2: number;
  rawPh: number;
  rawPco2: number;
  hco3: number;
  hco3Given: boolean;
  hhCalculatedHco3: number;
  hhMismatch: boolean;
  sbe: number;
  sbeGiven: boolean;
  acidBaseStateLabel: string;
  verdictTone: SeverityTone;
  headline: string;
  disorders: DisorderTag[];
  extraFlags: string[];
  ag: number | null;
  agWithK: number | null;
  cag: number | null;
  highAg: boolean;
  deltaRatio: number | null;
  deltaGap: number | null;
  predictedHco3: number | null;
  anionGapAnalysis: AnionGapAnalysis | null;
  correctedNa: number | null;
  correctedCl: number | null;
  freeWaterNaEffect: number | null;
  calcOsmolality: number | null;
  measuredOsm: number | null;
  osmolalGap: number | null;
  pfRatio: number | null;
  fio2Normalized: number | null;
  aaGradient: number | null;
  expectedAa: number | null;
  alveolarOxygen: AlveolarOxygenAnalysis | null;
  ardsCategory: string | null;
  cao2: number | null;
  lactateMmol: number | null;
  albuminGL: number | null;
  stewartRows: StewartRow[] | null;
  stewartUnmeasured: number | null;
  urineAnionGap: UrineAnionGapAnalysis | null;
  tempCorrection: {
    tempC: number;
    phStatPh: number;
    phStatPco2: number;
    phStatPao2: number | null;
  } | null;
  ventilationGuidance: {
    currentPco2: number;
    defaultTargetPco2: number;
    ratio: number;
    percentChange: number;
    direction: 'increase' | 'decrease' | 'maintain';
    advice: string;
  };
  steps: AbgStep[];
  clinicalNotes: string[];
  copyReport: string;
  stepsCopyReport: string;
  snapshot: AbgComparisonSnapshot;
}

export function parseNum(val: string): number | null {
  if (!val || !val.trim()) return null;
  const cleaned = val.trim().replace(',', '.');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatTr(val: number, decimals = 1): string {
  const safeVal = Math.abs(val) < 0.5 * Math.pow(10, -decimals) ? 0 : val;
  return safeVal.toFixed(decimals).replace('.', ',');
}

export function formatSignedTr(val: number, decimals = 1): string {
  if (Math.abs(val) < 0.5 * Math.pow(10, -decimals)) {
    return formatTr(0, decimals);
  }
  const prefix = val > 0 ? '+' : '−';
  return `${prefix}${formatTr(Math.abs(val), decimals)}`;
}

export function analyzeAbg(input: AbgInputValues): AbgAnalysisResult {
  const rawPh = parseNum(input.ph);
  const rawPco2 = parseNum(input.pco2);

  if (
    rawPh === null ||
    rawPco2 === null ||
    rawPh < 6.5 ||
    rawPh > 8.0 ||
    rawPco2 < 5 ||
    rawPco2 > 220
  ) {
    return {
      valid: false,
      errorMessage: 'Analiz için geçerli pH (6,50–8,00) ve pCO₂ (5–220 mmHg) değerlerini girin.',
      sampleType: input.sampleType,
      ph: 7.4,
      pco2: 40,
      rawPh: rawPh ?? 7.4,
      rawPco2: rawPco2 ?? 40,
      hco3: 24,
      hco3Given: false,
      hhCalculatedHco3: 24,
      hhMismatch: false,
      sbe: 0,
      sbeGiven: false,
      acidBaseStateLabel: '—',
      verdictTone: 'neutral',
      headline: 'Analiz bekleniyor',
      disorders: [],
      extraFlags: [],
      ag: null,
      agWithK: null,
      cag: null,
      highAg: false,
      deltaRatio: null,
      deltaGap: null,
      predictedHco3: null,
      anionGapAnalysis: null,
      correctedNa: null,
      correctedCl: null,
      freeWaterNaEffect: null,
      calcOsmolality: null,
      measuredOsm: null,
      osmolalGap: null,
      pfRatio: null,
      fio2Normalized: null,
      aaGradient: null,
      expectedAa: null,
      alveolarOxygen: null,
      ardsCategory: null,
      cao2: null,
      lactateMmol: null,
      albuminGL: null,
      stewartRows: null,
      stewartUnmeasured: null,
      urineAnionGap: null,
      tempCorrection: null,
      ventilationGuidance: {
        currentPco2: 40,
        defaultTargetPco2: 40,
        ratio: 1,
        percentChange: 0,
        direction: 'maintain',
        advice: ''
      },
      steps: [],
      clinicalNotes: [],
      copyReport: '',
      stepsCopyReport: '',
      snapshot: {
        capturedAt: '',
        sampleType: input.sampleType,
        ph: 7.4,
        pco2: 40,
        hco3: 24,
        sbe: 0,
        lactate: null,
        pfRatio: null,
        hb: null,
        cag: null
      }
    };
  }

  // If Venous Blood Gas (VBG) mode selected, estimate arterial equivalents for screening:
  // Middleton et al. EMJ 2006 / Chong et al. 2013: ABG pH ≈ VBG pH + 0.03, ABG pCO2 ≈ VBG pCO2 - 5 mmHg
  const isVbg = input.sampleType === 'vbg';
  const ph = isVbg ? Number((rawPh + 0.03).toFixed(3)) : rawPh;
  const pco2 = isVbg ? Math.max(8, Number((rawPco2 - 5).toFixed(1))) : rawPco2;

  const hhCalculatedHco3 = 0.03 * rawPco2 * Math.pow(10, rawPh - 6.1);
  const enteredHco3 = parseNum(input.hco3);
  const hco3Given = enteredHco3 !== null && enteredHco3 > 0 && enteredHco3 <= 100;
  const hco3 = hco3Given ? enteredHco3! : hhCalculatedHco3;
  const hhMismatch = hco3Given && Math.abs(hco3 - hhCalculatedHco3) > 2;

  let albGL = parseNum(input.alb);
  if (albGL !== null && input.albUnit === 'g/dL') {
    albGL *= 10;
  }
  if (albGL !== null && (albGL < 0 || albGL > 100)) {
    albGL = null;
  }

  let lacMmol = parseNum(input.lac);
  if (lacMmol !== null && input.lacUnit === 'mg/dL') {
    lacMmol /= 9.01;
  }
  if (lacMmol !== null && (lacMmol < 0 || lacMmol > 50)) {
    lacMmol = null;
  }

  let glucoseMgDl = parseNum(input.glucose);
  if (glucoseMgDl !== null && input.glucoseUnit === 'mmol/L') {
    glucoseMgDl *= 18.018;
  }
  if (glucoseMgDl !== null && (glucoseMgDl < 0 || glucoseMgDl > 3000)) {
    glucoseMgDl = null;
  }

  const rawNa = parseNum(input.na);
  const na = rawNa !== null && rawNa >= 80 && rawNa <= 220 ? rawNa : null;
  const rawK = parseNum(input.k);
  const k = rawK !== null && rawK >= 0.5 && rawK <= 15 ? rawK : null;
  const rawCl = parseNum(input.cl);
  const cl = rawCl !== null && rawCl >= 40 && rawCl <= 180 ? rawCl : null;
  const rawPao2 = parseNum(input.pao2);
  const pao2 = rawPao2 !== null && rawPao2 > 0 && rawPao2 <= 800 ? rawPao2 : null;
  const rawFio2 = parseNum(input.fio2);
  const fio2Normalized =
    rawFio2 !== null && rawFio2 > 0
      ? rawFio2 > 1 && rawFio2 <= 100
        ? rawFio2 / 100
        : rawFio2 <= 1
          ? rawFio2
          : null
      : null;
  const rawAge = parseNum(input.age);
  const age = rawAge !== null && rawAge >= 0 && rawAge <= 125 ? rawAge : null;
  const rawPeep = parseNum(input.peep);
  const peep = rawPeep !== null && rawPeep >= 0 && rawPeep <= 40 ? rawPeep : null;
  const rawHb = parseNum(input.hb);
  const hb = rawHb !== null && rawHb > 0 && rawHb <= 30 ? rawHb : null;
  const rawSao2 = parseNum(input.sao2);
  const sao2 = rawSao2 !== null && rawSao2 >= 0 && rawSao2 <= 100 ? rawSao2 : null;
  const rawRenalN = parseNum(input.bun);
  const bun =
    rawRenalN !== null && rawRenalN >= 0 && rawRenalN <= 1000
      ? input.ureaMode === 'urea'
        ? rawRenalN / 2.14
        : rawRenalN
      : null;
  const rawMeasuredOsm = parseNum(input.measuredOsm);
  const measuredOsm = rawMeasuredOsm !== null && rawMeasuredOsm >= 150 && rawMeasuredOsm <= 600 ? rawMeasuredOsm : null;
  const rawTempC = parseNum(input.tempC);
  const tempC = rawTempC !== null && rawTempC >= 20 && rawTempC <= 45 ? rawTempC : null;
  const rawUrna = parseNum(input.urna);
  const urna = rawUrna !== null && rawUrna >= 0 && rawUrna <= 400 ? rawUrna : null;
  const rawUrk = parseNum(input.urk);
  const urk = rawUrk !== null && rawUrk >= 0 && rawUrk <= 400 ? rawUrk : null;
  const rawUrcl = parseNum(input.urcl);
  const urcl = rawUrcl !== null && rawUrcl >= 0 && rawUrcl <= 400 ? rawUrcl : null;
  const chronic = input.respChronicity === 'chronic';
  const rawPb = parseNum(input.barometricPressure);
  const rawRq = parseNum(input.rq);

  const enteredSbe = parseNum(input.sbe);
  const sbeGiven = enteredSbe !== null && enteredSbe >= -50 && enteredSbe <= 50;
  // In VBG mode, keep pH consistent with venous HCO3⁻ when estimating SBE (venous SBE ≈ arterial SBE within ~0.5 mEq/L)
  const sbePhRef = isVbg ? rawPh : ph;
  const sbe = sbeGiven ? enteredSbe! : 0.93 * (hco3 - 24.4 + 14.8 * (sbePhRef - 7.4));

  const steps: AbgStep[] = [];
  const rawDisorders: { key: DisorderKey; role: 'primary' | 'extra' }[] = [];
  const extraFlags: string[] = [];

  const addDisorder = (key: DisorderKey, role: 'primary' | 'extra') => {
    if (!rawDisorders.some((d) => d.key === key)) {
      rawDisorders.push({ key, role });
    }
  };

  if (isVbg) {
    steps.push({
      tone: 'warn',
      title: 'Venöz Kan Gazı (VBG) Çevrim Modu',
      body: `Girilen VBG değerleri (pH ${formatTr(rawPh, 2)}, pCO₂ ${formatTr(rawPco2, 0)} mmHg), asit-baz taraması için tahmini arteriyel karşılığa uyarlandı (pH ≈ ${formatTr(ph, 2)}, pCO₂ ≈ ${formatTr(pco2, 0)} mmHg). SBE tutarlılık için venöz pH–HCO₃⁻ çiftinden hesaplanmıştır. Şiddetli dolaşım şokunda VBG–AKG farkı açılabilir; oksijenasyon ve ventilatör titrasyonu için AKG gerekir.`
    });
  }

  // Step 1: pH Assessment
  const acidBaseStateLabel =
    ph < 7.35 ? 'Asidemi' : ph > 7.45 ? 'Alkalemi' : 'Normal pH Aralığı';
  steps.push({
    tone: ph < 7.2 || ph > 7.6 ? 'bad' : ph < 7.35 || ph > 7.45 ? 'warn' : 'ok',
    title: `pH ${formatTr(ph, 2)} (${acidBaseStateLabel})`,
    body:
      ph < 7.2
        ? 'Ciddi asidemi (pH < 7,20): miyokard kontraktilite depresyonu, katekolamin direnci ve malign aritmi eşiği düşer.'
        : ph > 7.6
          ? 'Ciddi alkalemi (pH > 7,60): serebral/koroner vazokonstriksiyon, iyonize Ca²⁺ düşüşü ve nöbet/aritmi riski artar.'
          : ph < 7.35
            ? 'Sistemik asidemi mevcut.'
            : ph > 7.45
              ? 'Sistemik alkalemi mevcut.'
              : 'pH fizyolojik sınırlar içinde (kompanse veya eş zamanlı zıt karma bozukluk dışlanmalıdır).'
  });

  // Henderson-Hasselbalch Check
  if (hhMismatch) {
    steps.push({
      tone: 'warn',
      title: 'Henderson–Hasselbalch Tutarsızlığı',
      body: `Girilen gerçek HCO₃⁻(act) (${formatTr(hco3)} mmol/L), pH ve pCO₂’den hesaplanan değerle (${formatTr(hhCalculatedHco3)} mmol/L) >2 mmol/L sapma gösteriyor. Cihaz çıktısından HCO₃⁻(std) yerine HCO₃⁻(act) girildiğini ve numune doğruluğunu kontrol edin.`
    });
  } else if (!hco3Given) {
    steps.push({
      tone: 'ok',
      title: 'Gerçek Bikarbonat — HCO₃⁻(act) Hesaplaması',
      body: `HCO₃⁻(act) girilmediği için Henderson–Hasselbalch denklemiyle ${formatTr(hhCalculatedHco3)} mmol/L olarak hesaplandı (tüm asit-baz ve kompanzasyon formülleri standart değil gerçek bikarbonatı kullanır).`
    });
  }

  // Step 2: Primary Disorder Identification + Dedicated Step 3: Compensation Assessment
  const mA = hco3 < 22;
  const mK = hco3 > 26;
  const rA = pco2 > 45;
  const rK = pco2 < 35;

  type Pattern = 'ba' | 'bk' | DisorderKey | null;
  let pattern: Pattern = null;
  if (mA && rA) pattern = 'ba';
  else if (mK && rK) pattern = 'bk';
  else if (mA && rK) pattern = ph < 7.4 ? 'mA' : 'rK';
  else if (mK && rA) pattern = ph > 7.4 ? 'mK' : 'rA';
  else pattern = mA ? 'mA' : mK ? 'mK' : rA ? 'rA' : rK ? 'rK' : null;

  const shortNames: Record<DisorderKey, string> = {
    mA: 'metabolik asidoz',
    mK: 'metabolik alkaloz',
    rA: 'respiratuar asidoz',
    rK: 'respiratuar alkaloz'
  };

  if (pattern === 'ba') {
    addDisorder('mA', 'primary');
    addDisorder('rA', 'primary');
    steps.push({
      tone: 'bad',
      title: `Primer Bozukluk: Karma Asidoz (HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L, pCO₂ ${formatTr(pco2, 1)} mmHg)`,
      body: `HCO₃⁻(act) düşük (${formatTr(hco3, 1)} mmol/L; SBE ${formatSignedTr(sbe, 1)} mEq/L) ve pCO₂ yüksek (${formatTr(pco2, 1)} mmHg); hem metabolik hem solunumsal asidoz aynı anda mevcut.`
    });
    steps.push({
      tone: 'bad',
      title: 'Kompanzasyon Değerlendirmesi: Kompanzasyon Yok (Mikst Asidoz)',
      body: 'Beklenen fizyolojik kompanzasyonda pCO₂ ile HCO₃⁻ aynı yönde hareket eder. Burada iki parametre ters yönde (HCO₃⁻ ↓, pCO₂ ↑) olduğu için kompanzasyon gerçekleşmiyor; iki primer bozukluk pH’yı sinerjik olarak düşürüyor.'
    });
  } else if (pattern === 'bk') {
    addDisorder('mK', 'primary');
    addDisorder('rK', 'primary');
    steps.push({
      tone: 'bad',
      title: `Primer Bozukluk: Karma Alkaloz (HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L, pCO₂ ${formatTr(pco2, 1)} mmHg)`,
      body: `HCO₃⁻(act) yüksek (${formatTr(hco3, 1)} mmol/L; SBE ${formatSignedTr(sbe, 1)} mEq/L) ve pCO₂ düşük (${formatTr(pco2, 1)} mmHg); hem metabolik hem solunumsal alkaloz aynı anda mevcut.`
    });
    steps.push({
      tone: 'bad',
      title: 'Kompanzasyon Değerlendirmesi: Kompanzasyon Yok (Mikst Alkaloz)',
      body: 'Beklenen fizyolojik kompanzasyonda pCO₂ ile HCO₃⁻ aynı yönde değişmelidir. Burada HCO₃⁻ ↑ ve pCO₂ ↓ olduğundan kompanzasyon yoktur; her iki bozukluk pH’yı birlikte yükseltiyor.'
    });
  } else if (pattern) {
    addDisorder(pattern, 'primary');
    let expected = 0;
    let tol = 2;
    let observed = 0;
    let highKey: DisorderKey = 'rA';
    let lowKey: DisorderKey = 'rK';
    let ruleName = '';
    let expectedMetricLabel = '';
    let unitLabel = '';
    let limitNote = '';
    let primaryMetricText = '';
    let primaryBody = '';

    if (pattern === 'mA') {
      const rawExpected = 1.5 * hco3 + 8;
      const floored = rawExpected < 10;
      expected = Math.max(rawExpected, 10);
      tol = 2;
      observed = pco2;
      highKey = 'rA';
      lowKey = 'rK';
      ruleName = 'Winter Formülü';
      expectedMetricLabel = 'pCO₂';
      unitLabel = 'mmHg';
      limitNote = floored ? ' (maksimal hiperventilasyon tabanı ≈ 10 mmHg)' : '';
      primaryMetricText = `HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L`;
      primaryBody = `pH sapma yönüyle uyumlu primer metabolik asidoz: HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L (Ref: 22–26), SBE ${formatSignedTr(sbe, 1)} mEq/L.`;
    } else if (pattern === 'mK') {
      const rawExpected = 40 + 0.7 * (hco3 - 24);
      const capped = rawExpected > 55;
      expected = Math.min(rawExpected, 55);
      tol = 5;
      observed = pco2;
      highKey = 'rA';
      lowKey = 'rK';
      ruleName = 'Metabolik Alkaloz Kuralı';
      expectedMetricLabel = 'pCO₂';
      unitLabel = 'mmHg';
      limitNote = capped ? ' (hipoksik ventilasyon tavanı ≈ 55 mmHg ile sınırlandı)' : '';
      primaryMetricText = `HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L`;
      primaryBody = `pH sapma yönüyle uyumlu primer metabolik alkaloz: HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L (Ref: 22–26), SBE ${formatSignedTr(sbe, 1)} mEq/L.`;
    } else if (pattern === 'rA') {
      const rawExpected = 24 + (chronic ? 0.35 : 0.1) * (pco2 - 40);
      const ceiling = chronic ? 45 : 32;
      const capped = rawExpected > ceiling;
      expected = Math.min(rawExpected, ceiling);
      tol = chronic ? 3 : 2;
      observed = hco3;
      highKey = 'mK';
      lowKey = 'mA';
      ruleName = `Boston · ${chronic ? 'Kronik' : 'Akut'} Resp. Asidoz`;
      expectedMetricLabel = 'HCO₃⁻(act)';
      unitLabel = 'mmol/L';
      limitNote = capped
        ? ` (${chronic ? 'renal kompanzasyon tavanı ≈ 45' : 'akut tampon tavanı ≈ 32'} mmol/L)`
        : '';
      primaryMetricText = `pCO₂ ${formatTr(pco2, 1)} mmHg`;
      primaryBody = `pH sapma yönüyle uyumlu primer ${chronic ? 'kronik' : 'akut'} respiratuar asidoz: pCO₂ ${formatTr(pco2, 1)} mmHg (Ref: 35–45).`;
    } else {
      const rawExpected = 24 - (chronic ? 0.4 : 0.2) * (40 - pco2);
      const floor = chronic ? 12 : 18;
      const floored = rawExpected < floor;
      expected = Math.max(rawExpected, floor);
      tol = chronic ? 3 : 2;
      observed = hco3;
      highKey = 'mK';
      lowKey = 'mA';
      ruleName = `Boston · ${chronic ? 'Kronik' : 'Akut'} Resp. Alkaloz`;
      expectedMetricLabel = 'HCO₃⁻(act)';
      unitLabel = 'mmol/L';
      limitNote = floored
        ? ` (${chronic ? 'renal kompanzasyon tabanı ≈ 12' : 'akut tampon tabanı ≈ 18'} mmol/L)`
        : '';
      primaryMetricText = `pCO₂ ${formatTr(pco2, 1)} mmHg`;
      primaryBody = `pH sapma yönüyle uyumlu primer ${chronic ? 'kronik' : 'akut'} respiratuar alkaloz: pCO₂ ${formatTr(pco2, 1)} mmHg (Ref: 35–45).`;
    }

    let compStatus = 'Uygun Kompanzasyon';
    let compConclusion = 'Ölçülen değer beklenen fizyolojik kompanzasyon sınırları içinde — ek primer bozukluk saptanmadı.';
    let compTone: SeverityTone = 'ok';

    if (observed > expected + tol) {
      addDisorder(highKey, 'extra');
      compStatus = `Yetersiz / Ek ${shortNames[highKey].charAt(0).toUpperCase() + shortNames[highKey].slice(1)}`;
      compConclusion = `Ölçülen ${expectedMetricLabel} (${formatTr(observed)} ${unitLabel}) beklenen üst sınırın üzerinde → eşlik eden ${shortNames[highKey]} mevcut.`;
      compTone = 'bad';
    } else if (observed < expected - tol) {
      addDisorder(lowKey, 'extra');
      compStatus = `Aşırı / Ek ${shortNames[lowKey].charAt(0).toUpperCase() + shortNames[lowKey].slice(1)}`;
      compConclusion = `Ölçülen ${expectedMetricLabel} (${formatTr(observed)} ${unitLabel}) beklenen alt sınırın altında → eşlik eden ${shortNames[lowKey]} mevcut.`;
      compTone = 'bad';
    } else if (((mA && rK) || (mK && rA)) && ph >= 7.38 && ph <= 7.42) {
      if (pattern === 'rK' && chronic) {
        compStatus = 'Tam Kompanzasyon';
        compConclusion =
          'Uygun kompanzasyon sınırları içinde (kronik respiratuar alkaloz pH’yı normale döndürebilen tek basit bozukluktur).';
      } else if (pattern === 'rA' && chronic && ph < 7.4 && pco2 <= 50) {
        compStatus = 'Uygun Aralığa Yakın (Dikkat)';
        compConclusion =
          'Hafif kronik hiperkapnide beklenen kompanzasyon aralığında; ancak pH normale çok yakın olduğundan eşlik eden metabolik alkaloz klinik olarak dışlanmalıdır.';
      } else {
        compTone = 'warn';
        compStatus = 'Altın Kural Uyarısı · Olası Mikst Bozukluk';
        compConclusion =
          'Sayısal olarak kompanzasyon aralığında görünse de, kronik respiratuar alkaloz dışında basit kompanzasyon pH’yı tam normale (7,38–7,42) döndürmez — eş zamanlı mikst bozukluk olasılığı yüksektir!';
        extraFlags.push('Normal pH’da olası mikst bozukluk');
      }
    }

    steps.push({
      tone: ph < 7.2 || ph > 7.6 ? 'bad' : 'warn',
      title: `Primer Bozukluk: ${shortNames[pattern].charAt(0).toUpperCase() + shortNames[pattern].slice(1)} (${primaryMetricText})`,
      body: primaryBody
    });

    steps.push({
      tone: compTone,
      title: `Kompanzasyon Değerlendirmesi (${ruleName}): ${compStatus}`,
      body: `Beklenen ${expectedMetricLabel}: ${formatTr(expected)} ± ${tol} ${unitLabel} (${formatTr(expected - tol)}–${formatTr(expected + tol)} ${unitLabel})${limitNote} · Ölçülen: ${formatTr(observed)} ${unitLabel}. ${compConclusion}`
    });
  } else {
    const phAbnormal = ph < 7.35 || ph > 7.45;
    steps.push({
      tone: phAbnormal ? 'warn' : 'ok',
      title: `Primer Bozukluk Taraması (HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L, pCO₂ ${formatTr(pco2, 1)} mmHg)`,
      body: phAbnormal
        ? `HCO₃⁻(act) (${formatTr(hco3, 1)} mmol/L) ve pCO₂ (${formatTr(pco2, 1)} mmHg) referans sınırları içinde olmasına karşın pH anormal (${formatTr(ph, 2)}). Sınırda hafif mikst bozukluk veya Henderson–Hasselbalch / veri giriş tutarsızlığını kontrol edin.`
        : `HCO₃⁻(act) ${formatTr(hco3, 1)} mmol/L (Ref: 22–26 mmol/L) ve pCO₂ ${formatTr(pco2, 1)} mmHg (Ref: 35–45 mmHg) normal aralıkta; gizli yüksek anyon açığı kontrolü yapılıyor.`
    });
  }

  // Step 3: Anion Gap, Albumin Correction (Figge), Delta Ratio & Delta Gap
  const knownElectrolytes = na !== null && cl !== null;
  let ag: number | null = null;
  let agWithK: number | null = null;
  let cag: number | null = null;
  let highAg = false;
  let deltaRatio: number | null = null;
  let deltaGap: number | null = null;
  let predictedHco3: number | null = null;
  let anionGapAnalysis: AnionGapAnalysis | null = null;
  let correctedNa: number | null = null;
  let correctedCl: number | null = null;
  let freeWaterNaEffect: number | null = null;

  // Hyperglycemia-corrected Na⁺ (Katz / Hillier): clinically relevant at glucose ≥ 200 mg/dL
  if (na !== null && glucoseMgDl !== null && glucoseMgDl >= 200) {
    const factor = glucoseMgDl > 400 ? 0.024 : 0.016;
    correctedNa = na + factor * (glucoseMgDl - 100);
  }

  if (knownElectrolytes) {
    ag = na! - cl! - hco3;
    if (k !== null) {
      agWithK = na! + k - cl! - hco3;
    }
    const hasAlbumin = albGL !== null;
    const effectiveCag = hasAlbumin ? ag + 0.25 * (42 - albGL!) : ag;
    cag = effectiveCag;
    highAg = effectiveCag > 14;
    correctedCl = na! > 0 ? cl! * (140 / na!) : null;
    freeWaterNaEffect = 0.25 * (na! - 140);

    const deltaHco3 = 24 - hco3;
    const rawDeltaAg = ag - 12;
    const rawDeltaGap = rawDeltaAg - deltaHco3;
    const rawPredictedHco3 = hco3 + rawDeltaAg;
    const rawDeltaRatio = deltaHco3 > 0 ? rawDeltaAg / deltaHco3 : null;

    const corrDeltaAg = hasAlbumin ? effectiveCag - 12 : null;
    const corrDeltaGap = corrDeltaAg !== null ? corrDeltaAg - deltaHco3 : null;
    const corrPredictedHco3 = corrDeltaAg !== null ? hco3 + corrDeltaAg : null;
    const corrDeltaRatio = corrDeltaAg !== null && deltaHco3 > 0 ? corrDeltaAg / deltaHco3 : null;

    const isHypoalbuminemic = albGL !== null && albGL < 35;
    const highRawAg = ag > 14;
    const highCorrAg = effectiveCag > 14;
    const hiddenByHypoalbuminemia = isHypoalbuminemic && !highRawAg && highCorrAg;

    let agInterpretation = '';
    if (!highCorrAg) {
      agInterpretation = mA
        ? 'Hem düzeltilmemiş hem albümin düzeltmeli anyon açığı ≤ 14 mEq/L — metabolik asidoz normal anyon açıklı (hiperkloremik, NAGMA) tiptedir; delta oranının klinik tanı gücü HAGMA varlığında anlamlıdır.'
        : 'Anyon açığı ve albümin düzeltmeli anyon açığı normal sınırlarda (≤ 14 mEq/L); delta indeksleri referans amaçlı sunulmuştur.';
    } else if (deltaHco3 <= 0) {
      agInterpretation =
        'Anyon açığı yükselmiş olmasına karşın HCO₃⁻ düşmemiş (ΔHCO₃⁻ ≤ 0); altta yatan gizli bir metabolik alkaloz veya kronik CO₂ retansiyonu HAGMA’yı maskeliyor.';
    } else {
      const refRatio = corrDeltaRatio ?? rawDeltaRatio!;
      const ratioDesc =
        refRatio < 0.4
          ? 'Normal anyon açıklı (hiperkloremik) metabolik asidoz baskın (<0,4).'
          : refRatio < 1
            ? 'Yüksek AG’li asidoz (HAGMA) ile normal AG’li asidoz (NAGMA) birlikte (0,4–0,99).'
            : refRatio <= 2
              ? 'Saf yüksek anyon açıklı metabolik asidoz (HAGMA) ile uyumlu (1,0–2,0).'
              : 'Eşlik eden metabolik alkaloz veya kronik respiratuar asidoz kompanzasyonu mevcut (>2,0).';
      agInterpretation = `${hiddenByHypoalbuminemia ? 'Dikkat: Albümin <35 g/L (3,5 g/dL) olduğu için düzeltilmemiş AG normal görünse de hipoalbüminemi nedeniyle albümin düzeltmeli AG yüksek (>14) saptandı! ' : ''}${ratioDesc}`;
    }

    anionGapAnalysis = {
      ag,
      rawDeltaAg,
      deltaHco3,
      rawDeltaGap,
      rawPredictedHco3,
      rawDeltaRatio,
      hasAlbumin,
      cag: hasAlbumin ? effectiveCag : null,
      corrDeltaAg,
      corrDeltaGap,
      corrPredictedHco3,
      corrDeltaRatio,
      highRawAg,
      highCorrAg,
      hiddenByHypoalbuminemia,
      interpretation: agInterpretation
    };

    steps.push({
      tone: highAg ? 'bad' : 'ok',
      title: `Anyon Açığı (AG): ${formatTr(ag)} mEq/L${albGL !== null ? ` · Albümin Düzeltmeli (Figge): ${formatTr(cag)} mEq/L` : ''}`,
      body: highAg
        ? `Düzeltilmiş AG > 14 mEq/L — ölçülemeyen anyon birikimi (HAGMA) saptandı.${agWithK !== null ? ` Potasyumlu AG: ${formatTr(agWithK)} mEq/L.` : ''}`
        : `Normal sınırlar içinde (≤ 14 mEq/L).${isHypoalbuminemic ? ' Hipoalbüminemi (<35 g/L / 3,5 g/dL) nedeniyle düzeltilmiş değer özellikle önemlidir.' : ''}`
    });

    if (highAg) {
      if (!rawDisorders.some((d) => d.key === 'mA')) {
        addDisorder('mA', 'extra');
      }
      const dAg = cag - 12;
      const dHco3 = 24 - hco3;
      deltaGap = dAg - dHco3;
      predictedHco3 = dAg + hco3;

      if (dHco3 > 0) {
        deltaRatio = dAg / dHco3;
        let ratioMsg = '';
        if (deltaRatio < 0.4) {
          ratioMsg = 'Normal AG’li (hiperkloremik) metabolik asidoz baskın (<0,4).';
        } else if (deltaRatio < 1) {
          ratioMsg = 'Yüksek AG’li ve normal AG’li (hiperkloremik) metabolik asidoz bir arada (0,4–0,99).';
        } else if (deltaRatio <= 2) {
          ratioMsg = 'Saf yüksek anyon açıklı metabolik asidoz (HAGMA) ile uyumlu (1,0–2,0).';
        } else {
          ratioMsg =
            'HCO₃⁻ beklenenden az düşmüş — eşlik eden metabolik alkaloz (veya kronik CO₂ retansiyonu) mevcut (>2,0).';
        }

        if (deltaRatio > 2) addDisorder('mK', 'extra');
        if (deltaRatio < 1) extraFlags.push('Ek normal AG’li asidoz');

        steps.push({
          tone: deltaRatio > 2 || deltaRatio < 1 ? 'warn' : 'ok',
          title: `Delta Oranı: ${formatTr(deltaRatio, 2)} · Delta Gap: ${formatSignedTr(deltaGap, 1)} mEq/L (Düz. HCO₃⁻: ${formatTr(predictedHco3, 1)} mmol/L)`,
          body: ratioMsg
        });
      } else {
        addDisorder('mK', 'extra');
        steps.push({
          tone: 'warn',
          title: `Gizli Metabolik Bozukluk (Delta Gap: ${formatSignedTr(deltaGap, 1)} mEq/L)`,
          body: `Anyon açığı +${formatTr(dAg)} mEq/L yükselmiş olmasına karşın HCO₃⁻ (${formatTr(hco3)} mmol/L) düşmemiş; altta yatan gizli bir metabolik alkaloz HAGMA’yı maskeliyor.`
        });
      }
    } else if (mA) {
      steps.push({
        tone: 'neutral',
        title: 'Delta Oranı Yorumu',
        body: `Anyon açığı yüksek olmadığı için (cAG ${formatTr(cag)} mEq/L) delta oranı tanısal değildir; asidoz normal anyon açıklı (hiperkloremik${correctedCl !== null ? `, Cl⁻ düzeltmeli ${formatTr(correctedCl)} mmol/L` : ''}) tiptedir.`
      });
    }
  }

  // Step 4: Story (BJA 2004) Simplified Stewart Breakdown
  let stewartRows: StewartRow[] | null = null;
  let stewartUnmeasured: number | null = null;
  if (knownElectrolytes && albGL !== null && lacMmol !== null) {
    const naClEffect = na! - cl! - 38;
    const albEffect = 0.25 * (42 - albGL);
    const lacEffect = 1 - lacMmol;
    stewartUnmeasured = sbe - (naClEffect + albEffect + lacEffect);

    stewartRows = [
      {
        label: 'Na–Cl (SID/Klor)',
        value: naClEffect,
        detail: freeWaterNaEffect !== null ? `Su etkisi ${formatSignedTr(freeWaterNaEffect)}` : undefined
      },
      { label: 'Albümin Etkisi', value: albEffect },
      { label: 'Laktat Etkisi', value: lacEffect },
      { label: 'Ölçülemeyen İyon', value: stewartUnmeasured }
    ];

    const stewartWarnings: string[] = [];
    if (stewartUnmeasured < -5) {
      stewartWarnings.push(
        'Belirgin ölçülemeyen anyon yükü (< −5 mEq/L): keton cisimleri, üremi, salisilat veya toksik alkol araştırılmalıdır.'
      );
    }
    if (albGL < 35 && albEffect > 2) {
      stewartWarnings.push(
        'Hipoalbüminemi (<35 g/L / 3,5 g/dL) alkalozlaştırıcı etki yaratarak altta yatan metabolik asidozu kısmen maskeliyor olabilir.'
      );
    }

    const dirOf = (v: number): 'acid' | 'alkali' | 'neutral' =>
      v < -1 ? 'acid' : v > 1 ? 'alkali' : 'neutral';

    steps.push({
      tone: stewartUnmeasured < -5 ? 'bad' : 'neutral',
      title: `Stewart SBE Dökümü (Story BJA): SBE ${formatSignedTr(sbe)} mEq/L${sbeGiven ? '' : ' (tahmini)'}`,
      body: `Na–Cl katkısı ${formatSignedTr(naClEffect)}, albümin ${formatSignedTr(albEffect)}, laktat ${formatSignedTr(lacEffect)}, ölçülemeyen iyonlar ${formatSignedTr(stewartUnmeasured)} mEq/L.${
        stewartWarnings.length ? ` ${stewartWarnings.join(' ')}` : ''
      }`,
      stewartBreakdown: {
        rows: [
          {
            label: 'Na–Cl (SID / Klor)',
            value: naClEffect,
            direction: dirOf(naClEffect),
            note: freeWaterNaEffect !== null ? `Serbest su etkisi: ${formatSignedTr(freeWaterNaEffect)} mEq/L` : undefined
          },
          {
            label: 'Albümin (Zayıf Asit)',
            value: albEffect,
            direction: dirOf(albEffect),
            note: `Albümin ${formatTr(albGL, 0)} g/L (Ref: 42 g/L)`
          },
          {
            label: 'Laktat Etkisi',
            value: lacEffect,
            direction: dirOf(lacEffect),
            note: `Laktat ${formatTr(lacMmol, 1)} mmol/L (Ref: 1,0)`
          },
          {
            label: 'Ölçülemeyen İyon',
            value: stewartUnmeasured,
            direction: dirOf(stewartUnmeasured),
            note: stewartUnmeasured < -5 ? 'Yüksek ölçülemeyen anyon!' : 'Ref: −2 ile +2 mEq/L'
          }
        ],
        warnings: stewartWarnings
      }
    });
  }

  // Step 4B: Urine Anion Gap (UAG = (İdrar Na⁺ + İdrar K⁺) − İdrar Cl⁻)
  let urineAnionGap: UrineAnionGapAnalysis | null = null;
  if (urna !== null && urk !== null && urcl !== null) {
    const uag = urna + urk - urcl;
    const isNagmaContext = mA && !highAg;
    const category: UrineAnionGapAnalysis['category'] =
      uag < 0 ? 'negative' : uag > 10 ? 'positive' : 'borderline';
    const uagTone: SeverityTone =
      isNagmaContext
        ? category === 'positive'
          ? 'warn'
          : category === 'negative'
            ? 'ok'
            : 'neutral'
        : 'neutral';

    const summary =
      category === 'negative'
        ? 'Negatif UAG (< 0 mEq/L) · Renal NH₄⁺ Atılımı Sağlam (GI Kayıp / neGUTive)'
        : category === 'positive'
          ? 'Pozitif UAG (> +10 mEq/L) · Renal Asidifikasyon Defekti (RTA / Erken KBH)'
          : 'Sınırda / Pozitife Yakın UAG (0 ile +10 mEq/L)';

    const detail = isNagmaContext
      ? category === 'negative'
        ? `İdrar Na⁺ (${formatTr(urna, 0)}) + İdrar K⁺ (${formatTr(urk, 0)}) − İdrar Cl⁻ (${formatTr(urcl, 0)}) = ${formatSignedTr(uag, 0)} mEq/L. Böbrek asidoza uygun biçimde yüksek NH₄⁺ atılımıyla yanıt veriyor → NAGMA nedeni ekstrarenaldir (ishal, GİS fistülü, %0,9 NaCl yükü).`
        : category === 'positive'
          ? `İdrar Na⁺ (${formatTr(urna, 0)}) + İdrar K⁺ (${formatTr(urk, 0)}) − İdrar Cl⁻ (${formatTr(urcl, 0)}) = ${formatSignedTr(uag, 0)} mEq/L. İdrar NH₄⁺ atılımı yetersiz → distal/proksimal RTA, Tip 4 RTA (hipoaldosteronizm) veya erken KBH araştırın.`
          : `İdrar Na⁺ (${formatTr(urna, 0)}) + İdrar K⁺ (${formatTr(urk, 0)}) − İdrar Cl⁻ (${formatTr(urcl, 0)}) = ${formatSignedTr(uag, 0)} mEq/L. Sınırda değer; renal asidifikasyon bozukluğunu dışlamak için idrar pH ve serum K⁺ ile birlikte yorumlayın (not: idrarda keton/hippurat gibi ölçülemeyen anyonlar UAG’yi yalancı pozitif yapabilir).`
      : `UAG = ${formatSignedTr(uag, 0)} mEq/L (İdrar Na⁺ ${formatTr(urna, 0)} + İdrar K⁺ ${formatTr(urk, 0)} − İdrar Cl⁻ ${formatTr(urcl, 0)}). Not: UAG tanısal olarak Normal Anyon Açıklı Metabolik Asidoz (NAGMA) ayırıcı tanısında kullanılır.`;

    urineAnionGap = {
      una: urna,
      uk: urk,
      ucl: urcl,
      uag,
      category,
      tone: uagTone,
      summary,
      detail
    };

    steps.push({
      tone: uagTone,
      title: `İdrar Anyon Açığı (UAG): ${formatSignedTr(uag, 0)} mEq/L — ${category === 'negative' ? 'Negatif (GI / Ekstrarenal)' : category === 'positive' ? 'Pozitif (Renal / RTA)' : 'Sınırda'}`,
      body: detail
    });
  }

  // Step 5: Osmolality & Osmolal Gap (require ALL 3 components: Na+, Glucose, BUN/Urea — no hidden assumed defaults!)
  let calcOsmolality: number | null = null;
  let osmolalGap: number | null = null;
  if (na !== null && glucoseMgDl !== null && bun !== null) {
    calcOsmolality = 2 * na + glucoseMgDl / 18 + bun / 2.8;
    if (measuredOsm !== null) {
      osmolalGap = measuredOsm - calcOsmolality;
      steps.push({
        tone: osmolalGap > 10 ? 'bad' : 'ok',
        title: `Osmolal Gap: ${formatSignedTr(osmolalGap)} mOsm/kg`,
        body: `Ölçülen serum osmolalitesi ${formatTr(measuredOsm, 0)} mOsm/kg, hesaplanan ${formatTr(calcOsmolality, 0)} mOsm/kg. ${
          osmolalGap > 10
            ? 'Osmolal gap > 10 mOsm/kg — metanol, etilen glikol, izopropanol veya mannitol varlığını araştırın.'
            : 'Fizyolojik sınırda (≤ 10 mOsm/kg).'
        }`
      });
    }
  } else if (measuredOsm !== null) {
    steps.push({
      tone: 'neutral',
      title: 'Osmolal Gap (Eksik Bileşen)',
      body: 'Ölçülen osmolalite girildi; kesin Osmolal Gap ve hesaplanan osmolalite için Na⁺, Glukoz ve Üre/BUN değerlerinin üçünün de girilmesi gerekir.'
    });
  }

  // Step 6: Oxygenation, Alveolar Gas Equation, A–a Gradient, Berlin ARDS & CaO2
  let pfRatio: number | null = null;
  let aaGradient: number | null = null;
  let expectedAa: number | null = null;
  let alveolarOxygen: AlveolarOxygenAnalysis | null = null;
  let ardsCategory: string | null = null;
  let cao2: number | null = null;

  if (!isVbg && pao2 !== null && fio2Normalized !== null && fio2Normalized > 0) {
    pfRatio = pao2 / fio2Normalized;
    const fio2Pct = fio2Normalized * 100;
    const pbCustom = rawPb !== null && rawPb >= 350 && rawPb <= 850;
    const pb = pbCustom ? rawPb! : 760;
    const rqCustom = rawRq !== null && rawRq >= 0.6 && rawRq <= 1.1;
    const rq = rqCustom ? rawRq! : 0.8;

    const pio2 = fio2Normalized * (pb - 47);
    const paO2Alveolar = pio2 - pco2 / rq;
    aaGradient = paO2Alveolar - pao2;
    if (age !== null) {
      expectedAa = age / 4 + 4;
    }

    const roomAirRefUpper = expectedAa ?? 15;
    const adjustedAaUpper =
      fio2Pct <= 21 ? roomAirRefUpper : roomAirRefUpper + (fio2Pct - 21) * 0.65;
    const isNegativeAa = aaGradient < 0;
    const isAaElevated = !isNegativeAa && aaGradient > adjustedAaUpper;
    const isHypercapnic = pco2 > 45;
    const isLowPio2 = pb < 680 || fio2Pct < 21;
    const isRoomAirMildHypoxemia = fio2Pct <= 21.5 && pao2 >= 60 && pao2 < 80;
    const isHypoxemic = (fio2Pct <= 21.5 && pao2 < 80) || pfRatio < 300;

    let diffTone: SeverityTone = 'ok';
    let diffCategory = 'Normal Alveolo-Arteriyel Gaz Değişimi';
    let diffDetail =
      'A–a oksijen farkı ve PaCO₂, girilen yaş ve FiO₂ düzeyine göre fizyolojik sınırlar içindedir.';

    if (isNegativeAa) {
      diffTone = 'warn';
      diffCategory = 'Negatif A–a Gradiyenti (Fizyolojik Olarak İmkânsız — FiO₂ / Numune Hatası!)';
      diffDetail =
        'Arteriyel PaO₂, hesaplanan alveoler PAO₂’den yüksek çıktı (A–a < 0 mmHg). Hasta ek oksijen alıyorsa FiO₂ eksik girilmiş (örn. 0,21 bırakılmış) olabilir; değilse enjektörde hava kabarcığı veya analizör kalibrasyon hatasını kontrol edin.';
    } else if (!isAaElevated && isHypercapnic) {
      diffTone = 'warn';
      diffCategory = 'Normal A–a Gradiyenti + Hiperkapni → Saf Alveoler Hipoventilasyon (Tip 2)';
      diffDetail =
        'Akciğer parankimi sağlamdır; hipoksemi yüksek PaCO₂’nin alveolde oksijenin yerini almasından (PAO₂ ↓) kaynaklanır. Nedenler: Opioid/sedatif depresyonu, rezidüel NMB, nöromusküler zayıflık veya santral dürtü baskılanması.';
    } else if (!isAaElevated && isLowPio2) {
      diffTone = 'warn';
      diffCategory = 'Normal A–a Gradiyenti + Normal/↓ PaCO₂ → Düşük İnspire O₂ Basıncı (PiO₂ ↓)';
      diffDetail =
        'Alveolokapiller gaz değişimi normaldir; hipoksemi düşük barometrik basınç (yüksek irtifa) veya düşük inspire oksijen basıncından kaynaklanır.';
    } else if (isAaElevated && isHypercapnic) {
      diffTone = 'bad';
      diffCategory = 'Artmış A–a Gradiyenti + Hiperkapni → Mikst Patoloji (Parankim + Pompa Yetmezliği)';
      diffDetail =
        'Hem alveoler hipoventilasyon (PaCO₂ ↑) hem de intrapulmoner V/Q uyumsuzluğu/şant (A–a ↑) bir aradadır (örn. KOAH alevlenme + pnömoni, ağır astım yorgunluğu veya postop atelektazi + opioid).';
    } else if (isAaElevated) {
      diffTone = pfRatio < 200 ? 'bad' : 'warn';
      diffCategory = 'Artmış A–a Gradiyenti → İntrapulmoner Gaz Değişimi Bozukluğu (Tip 1 / Tip 3)';
      diffDetail =
        'Sorun akciğer parankimi veya pulmoner dolaşımdadır: V/Q eşitsizliği (ek O₂’ye yanıtlı), sağdan-sola şant (ARDS/atelektazi — PEEP gerektirir) veya difüzyon bozukluğu.';
    } else if (isHypoxemic) {
      diffTone = 'warn';
      diffCategory = isRoomAirMildHypoxemia
        ? 'Oda Havasında Hafif Hipoksemi (PaO₂ 60–79 mmHg · Normal/Sınırda A–a)'
        : 'Sınırda A–a Değerleri / Hipoksemi — Klinik Bağlamla Değerlendirin';
      diffDetail = isRoomAirMildHypoxemia
        ? 'Oda havasında PaO₂ 60–79 mmHg arasındadır (P/F > 300 olsa dahi hafif hipoksemi); yaşa bağlı fizyolojik düşüş, hafif V/Q eşitsizliği veya erken hipoventilasyonu değerlendirin.'
        : 'PaO₂ veya P/F düşük ancak A–a farkı eşikte; FiO₂ doğruluğunu ve ölçüm zamanlamasını kontrol edin.';
    }

    const safePio2 = Math.max(1, pio2);
    const pao2AlvPct = Math.max(0, Math.min(100, (paO2Alveolar / safePio2) * 100));
    const pao2ArtPct = Math.max(0, Math.min(pao2AlvPct, (pao2 / safePio2) * 100));
    const aaBarPct = Math.max(0, pao2AlvPct - pao2ArtPct);

    alveolarOxygen = {
      pb,
      pbCustom,
      rq,
      rqCustom,
      fio2Pct,
      pio2,
      pao2Alveolar: paO2Alveolar,
      pao2Arterial: pao2,
      aaGradient,
      expectedAaRoomAir: expectedAa,
      adjustedAaUpper,
      isAaElevated,
      isNegativeAa,
      pfRatio,
      pao2AlvPct,
      pao2ArtPct,
      aaBarPct,
      diffTone,
      diffCategory,
      diffDetail
    };

    if (pfRatio <= 100) {
      ardsCategory = peep !== null && peep >= 5 ? 'Ağır ARDS düzeyi (P/F ≤ 100)' : 'Ağır hipoksemi (P/F ≤ 100)';
    } else if (pfRatio <= 200) {
      ardsCategory = peep !== null && peep >= 5 ? 'Orta ARDS düzeyi (P/F 101–200)' : 'Orta hipoksemi (P/F 101–200)';
    } else if (pfRatio <= 300) {
      ardsCategory = peep !== null && peep >= 5 ? 'Hafif ARDS düzeyi (P/F 201–300)' : 'Hafif oksijenasyon bozukluğu (P/F 201–300)';
    } else if (isRoomAirMildHypoxemia) {
      ardsCategory = 'Oda havasında hafif hipoksemi (PaO₂ 60–79 mmHg)';
    } else {
      ardsCategory = 'Normal oksijenasyon indeksi (P/F > 300)';
    }

    let oxTone: SeverityTone =
      pfRatio <= 100 ? 'bad' : pfRatio <= 300 || isRoomAirMildHypoxemia || isNegativeAa ? 'warn' : 'ok';
    const pfTone: SeverityTone =
      pfRatio <= 100 ? 'bad' : pfRatio <= 300 || isRoomAirMildHypoxemia ? 'warn' : 'ok';
    const aaTone: SeverityTone =
      isNegativeAa ? 'warn' : isAaElevated ? (pfRatio < 200 ? 'bad' : 'warn') : isHypercapnic ? 'warn' : 'ok';

    const pfDetailText = `${ardsCategory}${peep !== null ? ` · PEEP ${formatTr(peep, 0)} cmH₂O` : ''} (PaO₂ ${formatTr(pao2, 0)} mmHg / FiO₂ %${formatTr(fio2Pct, 0)}).`;

    let aaDetailText = `PiO₂ ${formatTr(pio2, 0)} → PAO₂ ${formatTr(paO2Alveolar, 0)} → PaO₂ ${formatTr(pao2, 0)} mmHg · A–a gradiyenti ${formatTr(aaGradient, 0)} mmHg`;
    if (isNegativeAa) {
      aaDetailText += ' — UYARI: Negatif A–a fizyolojik olarak imkânsızdır; FiO₂ girişini veya numune hava kabarcığını kontrol edin!';
    } else if (expectedAa !== null) {
      aaDetailText += ` (oda havası beklenen ≤ ${formatTr(expectedAa, 0)}${
        fio2Pct > 21 ? `, FiO₂ düzeltmeli sınır ≤ ${formatTr(adjustedAaUpper, 0)}` : ''
      } mmHg — ${
        isAaElevated
          ? isHypercapnic
            ? 'yüksek: mikst parankimal defekt + hipoventilasyon'
            : 'yüksek: V/Q uyumsuzluğu, şant veya difüzyon bozukluğu'
          : isHypercapnic
            ? 'normal sınırda: saf alveoler hipoventilasyon'
            : 'beklenen sınırda'
      }).`;
      if (isAaElevated && oxTone === 'ok') oxTone = 'warn';
    } else {
      aaDetailText += '.';
    }

    steps.push({
      tone: oxTone,
      title: 'Oksijenasyon, Alveoler Gaz Denklemi & A–a Gradyenti',
      body: `a) PaO₂/FiO₂ Oranı: ${formatTr(pfRatio, 0)} mmHg — ${pfDetailText} b) Alveoler Gaz Denklemi & A–a Gradyenti: ${aaDetailText}`,
      subItems: [
        {
          label: 'a) PaO₂/FiO₂ Oranı',
          metric: `${formatTr(pfRatio, 0)} mmHg`,
          text: pfDetailText,
          tone: pfTone
        },
        {
          label: 'b) Alveoler Gaz Denklemi & A–a Gradyenti',
          metric: `A–a ${formatTr(aaGradient, 0)} mmHg`,
          text: aaDetailText,
          tone: aaTone
        }
      ]
    });
  } else if (isVbg) {
    steps.push({
      tone: 'neutral',
      title: 'Oksijenasyon Notu (VBG)',
      body: 'Venöz kan gazından arteriyel PaO₂, P/F oranı ve A–a gradiyenti değerlendirilemez; hipoksemi şüphesinde pulse oksimetri ve arteriyel kan gazı kullanın.'
    });
  }

  if (!isVbg) {
    if (hb !== null && sao2 !== null && pao2 !== null) {
      cao2 = 1.34 * hb * (sao2 / 100) + 0.0031 * pao2;
      if (cao2 < 9) {
        steps.push({
          tone: 'bad',
          title: `Kritik Düşük Arteriyel Oksijen İçeriği (CaO₂): ${formatTr(cao2, 1)} mL O₂/dL`,
          body: `Normal hedef 16–20 mL O₂/dL’dir. Hb (${formatTr(hb, 1)} g/dL) ve/veya SaO₂ (%${formatTr(sao2, 0)}) düşüklüğü doku oksijen sunumunu (DO₂) kritik düzeyde kısıtlıyor.`
        });
      } else if (cao2 < 12) {
        steps.push({
          tone: 'warn',
          title: `Düşük Arteriyel Oksijen İçeriği (CaO₂): ${formatTr(cao2, 1)} mL O₂/dL`,
          body: `Normal hedef 16–20 mL O₂/dL’dir. Hb (${formatTr(hb, 1)} g/dL) ve/veya SaO₂ (%${formatTr(sao2, 0)}) düşüklüğü doku oksijen sunumunu (DO₂) ciddi biçimde kısıtlıyor.`
        });
      } else if (cao2 < 16) {
        steps.push({
          tone: 'warn',
          title: `Sınırda Düşük Arteriyel Oksijen İçeriği (CaO₂): ${formatTr(cao2, 1)} mL O₂/dL`,
          body: `Normal hedef 16–20 mL O₂/dL’dir (Hb ${formatTr(hb, 1)} g/dL, SaO₂ %${formatTr(sao2, 0)}, PaO₂ ${formatTr(pao2, 0)} mmHg). Hafif azalmış oksijen taşıma kapasitesi; anemi veya hemodinamik instabilitede DO₂ izlenmelidir.`
        });
      } else if (cao2 <= 20) {
        steps.push({
          tone: 'ok',
          title: `Arteriyel Oksijen İçeriği (CaO₂): ${formatTr(cao2, 1)} mL O₂/dL (Normal)`,
          body: `Normal hedef 16–20 mL O₂/dL aralığındadır (Hb ${formatTr(hb, 1)} g/dL, SaO₂ %${formatTr(sao2, 0)}, PaO₂ ${formatTr(pao2, 0)} mmHg). Arteriyel oksijen taşıma kapasitesi yeterlidir.`
        });
      } else {
        steps.push({
          tone: 'neutral',
          title: `Yüksek Arteriyel Oksijen İçeriği (CaO₂): ${formatTr(cao2, 1)} mL O₂/dL`,
          body: `Normal hedef 16–20 mL O₂/dL’nin üzerindedir (Hb ${formatTr(hb, 1)} g/dL, SaO₂ %${formatTr(sao2, 0)}, PaO₂ ${formatTr(pao2, 0)} mmHg). Polisitemi, hemokonsantrasyon veya hiperoksi açısından değerlendirin.`
        });
      }
    } else {
      steps.push({
        tone: 'neutral',
        title: 'Arteriyel Oksijen İçeriği (CaO₂): Eksik Parametre',
        body: 'Normal hedef 16–20 mL O₂/dL’dir. CaO₂ hesabı için ileri parametrelerden Hb (g/dL), SaO₂ (%0–100) ve PaO₂ (mmHg) değerlerinin girilmesi gerekir.'
      });
    }
  }

  // Step 7: Temperature Correction (Alpha-stat vs pH-stat)
  let tempCorrection: AbgAnalysisResult['tempCorrection'] = null;
  if (tempC !== null && Math.abs(tempC - 37) >= 0.5) {
    const dt = tempC - 37;
    const phStatPh = rawPh - 0.0147 * dt;
    const phStatPco2 = rawPco2 * Math.pow(10, 0.019 * dt);
    const phStatPao2 = pao2 !== null && !isVbg ? pao2 * Math.pow(10, 0.032 * dt) : null;
    tempCorrection = {
      tempC,
      phStatPh,
      phStatPco2,
      phStatPao2
    };
  }

  // Labels & Headline (only append acute/chronic when rA/rK is the primary single respiratory pattern evaluated by Boston rules)
  const isPrimarySingleResp = pattern === 'rA' || pattern === 'rK';
  const labelFor = (key: DisorderKey, role: 'primary' | 'extra'): string => {
    const respSuffix = role === 'primary' && isPrimarySingleResp ? ` (${chronic ? 'kronik' : 'akut'})` : '';
    const map: Record<DisorderKey, string> = {
      mA: highAg
        ? 'Yüksek AG’li metabolik asidoz'
        : knownElectrolytes
          ? 'Normal AG’li metabolik asidoz'
          : 'Metabolik asidoz',
      mK: 'Metabolik alkaloz',
      rA: `Respiratuar asidoz${respSuffix}`,
      rK: `Respiratuar alkaloz${respSuffix}`
    };
    return map[key];
  };

  const disorders: DisorderTag[] = rawDisorders.map((d) => ({
    key: d.key,
    role: d.role,
    label: labelFor(d.key, d.role)
  }));

  const headline = disorders.length
    ? disorders.map((d) => d.label).join(' + ')
    : ph < 7.35 || ph > 7.45
      ? 'Primer bozukluk netleştirilemedi'
      : 'Asit-baz dengesi normal';

  const verdictTone: SeverityTone =
    ph < 7.2 || ph > 7.6 || (pfRatio !== null && pfRatio <= 100)
      ? 'bad'
      : disorders.length > 0 || ph < 7.35 || ph > 7.45 || (alveolarOxygen?.isNegativeAa ?? false)
        ? 'warn'
        : 'ok';

  // Alveolar Ventilation Guidance (respect chronic hypercapnia — avoid rapidly normalizing COPD pCO2 to 40!)
  const defaultTargetPco2 =
    chronic && pco2 > 48
      ? Math.max(45, Math.round(pco2 - 5))
      : pco2 > 45
        ? 40
        : pco2 < 35
          ? 38
          : 40;
  const ratio = pco2 / defaultTargetPco2;
  const percentChange = (ratio - 1) * 100;
  const direction: 'increase' | 'decrease' | 'maintain' =
    Math.abs(percentChange) < 5 ? 'maintain' : percentChange > 0 ? 'increase' : 'decrease';
  const advice =
    direction === 'maintain'
      ? `Mevcut pCO₂ (${formatTr(pco2, 0)} mmHg) hedef aralığa yakın; mevcut dakika ventilasyonu korunabilir.`
      : direction === 'increase'
        ? `Hedef pCO₂ ${defaultTargetPco2} mmHg için dakika ventilasyonunun (f × VT) yaklaşık %${formatTr(Math.abs(percentChange), 0)} artırılması gerekir${
            chronic ? ' (kronik hiperkapnide PaCO₂’yi hızla 40’a çekmeyin — post-hiperkapnik alkaloz ve oto-PEEP riski!)' : ' (oto-PEEP ve hava hapsine dikkat)'
          }.`
        : `Hedef pCO₂ ${defaultTargetPco2} mmHg için dakika ventilasyonunun yaklaşık %${formatTr(Math.abs(percentChange), 0)} azaltılması önerilir.`;

  // Differential & Bedside Clinical Notes
  const causesByDisorder: Record<DisorderKey, string> = {
    mA: highAg
      ? 'MUDPILES / GOLDMARK: Laktik asidoz (sepsis, şok, hipoksi), ketoasidoz (DKA, açlık, alkol), üremi, toksinler (metanol, etilen glikol, salisilat, propilen glikol), rabdomiyoliz.'
      : 'HARDUPS / GİS & Renal kayıplar: İshal, GİS fistülü, renal tübüler asidoz (RTA), yüksek hacimli %0,9 NaCl infüzyonu (dilüsyonel/hiperkloremik), asetazolamid.',
    mK: `Kusma / NG drenaj, loop-tiyazid diüretikleri, hiperkapni sonrası alkaloz, hipovolemi${
      urcl !== null
        ? urcl < 20
          ? ` (İdrar Cl⁻ ${formatTr(urcl, 0)} mEq/L: klora yanıtlı — izotonik NaCl ve KCl replasmanı)`
          : ` (İdrar Cl⁻ ${formatTr(urcl, 0)} mEq/L: klora dirençli — mineralokortikoid fazlalığı, ağır hipokalemi veya aktif diüretik)`
        : ' (İdrar Cl⁻ <20 klora yanıtlı, >20 klora dirençli)'
    }.`,
    rA: 'Merkezi solunum depresyonu (opioid, propofol, volatil anestezikler, sedatifler), KOAH, nöromüsküler rezidüel blokaj, bronkospazm / üst havayolu obstrüksiyonu, obezite hipoventilasyonu.',
    rK: 'Ağrı, anksiyete, iatrojenik hiperventilasyon, pulmoner emboli, sepsis, erken dönem hipoksemi, karaciğer yetmezliği, salisilat toksisitesi, gebelik.'
  };

  const clinicalNotes: string[] = disorders.map((d) => `${d.label}: ${causesByDisorder[d.key]}`);

  if (lacMmol !== null && lacMmol > 2) {
    clinicalNotes.push(
      `Laktat ${formatTr(lacMmol, 1)} mmol/L: doku perfüzyonunu, volüm durumunu ve sepsisi değerlendirin; resüsitasyon sonrası seri laktat klirensi (%10–20↓ / 2 saat) takip edilmelidir.`
    );
  }
  if (k !== null) {
    if (k >= 5.5) {
      clinicalNotes.push(
        `Hiperkalemi uyarısı (K⁺ ${formatTr(k, 1)} mmol/L): 12 derivasyonlu EKG çekin; mineral asidozda pH her 0,10 düşüşte K⁺ ~0,4–0,6 mEq/L hücre dışına kayabilir. Acil membran stabilizasyonu (Ca-glukonat) ve insülin-dekstroz hazırlığı değerlendirin.`
      );
    } else if (k < 3.5) {
      clinicalNotes.push(
        `Hipokalemi uyarısı (K⁺ ${formatTr(k, 1)} mmol/L): Alkaloz K⁺'yı hücre içine iter. DKA veya asidoz tedavisinde insülin/bikarbonat öncesi K⁺ < 3,3 mmol/L ise önce potasyum replasmanı gerekir.`
      );
    }
  }
  if (correctedNa !== null && na !== null) {
    clinicalNotes.push(
      `Hiperglisemi düzeltmeli Na⁺ (Glukoz ${formatTr(glucoseMgDl!, 0)} mg/dL): Ölçülen Na⁺ ${formatTr(na, 0)} → düzeltilmiş Na⁺ ${formatTr(correctedNa, 1)} mmol/L (Katz/Hillier). Gerçek tonisite ve sıvı seçimi düzeltilmiş Na⁺'ya göre planlanmalıdır.`
    );
  }
  if (disorders.some((d) => d.key === 'mA') && ph < 7.15) {
    clinicalNotes.push(
      'Ciddi metabolik asidemi (pH < 7,15): NaHCO₃ tedavisi etiyolojiye bağlıdır; DKA’da pH < 6,90 olmadıkça ve laktik asidozda hemodinamik refrakter şok/hiperkalemi dışında rutin önerilmez. Verilecekse etkin ventilasyon mutlaka sağlanmalıdır (CO₂ retansiyonu paradoksal intraselüler asidoz yapar).'
    );
  }
  if (knownElectrolytes && !highAg && mA) {
    clinicalNotes.push(
      'Hiperkloremik NAGMA’da güçlü iyon farkı (SID) sıfır olan %0,9 NaCl yerine dengeli kristaloid (İsolyte-S, Plasma-Lyte veya Ringer Laktat) tercih edilmesi önerilir.'
    );
    if (urineAnionGap) {
      clinicalNotes.push(`NAGMA · ${urineAnionGap.summary} (UAG ${formatSignedTr(urineAnionGap.uag, 0)} mEq/L).`);
    }
  }
  if (disorders.some((d) => d.key === 'rA') && ph < 7.3) {
    clinicalNotes.push(
      'Akut respiratuar asidoz (pH < 7,30): Havayolu açıklığı, rezidüel nöromüsküler blokaj (TOF < 0,9), opioid antagonizması (nalokson) veya mekanik ventilasyon / NIV desteği acilen değerlendirilmelidir.'
    );
  }
  if (!clinicalNotes.length) {
    clinicalNotes.push('Klinik açıdan belirgin asit-baz veya oksijenasyon sapması saptanmadı.');
  }

  const subLine = `${isVbg ? 'VBG → Tahmini AKG: ' : ''}pH ${formatTr(ph, 2)}, pCO₂ ${formatTr(pco2, 0)} mmHg, HCO₃⁻(act) ${formatTr(hco3)} mmol/L, SBE ${formatSignedTr(sbe)} mEq/L${
    pfRatio !== null ? `, P/F ${formatTr(pfRatio, 0)}` : ''
  }`;

  const copyReport = [
    `[YATAK BAŞI AKG ANALİZİ] ${headline}`,
    subLine,
    cag !== null ? `AG: ${formatTr(ag!)} mEq/L | Albümin Düzeltmeli AG: ${formatTr(cag)} mEq/L` : '',
    deltaRatio !== null
      ? `Delta Oranı: ${formatTr(deltaRatio, 2)} | Delta Gap: ${formatSignedTr(deltaGap!, 1)} mEq/L (Düz. HCO₃⁻: ${formatTr(predictedHco3!, 1)} mmol/L)`
      : '',
    urineAnionGap !== null
      ? `İdrar Anyon Açığı (UAG): ${formatSignedTr(urineAnionGap.uag, 0)} mEq/L (${urineAnionGap.summary})`
      : '',
    osmolalGap !== null
      ? `Osmolal Gap: ${formatSignedTr(osmolalGap, 0)} mOsm/kg (Ölçülen ${formatTr(measuredOsm!, 0)} − Hesaplanan ${formatTr(calcOsmolality!, 0)} mOsm/kg)`
      : '',
    alveolarOxygen
      ? `Alveoler Gaz: PiO₂ ${formatTr(alveolarOxygen.pio2, 0)} → PAO₂ ${formatTr(alveolarOxygen.pao2Alveolar, 0)} → PaO₂ ${formatTr(alveolarOxygen.pao2Arterial, 0)} mmHg | A–a ${formatTr(alveolarOxygen.aaGradient, 0)} mmHg (${alveolarOxygen.diffCategory})`
      : '',
    cao2 !== null ? `CaO₂: ${formatTr(cao2, 1)} mL O₂/dL (Hb ${formatTr(hb!, 1)} g/dL, SaO₂ %${formatTr(sao2!, 0)})` : '',
    '',
    'Değerlendirme Basamakları:',
    ...steps.map((s, idx) => `${idx + 1}. ${s.title}: ${s.body}`),
    '',
    'Klinik Notlar:',
    ...clinicalNotes.map((n) => `• ${n}`)
  ]
    .filter(Boolean)
    .join('\n');

  const stepsCopyReport = [
    `[ADIM ADIM AKG DEĞERLENDİRMESİ] ${headline}`,
    subLine,
    '',
    ...steps.map((s, idx) => `${idx + 1}. ${s.title}\n   ${s.body}`)
  ].join('\n');

  const snapshot: AbgComparisonSnapshot = {
    capturedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    sampleType: input.sampleType,
    ph,
    pco2,
    hco3,
    sbe,
    lactate: lacMmol,
    pfRatio,
    hb,
    cag
  };

  return {
    valid: true,
    sampleType: input.sampleType,
    ph,
    pco2,
    rawPh,
    rawPco2,
    hco3,
    hco3Given,
    hhCalculatedHco3,
    hhMismatch,
    sbe,
    sbeGiven,
    acidBaseStateLabel,
    verdictTone,
    headline,
    disorders,
    extraFlags,
    ag,
    agWithK,
    cag,
    highAg,
    deltaRatio,
    deltaGap,
    predictedHco3,
    anionGapAnalysis,
    correctedNa,
    correctedCl,
    freeWaterNaEffect,
    calcOsmolality,
    measuredOsm,
    osmolalGap,
    pfRatio,
    fio2Normalized,
    aaGradient,
    expectedAa,
    alveolarOxygen,
    ardsCategory,
    cao2,
    lactateMmol: lacMmol,
    albuminGL: albGL,
    stewartRows,
    stewartUnmeasured,
    urineAnionGap,
    tempCorrection,
    ventilationGuidance: {
      currentPco2: pco2,
      defaultTargetPco2,
      ratio,
      percentChange,
      direction,
      advice
    },
    steps,
    clinicalNotes,
    copyReport,
    stepsCopyReport,
    snapshot
  };
}
