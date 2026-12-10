import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  HeartPulse,
  HelpCircle,
  Home,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  Wind,
  XCircle,
} from 'lucide-react';
import { MedicalText } from '../basics/respiratory/MedicalText';
import { PortalLink } from '../common/PortalLink';
import {
  MobileStickyStepBar,
  scrollToCardTop,
  useHorizontalSwipe,
} from '../infographics/MobileStepNavigator';
import {
  VentilationMobileStickyTabBar,
  VentilationSectionFooterNav,
  scrollToVentilationTabTop,
} from './VentilationSectionNav';
import {
  ANESTHESIA_GAS_SAFETY_ITEMS,
  BARCROFT_HYPOXIA_TYPES,
  COPD_HYPERCAPNIA_MECHANISMS,
  DELIVERY_DEVICES,
  HYPOXEMIA_MECHANISMS,
  OXYGEN_BEDSIDE_CHECKLIST,
  OXYGEN_CLINICAL_CASES,
  OXYGEN_DELIVERY_FORMULAS,
  OXYGEN_REFERENCES,
  OXYGEN_SAFETY_CHECKLIST,
  OXYGEN_TARGET_PROFILES,
  SPECIAL_SITUATIONS,
  VENTURI_ADAPTER_SPECS,
} from './oxygenTherapyData';
import {
  BenumofApneaChart,
  OdcSimulatorWidget,
  OxygenCascadeWidget,
  OxygenDeviceWizard,
} from './OxygenVisualWidgets';

interface OxygenTherapyModuleProps {
  isDark: boolean;
}

type OxygenMainTab = 'targets' | 'devices' | 'perioperative' | 'safety' | 'ltot' | 'cases';
type DeviceFilterId = 'all' | 'Düşük Akım (Değişken)' | 'Yüksek Akım (Sabit)' | 'Resüsitasyon / Devre';
type Fio2DeviceId = 'nasal_cannula' | 'simple_mask' | 'nrbm' | 'venturi' | 'hfnc_direct';

const TURKEY_PORTABLE_CYLINDERS = [
  { volumeL: 2, label: '2 L', desc: 'Kompakt acil / ev (150–200 bar)', maxBar: 150 },
  { volumeL: 3, label: '3 L', desc: 'Hafif transport (150–200 bar)', maxBar: 150 },
  { volumeL: 5, label: '5 L', desc: 'Standart sedye (150–200 bar)', maxBar: 150 },
  { volumeL: 10, label: '10 L', desc: 'Büyük transport / ambulans', maxBar: 200 },
] as const;

const parseTr = (v: string): number => {
  const s = String(v ?? '').trim().replace(',', '.');
  if (!s) return Number.NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : Number.NaN;
};

export const OxygenTherapyModule: React.FC<OxygenTherapyModuleProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<OxygenMainTab>('targets');
  const [selectedProfileId, setSelectedProfileId] = useState<string>(OXYGEN_TARGET_PROFILES[0].id);
  const [deviceFilter, setDeviceFilter] = useState<DeviceFilterId>('all');
  const [showRefs, setShowRefs] = useState<boolean>(false);

  // Interactive Bedside Checklist State
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  // Interactive 6 Clinical Cases State
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [caseAnswers, setCaseAnswers] = useState<Record<string, string>>({});
  const caseCardRef = useRef<HTMLDivElement | null>(null);

  // Boyle's Law Portable Cylinder Duration Calculator (Turkey metric bar standard)
  const [cylinderWaterVol, setCylinderWaterVol] = useState<string>('5');
  const [cylinderPressureBar, setCylinderPressureBar] = useState<string>('150');
  const [cylinderReserveBar, setCylinderReserveBar] = useState<number>(20);
  const [cylinderFlowLpm, setCylinderFlowLpm] = useState<string>('6');
  const [extraVentFlowLpm, setExtraVentFlowLpm] = useState<string>('0');

  const cylinderCalc = useMemo(() => {
    const vol = Math.max(0, parseTr(cylinderWaterVol) || 0);
    const bar = Math.max(0, parseTr(cylinderPressureBar) || 0);
    const patientFlow = Math.max(0, parseTr(cylinderFlowLpm) || 0);
    const extraFlow = Math.max(0, parseTr(extraVentFlowLpm) || 0);
    const totalFlow = patientFlow + extraFlow;
    const effectiveBar = Math.max(0, bar - cylinderReserveBar);
    const totalLiters = Math.round(bar * vol);
    const usableLiters = Math.round(effectiveBar * vol);
    const minutes = totalFlow > 0 ? Math.floor(usableLiters / totalFlow) : 0;
    const hours = Math.floor(minutes / 60);
    const remMinutes = minutes % 60;
    const isEmptyOrReserveOnly = bar <= cylinderReserveBar;
    const isLowPressure = bar <= Math.max(20, cylinderReserveBar);
    const isShortDuration = totalFlow > 0 && minutes < 15;
    return {
      vol,
      bar,
      flow: totalFlow,
      patientFlow,
      extraFlow,
      effectiveBar,
      totalLiters,
      usableLiters,
      minutes,
      hours,
      remMinutes,
      isEmptyOrReserveOnly,
      isLowPressure,
      isShortDuration,
    };
  }, [cylinderWaterVol, cylinderPressureBar, cylinderReserveBar, cylinderFlowLpm, extraVentFlowLpm]);

  // Interactive CaO2 / DO2 / DO2I / VO2 / O2ER Calculator State
  const [do2HbInput, setDo2HbInput] = useState<string>('15');
  const [do2Sao2Input, setDo2Sao2Input] = useState<string>('98');
  const [do2Pao2Input, setDo2Pao2Input] = useState<string>('95');
  const [do2CoInput, setDo2CoInput] = useState<string>('5,0');
  const [do2Svo2Input, setDo2Svo2Input] = useState<string>('73');
  const [do2WeightInput, setDo2WeightInput] = useState<string>('70');
  const [do2BsaInput, setDo2BsaInput] = useState<string>('1,80');

  const do2Calc = useMemo(() => {
    const hb = Math.min(25, Math.max(1, parseTr(do2HbInput) || 0));
    const sao2Pct = Math.min(100, Math.max(40, parseTr(do2Sao2Input) || 0));
    const pao2 = Math.min(700, Math.max(20, parseTr(do2Pao2Input) || 0));
    const co = Math.min(15, Math.max(1, parseTr(do2CoInput) || 0));
    const svo2Pct = Math.min(sao2Pct, Math.max(20, parseTr(do2Svo2Input) || 0));
    const weightKg = Math.min(220, Math.max(10, parseTr(do2WeightInput) || 70));
    const bsa = Math.min(3.2, Math.max(0.4, parseTr(do2BsaInput) || 1.8));
    // Approximate PvO2 from SvO2 using Hill equation (n = 2.7, P50 = 26.6)
    const svFrac = Math.min(0.97, Math.max(0.15, svo2Pct / 100));
    const pvo2Approx = 26.6 * Math.pow(svFrac / (1 - svFrac), 1 / 2.7);

    const boundO2 = 1.34 * hb * (sao2Pct / 100);
    const dissolvedO2 = 0.0031 * pao2;
    const cao2 = boundO2 + dissolvedO2;
    const cvo2 = 1.34 * hb * (svo2Pct / 100) + 0.0031 * pvo2Approx;
    const do2 = co * cao2 * 10;
    const do2PerKg = do2 / weightKg;
    const do2i = do2 / bsa;
    const vo2 = Math.max(0, co * (cao2 - cvo2) * 10);
    const o2er = do2 > 0 ? (vo2 / do2) * 100 : 0;
    const dissolvedShare = cao2 > 0 ? (dissolvedO2 / cao2) * 100 : 0;

    return {
      hb,
      sao2Pct,
      pao2,
      co,
      svo2Pct,
      weightKg,
      bsa,
      boundO2,
      dissolvedO2,
      dissolvedShare,
      cao2,
      do2,
      do2PerKg,
      do2i,
      vo2,
      o2er,
      isCriticalDo2: do2PerKg < 5 || do2 < 350,
      isLowDo2: (do2PerKg >= 5 && do2PerKg < 8.5) || (do2 >= 350 && do2 < 600),
      isHighExtraction: o2er > 40,
    };
  }, [do2HbInput, do2Sao2Input, do2Pao2Input, do2CoInput, do2Svo2Input, do2WeightInput, do2BsaInput]);

  // Estimated FiO2, PaO2/FiO2 (P/F) & SpO2/FiO2 (S/F — Global ARDS 2024) Calculator State
  const [fio2Device, setFio2Device] = useState<Fio2DeviceId>('nasal_cannula');
  const [fio2FlowInput, setFio2FlowInput] = useState<string>('4');
  const [fio2DirectInput, setFio2DirectInput] = useState<string>('40');
  const [venturiPresetFio2, setVenturiPresetFio2] = useState<number>(28);
  const [pao2Input, setPao2Input] = useState<string>('');
  const [spo2Input, setSpo2Input] = useState<string>('');

  const fio2Calc = useMemo(() => {
    const flow = Math.max(0, parseTr(fio2FlowInput) || 0);
    const directPct = Math.min(100, Math.max(21, parseTr(fio2DirectInput) || 21));
    const pao2 = parseTr(pao2Input);
    const spo2 = parseTr(spo2Input);

    let estFio2Pct = 21;
    let rangeNote = '';
    let warning: string | null = null;
    let isFixedFio2 = false;
    let venturiSpec: (typeof VENTURI_ADAPTER_SPECS)[number] | null = null;

    if (fio2Device === 'nasal_cannula') {
      if (flow <= 0) {
        estFio2Pct = 21;
        rangeNote = 'Oda havası (%21) — Oksijen akımı kapalı.';
      } else {
        const clampedFlow = Math.min(flow, 6);
        estFio2Pct = Math.max(21, Math.round(20 + clampedFlow * 4));
        rangeNote = 'Yaklaşık formül: %20 + (4 × Akım L/dk) · Taşipnede gerçek FiO₂ düşer.';
        if (flow > 6) {
          warning =
            'Nazal kanülde > 6 L/dk akım FiO₂’yi anlamlı artırmaz; mukozal kuruluk, epistaksis ve frontal sinüs ağrısı yapar. 6 L/dk baz alınmıştır.';
        }
      }
    } else if (fio2Device === 'simple_mask') {
      if (flow <= 0) {
        estFio2Pct = 21;
        rangeNote = 'Oksijen akımı kapalı (%21); maske hasta yüzündeyse ölü boşluk ve CO₂ geri solunumu oluşur!';
        warning =
          'KRİTİK GÜVENLİK UYARISI: Oksijen akımı 0 L/dk iken basit yüz maskesi hasta yüzünde bırakılamaz! Minimum 5 L/dk açın veya maskeyi çıkarın.';
      } else if (flow < 5) {
        estFio2Pct = Math.max(24, Math.round(21 + flow * 3));
        rangeNote = '5–10 L/dk aralığında ~%35–%55 (5 L/dk altı güvensizdir).';
        warning =
          'GÜVENLİK UYARISI: Basit yüz maskesinde < 5 L/dk akımda ekspiratuvar CO₂ maskeden yıkanamaz ve CO₂ geri solunumu (rebreathing) oluşur! Minimum 5 L/dk açın.';
      } else {
        const clamped = Math.min(flow, 10);
        estFio2Pct = Math.round(35 + (clamped - 5) * 4);
        rangeNote = '5–10 L/dk aralığında ~%35–%55 (değişken performanslı).';
        if (flow > 10) {
          warning = 'Basit maskede > 10 L/dk akım ek FiO₂ artışı sağlamaz; daha yüksek FiO₂ için NRBM veya HFNC seçin.';
        }
      }
    } else if (fio2Device === 'nrbm') {
      if (flow <= 0) {
        estFio2Pct = 21;
        rangeNote = 'Oksijen akımı kapalı (%21); rezervuar torbası sönük maske asla hastaya takılmaz!';
        warning =
          'KRİTİK GÜVENLİK UYARISI: NRBM akımı 0 L/dk! Maskeyi hastadan çıkarın veya torbayı tam şişirecek şekilde 10–15 L/dk açın.';
      } else if (flow < 10) {
        estFio2Pct = Math.max(28, Math.round(21 + flow * 4));
        rangeNote = '10–15 L/dk aralığında ~%60–%85 (10 L/dk altı güvensizdir).';
        warning =
          'GÜVENLİK UYARISI: Rezervuarlı geri solumasız maskede < 10 L/dk akımda torba çöker ve CO₂ birikimi riski doğar! Torba tam şiş kalacak şekilde 10–15 L/dk açın.';
      } else {
        const clamped = Math.min(flow, 15);
        estFio2Pct = Math.round(60 + (clamped - 10) * 5);
        rangeNote = '10–15 L/dk aralığında ~%60–%85 (maske sızdırmazlığı ve valf bütünlüğüne göre ~%90’a çıkabilir).';
      }
    } else if (fio2Device === 'venturi') {
      estFio2Pct = venturiPresetFio2;
      isFixedFio2 = true;
      venturiSpec = VENTURI_ADAPTER_SPECS.find((s) => s.fio2 === venturiPresetFio2) || null;
      rangeNote = 'Sabit performanslı (HAFOE): Minimum O₂ akımı sağlandığında kesin FiO₂ verir (SS > 30/dk ise akımı %50 artırın).';
    } else {
      estFio2Pct = Math.round(directPct);
      isFixedFio2 = true;
      rangeNote = 'HFNC (≥ 30–60 L/dk) veya mekanik ventilatörde blender üzerinden ayarlanan kesin FiO₂.';
    }

    const fio2Decimal = estFio2Pct / 100;
    const hasPao2 = Number.isFinite(pao2) && pao2 > 0;
    const maxPlausiblePao2 = Math.round(713 * fio2Decimal - 15);
    const isImpossiblePao2 = hasPao2 && pao2 > maxPlausiblePao2;
    const pfRatio = hasPao2 && !isImpossiblePao2 ? Math.round(pao2 / fio2Decimal) : null;

    let pfCategory: { label: string; tone: 'emerald' | 'sky' | 'amber' | 'rose'; detail: string } | null = null;
    if (isImpossiblePao2) {
      pfCategory = {
        label: 'Fizyolojik Olarak İmkânsız PaO₂ / FiO₂ Uyumsuzluğu!',
        tone: 'rose',
        detail: `Normobarik ortamda %${estFio2Pct} FiO₂ ile PaO₂ en fazla ~${maxPlausiblePao2} mmHg olabilir. Girilen AKG PaO₂ (${pao2} mmHg) veya seçili cihaz FiO₂ değerini kontrol edin.`,
      };
    } else if (pfRatio !== null) {
      if (pfRatio > 400) {
        pfCategory = { label: 'Normal Oksijenasyon (> 400)', tone: 'emerald', detail: 'Belirgin hipoksemik gaz değişim bozukluğu saptanmadı.' };
      } else if (pfRatio > 300) {
        pfCategory = { label: 'Hafif Gaz Değişim Bozukluğu (301–400)', tone: 'sky', detail: 'Sınırda azalmış P/F; klinik trend ve altta yatan neden izlenmelidir.' };
      } else if (pfRatio > 200) {
        pfCategory = { label: 'Hafif Hipoksemi · Hafif ARDS Aralığı (201–300)', tone: 'amber', detail: 'Berlin ARDS için PEEP/CPAP ≥ 5 cmH₂O (Global ARDS 2024: HFNC ≥ 30 L/dk) gerekir.' };
      } else if (pfRatio > 100) {
        pfCategory = { label: 'Orta Hipoksemi · Orta ARDS Aralığı (101–200)', tone: 'rose', detail: 'Ciddi oksijenasyon bozukluğu; HFNC/NIV veya akciğer koruyucu IMV açısından yakın izlem gerekir.' };
      } else {
        pfCategory = { label: 'Ağır Hipoksemi · Ağır ARDS Aralığı (≤ 100)', tone: 'rose', detail: 'Kritik refrakter hipoksemi; akciğer koruyucu MV, PEEP titrasyonu, pron (< 150) ve ECMO (< 80) kriterleri değerlendirilir.' };
      }
    }

    // Global ARDS 2024 S/F (SpO2 / FiO2) calculation — valid only when SpO2 <= 97%
    const hasSpo2 = Number.isFinite(spo2) && spo2 >= 40 && spo2 <= 100;
    const sfValid = hasSpo2 && spo2 <= 97;
    const sfRatio = sfValid ? Math.round(spo2 / fio2Decimal) : null;
    let sfCategory: { label: string; tone: 'emerald' | 'amber' | 'rose' } | null = null;
    if (sfRatio !== null) {
      if (sfRatio > 315) sfCategory = { label: 'ARDS Eşiği Üstü (> 315)', tone: 'emerald' };
      else if (sfRatio > 235) sfCategory = { label: 'Hafif ARDS Bandı (236–315)', tone: 'amber' };
      else if (sfRatio > 148) sfCategory = { label: 'Orta ARDS Bandı (149–235)', tone: 'rose' };
      else sfCategory = { label: 'Ağır ARDS Bandı (≤ 148)', tone: 'rose' };
    }

    return {
      estFio2Pct,
      fio2Decimal,
      rangeNote,
      warning,
      isFixedFio2,
      venturiSpec,
      isImpossiblePao2,
      pfRatio,
      pfCategory,
      hasSpo2,
      spo2,
      sfValid,
      sfRatio,
      sfCategory,
    };
  }, [fio2Device, fio2FlowInput, fio2DirectInput, venturiPresetFio2, pao2Input, spo2Input]);

  const selectedProfile =
    OXYGEN_TARGET_PROFILES.find((p) => p.id === selectedProfileId) || OXYGEN_TARGET_PROFILES[0];

  const filteredDevices = useMemo(() => {
    if (deviceFilter === 'all') return DELIVERY_DEVICES;
    return DELIVERY_DEVICES.filter((d) => d.category === deviceFilter);
  }, [deviceFilter]);

  const surfaceCard = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';

  const subtlePanel = isDark
    ? 'bg-slate-950/70 border-slate-800'
    : 'bg-slate-50 border-slate-200';

  const sectionContentTopRef = useRef<HTMLDivElement | null>(null);

  const selectMainTab = (nextId: string) => {
    setActiveTab(nextId as OxygenMainTab);
    requestAnimationFrame(() => {
      scrollToVentilationTabTop(sectionContentTopRef.current);
    });
  };

  const selectCase = (idx: number, shouldScroll = true) => {
    const clamped = Math.max(0, Math.min(OXYGEN_CLINICAL_CASES.length - 1, idx));
    setActiveCaseIdx(clamped);
    if (shouldScroll) {
      requestAnimationFrame(() => {
        scrollToCardTop(caseCardRef.current);
      });
    }
  };

  const caseSwipeHandlers = useHorizontalSwipe(
    () => selectCase(activeCaseIdx + 1, true),
    () => selectCase(activeCaseIdx - 1, true)
  );

  const mobileCaseSteps = useMemo(
    () =>
      OXYGEN_CLINICAL_CASES.map((c) => ({
        id: c.id,
        shortTitle: c.title,
      })),
    []
  );

  const TABS: {
    id: OxygenMainTab;
    shortLabel: string;
    fullLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'targets', shortLabel: '1 · Hedef & Fizyoloji', fullLabel: '1. Hedefler, Kaskad & ODC', icon: HeartPulse },
    { id: 'devices', shortLabel: '2 · Cihaz & Ventüri', fullLabel: '2. Cihaz Sihirbazı, FiO₂ & Ventüri', icon: Wind },
    { id: 'perioperative', shortLabel: '3 · Periop & Gaz', fullLabel: '3. Perioperatif, Apne & Gaz Sistemi', icon: Flame },
    { id: 'safety', shortLabel: '4 · Güvenlik & Tüp', fullLabel: '4. Güvenlik, Checklist & Boyle Tüp', icon: ShieldAlert },
    { id: 'ltot', shortLabel: '5 · USOT (Ev O₂)', fullLabel: '5. Uzun Süreli O₂ (USOT)', icon: Home },
    { id: 'cases', shortLabel: '6 · 6 Klinik Vaka', fullLabel: '6. Klinik Vaka Stüdyosu (6 Vaka)', icon: Stethoscope },
  ];

  // SVG Palette for Variable vs Fixed Performance schematic
  const svgPalette = {
    panel: isDark ? '#020617' : '#ffffff',
    border: isDark ? '#334155' : '#cbd5e1',
    text: isDark ? '#f1f5f9' : '#0f172a',
    muted: isDark ? '#94a3b8' : '#475569',
    sky: isDark ? '#38bdf8' : '#0284c7',
    skySoft: isDark ? 'rgba(56,189,248,0.16)' : '#e0f2fe',
    teal: isDark ? '#2dd4bf' : '#0d9488',
    tealSoft: isDark ? 'rgba(45,212,191,0.15)' : '#ccfbf1',
    amber: isDark ? '#fbbf24' : '#d97706',
    amberSoft: isDark ? 'rgba(251,191,36,0.15)' : '#fef3c7',
    rose: isDark ? '#fb7185' : '#e11d48',
    roseSoft: isDark ? 'rgba(251,113,133,0.15)' : '#ffe4e6',
  };

  const activeCase = OXYGEN_CLINICAL_CASES[activeCaseIdx];
  const selectedAnswer = caseAnswers[activeCase.id];
  const answeredCorrectCount = OXYGEN_CLINICAL_CASES.filter(
    (c) => caseAnswers[c.id] === c.correctOptionId
  ).length;

  return (
    <div className="space-y-6">
      {/* Module Header & 6-Tab Navigation */}
      <section className={`rounded-xl border p-5 sm:p-6 ${surfaceCard}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-sky-600 dark:text-sky-400">
                Solunumsal Destek · Modül 01
              </span>
              <span aria-hidden="true">·</span>
              <span>BTS 2017</span>
              <span aria-hidden="true">·</span>
              <span>ERS 2022</span>
              <span aria-hidden="true">·</span>
              <span>Miller&apos;s · Nunn&apos;s · West&apos;s · Dorsch · PREOXI 2024</span>
            </div>
            <h1
              className={`text-xl sm:text-2xl font-extrabold tracking-tight text-balance ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Klinik ve Perioperatif Oksijen Tedavisi
            </h1>
            <p className={`text-sm max-w-4xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <MedicalText text="SpO_{2}" /> titrasyonu, Oksijen Kaskadı, canlı ODC (<MedicalText text="P_{50}" />) ve
              Benumof apne simülatörleri, <MedicalText text="C_{a}O_{2}/DO_{2}/DO_{2}I" /> ile{' '}
              <MedicalText text="FiO_{2}" />/P/F/S/F hesaplayıcıları, cihaz karar sihirbazı, anestezi gaz güvenliği,
              Boyle tüp hesabı ve 6 klinik vaka.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className={`rounded-lg border px-3 py-2 ${subtlePanel}`}>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Normal Hedef</div>
              <div className="text-sm font-mono font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                %94 – %98
              </div>
            </div>
            <div className={`rounded-lg border px-3 py-2 ${subtlePanel}`}>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">KOAH / OHS</div>
              <div className="text-sm font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
                %88 – %92
              </div>
            </div>
            <div className={`rounded-lg border px-3 py-2 ${subtlePanel}`}>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Basit Maske Min</div>
              <div className="text-sm font-mono font-bold tabular-nums text-rose-600 dark:text-rose-400">
                ≥ 5 L/dk
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Tab Bar (lg+) */}
        <div
          className={`hidden lg:flex mt-5 pt-4 border-t flex-wrap items-center gap-2 ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
          role="tablist"
          aria-label="Oksijen Tedavisi Sekmeleri"
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectMainTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? isDark
                      ? 'bg-sky-600 border-sky-500 text-white'
                      : 'bg-sky-700 border-sky-700 text-white'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.fullLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mobile Sticky Section Bar (< lg) */}
      <VentilationMobileStickyTabBar
        tabs={TABS}
        activeTabId={activeTab}
        onSelectTab={selectMainTab}
        isDark={isDark}
        accent="sky"
      />

      <div ref={sectionContentTopRef} />

      {/* ================================================================== */}
      {/* SEKME 1: HEDEFLER, KASKAD, ODC & FİZYOLOJİ                         */}
      {/* ================================================================== */}
      {activeTab === 'targets' && (
        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              1. Hedef <MedicalText text="SpO_{2}" />, Oksijen Kaskadı, ODC ve Fizyoloji
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              BTS 2017 · Nunn&apos;s · West&apos;s
            </span>
          </div>

          {/* 1.1. Target SpO2 Matrix */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                1.1. Klinik Senaryoya Göre Hedef <MedicalText text="SpO_{2}" /> ve Başlangıç Stratejisi
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Oksijen bir ilaç gibi reçete edilmeli ve hedef saturasyon aralığına titre edilmelidir. Klinik fenotipi seçin:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {OXYGEN_TARGET_PROFILES.map((profile) => {
                const selected = profile.id === selectedProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                      selected
                        ? isDark
                          ? 'bg-sky-950/60 border-sky-500 text-white'
                          : 'bg-sky-50 border-sky-600 text-slate-900'
                        : isDark
                          ? 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-snug">{profile.label}</div>
                    <div
                      className={`text-xs font-mono font-bold tabular-nums mt-1.5 ${
                        profile.severity === 'critical'
                          ? 'text-rose-600 dark:text-rose-400'
                          : profile.severity === 'caution'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      Hedef: <MedicalText text={profile.targetSpo2} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className={`rounded-xl border p-4 sm:p-5 space-y-4 ${subtlePanel}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <h4 className={`text-sm sm:text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {selectedProfile.label}
                </h4>
                <span
                  className={`text-sm font-mono font-bold tabular-nums ${
                    selectedProfile.severity === 'critical'
                      ? 'text-rose-600 dark:text-rose-400'
                      : selectedProfile.severity === 'caution'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  Hedef <MedicalText text="SpO_{2}" />: <MedicalText text={selectedProfile.targetSpo2} />
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Önerilen Başlangıç Cihazı
                  </div>
                  <p className="font-medium leading-relaxed">
                    <MedicalText text={selectedProfile.initialDevice} />
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Başlangıç <MedicalText text="FiO_{2}" /> Yaklaşımı
                  </div>
                  <p className="font-mono font-semibold text-sky-600 dark:text-sky-400 leading-relaxed">
                    <MedicalText text={selectedProfile.initialFio2} />
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs sm:text-sm">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Fizyolojik ve Kanıta Dayalı Gerekçe
                </div>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <MedicalText text={selectedProfile.rationale} />
                </p>
              </div>

              <div
                className={`rounded-lg border p-3 text-xs sm:text-sm flex items-start gap-2.5 ${
                  isDark
                    ? 'bg-rose-950/30 border-rose-800/70 text-rose-200'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <div>
                  <span className="font-bold">Kaçınılması Gereken Hata: </span>
                  <MedicalText text={selectedProfile.avoid} />
                </div>
              </div>

              {/* Portal Cross-Links */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <PortalLink
                  href="#arac=mechanical-ventilation&sub=niv"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-semibold"
                >
                  <span>Hiperkapnik Asidozda NIV Rehberi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PortalLink>
                <PortalLink
                  href="#arac=mechanical-ventilation&sub=hfnc"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-300 font-semibold"
                >
                  <span>Ağır Tip 1 Hipoksemide HFNO</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PortalLink>
                <PortalLink
                  href="#arac=abg"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 font-semibold"
                >
                  <span>Yatak Başı AKG Analizi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PortalLink>
              </div>
            </div>

            {/* Humidification & Pediatric Comfort Pearls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div
                className={`rounded-xl border p-3.5 flex items-start gap-2.5 ${
                  isDark ? 'bg-sky-950/25 border-sky-800/60 text-sky-100' : 'bg-sky-50/70 border-sky-200 text-sky-950'
                }`}
              >
                <Droplets className="w-4 h-4 shrink-0 mt-0.5 text-sky-500" />
                <div className="leading-relaxed">
                  <span className="font-bold block text-sky-700 dark:text-sky-300 mb-0.5">
                    Nemlendirme (BTS 2017 Bölüm 10.2)
                  </span>
                  <strong>Soğuk kabarcıklı nemlendiricilerin</strong> orta akımlarda klinik fayda kanıtı yoktur ve
                  bakteriyel kontaminasyon riski taşır. Gerçek endikasyon <strong>aktif ısıtmalı nemlendirme</strong>dir
                  (HFNC, trakeostomi/üst havayolu bypass, uzun süreli yüksek akım veya koyu sekresyonlar).
                </div>
              </div>

              <div
                className={`rounded-xl border p-3.5 flex items-start gap-2.5 ${
                  isDark ? 'bg-amber-950/25 border-amber-800/60 text-amber-100' : 'bg-amber-50/70 border-amber-200 text-amber-950'
                }`}
              >
                <Baby className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                <div className="leading-relaxed">
                  <span className="font-bold block text-amber-700 dark:text-amber-300 mb-0.5">
                    Pediatrik Uygulama (Ajitasyondan Kaçınma)
                  </span>
                  Solunum güçlüğü çeken küçük çocuklar oksijen uygulamasında huzursuzlanarak klinik olarak kötüleşebilir;
                  çocuk rahat pozisyonda tutulmalı, gerekirse ebeveyn oksijen kaynağını yüzüne yakın tutarak (blow-by) destek vermelidir.
                </div>
              </div>
            </div>
          </section>

          {/* 1.2. Oxygen Cascade + 5 Mechanisms of Hypoxemia + 4 Hypoxia Types */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                1.2. Oksijen Kaskadı, Hipokseminin 5 Mekanizması ve 4 Hipoksi Tipi
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Hangi hipoksemide ek oksijen tek başına yeterlidir, hangisinde %100 <MedicalText text="O_{2}" /> bile yetersiz kalır (şant)?
              </p>
            </div>

            <OxygenCascadeWidget isDark={isDark} />

            {/* 5 Mechanisms of Hypoxemia Table */}
            <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className={isDark ? 'bg-slate-950 text-slate-200 border-b border-slate-800' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}>
                  <tr>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Mekanizma</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">A–a Gradyenti</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">%100 O₂ Yanıtı</th>
                    <th className="text-left p-3 font-semibold">Örnekler &amp; Klinik İnci</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HYPOXEMIA_MECHANISMS.map((row) => (
                    <tr key={row.rank} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                      <td className="p-3 align-top font-bold min-w-[180px]">
                        <span className="font-mono text-sky-500 mr-1.5">{row.rank}</span>
                        <MedicalText text={row.mechanism} />
                      </td>
                      <td className="p-3 align-top font-mono text-xs whitespace-nowrap">{row.aaGradient}</td>
                      <td className="p-3 align-top whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            row.o2Response === 'Dirençli'
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              : row.o2Response === 'Tam'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                          }`}
                        >
                          {row.o2Response}
                        </span>
                      </td>
                      <td className="p-3 align-top text-xs leading-relaxed min-w-[260px] space-y-0.5">
                        <div className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                          <MedicalText text={row.examples} />
                        </div>
                        <div className="font-semibold text-amber-700 dark:text-amber-300">
                          <MedicalText text={row.pearl} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Barcroft 4 Hypoxia Types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {BARCROFT_HYPOXIA_TYPES.map((h) => (
                <div key={h.type} className={`rounded-xl border p-3.5 space-y-1.5 ${subtlePanel}`}>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{h.type}</div>
                  <div className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                    <MedicalText text={h.keyParam} />
                  </div>
                  <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    <MedicalText text={h.cause} />
                  </p>
                  <div className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    <MedicalText text={h.svo2} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 1.3. CaO2, DO2, DO2I, VO2, O2ER Formulas & Upgraded Calculator */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                1.3. Arteriyel Oksijen İçeriği (<MedicalText text="C_{a}O_{2}" />), Sistemik Sunum (
                <MedicalText text="DO_{2}" /> / <MedicalText text="DO_{2}I" />) ve Tüketim (<MedicalText text="VO_{2}" />)
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Yalnızca <MedicalText text="SpO_{2}" /> veya <MedicalText text="P_{a}O_{2}" /> tek başına doku oksijenasyonunu garanti etmez; klinik karar{' '}
                <MedicalText text="Hb" />, <MedicalText text="CO" /> ve <MedicalText text="O_{2}ER" /> dengesiyle birlikte verilmelidir.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {OXYGEN_DELIVERY_FORMULAS.map((f) => (
                <div key={f.name} className={`rounded-xl border p-4 space-y-2.5 ${subtlePanel}`}>
                  <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <MedicalText text={f.name} />
                  </div>
                  <div
                    className={`rounded-lg border px-3 py-2 font-mono text-xs sm:text-sm font-bold tabular-nums overflow-x-auto ${
                      isDark ? 'bg-slate-900 border-slate-800 text-sky-300' : 'bg-white border-slate-200 text-sky-800'
                    }`}
                  >
                    <MedicalText text={f.equation} />
                  </div>
                  <div className="text-xs font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    Normal / Örnek: <MedicalText text={f.normalValue} />
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    <MedicalText text={f.clinicalNote} />
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive CaO2 / DO2 / DO2I / VO2 / O2ER Calculator */}
            <div className={`rounded-xl border p-4 sm:p-5 space-y-4 ${subtlePanel}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className={`text-sm font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <Calculator className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>
                      İnteraktif <MedicalText text="C_{a}O_{2}" /> · <MedicalText text="DO_{2}" /> /{' '}
                      <MedicalText text="DO_{2}I" /> · <MedicalText text="VO_{2}" /> · <MedicalText text="O_{2}ER" /> Hesaplayıcısı
                    </span>
                  </h4>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Kilo ve BSA’ya indeksli sistemik oksijen sunumu ve hemoglobin/kalp debisi etkisi
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Normal (Hb 15)', hb: '15', sao2: '98', pao2: '95', co: '5,0', svo2: '73', w: '70', bsa: '1,80' },
                    { label: 'Ağır Anemi + %100 O₂', hb: '5', sao2: '100', pao2: '500', co: '6,0', svo2: '55', w: '70', bsa: '1,80' },
                    { label: 'Düşük Debi / Şok', hb: '11', sao2: '96', pao2: '90', co: '2,4', svo2: '48', w: '75', bsa: '1,85' },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setDo2HbInput(preset.hb);
                        setDo2Sao2Input(preset.sao2);
                        setDo2Pao2Input(preset.pao2);
                        setDo2CoInput(preset.co);
                        setDo2Svo2Input(preset.svo2);
                        setDo2WeightInput(preset.w);
                        setDo2BsaInput(preset.bsa);
                      }}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-500'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-sky-500'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {[
                  { id: 'do2-hb', label: 'Hb (g/dL)', val: do2HbInput, set: setDo2HbInput },
                  { id: 'do2-sao2', label: 'SaO₂ (%)', val: do2Sao2Input, set: setDo2Sao2Input },
                  { id: 'do2-pao2', label: 'PaO₂ (mmHg)', val: do2Pao2Input, set: setDo2Pao2Input },
                  { id: 'do2-co', label: 'CO (L/dk)', val: do2CoInput, set: setDo2CoInput },
                  { id: 'do2-svo2', label: 'SvO₂ (%)', val: do2Svo2Input, set: setDo2Svo2Input },
                  { id: 'do2-w', label: 'Ağırlık (kg)', val: do2WeightInput, set: setDo2WeightInput },
                  { id: 'do2-bsa', label: 'BSA (m²)', val: do2BsaInput, set: setDo2BsaInput },
                ].map((field) => (
                  <div key={field.id} className="space-y-1">
                    <label htmlFor={field.id} className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type="text"
                      inputMode="decimal"
                      value={field.val}
                      onChange={(e) => field.set(e.target.value)}
                      className={`w-full px-2.5 py-1.5 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5">
                <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Arteriyel İçerik (C<sub>a</sub>O<sub>2</sub>)
                  </div>
                  <div className="text-xl font-mono font-black tabular-nums text-sky-600 dark:text-sky-400 mt-0.5">
                    {do2Calc.cao2.toFixed(1).replace('.', ',')} <span className="text-[11px] font-normal text-slate-500">mL/dL</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    Hb: {do2Calc.boundO2.toFixed(1).replace('.', ',')} · Çözünen: {do2Calc.dissolvedO2.toFixed(2).replace('.', ',')} (%{do2Calc.dissolvedShare.toFixed(1).replace('.', ',')})
                  </div>
                </div>

                <div
                  className={`rounded-lg border p-3 ${
                    do2Calc.isCriticalDo2
                      ? isDark ? 'bg-rose-950/40 border-rose-500/50' : 'bg-rose-50 border-rose-300'
                      : do2Calc.isLowDo2
                        ? isDark ? 'bg-amber-950/30 border-amber-500/40' : 'bg-amber-50 border-amber-300'
                        : isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Sistemik Sunum (DO<sub>2</sub>)
                  </div>
                  <div
                    className={`text-xl font-mono font-black tabular-nums mt-0.5 ${
                      do2Calc.isCriticalDo2 ? 'text-rose-600 dark:text-rose-400' : do2Calc.isLowDo2 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {Math.round(do2Calc.do2)} <span className="text-[11px] font-normal text-slate-500">mL/dk</span>
                  </div>
                  <div className="text-[10px] font-mono font-semibold mt-0.5 text-slate-500 dark:text-slate-400">
                    {do2Calc.do2PerKg.toFixed(1).replace('.', ',')} mL/kg/dk {do2Calc.isCriticalDo2 ? '(KRİTİK < 5!)' : ''}
                  </div>
                </div>

                <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    İndeks (DO<sub>2</sub>I)
                  </div>
                  <div className="text-xl font-mono font-black tabular-nums text-sky-600 dark:text-sky-400 mt-0.5">
                    {Math.round(do2Calc.do2i)} <span className="text-[11px] font-normal text-slate-500">mL/dk/m²</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Normal: 520–650 mL/dk/m²</div>
                </div>

                <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Tüketim (VO<sub>2</sub>)
                  </div>
                  <div className="text-xl font-mono font-black tabular-nums text-teal-600 dark:text-teal-400 mt-0.5">
                    {Math.round(do2Calc.vo2)} <span className="text-[11px] font-normal text-slate-500">mL/dk</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Bazal normal: ~250 mL/dk</div>
                </div>

                <div className={`rounded-lg border p-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Ekstraksiyon (O<sub>2</sub>ER)
                  </div>
                  <div className={`text-xl font-mono font-black tabular-nums mt-0.5 ${do2Calc.isHighExtraction ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    %{do2Calc.o2er.toFixed(1).replace('.', ',')}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {do2Calc.isHighExtraction ? 'Artmış ekstraksiyon (stres/şok)' : 'Normal: ~%22 – %30'}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 1.4. Live ODC Simulator + Pulse Oximetry Limitations */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <OdcSimulatorWidget isDark={isDark} />

            <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${subtlePanel}`}>
              <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Pulse Oksimetri (<MedicalText text="SpO_{2}" />) Klinik Sınırlılıkları
              </div>
              <ul className={`grid grid-cols-1 md:grid-cols-2 gap-2 list-disc pl-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <li>
                  <strong>COHb vs MetHb:</strong> COHb yalancı <strong>%98–100</strong> okur; MetHb ise oksijene dirençli <strong>~%85</strong> platosuna sabitlenir (kesin tanı: <strong>KO-oksimetri</strong>).
                </li>
                <li>
                  <strong>Koyu cilt pigmentasyonu (FDA gizli hipoksemi):</strong> Gerçek <MedicalText text="S_{a}O_{2}" /> &lt; %88 iken <MedicalText text="SpO_{2}" /> %92–96 ölçülebilir; klinik uyumsuzlukta AKG alın.
                </li>
                <li>
                  <strong>Düşük perfüzyon / vazokonstriksiyon / IV boyalar:</strong> Şok, hipotermi, yüksek doz vazopresör veya metilen mavisi sinyali bozar/yalancı düşürür.
                </li>
                <li>
                  <strong>Ventilasyonu göstermez:</strong> Yüksek <MedicalText text="FiO_{2}" /> altında ağır hiperkapni/apne <MedicalText text="SpO_{2}" /> %99 iken dakikalarca gizli kalabilir.
                </li>
              </ul>
            </div>
          </section>

          {/* 1.5. COPD Hypercapnia 3 Mechanisms + Hyperoxia Harms & Time-Dose Thresholds */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
              <div>
                <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  1.5. KOAH&apos;ta Oksijen Kaynaklı Hiperkapninin 3 Mekanizması
                </h3>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Board sınavlarının klasik sorusu: Hipoksik dürtü baskılanması tek başına ana neden değildir.
                </p>
              </div>

              <div className="space-y-3">
                {COPD_HYPERCAPNIA_MECHANISMS.map((mech) => (
                  <div key={mech.rank} className={`rounded-lg border p-3.5 space-y-1.5 ${subtlePanel}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-sky-600 dark:text-sky-400">{mech.rank}</span>
                      <span className="font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
                        {mech.contribution}
                      </span>
                    </div>
                    <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      <MedicalText text={mech.title} />
                    </div>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      <MedicalText text={mech.physiology} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
              <div>
                <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  1.6. Hiperokseminin Zararları &amp; Zaman–Doz Eşikleri (Lorrain Smith · Paul Bert)
                </h3>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Fazla oksijen masum değildir — ancak hiperkapnisiz ARDS&apos;de aşırı düşük hedef de zararlıdır.
                </p>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div className={`rounded-lg border p-3.5 ${subtlePanel}`}>
                  <div className="font-bold text-rose-600 dark:text-rose-400">
                    1. Reabsorpsiyon (Absorpsiyon) Atelektazisi
                  </div>
                  <p className={`mt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    Alveolde azot (<MedicalText text="N_{2}" />) yıkandığında geride kalan %100 <MedicalText text="O_{2}" /> kapillere çok hızlı difüze olur; az ventile alveoler üniteler hızla kollabe olup şantı artırır.
                  </p>
                </div>
                <div className={`rounded-lg border p-3.5 ${subtlePanel}`}>
                  <div className="font-bold text-amber-600 dark:text-amber-400">
                    2. Sistemik, Koroner &amp; Serebral Vazokonstriksiyon + Toksisite Zaman–Doz Eşikleri
                  </div>
                  <p className={`mt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    Belirgin hiperoksi (<MedicalText text="P_{a}O_{2}" /> &gt; 200–300 mmHg) koroner/serebral kan akımını azaltır (DETO2X-AMI, AVOID, SO2S). <strong>Zaman–Doz:</strong>{' '}
                    <MedicalText text="FiO_{2}" /> 1,00 ile <strong>6–12 saatte</strong> trakeobronşit/siliyer paralizi;{' '}
                    <MedicalText text="FiO_{2}" /> &gt; 0,60 ile <strong>&gt;24–48 saatte</strong> alveoler hasar (<strong>Lorrain Smith etkisi</strong>); hiperbarik &gt; 2 ATA’da nöbet (<strong>Paul Bert etkisi</strong>).
                  </p>
                </div>
                <div className={`rounded-lg border p-3.5 ${subtlePanel}`}>
                  <div className="font-bold text-sky-600 dark:text-sky-400">
                    3. YBÜ Kanıtları (ICU-ROX · HOT-ICU · LOCO2)
                  </div>
                  <p className={`mt-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    <strong>ICU-ROX</strong> ve <strong>HOT-ICU</strong> mortalite farkı göstermemiştir; ancak{' '}
                    <strong>LOCO2 (NEJM 2020)</strong> ARDS&apos;de aşırı konservatif (<MedicalText text="SpO_{2}" /> %88–92) hedefin{' '}
                    <strong>mezenterik iskemi (5 vs 0)</strong> riskini artırması nedeniyle erken durdurulmuştur → hiperkapni riski yoksa güvenli denge <strong>%92–96 / %94–98</strong>&apos;dir.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* SEKME 2: CİHAZ SİHİRBAZI, FiO2/P/F/S/F & VENTÜRİ FİZİĞİ            */}
      {/* ================================================================== */}
      {activeTab === 'devices' && (
        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              2. Oksijen Verme Sistemleri, Karar Sihirbazı ve Ventüri (HAFOE) Fiziği
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              PIFR · Bernoulli · ISO Renk Kodları
            </span>
          </div>

          {/* 2.1. 3-Step Oxygen Device Decision Wizard */}
          <OxygenDeviceWizard isDark={isDark} />

          {/* 2.2. Delivery Systems Comparison Table + FiO2/P/F/S/F Calculator */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${surfaceCard}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  2.1. Oksijen Verme Sistemleri Karşılaştırma Tablosu
                </h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Akım aralığı, sağlanan <MedicalText text="FiO_{2}" />, nemlendirme gereksinimi ve kritik güvenlik kuralları
                </p>
              </div>

              <div className={`inline-flex items-center gap-1 p-1 rounded-lg border ${subtlePanel}`}>
                {(['all', 'Düşük Akım (Değişken)', 'Yüksek Akım (Sabit)', 'Resüsitasyon / Devre'] as DeviceFilterId[]).map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setDeviceFilter(filter)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        deviceFilter === filter
                          ? isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-2xs'
                          : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {filter === 'all' ? 'Tümü' : filter.split(' (')[0]}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className={isDark ? 'bg-slate-950 text-slate-200 border-b border-slate-800' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}>
                  <tr>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Cihaz</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap"><MedicalText text="O_{2}" /> Akımı</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Sağlanan <MedicalText text="FiO_{2}" /></th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Nemlendirme</th>
                    <th className="text-left p-3 font-semibold">Mekanizma ve Klinik İnciler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredDevices.map((row) => (
                    <tr key={row.device} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                      <td className="p-3 align-top min-w-[180px]">
                        <div className="font-bold">{row.device}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {row.subLabel || row.category}
                        </div>
                      </td>
                      <td className="p-3 align-top font-mono text-xs tabular-nums whitespace-nowrap">
                        <MedicalText text={row.flowRange} />
                      </td>
                      <td className="p-3 align-top font-mono text-xs font-semibold tabular-nums text-sky-600 dark:text-sky-400 whitespace-nowrap">
                        <MedicalText text={row.fio2Range} />
                      </td>
                      <td className="p-3 align-top text-xs min-w-[160px]">
                        <MedicalText text={row.humidification} />
                      </td>
                      <td className="p-3 align-top text-xs leading-relaxed space-y-1 min-w-[260px]">
                        <p className={isDark ? 'text-slate-300' : 'text-slate-700'}>
                          <MedicalText text={row.mechanismNote} />
                        </p>
                        <p className="font-semibold text-amber-700 dark:text-amber-300">
                          <MedicalText text={row.clinicalPearls} />
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Upgraded Estimated FiO2, P/F & S/F (Global ARDS 2024) Calculator */}
            <div className={`rounded-xl border p-4 sm:p-5 space-y-4 ${subtlePanel}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-0.5">
                  <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <Calculator className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>
                      Tahmini <MedicalText text="FiO_{2}" />, <MedicalText text="P/F" /> ve{' '}
                      <MedicalText text="S/F" /> (Global ARDS 2024) Hesaplayıcısı
                    </span>
                  </h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Cihaz ve akımı seçin; isteğe bağlı <MedicalText text="P_{a}O_{2}" /> veya{' '}
                    <MedicalText text="SpO_{2}" /> (≤ %97) girerek P/F ve S/F oranlarını canlı hesaplayın.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  BTS 2017 · Berlin / Global ARDS 2024
                </span>
              </div>

              {/* Device Selector Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(
                  [
                    { id: 'nasal_cannula', label: 'Nazal Kanül', sub: '1–6 L/dk', defaultFlow: '4' },
                    { id: 'simple_mask', label: 'Basit Maske', sub: '5–10 L/dk', defaultFlow: '6' },
                    { id: 'nrbm', label: 'Rezervuarlı (NRBM)', sub: '10–15 L/dk', defaultFlow: '15' },
                    { id: 'venturi', label: 'Ventüri (HAFOE)', sub: 'Sabit %24–60', defaultFlow: '' },
                    { id: 'hfnc_direct', label: 'HFNC / Ventilatör', sub: 'Doğrudan FiO₂', defaultFlow: '' },
                  ] as const
                ).map((dev) => {
                  const active = fio2Device === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => {
                        setFio2Device(dev.id);
                        if (dev.defaultFlow) setFio2FlowInput(dev.defaultFlow);
                      }}
                      className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                        active
                          ? isDark ? 'bg-sky-950/60 border-sky-500 text-white' : 'bg-sky-50 border-sky-600 text-slate-900'
                          : isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold leading-snug">{dev.label}</div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{dev.sub}</div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Inputs Column */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(fio2Device === 'nasal_cannula' || fio2Device === 'simple_mask' || fio2Device === 'nrbm') && (
                    <div className="space-y-1.5">
                      <label htmlFor="fio2-flow-in" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        O₂ Akım (L/dk)
                      </label>
                      <input
                        id="fio2-flow-in"
                        type="text"
                        inputMode="decimal"
                        value={fio2FlowInput}
                        onChange={(e) => setFio2FlowInput(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                      <div className="flex flex-wrap gap-1">
                        {(fio2Device === 'nasal_cannula'
                          ? [1, 2, 4, 6]
                          : fio2Device === 'simple_mask'
                            ? [5, 6, 8, 10]
                            : [10, 12, 15]
                        ).map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setFio2FlowInput(String(val))}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border cursor-pointer ${
                              parseTr(fio2FlowInput) === val
                                ? 'bg-sky-600 border-sky-600 text-white'
                                : isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            {val} L
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {fio2Device === 'venturi' && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Ventüri Adaptörü</div>
                      <div className="grid grid-cols-3 gap-1">
                        {[24, 28, 31, 35, 40, 60].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setVenturiPresetFio2(v)}
                            className={`py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                              venturiPresetFio2 === v
                                ? 'bg-sky-600 border-sky-600 text-white'
                                : isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            %{v}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {fio2Device === 'hfnc_direct' && (
                    <div className="space-y-1.5">
                      <label htmlFor="fio2-direct-in" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        FiO₂ (%)
                      </label>
                      <input
                        id="fio2-direct-in"
                        type="text"
                        inputMode="decimal"
                        value={fio2DirectInput}
                        onChange={(e) => setFio2DirectInput(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="fio2-pao2-in" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      PaO₂ (mmHg) · P/F
                    </label>
                    <input
                      id="fio2-pao2-in"
                      type="text"
                      inputMode="decimal"
                      placeholder="Örn: 75"
                      value={pao2Input}
                      onChange={(e) => setPao2Input(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-600' : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="fio2-spo2-in" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      SpO₂ (%) · S/F (≤97)
                    </label>
                    <input
                      id="fio2-spo2-in"
                      type="text"
                      inputMode="decimal"
                      placeholder="Örn: 92"
                      value={spo2Input}
                      onChange={(e) => setSpo2Input(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-600' : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Output Column */}
                <div className={`lg:col-span-6 rounded-xl border p-3.5 space-y-2.5 ${isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="grid grid-cols-3 gap-2">
                    <div className={`rounded-lg border p-2.5 ${subtlePanel}`}>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {fio2Calc.isFixedFio2 ? 'Kesin FiO₂' : 'Tahmini FiO₂'}
                      </div>
                      <div className="text-xl font-mono font-black tabular-nums text-sky-600 dark:text-sky-400 mt-0.5">
                        %{fio2Calc.estFio2Pct}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">
                        ({fio2Calc.fio2Decimal.toFixed(2).replace('.', ',')})
                      </div>
                    </div>

                    <div className={`rounded-lg border p-2.5 ${subtlePanel}`}>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        P/F Oranı
                      </div>
                      {fio2Calc.isImpossiblePao2 ? (
                        <div className="text-xs font-mono font-black text-rose-500 mt-1">Geçersiz!</div>
                      ) : fio2Calc.pfRatio !== null ? (
                        <div className="text-xl font-mono font-black tabular-nums text-teal-600 dark:text-teal-400 mt-0.5">
                          {fio2Calc.pfRatio}
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-400 mt-1.5">PaO₂ girin</div>
                      )}
                    </div>

                    <div className={`rounded-lg border p-2.5 ${subtlePanel}`}>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        S/F (ARDS 2024)
                      </div>
                      {fio2Calc.sfRatio !== null ? (
                        <>
                          <div className="text-xl font-mono font-black tabular-nums text-indigo-600 dark:text-indigo-400 mt-0.5">
                            {fio2Calc.sfRatio}
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500 truncate">
                            {fio2Calc.sfCategory?.label}
                          </div>
                        </>
                      ) : fio2Calc.hasSpo2 && fio2Calc.spo2 > 97 ? (
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-1">
                          SpO₂ &gt; %97 plato (geçersiz)
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-400 mt-1.5">SpO₂ ≤97 girin</div>
                      )}
                    </div>
                  </div>

                  {fio2Calc.venturiSpec && (
                    <div className={`rounded-lg border px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 ${subtlePanel}`}>
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        <span className="w-3 h-3 rounded-xs border border-slate-400/50 inline-block shrink-0" style={{ backgroundColor: fio2Calc.venturiSpec.swatchHex }} />
                        {fio2Calc.venturiSpec.colorName} Adaptör (%{fio2Calc.venturiSpec.fio2})
                      </span>
                      <span className="font-mono text-[11px] text-sky-600 dark:text-sky-400 font-semibold">
                        Min {fio2Calc.venturiSpec.minO2Flow} L/dk (Toplam {fio2Calc.venturiSpec.totalFlowAtMin} L/dk)
                        {fio2Calc.venturiSpec.tachypneaO2Flow > fio2Calc.venturiSpec.minO2Flow
                          ? ` · SS > 30: ${fio2Calc.venturiSpec.tachypneaO2Flow} L/dk`
                          : ' · Ağır dispnede HFNC/NIV'}
                      </span>
                    </div>
                  )}

                  {fio2Calc.pfCategory && (
                    <div
                      className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                        fio2Calc.pfCategory.tone === 'rose'
                          ? isDark ? 'bg-rose-950/30 border-rose-500/40 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'
                          : fio2Calc.pfCategory.tone === 'amber'
                            ? isDark ? 'bg-amber-950/30 border-amber-500/40 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'
                            : fio2Calc.pfCategory.tone === 'emerald'
                              ? isDark ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                              : isDark ? 'bg-sky-950/30 border-sky-500/40 text-sky-200' : 'bg-sky-50 border-sky-200 text-sky-900'
                      }`}
                    >
                      <div className="font-bold">{fio2Calc.pfCategory.label}</div>
                      <div className="text-[11px] mt-0.5 opacity-90">{fio2Calc.pfCategory.detail}</div>
                    </div>
                  )}

                  {fio2Calc.warning && (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                      <span>{fio2Calc.warning}</span>
                    </div>
                  )}

                  <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {fio2Calc.rangeNote}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2.3. Variable vs Fixed Performance Physics SVG */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  2.2. Değişken Performans (Düşük Akım) vs. Sabit Performans (Ventüri / HFNC) Fiziği
                </h3>
                <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Hastaya ulaşan gerçek <MedicalText text="FiO_{2}" />&apos;yi belirleyen temel değişken, cihaz akımının hastanın pik inspiratuvar akım hızını (<strong>PIFR</strong>) karşılayıp karşılamadığıdır.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Normal PIFR: 20–30 L/dk · Dispnede PIFR: 40–60+ L/dk
              </span>
            </div>

            <div className={`rounded-xl border p-4 overflow-x-auto ${subtlePanel}`}>
              <svg
                viewBox="0 0 680 235"
                className="w-full min-w-[540px] max-w-4xl mx-auto h-auto"
                role="img"
                aria-label="Düşük akımlı değişken sistem vs Ventüri sabit performanslı jet karışım şeması"
              >
                <rect x="12" y="12" width="316" height="210" rx="10" fill={svgPalette.panel} stroke={svgPalette.border} />
                <text x="170" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill={svgPalette.rose}>
                  A. Değişken Performans (Düşük Akım)
                </text>
                <text x="170" y="50" textAnchor="middle" fontSize="10.5" fill={svgPalette.muted}>
                  Nazal Kanül / Basit Maske (O₂ Akımı &lt; Hasta PIFR)
                </text>
                <rect x="28" y="72" width="102" height="40" rx="6" fill={svgPalette.skySoft} stroke={svgPalette.sky} />
                <text x="79" y="89" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={svgPalette.sky}>Cihaz O₂ Akımı</text>
                <text x="79" y="104" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={svgPalette.text}>Örn. 4 L/dk (%100)</text>
                <rect x="28" y="124" width="102" height="40" rx="6" fill={svgPalette.amberSoft} stroke={svgPalette.amber} />
                <text x="79" y="141" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={svgPalette.amber}>Sürüklenen Hava</text>
                <text x="79" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={svgPalette.text}>PIFR − 4 = 36 L/dk (%21)</text>
                <line x1="130" y1="92" x2="178" y2="112" stroke={svgPalette.sky} strokeWidth="2.4" />
                <line x1="130" y1="144" x2="178" y2="124" stroke={svgPalette.amber} strokeWidth="2.4" />
                <rect x="178" y="84" width="134" height="68" rx="8" fill={svgPalette.roseSoft} stroke={svgPalette.rose} />
                <text x="245" y="104" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={svgPalette.rose}>Hasta PIFR = 40 L/dk</text>
                <text x="245" y="121" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={svgPalette.text}>Solunum hızı / VT ↑</text>
                <text x="245" y="137" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={svgPalette.rose}>⇒ FiO₂ DÜŞER (Değişken!)</text>
                <text x="170" y="198" textAnchor="middle" fontSize="10.2" fontWeight="600" fill={svgPalette.muted}>
                  Takipne arttıkça daha fazla %21 oda havası karışır → FiO₂ seyrelir.
                </text>

                <rect x="352" y="12" width="316" height="210" rx="10" fill={svgPalette.panel} stroke={svgPalette.border} />
                <text x="510" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill={svgPalette.teal}>
                  B. Sabit Performans (Ventüri · HAFOE)
                </text>
                <text x="510" y="50" textAnchor="middle" fontSize="10.5" fill={svgPalette.muted}>
                  Bernoulli Jet Karışımı (Toplam Akım ≥ Hasta PIFR)
                </text>
                <rect x="366" y="78" width="96" height="44" rx="6" fill={svgPalette.skySoft} stroke={svgPalette.sky} />
                <text x="414" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={svgPalette.sky}>Dar Jet Orifis</text>
                <text x="414" y="112" textAnchor="middle" fontSize="10.2" fontWeight="800" fill={svgPalette.text}>4 L/dk O₂ (%28 Valf)</text>
                <rect x="366" y="132" width="96" height="36" rx="6" fill={svgPalette.tealSoft} stroke={svgPalette.teal} />
                <text x="414" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={svgPalette.teal}>Sabit Oranlı Hava</text>
                <text x="414" y="162" textAnchor="middle" fontSize="9.8" fontWeight="800" fill={svgPalette.text}>10,3 : 1 (41 L/dk)</text>
                <line x1="462" y1="100" x2="508" y2="115" stroke={svgPalette.sky} strokeWidth="2.4" />
                <line x1="462" y1="150" x2="508" y2="127" stroke={svgPalette.teal} strokeWidth="2.4" />
                <rect x="508" y="84" width="144" height="68" rx="8" fill={svgPalette.tealSoft} stroke={svgPalette.teal} />
                <text x="580" y="104" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={svgPalette.teal}>Toplam = 45 L/dk</text>
                <text x="580" y="121" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={svgPalette.text}>Toplam Akım &gt; PIFR</text>
                <text x="580" y="138" textAnchor="middle" fontSize="10.8" fontWeight="800" fill={svgPalette.teal}>⇒ FiO₂ SABİT %28!</text>
                <text x="510" y="198" textAnchor="middle" fontSize="10.2" fontWeight="600" fill={svgPalette.muted}>
                  Fazla gaz maske yan deliklerinden taşar; solunum paterninden bağımsızdır.
                </text>
              </svg>
            </div>
          </section>

          {/* 2.4. Venturi Color Codes Table */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                2.3. Ventüri (HAFOE) Maskesi Renk Kodları, Sürüklenme Oranı ve Toplam Akım Tablosu
              </h3>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                ISO standartlı adaptör değerleri · <strong>BTS 2017 Altın Kuralı:</strong> Solunum hızı &gt; 30/dk ise <MedicalText text="O_{2}" /> akımını %50 artırın (<MedicalText text="FiO_{2}" /> sabit kalır, toplam akım artarak PIFR&apos;yi karşılar).
              </p>
            </div>

            <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className={isDark ? 'bg-slate-950 text-slate-200 border-b border-slate-800' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}>
                  <tr>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Renk</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap"><MedicalText text="FiO_{2}" /></th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Min <MedicalText text="O_{2}" /> Akımı</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">SS &gt; 30/dk (+%50)</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Hava : <MedicalText text="O_{2}" /></th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Toplam Akım</th>
                    <th className="text-left p-3 font-semibold">Klinik Kullanım Notu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {VENTURI_ADAPTER_SPECS.map((spec) => (
                    <tr key={spec.fio2} className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                      <td className="p-3 align-middle whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <span className="w-3.5 h-3.5 rounded-xs border border-slate-400/50 inline-block shrink-0" style={{ backgroundColor: spec.swatchHex }} />
                          {spec.colorName}
                        </span>
                      </td>
                      <td className="p-3 align-middle font-mono font-bold tabular-nums text-sky-600 dark:text-sky-400">%{spec.fio2}</td>
                      <td className="p-3 align-middle font-mono tabular-nums">{spec.minO2Flow} L/dk</td>
                      <td className="p-3 align-middle font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                        {spec.tachypneaO2Flow > spec.minO2Flow ? `${spec.tachypneaO2Flow} L/dk` : 'HFNC / NIV'}
                      </td>
                      <td className="p-3 align-middle font-mono tabular-nums">{spec.airToO2Ratio}</td>
                      <td className="p-3 align-middle font-mono font-bold tabular-nums">{spec.totalFlowAtMin} L/dk</td>
                      <td className="p-3 align-middle text-xs leading-relaxed">
                        <MedicalText text={spec.clinicalUse} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================== */}
      {/* SEKME 3: PERİOPERATİF, BENUMOF APNE, GAZ SİSTEMİ & ÖZEL DURUMLAR   */}
      {/* ================================================================== */}
      {activeTab === 'perioperative' && (
        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              3. Perioperatif Oksijenasyon, Güvenli Apne, Anestezi Gaz Sistemi ve Özel Durumlar
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Benumof · PREOXI · Dorsch · SUPPORT
            </span>
          </div>

          {/* 3.1. Interactive Benumof Safe Apnea Chart */}
          <BenumofApneaChart isDark={isDark} />

          {/* 3.2. Perioperative Protocols + Emergence %80 vs %100 nuance */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                3.1. Perioperatif Oksijenasyon Protokolleri (Preoksijenasyon · Apneik <MedicalText text="O_{2}" /> · İdame · Ekstübasyon/PACU)
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Ameliyathane pratiğinde indüksiyondan derlenme odasına oksijen yönetiminin kanıta dayalı standartları
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SPECIAL_SITUATIONS.map((item) => (
                <div key={item.title} className={`rounded-xl border p-4 space-y-2.5 ${subtlePanel}`}>
                  <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      <MedicalText text={item.title} />
                    </h4>
                  </div>
                  <div className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400">
                    Hedef / Standart: <MedicalText text={item.target} />
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <span className="font-semibold">Mekanizma: </span>
                    <MedicalText text={item.mechanism} />
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300 font-medium">
                    <span className="font-bold">Klinik Uygulama: </span>
                    <MedicalText text={item.action} />
                  </p>
                </div>
              ))}
            </div>

            {/* Edmark / Benoit Emergence FiO2 Pearl */}
            <div className={`rounded-xl border p-3.5 text-xs leading-relaxed ${isDark ? 'bg-sky-950/25 border-sky-800/60 text-sky-100' : 'bg-sky-50 border-sky-200 text-sky-950'}`}>
              <strong>Ekstübasyonda %80 vs %100 FiO₂ Nüansı (Edmark &amp; Benoît):</strong> %100 <MedicalText text="O_{2}" /> ile ekstübasyon postoperatif absorpsiyon atelektazisini belirgin artırır. Zor havayolu/aspirasyon riski düşük hastalarda ekstübasyonda <strong>%80 <MedicalText text="FiO_{2}" /></strong> (azot splinting etkisi) atelektaziyi azaltır; yüksek zor havayolu veya re-entübasyon riskinde ise güvenli apne rezervi için <strong>%100 <MedicalText text="O_{2}" /></strong> tercih edilir.
            </div>
          </section>

          {/* 3.3. Preoxygenation Protocol Matrix */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              3.2. Preoksijenasyon Teknikleri Hızlı Karşılaştırması
            </h3>
            <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className={isDark ? 'bg-slate-950 text-slate-200 border-b border-slate-800' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}>
                  <tr>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Teknik</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Süre / Uygulama</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Taze Gaz (FGF) &amp; Hedef</th>
                    <th className="text-left p-3 font-semibold">Klinik Notlar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 font-bold">Standart Tidal Solunum</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap">3 dakika normal nefes</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap">≥ 10 L/dk · <MedicalText text="FeO_{2}" /> &gt; %85–90</td>
                    <td className="p-3 text-xs">Elektif olgularda altın standart; FRC tamamen denitrojenize olur. Maske sızdırmazlığı bozulursa 20 sn’de <MedicalText text="FeO_{2}" /> hızla düşer.</td>
                  </tr>
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 font-bold">8 Derin Vital Kapasite Nefesi</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap">60 saniyede 8 derin nefes</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap">ZORUNLU ≥ 10 L/dk · <MedicalText text="FeO_{2}" /> &gt; %85</td>
                    <td className="p-3 text-xs">Acil / RSI olgularında 3 dk tidal solunuma eşdeğer <MedicalText text="P_{a}O_{2}" /> sağlar (düşük FGF geri soluma yapar!). 4 derin nefes (30 sn) daha hızlı desatüre olur.</td>
                  </tr>
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 font-bold">NIV / BiPAP · Ramped + PEEP (PREOXI 2024)</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap">20–25° baş yukarı + IPAP/EPAP 5–10 cmH₂O</td>
                    <td className="p-3 font-mono tabular-nums whitespace-nowrap"><MedicalText text="FiO_{2}" /> 1,00 · <MedicalText text="FeO_{2}" /> &gt; %90</td>
                    <td className="p-3 text-xs"><strong>PREOXI (NEJM 2024, n=1.301):</strong> Acil entübasyonda kritik hastalarda hipoksemiyi maskeye göre yarıya indirdi (<strong>%9,1 vs %18,5</strong>; aspirasyon artışı yok).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3.4. Central Gas Supply (VIE), PISS & Anesthesia Machine Safety */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                3.3. Merkezi Gaz Sistemi (VIE) &amp; Anestezi Makinesi Oksijen Güvenliği (Dorsch &amp; Miller&apos;s)
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                EDAIC ve TARD sözlü sınavlarının temel donanım soruları: Hipoksik gaz karışımı nasıl önlenir?
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs leading-relaxed">
              {ANESTHESIA_GAS_SAFETY_ITEMS.map((item) => (
                <div key={item.title} className={`rounded-xl border p-4 space-y-1.5 ${subtlePanel}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</span>
                    <span className="font-mono text-[11px] font-bold text-sky-600 dark:text-sky-400">{item.badge}</span>
                  </div>
                  <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                    <MedicalText text={item.detail} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3.5. Special Pediatric (ROP / Duct-Dependent CHD) & Toxicology (MetHb / HBOT) */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              3.4. Özel Pediatrik (ROP &amp; Tek Ventrikül) ve Toksikoloji / HBOT Kılavuz İncileri
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs leading-relaxed">
              <div className={`rounded-xl border p-4 space-y-1.5 ${subtlePanel}`}>
                <div className="font-bold text-amber-600 dark:text-amber-400">Prematüre Yenidoğan &amp; ROP (SUPPORT · BOOST II)</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Aşırı prematüre bebeklerde hedef <strong><MedicalText text="SpO_{2}" /> %90–94</strong>&apos;tür. %85–89 hedefi mortalite ve nekrotizan enterokoliti (NEK), &gt;%95 ise <strong>Prematürite Retinopatisi (ROP)</strong> riskini belirgin artırır.
                </p>
              </div>
              <div className={`rounded-xl border p-4 space-y-1.5 ${subtlePanel}`}>
                <div className="font-bold text-rose-600 dark:text-rose-400">Duktusa Bağımlı KKH / Tek Ventrikül (HLHS · Norwood)</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Yüksek <MedicalText text="FiO_{2}" /> pulmoner vasküler direnci (PVR) hızla düşürerek pulmoner taşmaya (<MedicalText text="Q_{p}/Q_{s}" /> ↑) ve <strong>sistemik hipoperfüzyon / kardiyojenik şoka</strong> yol açar! Hedef dengeli <strong><MedicalText text="SpO_{2}" /> %75–85</strong>&apos;tir.
                </p>
              </div>
              <div className={`rounded-xl border p-4 space-y-1.5 ${subtlePanel}`}>
                <div className="font-bold text-sky-600 dark:text-sky-400">Methemoglobinemi Tedavisi &amp; G6PD Kontrendikasyonu</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Semptomatik veya MetHb &gt; %20–30 olguda ilk seçenek <strong>Metilen Mavisi 1–2 mg/kg IV</strong> (5 dk infüzyon). <strong>KRİTİK:</strong> <strong>G6PD eksikliğinde kontrendikedir</strong> (hemolizi ağırlaştırır) → bu hastalarda <strong>yüksek doz IV Askorbik Asit (C vitamini)</strong> kullanılır.
                </p>
              </div>
              <div className={`rounded-xl border p-4 space-y-1.5 ${subtlePanel}`}>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">Hiperbarik Oksijen Tedavisi (HBOT · 2–3 ATA) Endikasyonları</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  3 ATA %100 <MedicalText text="O_{2}" /> plazmada ~6 mL/dL çözünerek tek başına bazal metabolizmayı destekler. Acil endikasyonlar: <strong>Ağır CO zehirlenmesi</strong> (COHb &gt; %25, gebede &gt; %15, bilinç kaybı/iskemi), <strong>arteriyel gaz embolisi (AGE)</strong>, dekompresyon hastalığı ve gazlı gangren.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================== */}
      {/* SEKME 4: GÜVENLİK, CHECKLIST & BOYLE YASASI TÜP HESABI             */}
      {/* ================================================================== */}
      {activeTab === 'safety' && (
        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              4. Klinik Güvenlik, Kontrol Listesi ve Boyle Yasası (Tüp Süresi)
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Never Events · Checklist · TS EN 1089-3
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <section className={`rounded-xl border p-5 sm:p-6 space-y-3 ${surfaceCard}`}>
              <h3 className="text-base font-bold text-rose-600 dark:text-rose-400">
                4.1. Asla Yaşanmaması Gereken Olaylar (Never Events)
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                {OXYGEN_SAFETY_CHECKLIST.neverEvents.map((ev, idx) => (
                  <li key={idx} className={`rounded-lg border p-3 ${subtlePanel}`}>
                    <span className="font-mono font-bold text-rose-500 mr-2">0{idx + 1}.</span>
                    <MedicalText text={ev} />
                  </li>
                ))}
              </ul>
            </section>

            <section className={`rounded-xl border p-5 sm:p-6 space-y-3 ${surfaceCard}`}>
              <h3 className="text-base font-bold text-amber-600 dark:text-amber-400">
                4.2. Board Sınavı Tuzakları (EDAIC · ABA · TARD)
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                {OXYGEN_SAFETY_CHECKLIST.boardTraps.map((trap, idx) => (
                  <li key={idx} className={`rounded-lg border p-3 ${subtlePanel}`}>
                    <span className="font-mono font-bold text-amber-500 mr-2">0{idx + 1}.</span>
                    <MedicalText text={trap} />
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 4.3. Interactive Bedside O2 Prescription, Transport & Fire Checklist */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>4.3. İnteraktif Yatak Başı Oksijen, Transport &amp; Yangın Güvenliği Kontrol Listesi</span>
                </h3>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Başlatma, hasta transferi ve ameliyathane öncesi kritik güvenlik adımlarını işaretleyin.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {checkedCount} / {OXYGEN_BEDSIDE_CHECKLIST.length}
                </span>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedItems({})}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                      isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-600'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Sıfırla</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {OXYGEN_BEDSIDE_CHECKLIST.map((item, idx) => {
                const done = Boolean(checkedItems[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`w-full text-left rounded-lg border p-3 text-xs sm:text-sm flex items-start gap-2.5 transition-colors cursor-pointer ${
                      done
                        ? isDark
                          ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-200'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : subtlePanel
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        done ? 'text-emerald-500' : 'text-slate-400'
                      }`}
                    />
                    <span className={done ? 'line-through opacity-80' : ''}>{item}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4.4. Boyle's Law & Portable Oxygen Cylinder Duration Calculator (Clean, no gauge) */}
          <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${surfaceCard}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <h3 className={`text-base sm:text-lg font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <Calculator className="w-4 h-4 text-sky-500 shrink-0" />
                  <span>4.4. Boyle Yasası ve Türkiye&apos;deki Portatif Oksijen Tüpleri Kalan Süre Hesaplayıcısı</span>
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed max-w-4xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  <strong>Boyle–Mariotte Yasası</strong>&apos;na göre sabit sıcaklıkta ideal bir gazın basıncı ile hacmi ters
                  orantılıdır (<MedicalText text="P_{1} × V_{1} = P_{2} × V_{2}" />). Oksijenin kritik sıcaklığı{' '}
                  <strong className="font-mono">−118,6 °C</strong> olduğundan oda sıcaklığında tüp içinde sıvılaşmaz,{' '}
                  <strong>sıkıştırılmış gaz</strong> fazında bulunur ve manometre basıncı kalan gaz hacmiyle{' '}
                  <strong>doğrusal</strong> azalır. <em>Kontrast (Board Tuzağı):</em>{' '}
                  <MedicalText text="N_{2}O" />&apos;nun kritik sıcaklığı <strong>+36,5 °C</strong> olduğundan tüp içinde{' '}
                  <strong>sıvı+gaz</strong> fazındadır; basınç (~44–51 bar) sıvı bitene kadar sabit kalır ve kalan miktar
                  yalnızca <strong>tartılarak</strong> belirlenir.
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                TS EN 1089-3: Omuz Beyaz (ABD/NFPA: Yeşil) · 150–200 bar
              </span>
            </div>

            <div className={`rounded-xl border p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs ${subtlePanel}`}>
              <div className="space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Metrik (Bar) Kalan Süre Formülü
                </div>
                <div className="font-mono font-bold text-sky-600 dark:text-sky-400">
                  Kalan Süre (dk) = [(P<sub>bar</sub> − P<sub>rezerv</sub>) × V<sub>su (L)</sub>] / Toplam Akım (L/dk)
                </div>
              </div>
              <div className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Türkiye&apos;de portatif medikal <MedicalText text="O_{2}" /> tüpleri metrik su hacmiyle (<strong>2, 3, 5, 10 L</strong>)
                ve <strong>bar</strong> cinsinden manometreyle (tam dolum <strong>150</strong> veya yeni tüplerde <strong>200 bar</strong>) ölçülür. Güvenli transport için <strong>20 bar</strong> emniyet rezervi önerilir.
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className={`lg:col-span-7 rounded-xl border p-4 space-y-4 ${subtlePanel}`}>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    1. Portatif Tüp Su Hacmi (Türkiye Standartları)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {TURKEY_PORTABLE_CYLINDERS.map((cyl) => {
                      const active = parseTr(cylinderWaterVol) === cyl.volumeL;
                      return (
                        <button
                          key={cyl.volumeL}
                          type="button"
                          onClick={() => {
                            setCylinderWaterVol(String(cyl.volumeL));
                            setCylinderPressureBar(String(cyl.maxBar));
                          }}
                          className={`text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                            active
                              ? isDark ? 'bg-sky-950/60 border-sky-500 text-white' : 'bg-sky-50 border-sky-600 text-slate-900'
                              : isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-sm font-mono font-extrabold text-sky-600 dark:text-sky-400">{cyl.label}</div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">{cyl.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="o2-cyl-vol" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Su Hacmi — V<sub>su</sub> (L)
                    </label>
                    <input
                      id="o2-cyl-vol"
                      type="text"
                      inputMode="decimal"
                      value={cylinderWaterVol}
                      onChange={(e) => setCylinderWaterVol(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="o2-cyl-bar" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Manometre (bar)
                    </label>
                    <input
                      id="o2-cyl-bar"
                      type="text"
                      inputMode="decimal"
                      value={cylinderPressureBar}
                      onChange={(e) => setCylinderPressureBar(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                    <div className="flex gap-1 pt-0.5">
                      {[50, 100, 150, 200].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setCylinderPressureBar(String(b))}
                          className={`flex-1 py-0.5 rounded text-[10px] font-mono font-semibold border cursor-pointer ${
                            parseTr(cylinderPressureBar) === b
                              ? 'bg-sky-600 border-sky-600 text-white'
                              : isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="o2-cyl-flow" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Hasta Akımı (L/dk)
                    </label>
                    <input
                      id="o2-cyl-flow"
                      type="text"
                      inputMode="decimal"
                      value={cylinderFlowLpm}
                      onChange={(e) => setCylinderFlowLpm(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                    <div className="flex gap-1 pt-0.5">
                      {[2, 4, 6, 10, 15].map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setCylinderFlowLpm(String(f))}
                          className={`flex-1 py-0.5 rounded text-[10px] font-mono font-semibold border cursor-pointer ${
                            parseTr(cylinderFlowLpm) === f
                              ? 'bg-sky-600 border-sky-600 text-white'
                              : isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="o2-cyl-extra" className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Cihaz Ek Gazı (L/dk)
                    </label>
                    <input
                      id="o2-cyl-extra"
                      type="text"
                      inputMode="decimal"
                      value={extraVentFlowLpm}
                      onChange={(e) => setExtraVentFlowLpm(e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-mono font-bold focus:outline-none focus:border-sky-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                    <div className="flex gap-1 pt-0.5">
                      {[0, 1, 2, 3].map((ef) => (
                        <button
                          key={ef}
                          type="button"
                          onClick={() => setExtraVentFlowLpm(String(ef))}
                          className={`flex-1 py-0.5 rounded text-[10px] font-mono font-semibold border cursor-pointer ${
                            parseTr(extraVentFlowLpm) === ef
                              ? 'bg-sky-600 border-sky-600 text-white'
                              : isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          +{ef}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Güvenlik Rezerv Basıncı (P<sub>rezerv</sub>):
                  </span>
                  <div className="inline-flex gap-1.5">
                    {[0, 10, 20].map((res) => (
                      <button
                        key={res}
                        type="button"
                        onClick={() => setCylinderReserveBar(res)}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                          cylinderReserveBar === res
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {res} bar{res === 20 ? ' (Önerilen)' : ''}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className={`lg:col-span-5 rounded-xl border p-4 space-y-3.5 ${
                  cylinderCalc.isEmptyOrReserveOnly || cylinderCalc.isLowPressure || cylinderCalc.isShortDuration
                    ? isDark ? 'bg-rose-950/25 border-rose-500/40' : 'bg-rose-50/70 border-rose-200'
                    : isDark ? 'bg-sky-950/25 border-sky-500/30' : 'bg-sky-50/70 border-sky-200'
                }`}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tahmini Güvenli Kalan Süre {cylinderCalc.extraFlow > 0 ? `(Toplam ${cylinderCalc.flow} L/dk)` : ''}
                </div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-3xl font-mono font-black tabular-nums ${
                      cylinderCalc.isEmptyOrReserveOnly || cylinderCalc.isLowPressure || cylinderCalc.isShortDuration
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-sky-700 dark:text-sky-300'
                    }`}
                  >
                    {cylinderCalc.hours > 0 ? `${cylinderCalc.hours} sa ${cylinderCalc.remMinutes} dk` : `${cylinderCalc.minutes} dk`}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">(toplam {cylinderCalc.minutes} dk)</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Kullanılabilir O₂</div>
                    <div className="font-mono font-bold text-sm tabular-nums mt-0.5">{cylinderCalc.usableLiters} L</div>
                  </div>
                  <div className={`rounded-lg border p-2.5 ${isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Toplam Gaz (0 bar)</div>
                    <div className="font-mono font-bold text-sm tabular-nums mt-0.5">{cylinderCalc.totalLiters} L</div>
                  </div>
                </div>

                {(cylinderCalc.isEmptyOrReserveOnly || cylinderCalc.isLowPressure || cylinderCalc.isShortDuration) && (
                  <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                    <span>
                      <strong>Kritik Uyarı:</strong>{' '}
                      {cylinderCalc.bar <= 0
                        ? 'Tüp TAMAMEN BOŞ (0 bar)! Derhal dolu tüp ile değiştirin.'
                        : cylinderCalc.isEmptyOrReserveOnly
                          ? `Tüp yalnızca emniyet rezervinde (≤ ${cylinderReserveBar} bar · kullanılabilir gaz 0 L)! Transfer başlatılamaz.`
                          : 'Basınç ≤ 20 bar veya kalan süre < 15 dk! Hasta transportuna başlamadan önce yedek dolu tüp hazırlayın.'}
                    </span>
                  </div>
                )}

                <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  <strong>Transport İncisi:</strong> Pnömatik transport ventilatörleri hasta dakika ventilasyonuna ek olarak iç sürüş gazı (1–3 L/dk) tüketebilir; daima %25–30 emniyet payı ve yedek BVM bulundurun.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================== */}
      {/* SEKME 5: UZUN SÜRELİ OKSİJEN TEDAVİSİ (USOT / LTOT)                */}
      {/* ================================================================== */}
      {activeTab === 'ltot' && (
        <div className="space-y-6">
          <div className="flex items-baseline justify-between gap-2 px-1">
            <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              5. Uzun Süreli Oksijen Tedavisi (USOT / LTOT)
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              ATS 2020 · BTS 2015 · GOLD · NOTT / MRC / LOTT
            </span>
          </div>

          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                5.1. Tanım, Klinik Amaç ve Kanıta Dayalı Temel
              </h3>
              <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <strong>Uzun Süreli Oksijen Tedavisi (USOT / LTOT)</strong>, kronik ağır istirahat hipoksemisi olan hastalarda arteriyel oksijenasyonu güvenli sınıra (<MedicalText text="P_{a}O_{2}" /> ≥ 60 mmHg / <MedicalText text="SpO_{2}" /> ≥ %90) yükseltmek, kor pulmonale gelişimini yavaşlatmak ve <strong>sağkalımı uzatmak</strong> amacıyla evde günde <strong>en az 15 saat</strong> (ideal <strong>15–18+ saat/gün</strong>) uygulanan medikal oksijen tedavisidir.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">MRC Çalışması (Lancet, 1981)</div>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Ağır hipoksemik KOAH&apos;ta günde <strong>≥ 15 saat</strong> ev oksijeni alan grupta 5 yıllık mortalitenin anlamlı azaldığını gösteren ilk dönüm noktası RKÇ.
                </p>
              </div>
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-sky-600 dark:text-sky-400">NOTT Çalışması (Ann Intern Med, 1980)</div>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Sürekli (~18–24 saat/gün) oksijen tedavisinin yalnızca gece (12 saat) oksijen tedavisine kıyasla mortaliteyi anlamlı düzeyde daha fazla düşürdüğünü kanıtladı.
                </p>
              </div>
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-amber-600 dark:text-amber-400">LOTT Çalışması (NEJM, 2016)</div>
                <p className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Yalnızca <strong>orta düzey</strong> istirahat desatürasyonu (<MedicalText text="SpO_{2}" /> %89–93) veya izole egzersiz desatürasyonu olan stabil KOAH&apos;ta USOT&apos;un sağkalıma fayda sağlamadığını gösterdi.
                </p>
              </div>
            </div>
          </section>

          <section className={`rounded-xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}>
            <div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                5.2. USOT Endikasyonları ve Arteriyel Kan Gazı (AKG) Kuralları
              </h3>
              <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                ATS 2020, BTS 2015 ve GOLD 2024/2025 rehberlerine göre kalıcı USOT reçeteleme kriterleri:
              </p>
            </div>

            <div className={`rounded-xl border p-3.5 text-xs sm:text-sm leading-relaxed ${isDark ? 'bg-sky-950/30 border-sky-800/70 text-sky-100' : 'bg-sky-50 border-sky-200 text-sky-950'}`}>
              <strong className="text-sky-700 dark:text-sky-300">Zorunlu Ön Koşul (Stabilite &amp; Çift AKG Kuralı): </strong>
              Kalıcı USOT kararı akut alevlenmede alınan tek AKG ile verilmez. Akut alevlenmeden en az <strong>3–4 hafta</strong> (BTS: ≥ 5 hafta) sonra klinik stabilken, oda havasında istirahatte <strong>en az 3 hafta arayla alınmış 2 ayrı AKG</strong> ile doğrulanmalıdır. Taburculukta geçici başlanan olgular <strong>60–90 gün</strong> içinde yeniden değerlendirilir.
            </div>

            <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className={isDark ? 'bg-slate-950 text-slate-200 border-b border-slate-800' : 'bg-slate-100 text-slate-900 border-b border-slate-200'}>
                  <tr>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Endikasyon Grubu</th>
                    <th className="text-left p-3 font-semibold whitespace-nowrap">Oda Havası AKG / <MedicalText text="SpO_{2}" /></th>
                    <th className="text-left p-3 font-semibold">Ek Şart / Klinik Açıklama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 align-top font-bold text-emerald-600 dark:text-emerald-400">1. Mutlak (Kesin) Endikasyon</td>
                    <td className="p-3 align-top font-mono font-bold tabular-nums whitespace-nowrap">
                      <MedicalText text="P_{a}O_{2}" /> ≤ 55 mmHg (≤ 7,3 kPa)<br />veya <MedicalText text="SpO_{2}" /> ≤ %88
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      Hiperkapni olsun veya olmasın <strong>güçlü USOT endikasyonudur</strong> (KOAH &amp; İAH — ATS 2020).
                    </td>
                  </tr>
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 align-top font-bold text-amber-600 dark:text-amber-400">2. Koşullu (Komplikasyonlu)</td>
                    <td className="p-3 align-top font-mono font-bold tabular-nums whitespace-nowrap">
                      <MedicalText text="P_{a}O_{2}" /> 56–59 mmHg (7,4–7,9 kPa)<br />veya <MedicalText text="SpO_{2}" /> = %89
                    </td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      <strong>En az biri</strong> eşlik ediyorsa: Pulmoner hipertansiyon, sağ kalp yetmezliği / kor pulmonale veya sekonder polisitemi (<strong>Hct &gt; %55</strong>).
                    </td>
                  </tr>
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 align-top font-bold text-sky-600 dark:text-sky-400">3. KOAH Dışı &amp; Ambulatör</td>
                    <td className="p-3 align-top font-mono font-semibold tabular-nums whitespace-nowrap">Aynı AKG · Efor Desat.</td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      İAH, kistik fibrozis, PAH ve ağır kifoskolyozda aynı eşikler geçerlidir. Şiddetli efor desatürasyonunda <strong>ambulatör oksijen</strong> koşullu önerilir (ATS 2020).
                    </td>
                  </tr>
                  <tr className={isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50'}>
                    <td className="p-3 align-top font-bold text-rose-600 dark:text-rose-400">4. Rutin Önerilmeyen</td>
                    <td className="p-3 align-top font-mono font-semibold tabular-nums whitespace-nowrap"><MedicalText text="SpO_{2}" /> %89–93 (komplikasyonsuz)</td>
                    <td className="p-3 align-top text-xs leading-relaxed">
                      LOTT ve ATS 2020 doğrultusunda orta düzey istirahat hipoksemili komplikasyonsuz KOAH’ta <strong>rutin USOT önerilmez</strong>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-sky-600 dark:text-sky-400">Süre, Titrasyon &amp; Uçak Yolculuğu</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Günde <strong>≥ 15 saat</strong> (tercihen 18+ saat). İstirahatte <MedicalText text="P_{a}O_{2}" /> &gt; 60 / <MedicalText text="SpO_{2}" /> ≥ %90 (hiperkapnik KOAH&apos;ta %90–92); uyku/eforda +1 L/dk, <strong>uçak kabininde</strong> (~2.400 m; efektif <MedicalText text="FiO_{2}" /> ≈ %15) <strong>+1–2 L/dk</strong> artış gerekir.
                </p>
              </div>
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">Evde Cihaz (Zeolit Konsantratör)</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Standart ev kaynağı <strong>oksijen konsantratörüdür</strong>: <strong>Zeolit moleküler elek</strong> oda havasındaki azotu adsorbe ederek ~%90–95 <MedicalText text="O_{2}" /> üretir (akım &gt;4–5 L/dk çıkınca saflık hafif düşer).
                </p>
              </div>
              <div className={`rounded-xl border p-3.5 space-y-1 ${subtlePanel}`}>
                <div className="font-bold text-rose-600 dark:text-rose-400">Yangın, Sigara &amp; Termal Valf</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  Aktif sigara/açık alev ölümcül yüz yanığına yol açar; yapılandırılmış güvenlik eğitimi ve oksijen hortumuna <strong>hat içi yangın kesici valf (thermal firebreak)</strong> takılması önerilir.
                </p>
              </div>
            </div>

            <div className={`rounded-xl border p-4 space-y-2 text-xs leading-relaxed ${isDark ? 'bg-amber-950/20 border-amber-800/60 text-amber-100' : 'bg-amber-50/80 border-amber-200 text-amber-950'}`}>
              <div className="text-sm font-bold text-amber-700 dark:text-amber-300">
                5.3. USOT Kullanan Hastanın Perioperatif Yönetimi (Anestezi Köprüsü)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                <div><span className="font-bold block">1. Preop Bazal Kayıt</span>Ev akım hızı (L/dk), bazal <MedicalText text="SpO_{2}" /> ve bazal AKG (<MedicalText text="P_{a}CO_{2}" /> / HCO<sub>3</sub><sup>−</sup>) belgelenir.</div>
                <div><span className="font-bold block">2. İntraop &amp; Postop Hedef</span>Hiperoksiden kaçınılarak bazal/hedef <strong>%88–92</strong> korunur; mümkünse rejyonal anestezi tercih edilir.</div>
                <div><span className="font-bold block">3. Opioid &amp; NMB Hassasiyeti</span>Opioid depresyonu ve rezidüel kürarizasyon (kantitatif TOF ≥ 0,90 şart!) hızla hiperkapnik komaya ilerler.</div>
                <div><span className="font-bold block">4. Erken NIV / Ev Cihazı</span>Ekstübasyon sonrası profilaktik/erken <strong>NIV veya HFNC</strong> eşiği düşük tutulur.</div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================== */}
      {/* SEKME 6: 6 KLİNİK VAKA STÜDYOSU                                    */}
      {/* ================================================================== */}
      {activeTab === 'cases' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <h2 className={`text-lg sm:text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                6. Klinik Vaka Stüdyosu (6 Yatak Başı &amp; Board Senaryosu)
              </h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                KOAH hiperkapnisi, MetHb vs COHb, basit maske tuzağı, PREOXI obez RSI, havayolu yangını ve Boyle transport hesabı
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-sky-500/15 text-sky-600 dark:text-sky-400">
                Doğru: {answeredCorrectCount} / {OXYGEN_CLINICAL_CASES.length}
              </span>
              {Object.keys(caseAnswers).length > 0 && (
                <button
                  type="button"
                  onClick={() => setCaseAnswers({})}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                    isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Yanıtları Sıfırla</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Sticky Case Navigator */}
          <MobileStickyStepBar
            steps={mobileCaseSteps}
            stepIndex={activeCaseIdx}
            onSelectStep={(idx) => selectCase(idx, true)}
            isDark={isDark}
            accent="sky"
            unitLabel="Vaka"
          />

          {/* Desktop Case Selector Pills */}
          <div className="hidden lg:grid grid-cols-6 gap-2">
            {OXYGEN_CLINICAL_CASES.map((c, idx) => {
              const ans = caseAnswers[c.id];
              const isCorrect = ans === c.correctOptionId;
              const isWrong = Boolean(ans) && !isCorrect;
              const isCurrent = idx === activeCaseIdx;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectCase(idx, false)}
                  className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                    isCurrent
                      ? isDark ? 'bg-sky-950/60 border-sky-500 text-white' : 'bg-sky-50 border-sky-600 text-slate-900'
                      : isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Vaka 0{idx + 1}</span>
                    {isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                    {isWrong && <XCircle className="w-3.5 h-3.5 text-rose-500" />}
                    {!ans && <HelpCircle className="w-3.5 h-3.5 text-slate-400" />}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{c.tag}</div>
                </button>
              );
            })}
          </div>

          {/* Active Case Card */}
          <div
            ref={caseCardRef}
            {...caseSwipeHandlers}
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surfaceCard}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">{activeCase.tag}</span>
                <h3 className={`text-base sm:text-lg font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {activeCase.title}
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500">
                {activeCaseIdx + 1} / {OXYGEN_CLINICAL_CASES.length}
              </span>
            </div>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              {activeCase.vignette}
            </p>

            <div className={`rounded-xl border px-3.5 py-2.5 font-mono text-xs font-semibold ${subtlePanel}`}>
              {activeCase.vitals}
            </div>

            <div className="text-sm font-bold">{activeCase.question}</div>

            <div className="space-y-2.5">
              {activeCase.options.map((opt) => {
                const isPicked = selectedAnswer === opt.id;
                const isRight = opt.id === activeCase.correctOptionId;
                const reveal = Boolean(selectedAnswer);

                let optStyle = isDark
                  ? 'bg-slate-950/60 border-slate-800 text-slate-200 hover:border-sky-500/60'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-500';
                if (reveal && isRight) {
                  optStyle = isDark
                    ? 'bg-emerald-950/50 border-emerald-500 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-500 text-emerald-950';
                } else if (reveal && isPicked && !isRight) {
                  optStyle = isDark
                    ? 'bg-rose-950/50 border-rose-500 text-rose-100'
                    : 'bg-rose-50 border-rose-500 text-rose-950';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCaseAnswers((prev) => ({ ...prev, [activeCase.id]: opt.id }))}
                    className={`w-full text-left rounded-xl border p-3.5 text-xs sm:text-sm flex items-start gap-2.5 transition-all cursor-pointer ${optStyle}`}
                  >
                    <span className="font-mono font-bold uppercase shrink-0 mt-0.5">{opt.id})</span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {selectedAnswer && (
              <div
                className={`rounded-xl border p-4 space-y-2 text-xs sm:text-sm leading-relaxed ${
                  selectedAnswer === activeCase.correctOptionId
                    ? isDark ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-100' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : isDark ? 'bg-amber-950/30 border-amber-700/60 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="font-extrabold">
                  {selectedAnswer === activeCase.correctOptionId ? 'Doğru Yanıt!' : 'Açıklama ve Doğru Yaklaşım:'}
                </div>
                <p>{activeCase.explanation}</p>
                <div className="pt-1.5 border-t border-current/15 font-bold">
                  Klinik İnci: {activeCase.pearl}
                </div>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={activeCaseIdx === 0}
                onClick={() => selectCase(activeCaseIdx - 1, true)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  isDark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Önceki Vaka</span>
              </button>
              <button
                type="button"
                disabled={activeCaseIdx === OXYGEN_CLINICAL_CASES.length - 1}
                onClick={() => selectCase(activeCaseIdx + 1, true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Sonraki Vaka</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BÖLÜM SONU SEKME GEÇİŞİ */}
      <VentilationSectionFooterNav
        tabs={TABS}
        activeTabId={activeTab}
        onSelectTab={selectMainTab}
        isDark={isDark}
        accent="sky"
      />

      {/* KAYNAKLAR (Varsayılan Kapalı Akordiyon) */}
      <section className={`rounded-xl border overflow-hidden ${surfaceCard}`}>
        <button
          type="button"
          onClick={() => setShowRefs((r) => !r)}
          aria-expanded={showRefs}
          className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-bold cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-500" />
            <span>Kılavuzlar ve Temel Referans Kaynakları ({OXYGEN_REFERENCES.length})</span>
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showRefs ? 'rotate-180' : ''}`} />
        </button>

        {showRefs && (
          <div className={`px-5 pb-5 pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <ol className="space-y-2.5 text-xs sm:text-sm">
              {OXYGEN_REFERENCES.map((ref, idx) => (
                <li key={ref.title} className={`flex items-start gap-3 rounded-lg border p-3 ${subtlePanel}`}>
                  <span className="font-mono text-xs font-bold text-sky-500 mt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="leading-relaxed">
                    <span className="font-semibold">{ref.authors}</span>{' '}
                    <span className="italic"><MedicalText text={ref.title} /></span>{' '}
                    <span className="text-slate-500 dark:text-slate-400">{ref.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </div>
  );
};

export default OxygenTherapyModule;
