import React, { useState } from 'react';
import {
  Wind,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Copy,
  Check,
  Info,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Activity,
  ShieldAlert,
  Stethoscope,
  ClipboardList,
  CigaretteOff,
  Scissors,
  Heart,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, copyToClipboard, updateHashRoute } from '../../utils/deepLink';

interface PulmonaryRiskCalculatorProps {
  isDark: boolean;
}

type MainTab = 'ariscat' | 'thoracic' | 'pft-guide';
type ThoracicCalcMode = 'segments' | 'perfusion';

interface ResectionPreset {
  id: string;
  label: string;
  segments: number;
  isPneumonectomy?: boolean;
  defaultPerfusionPct?: number;
}

const RESECTION_PRESETS: ResectionPreset[] = [
  { id: 'segmentectomy', label: 'Segmentektomi (2 seg)', segments: 2 },
  { id: 'rul', label: 'Sağ Üst Lob (3 seg)', segments: 3 },
  { id: 'rml', label: 'Sağ Orta Lob (2 seg)', segments: 2 },
  { id: 'rll', label: 'Sağ Alt Lob (5 seg)', segments: 5 },
  { id: 'r-bilo-um', label: 'Sağ Bilobektomi Ü+O (5 seg)', segments: 5 },
  { id: 'r-bilo-ml', label: 'Sağ Bilobektomi O+A (7 seg)', segments: 7 },
  { id: 'lul', label: 'Sol Üst Lob + Lingula (5 seg)', segments: 5 },
  { id: 'lll', label: 'Sol Alt Lob (4 seg)', segments: 4 },
  { id: 'r-pneumo', label: 'Sağ Pnömonektomi (10 seg)', segments: 10, isPneumonectomy: true, defaultPerfusionPct: 55 },
  { id: 'l-pneumo', label: 'Sol Pnömonektomi (9 seg)', segments: 9, isPneumonectomy: true, defaultPerfusionPct: 45 },
];

export const PulmonaryRiskCalculator: React.FC<PulmonaryRiskCalculatorProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<MainTab>('ariscat');
  const [copied, setCopied] = useState<boolean>(false);
  const [showLiterature, setShowLiterature] = useState<boolean>(false);

  // ==================== TAB 1: ARISCAT STATE ====================
  const [agePoints, setAgePoints] = useState<number>(0); // 0: <=50, 3: 51-80, 16: >80
  const [spo2Points, setSpo2Points] = useState<number>(0); // 0: >=96, 8: 91-95, 24: <=90
  const [respInfection, setRespInfection] = useState<boolean>(false); // +17
  const [anemia, setAnemia] = useState<boolean>(false); // +11 (Hb <= 10 g/dL)
  const [incisionPoints, setIncisionPoints] = useState<number>(0); // 0: Periferik, 15: Üst Abdominal, 24: İntratorasik
  const [durationPoints, setDurationPoints] = useState<number>(0); // 0: <=2h, 16: >2-3h, 23: >3h
  const [emergency, setEmergency] = useState<boolean>(false); // +8

  // Ek Klinik Risk Değiştiriciler (ARISCAT dışında kalan önemli faktörler)
  const [modifiers, setModifiers] = useState({
    severeCopdAsthma: false,
    osaOhs: false,
    hypoalbuminemia: false,
    chfOrPh: false,
    activeSmoking: false,
    frailty: false,
  });

  // ==================== TAB 2: THORACIC (ppoFEV1 / ppoDLCO + ThRCRI) STATE ====================
  const [calcMode, setCalcMode] = useState<ThoracicCalcMode>('segments');
  const [preopFev1, setPreopFev1] = useState<number>(75);
  const [preopDlco, setPreopDlco] = useState<number>(68);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('rul');
  const [resectedSegments, setResectedSegments] = useState<number>(3);
  const [obstructedInResected, setObstructedInResected] = useState<number>(0);
  const [obstructedInOther, setObstructedInOther] = useState<number>(0);
  const [perfusionPct, setPerfusionPct] = useState<number>(45);

  // ThRCRI (Thoracic Revised Cardiac Risk Index - Brunelli 2010)
  const [thRcri, setThRcri] = useState({
    ihd: false, // 1.5
    cvd: false, // 1.5
    creatinineOver2: false, // 1.0
    pneumonectomy: false, // 1.5
  });

  // ==================== ARISCAT CALCULATIONS ====================
  const ariscatScore =
    agePoints +
    spo2Points +
    (respInfection ? 17 : 0) +
    (anemia ? 11 : 0) +
    incisionPoints +
    durationPoints +
    (emergency ? 8 : 0);

  const ariscatTier =
    ariscatScore < 26
      ? {
          id: 'low' as const,
          label: 'DÜŞÜK RİSK (< 26 Puan)',
          shortLabel: 'Düşük Risk',
          ppcRate: '%1,6',
          periscopeRate: '~%3,4',
          tone: 'emerald' as const,
          summary:
            'Postoperatif pulmoner komplikasyon (PPC) olasılığı düşüktür. Rutin pre-op SFT, akciğer grafisi veya AKG gerekmez; standart akciğer koruyucu ventilasyon ve tam NMB geri döndürme ile ilerlenir.',
        }
      : ariscatScore <= 44
        ? {
            id: 'intermediate' as const,
            label: 'ORTA RİSK (26 – 44 Puan)',
            shortLabel: 'Orta Risk',
            ppcRate: '%13,3',
            periscopeRate: '~%13',
            tone: 'amber' as const,
            summary:
              'Klinik olarak anlamlı PPC riski vardır. Değiştirilebilir riskleri (anemi, son 1 ay enfeksiyonu, bronkospazm, sigara) optimize edin; koruyucu ventilasyon, rejyonal analjezi ve tam NMB geri döndürmeyi (TOFR ≥ 0,90–0,95) uygulayın.',
          }
        : {
            id: 'high' as const,
            label: 'YÜKSEK RİSK (≥ 45 Puan)',
            shortLabel: 'Yüksek Risk',
            ppcRate: '%42,1',
            periscopeRate: '~%38',
            tone: 'rose' as const,
            summary:
              'Çok yüksek PPC (atelektazi, pnömoni, solunum yetmezliği, reentübasyon) riski! Mümkünse elektif cerrahi öncesi optimizasyon/prehabilitasyon, rejyonal/epidural analjezi, katı koruyucu ventilasyon, Sugammadeks (TOFR ≥ 0,95) ve post-op profilaktik NIV/HFNC + HDU/YBÜ planlayın.',
          };

  const activeModifierLabels: string[] = [];
  if (modifiers.severeCopdAsthma) activeModifierLabels.push('Ağır/kontrolsüz KOAH veya Astım');
  if (modifiers.osaOhs) activeModifierLabels.push('OSAS / OHS (STOP-BANG ≥ 5 veya HCO₃⁻ ≥ 27)');
  if (modifiers.hypoalbuminemia) activeModifierLabels.push('Hipoalbüminemi (Albümin < 3,5 g/dL)');
  if (modifiers.chfOrPh) activeModifierLabels.push('Kalp Yetersizliği veya Pulmoner Hipertansiyon');
  if (modifiers.activeSmoking) activeModifierLabels.push('Aktif Sigara Kullanımı');
  if (modifiers.frailty) activeModifierLabels.push('Kırılganlık (Frailty) / Fonksiyonel Bağımlılık');

  // ==================== THORACIC CALCULATIONS ====================
  const safePreopFev1 = Math.max(10, Math.min(150, Number.isFinite(preopFev1) ? preopFev1 : 0));
  const safePreopDlco = Math.max(10, Math.min(150, Number.isFinite(preopDlco) ? preopDlco : 0));
  const safeResected = Math.max(1, Math.min(12, Number.isFinite(resectedSegments) ? resectedSegments : 1));
  const safeObstructedInResected = Math.max(0, Math.min(safeResected, Number.isFinite(obstructedInResected) ? obstructedInResected : 0));
  const maxOtherObstructed = Math.max(0, Math.min(10, 19 - safeResected - 1));
  const safeObstructedInOther = Math.max(0, Math.min(maxOtherObstructed, Number.isFinite(obstructedInOther) ? obstructedInOther : 0));
  const totalObstructed = safeObstructedInResected + safeObstructedInOther;
  const totalFunctionalSegments = Math.max(1, 19 - totalObstructed);
  // Çıkarılacak lobun içindeki tıkalı/atelektatik segmentler zaten gaz değişimine katılmadığı için hem paydan (y) hem paydadan (z) düşülür!
  const effectiveResected = Math.max(0, Math.min(totalFunctionalSegments - 1, safeResected - safeObstructedInResected));
  const safePerfusion = Math.max(0, Math.min(80, perfusionPct));

  const retentionFactor =
    calcMode === 'segments'
      ? Math.max(0, 1 - effectiveResected / totalFunctionalSegments)
      : Math.max(0, 1 - safePerfusion / 100);

  const ppoFev1 = parseFloat((safePreopFev1 * retentionFactor).toFixed(1));
  const ppoDlco = parseFloat((safePreopDlco * retentionFactor).toFixed(1));
  const minPpo = Math.min(ppoFev1, ppoDlco);

  const thRcriScore =
    (thRcri.ihd ? 1.5 : 0) +
    (thRcri.cvd ? 1.5 : 0) +
    (thRcri.creatinineOver2 ? 1.0 : 0) +
    (thRcri.pneumonectomy ? 1.5 : 0);

  const isThRcriHigh = thRcriScore >= 2.0;

  const thoracicTier =
    minPpo >= 60
      ? {
          id: 'low' as const,
          label: 'DÜŞÜK RİSK — HER İKİ ppo ≥ %60',
          badge: 'Ek Egzersiz Testi Gerekmez',
          tone: 'emerald' as const,
          action:
            'Hem ppoFEV₁ hem ppoDLCO ≥ %60 olduğundan standart anatomik akciğer rezeksiyonu (lobektomi/pnömonektomi) için pulmoner rezerv yeterlidir. ThRCRI < 2 ve fonksiyonel kapasite iyiyse ek egzersiz testi veya CPET gerekmeden cerrahiye ilerlenebilir.',
          nextStep: 'ThRCRI kontrolü → Standart torasik anestezi + OLV + multimodal/rejyonal analjezi (TEA/PVB/ESP).',
        }
      : minPpo >= 30
        ? {
            id: 'moderate' as const,
            label: 'ORTA RİSK — ppoFEV₁ veya ppoDLCO %30–59 ARALIĞINDA',
            badge: 'Düşük Teknolojili Egzersiz Testi Şart',
            tone: 'amber' as const,
            action:
              'En az bir parametre %30–59 aralığındadır. ACCP 2013 & ERS/ESTS 2025 gereği önce düşük teknolojili egzersiz testi yapılmalıdır: Merdiven Çıkma > 22 m, Shuttle Walk ≥ 400 m veya 6DYT ≥ 400 m (ERS/ESTS 2025).',
            nextStep:
              'Testi geçerse düşük/orta risk (minimal invaziv VATS/RATS tercih). Geçemezse veya eforda SpO₂ > %4 düşerse → Formal CPET (peak VO₂ + VE/VCO₂ eğimi) zorunludur!',
          }
        : {
            id: 'high' as const,
            label: 'YÜKSEK RİSK — ppoFEV₁ veya ppoDLCO < %30',
            badge: 'Formal CPET (VO₂peak + VE/VCO₂) ZORUNLU!',
            tone: 'rose' as const,
            action:
              'Yüksek perioperatif mortalite ve uzun dönem solunum sakatlığı riski! Formal Kardiyopulmoner Egzersiz Testi (CPET) zorunludur: ERS/ESTS 2025 eşiklerine göre peak VO₂ ≥ 15 mL/kg/dk düşük risk, 12–15 orta risk, < 12 mL/kg/dk (ACCP 2013: < 10 veya < %35) yüksek cerrahi risk göstergesidir; ayrıca VE/VCO₂ eğimi ve kırılganlık (Fried) değerlendirilir.',
            nextStep:
              'Yüksek CPET riskinde: Multidisipliner konsey, sublobar rezeksiyon (segmentektomi), SBRT / non-cerrahi tedavi veya ≤ 3 haftalık süpervize prehabilitasyon değerlendirilir!',
          };

  const handleSelectPreset = (preset: ResectionPreset) => {
    setSelectedPresetId(preset.id);
    setResectedSegments(preset.segments);
    setObstructedInResected((prev) => Math.min(prev, preset.segments));
    setThRcri((prev) => ({ ...prev, pneumonectomy: Boolean(preset.isPneumonectomy) }));
    if (preset.isPneumonectomy) {
      setCalcMode('perfusion');
      if (preset.defaultPerfusionPct) {
        setPerfusionPct(preset.defaultPerfusionPct);
      }
    } else {
      setCalcMode('segments');
    }
  };

  const handleReset = () => {
    if (activeTab === 'ariscat') {
      setAgePoints(0);
      setSpo2Points(0);
      setRespInfection(false);
      setAnemia(false);
      setIncisionPoints(0);
      setDurationPoints(0);
      setEmergency(false);
      setModifiers({
        severeCopdAsthma: false,
        osaOhs: false,
        hypoalbuminemia: false,
        chfOrPh: false,
        activeSmoking: false,
        frailty: false,
      });
    } else if (activeTab === 'thoracic') {
      setCalcMode('segments');
      setPreopFev1(75);
      setPreopDlco(68);
      setSelectedPresetId('rul');
      setResectedSegments(3);
      setObstructedInResected(0);
      setObstructedInOther(0);
      setPerfusionPct(45);
      setThRcri({ ihd: false, cvd: false, creatinineOver2: false, pneumonectomy: false });
    }
  };

  const handleCopy = () => {
    let report = '';
    if (activeTab === 'ariscat') {
      const ageText = agePoints === 0 ? '≤ 50 yaş (0)' : agePoints === 3 ? '51–80 yaş (+3)' : '> 80 yaş (+16)';
      const spo2Text = spo2Points === 0 ? '≥ %96 (0)' : spo2Points === 8 ? '%91–95 (+8)' : '≤ %90 (+24)';
      const incText =
        incisionPoints === 0 ? 'Periferik (0)' : incisionPoints === 15 ? 'Üst Abdominal (+15)' : 'İntratorasik (+24)';
      const durText =
        durationPoints === 0 ? '≤ 2 saat (0)' : durationPoints === 16 ? '> 2–3 saat (+16)' : '> 3 saat (+23)';

      report = `[PREOPERATİF PULMONER RİSK (ARISCAT) DEĞERLENDİRMESİ]
Yöntem: ARISCAT Skoru (Canet 2010 / PERISCOPE 2014)
Toplam Skor: ${ariscatScore} / 123 Puan — ${ariscatTier.label}
Tahmini PPC Riski: ${ariscatTier.ppcRate} (PERISCOPE dış doğrulama: ${ariscatTier.periscopeRate})
Parametreler:
• Yaş: ${ageText}
• Pre-op Oda Havası SpO₂: ${spo2Text}
• Son 1 Ayda Solunum Enfeksiyonu: ${respInfection ? 'Evet (+17)' : 'Hayır (0)'}
• Pre-op Anemi (Hb ≤ 10 g/dL): ${anemia ? 'Evet (+11)' : 'Hayır (0)'}
• Cerrahi İnsizyon: ${incText}
• Cerrahi Süre: ${durText}
• Acil Cerrahi: ${emergency ? 'Evet (+8)' : 'Hayır (0)'}${
        activeModifierLabels.length > 0
          ? `\nEk Klinik Risk Değiştiriciler: ${activeModifierLabels.join('; ')}`
          : ''
      }
Klinik Plan: ${ariscatTier.summary}`;
    } else {
      const methodLabel =
        calcMode === 'segments'
          ? `19-Segment Anatomik Yöntem (Çıkarılacak Fonksiyonel y = ${effectiveResected} [${safeResected} − ${safeObstructedInResected} tıkalı] / Toplam Fonksiyonel z = ${totalFunctionalSegments} seg)`
          : `Kantitatif V/Q Perfüzyon Sintigrafisi (Çıkarılacak Akciğer Perfüzyonu: %${safePerfusion})`;

      report = `[GÖĞÜS CERRAHİSİ — AKCİĞER REZEKSİYONU PREOPERATİF DEĞERLENDİRMESİ]
Kılavuz: ACCP 2013 & ERS/ESTS 2025 Akciğer Rezeksiyonu Fonksiyonel Değerlendirme
Hesaplama Yöntemi: ${methodLabel}
Pre-op Değerler: FEV₁ = %${safePreopFev1} | DLCO = %${safePreopDlco}
Öngörülen Post-op Değerler: ppoFEV₁ = %${ppoFev1} | ppoDLCO = %${ppoDlco}
Torasik Kardiyak Risk (ThRCRI): ${thRcriScore.toFixed(1)} puan (${isThRcriHigh ? 'YÜKSEK ≥ 2 — Kardiyoloji/EKO değerlendir' : 'Düşük/Orta < 2'})
Pulmoner Risk Sınıfı: ${thoracicTier.label}
Önerilen Basamak: ${thoracicTier.nextStep}`;
    }

    copyToClipboard(report).then((ok) => {
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    });
  };

  const toneStyles = {
    emerald: {
      box: isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badge: isDark ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-emerald-100 text-emerald-800 border-emerald-300',
      bigText: isDark ? 'text-emerald-400' : 'text-emerald-700',
      bar: 'bg-emerald-500',
    },
    amber: {
      box: isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900',
      badge: isDark ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-amber-100 text-amber-800 border-amber-300',
      bigText: isDark ? 'text-amber-400' : 'text-amber-700',
      bar: 'bg-amber-500',
    },
    rose: {
      box: isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900',
      badge: isDark ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-rose-100 text-rose-800 border-rose-300',
      bigText: isDark ? 'text-rose-400' : 'text-rose-700',
      bar: 'bg-rose-500',
    },
  };

  const quickLinks: { label: string; badge: string; toolId: string; subId?: string }[] = [
    { label: 'STOP-BANG & OHS Tarama', badge: 'Preop', toolId: 'preop', subId: 'stop-bang' },
    { label: 'DASI (METs / VO₂peak)', badge: 'Preop', toolId: 'preop', subId: 'dasi' },
    { label: 'Kardiyak Değerlendirme (AHA 2024 / EACTS)', badge: 'Preop', toolId: 'preop', subId: 'mace' },
    { label: 'Kırılganlık (CFS v2.0 / Mini-Cog)', badge: 'Preop', toolId: 'preop', subId: 'frailty-geriatric' },
    { label: 'Ameliyat Erteleme Matrisi', badge: 'Preop', toolId: 'preop', subId: 'cancellation-matrix' },
    { label: 'KOAH Perioperatif Protokol', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'copd' },
    { label: 'Astım (GINA 2026)', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'asthma' },
    { label: 'OHS Protokolü', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'obesity-hypoventilation-syndrome' },
    { label: 'Pulmoner Hipertansiyon (Grup 1–5)', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'pulmonary-arterial-hypertension' },
    { label: 'Santral Hava Yolu Obstrüksiyonu', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'central-airway-obstruction' },
    { label: 'Non-İnvaziv Ventilasyon (NIV)', badge: 'Ventilasyon', toolId: 'mechanical-ventilation', subId: 'niv' },
  ];

  return (
    <div
      className={`rounded-2xl border transition-all ${
        isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}
    >
      {/* Üst Başlık */}
      <div
        className={`p-5 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isDark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-100 bg-slate-50/70'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              isDark ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20' : 'bg-sky-50 text-sky-600 border border-sky-200'
            }`}
          >
            <Wind className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Preoperatif Pulmoner Risk &amp; Solunum Değerlendirmesi
              </h2>
              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  isDark ? 'bg-sky-500/15 text-sky-300 border-sky-500/30' : 'bg-sky-50 text-sky-700 border-sky-200'
                }`}
              >
                ARISCAT · ERS/ESTS 2025 · SFT Kuralları
              </span>
            </div>
            <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Göğüs dışı cerrahide ARISCAT PPC riski, akciğer rezeksiyonunda ppoFEV₁/ppoDLCO &amp; ThRCRI ve kanıta dayalı SFT/DLCO/AKG karar matrisi
            </p>
          </div>
        </div>

        {/* Sağ Aksiyon Butonları (Sekme 1 & 2 için) */}
        {activeTab !== 'pft-guide' && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleReset}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isDark
                    ? 'bg-sky-600 hover:bg-sky-500 text-white border-sky-500'
                    : 'bg-sky-600 hover:bg-sky-700 text-white border-sky-600'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Rapor Kopyalandı' : 'Notu Kopyala'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Ana 3 Sekme Seçici */}
      <div className={`px-5 sm:px-6 pt-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="flex flex-wrap gap-2 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('ariscat')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'ariscat'
                ? isDark
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm'
                  : 'bg-sky-50 text-sky-800 border-sky-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>1. Göğüs Dışı Cerrahi · ARISCAT</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('thoracic')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'thoracic'
                ? isDark
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40 shadow-sm'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Scissors className="w-4 h-4" />
            <span>2. Akciğer Rezeksiyonu · ppoFEV₁ / ppoDLCO</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pft-guide')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'pft-guide'
                ? isDark
                  ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm'
                  : 'bg-teal-50 text-teal-800 border-teal-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>3. SFT · DLCO · Grafi · AKG &amp; Sigara Kuralları</span>
          </button>
        </div>
      </div>

      {/* ==================== SEKME 1: ARISCAT ==================== */}
      {activeTab === 'ariscat' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sol: 7 ARISCAT Parametresi */}
            <div className="lg:col-span-7 space-y-4">
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                  isDark ? 'bg-sky-500/10 border-sky-500/25 text-sky-200' : 'bg-sky-50 border-sky-200 text-sky-900'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-500" />
                <div>
                  <strong>ARISCAT (Assess Respiratory Risk in Surgical Patients in Catalonia):</strong> 7 yatak başı parametre ile genel, nöraksiyel veya rejyonal anestezi altında <strong>Postoperatif Pulmoner Komplikasyon (PPC)</strong> riskini öngörür (<em>Canet 2010; PERISCOPE dış doğrulama Mazo 2014</em>). Akciğer rezeksiyonu adaylarında ayrıca <strong>Sekme 2</strong> kullanılmalıdır!
                </div>
              </div>

              {/* 1. Yaş */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold">1. Yaş (Age)</span>
                  <span className="text-[11px] font-mono text-sky-500 font-bold">+{agePoints} puan</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '≤ 50 yaş', pts: 0 },
                    { label: '51 – 80 yaş', pts: 3 },
                    { label: '> 80 yaş', pts: 16 },
                  ].map((opt) => (
                    <button
                      key={opt.pts}
                      type="button"
                      onClick={() => setAgePoints(opt.pts)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-center ${
                        agePoints === opt.pts
                          ? isDark
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-sky-600 border-sky-600 text-white'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <div>{opt.label}</div>
                      <div className={`text-[10px] font-mono mt-0.5 ${agePoints === opt.pts ? 'opacity-90' : 'text-slate-400'}`}>
                        {opt.pts === 0 ? '0 puan' : `+${opt.pts} puan`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Pre-op SpO2 */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold">2. Preoperatif Oda Havasında SpO₂ (Yatar Pozisyonda)</span>
                  <span className="text-[11px] font-mono text-sky-500 font-bold">+{spo2Points} puan</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '≥ %96', pts: 0 },
                    { label: '%91 – %95', pts: 8 },
                    { label: '≤ %90', pts: 24 },
                  ].map((opt) => (
                    <button
                      key={opt.pts}
                      type="button"
                      onClick={() => setSpo2Points(opt.pts)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-center ${
                        spo2Points === opt.pts
                          ? isDark
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-sky-600 border-sky-600 text-white'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <div>{opt.label}</div>
                      <div className={`text-[10px] font-mono mt-0.5 ${spo2Points === opt.pts ? 'opacity-90' : 'text-slate-400'}`}>
                        {opt.pts === 0 ? '0 puan' : `+${opt.pts} puan`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 & 4 & 7 Toggle Satırı */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRespInfection((v) => !v)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    respInfection
                      ? isDark
                        ? 'bg-rose-500/15 border-rose-400 text-rose-200'
                        : 'bg-rose-50 border-rose-400 text-rose-900'
                      : isDark
                        ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">3. Son 1 Ay ÜSYE / ASYE</span>
                    <span className="text-[11px] font-mono font-bold text-rose-500">+17</span>
                  </div>
                  <p className="text-[11px] opacity-80 mt-1">Son 30 günde üst/alt solunum yolu enfeksiyonu</p>
                </button>

                <button
                  type="button"
                  onClick={() => setAnemia((v) => !v)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    anemia
                      ? isDark
                        ? 'bg-amber-500/15 border-amber-400 text-amber-200'
                        : 'bg-amber-50 border-amber-400 text-amber-900'
                      : isDark
                        ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">4. Pre-op Anemi</span>
                    <span className="text-[11px] font-mono font-bold text-amber-500">+11</span>
                  </div>
                  <p className="text-[11px] opacity-80 mt-1">Hemoglobin ≤ 10 g/dL</p>
                </button>

                <button
                  type="button"
                  onClick={() => setEmergency((v) => !v)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    emergency
                      ? isDark
                        ? 'bg-rose-500/15 border-rose-400 text-rose-200'
                        : 'bg-rose-50 border-rose-400 text-rose-900'
                      : isDark
                        ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-500'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">7. Acil Cerrahi</span>
                    <span className="text-[11px] font-mono font-bold text-rose-500">+8</span>
                  </div>
                  <p className="text-[11px] opacity-80 mt-1">Planlanmamış / acil prosedür</p>
                </button>
              </div>

              {/* 5. Cerrahi İnsizyon Yeri */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold">5. Cerrahi İnsizyon Yeri</span>
                  <span className="text-[11px] font-mono text-sky-500 font-bold">+{incisionPoints} puan</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Periferik / Alt Abd.', pts: 0 },
                    { label: 'Üst Abdominal', pts: 15 },
                    { label: 'İntratorasik', pts: 24 },
                  ].map((opt) => (
                    <button
                      key={opt.pts}
                      type="button"
                      onClick={() => setIncisionPoints(opt.pts)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-center ${
                        incisionPoints === opt.pts
                          ? isDark
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-sky-600 border-sky-600 text-white'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <div>{opt.label}</div>
                      <div className={`text-[10px] font-mono mt-0.5 ${incisionPoints === opt.pts ? 'opacity-90' : 'text-slate-400'}`}>
                        {opt.pts === 0 ? '0 puan' : `+${opt.pts} puan`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. Cerrahi Süre */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold">6. Tahmini Cerrahi Süre</span>
                  <span className="text-[11px] font-mono text-sky-500 font-bold">+{durationPoints} puan</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '≤ 2 saat', pts: 0 },
                    { label: '> 2 – 3 saat', pts: 16 },
                    { label: '> 3 saat', pts: 23 },
                  ].map((opt) => (
                    <button
                      key={opt.pts}
                      type="button"
                      onClick={() => setDurationPoints(opt.pts)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-center ${
                        durationPoints === opt.pts
                          ? isDark
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-sky-600 border-sky-600 text-white'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <div>{opt.label}</div>
                      <div className={`text-[10px] font-mono mt-0.5 ${durationPoints === opt.pts ? 'opacity-90' : 'text-slate-400'}`}>
                        {opt.pts === 0 ? '0 puan' : `+${opt.pts} puan`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ek Risk Değiştiriciler (ARISCAT Kör Noktaları) */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/30 border-slate-700/70' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold">ARISCAT Dışında Kalan Ek Klinik Risk Değiştiriciler (Notunuza Eklenir)</span>
                </div>
                <p className={`text-[11px] mb-2.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  ARISCAT puanına doğrudan girmese de PPC riskini bağımsız artıran klinik faktörleri işaretleyebilirsiniz:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'severeCopdAsthma' as const, label: 'Ağır / Kontrolsüz KOAH veya Astım' },
                    { key: 'osaOhs' as const, label: 'OSAS / OHS (STOP-BANG ≥ 5 · HCO₃⁻ ≥ 27)' },
                    { key: 'hypoalbuminemia' as const, label: 'Hipoalbüminemi (Albümin < 3,5 g/dL)' },
                    { key: 'chfOrPh' as const, label: 'Kalp Yetersizliği veya Pulmoner HT' },
                    { key: 'activeSmoking' as const, label: 'Aktif Sigara Kullanımı' },
                    { key: 'frailty' as const, label: 'Kırılganlık (Frailty) / Bağımlı Fonksiyon' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        modifiers[item.key]
                          ? isDark
                            ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                            : 'bg-amber-50 border-amber-300 text-amber-900'
                          : isDark
                            ? 'bg-slate-900/50 border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={modifiers[item.key]}
                        onChange={() => setModifiers((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                        className="accent-amber-500"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Sağ: Canlı ARISCAT Sonuç Paneli & Risk Azaltma Paketi */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`p-5 rounded-2xl border ${toneStyles[ariscatTier.tone].box}`}>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">ARISCAT Toplam Skoru</span>
                  <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneStyles[ariscatTier.tone].badge}`}>
                    {ariscatTier.shortLabel}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className={`text-4xl font-black font-mono ${toneStyles[ariscatTier.tone].bigText}`}>
                    {ariscatScore}
                  </span>
                  <span className="text-xs opacity-75 font-mono">/ 123 puan</span>
                </div>

                {/* Risk Çubuğu */}
                <div className="mt-3 mb-4">
                  <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-white/80'}`}>
                    <div
                      className={`h-full transition-all duration-300 ${toneStyles[ariscatTier.tone].bar}`}
                      style={{ width: `${Math.min(100, Math.round((ariscatScore / 70) * 100))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono opacity-70 mt-1">
                    <span>0 (Düşük &lt;26)</span>
                    <span>26–44 (Orta)</span>
                    <span>≥45 (Yüksek)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-700/60' : 'bg-white/80 border-slate-200'}`}>
                    <div className="text-[10px] opacity-70">Orijinal ARISCAT PPC</div>
                    <div className={`text-lg font-extrabold font-mono ${toneStyles[ariscatTier.tone].bigText}`}>
                      {ariscatTier.ppcRate}
                    </div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-700/60' : 'bg-white/80 border-slate-200'}`}>
                    <div className="text-[10px] opacity-70">PERISCOPE Doğrulama</div>
                    <div className={`text-lg font-extrabold font-mono ${toneStyles[ariscatTier.tone].bigText}`}>
                      {ariscatTier.periscopeRate}
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed">{ariscatTier.summary}</p>

                {activeModifierLabels.length > 0 && (
                  <div className={`mt-3 pt-3 border-t text-xs ${isDark ? 'border-slate-700/60' : 'border-black/10'}`}>
                    <div className="font-bold mb-1">İşaretlenen Ek Risk Değiştiriciler ({activeModifierLabels.length}):</div>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                      {activeModifierLabels.map((lbl) => (
                        <li key={lbl}>{lbl}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Kanıta Dayalı PPC Risk Azaltma Paketi */}
              <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-sky-500" />
                  <h3 className="text-xs font-bold uppercase tracking-wide">
                    Kanıta Dayalı PPC Önleme Paketi ({ariscatTier.shortLabel})
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-bold text-sky-600 dark:text-sky-400 mb-1">A. Preoperatif Optimizasyon</div>
                    <ul className="space-y-1 text-[11px] list-disc pl-4">
                      <li><strong>Son 1 ay enfeksiyonu:</strong> Ateş/pürülan balgam/ASYE varsa elektif vakayı <strong>4–6 hafta</strong> ertele!</li>
                      <li><strong>Anemi (Hb ≤ 10):</strong> Elektif majör cerrahide pre-op demir/anemi optimizasyonu (PBM).</li>
                      <li><strong>Sigara &amp; Prehabilitasyon:</strong> Her aşamada sigara bırakma (24–48 sa COHb↓; ≥4–8 hf PPC↓) + yüksek riskte <strong>inspiratuar kas eğitimi (IMT)</strong>.</li>
                    </ul>
                  </div>

                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">B. İntraoperatif Koruma (POPULAR &amp; Koruyucu MV)</div>
                    <ul className="space-y-1 text-[11px] list-disc pl-4">
                      <li><strong>Anestezi &amp; Analjezi:</strong> Mümkünse rejyonal; üst abdominal/torasik cerrahide <strong>TEA / ESP / TAP</strong>.</li>
                      <li><strong>Koruyucu Ventilasyon:</strong> <code>VT 6–8 mL/kg PBW</code>, bireyselleştirilmiş <code>PEEP (5–8)</code>, <code>ΔP &lt; 15 cmH₂O</code>, gereksiz yüksek <code>FiO₂</code>’den (rezorpsiyon atelektazisi) kaçın!</li>
                      <li><strong>NMB Güvenliği (POPULAR &amp; ASA 2023):</strong> Gereksiz NMB’den kaçın; NMB kullanıldıysa kantitatif TOF şart — ekstübasyonda <strong><code>TOFR ≥ 0,90–0,95</code></strong> (yüksek riskte <strong>Sugammadeks</strong>).</li>
                      <li><strong>Sıvı:</strong> Aşırı kristaloid yüklemesinden kaçın (hedef-yönelimli övolemi).</li>
                    </ul>
                  </div>

                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">C. Postoperatif İzlem (I COUGH &amp; NIV)</div>
                    <ul className="space-y-1 text-[11px] list-disc pl-4">
                      <li><strong>I COUGH Paketi:</strong> Incentive spirometri, derin nefes/öksürük, ağız bakımı, hasta eğitimi, erken mobilizasyon, baş <code>30–45°</code>.</li>
                      {ariscatScore >= 45 && (
                        <li className="text-rose-600 dark:text-rose-400 font-semibold">
                          Yüksek Risk (≥ 45): Profilaktik post-ekstübasyon <strong>NIV / HFNC</strong> + HDU/YBÜ izlemi + opioid-koruyucu analjezi!
                        </li>
                      )}
                      {ariscatScore < 45 && (
                        <li>Rutin nazogastrik sonda kullanımından kaçın (aspirasyon/pnömoni riskini artırır).</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 2: GÖĞÜS CERRAHİSİ (ppoFEV1 / ppoDLCO + ThRCRI) ==================== */}
      {activeTab === 'thoracic' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div
            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
              isDark ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
            <div>
              <strong>Göğüs Cerrahisinde Neden Farklı Yaklaşım?</strong> Akciğer rezeksiyonunda fonksiyonel parankim kalıcı olarak çıkarılır. <strong>ACCP 2013</strong> ve <strong>ERS/ESTS 2025 Kılavuzu</strong> (<em>Eur Respir J. 2025;66(5):2500156</em>) 3 ayaklı değerlendirme zorunlu kılar: <strong>(1) Kardiyak Risk (ThRCRI)</strong>, <strong>(2) Akciğer Mekaniği &amp; Gaz Değişimi (<code>ppoFEV₁</code> + <code>ppoDLCO</code>)</strong> ve <strong>(3) Egzersiz / CPET Rezervi (<code>peak VO₂</code> + <code>VE/VCO₂</code>)</strong>!
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sol: ThRCRI + ppoFEV1/ppoDLCO Hesaplayıcı */}
            <div className="lg:col-span-7 space-y-4">
              {/* Adım 1: ThRCRI */}
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span className="text-xs font-bold">Adım 1: Torasik Kardiyak Risk İndeksi (ThRCRI — Brunelli)</span>
                  </div>
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                      isThRcriHigh
                        ? isDark
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                        : isDark
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {thRcriScore.toFixed(1)} puan {isThRcriHigh ? '(≥ 2 Yüksek!)' : '(< 2 Düşük/Orta)'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'ihd' as const, label: 'İskemik Kalp Hastalığı', pts: '+1,5' },
                    { key: 'cvd' as const, label: 'Serebrovasküler Hastalık (İnme/TIA)', pts: '+1,5' },
                    { key: 'creatinineOver2' as const, label: 'Serum Kreatinin > 2,0 mg/dL', pts: '+1,0' },
                    { key: 'pneumonectomy' as const, label: 'Planlanan Pnömonektomi', pts: '+1,5' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                        thRcri[item.key]
                          ? isDark
                            ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                            : 'bg-rose-50 border-rose-300 text-rose-900'
                          : isDark
                            ? 'bg-slate-900/60 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={thRcri[item.key]}
                          onChange={() => setThRcri((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                          className="accent-rose-500"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono font-bold text-[11px]">{item.pts}</span>
                    </label>
                  ))}
                </div>
                {isThRcriHigh && (
                  <p className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold mt-2">
                    ThRCRI ≥ 2 (veya &lt; 2 kat merdiven çıkamama): Pulmoner testten önce kardiyoloji konsültasyonu, EKO ve ACC/AHA–ESC kardiyak değerlendirme gereklidir!
                  </p>
                )}
              </div>

              {/* Adım 2: Pre-op SFT + DLCO & Rezeksiyon Seçimi */}
              <div className={`p-4 rounded-xl border space-y-4 ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-bold">Adım 2: Pre-op SFT / DLCO &amp; Rezeksiyon Hesaplayıcı</span>
                  <div className="inline-flex rounded-lg border overflow-hidden text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setCalcMode('segments')}
                      className={`px-2.5 py-1 cursor-pointer transition-colors ${
                        calcMode === 'segments'
                          ? 'bg-indigo-600 text-white'
                          : isDark
                            ? 'bg-slate-900 text-slate-400'
                            : 'bg-white text-slate-600'
                      }`}
                    >
                      19-Segment (Lobektomi)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcMode('perfusion')}
                      className={`px-2.5 py-1 cursor-pointer transition-colors ${
                        calcMode === 'perfusion'
                          ? 'bg-indigo-600 text-white'
                          : isDark
                            ? 'bg-slate-900 text-slate-400'
                            : 'bg-white text-slate-600'
                      }`}
                    >
                      V/Q Perfüzyon (Pnömonektomi)
                    </button>
                  </div>
                </div>

                {/* Pre-op FEV1 ve DLCO Girdileri */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <label className="block text-[11px] font-bold mb-1.5">
                      Pre-op FEV₁ (% Öngörülen)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={15}
                        max={140}
                        value={preopFev1}
                        onChange={(e) => setPreopFev1(Number(e.target.value))}
                        className={`w-24 px-2.5 py-1.5 rounded-lg border font-mono text-sm font-bold ${
                          isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                      <span className="text-xs font-mono opacity-75">%</span>
                      <input
                        type="range"
                        min={20}
                        max={120}
                        value={safePreopFev1}
                        onChange={(e) => setPreopFev1(Number(e.target.value))}
                        className="flex-1 accent-indigo-500"
                      />
                    </div>
                  </div>

                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <label className="block text-[11px] font-bold mb-1.5">
                      Pre-op DLCO (% Öngörülen)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={15}
                        max={140}
                        value={preopDlco}
                        onChange={(e) => setPreopDlco(Number(e.target.value))}
                        className={`w-24 px-2.5 py-1.5 rounded-lg border font-mono text-sm font-bold ${
                          isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                      <span className="text-xs font-mono opacity-75">%</span>
                      <input
                        type="range"
                        min={20}
                        max={120}
                        value={safePreopDlco}
                        onChange={(e) => setPreopDlco(Number(e.target.value))}
                        className="flex-1 accent-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Hızlı Rezeksiyon Presetleri */}
                <div>
                  <div className="text-[11px] font-bold mb-1.5 opacity-80">
                    Planlanan Rezeksiyon Tipini Seçin (Sağ 10 seg [3+2+5] · Sol 9 seg [5+4] = 19 Segment):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {RESECTION_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer ${
                          selectedPresetId === preset.id
                            ? isDark
                              ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                              : 'bg-indigo-600 border-indigo-600 text-white'
                            : isDark
                              ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mod A veya Mod B İnce Ayar */}
                {calcMode === 'segments' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                      <label className="block text-[11px] font-bold mb-1">
                        Çıkarılacak Lob Segmenti
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          max={12}
                          value={resectedSegments}
                          onChange={(e) => {
                            const val = Math.max(1, Math.min(12, Number(e.target.value) || 1));
                            setResectedSegments(val);
                            setObstructedInResected((prev) => Math.min(prev, val));
                          }}
                          className={`w-16 px-2 py-1 rounded-lg border font-mono text-sm font-bold ${
                            isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                        <span className="text-[11px] opacity-75">seg</span>
                      </div>
                    </div>

                    <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                      <label className="block text-[11px] font-bold mb-1">
                        Çıkarılacak Lobda Tıkalı
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={safeResected}
                          value={safeObstructedInResected}
                          onChange={(e) =>
                            setObstructedInResected(Math.max(0, Math.min(safeResected, Number(e.target.value) || 0)))
                          }
                          className={`w-16 px-2 py-1 rounded-lg border font-mono text-sm font-bold ${
                            isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                        <span className="text-[11px] opacity-75">y = {effectiveResected}</span>
                      </div>
                      <p className="text-[10px] opacity-65 mt-1">Hem y’den hem 19’dan düşülür</p>
                    </div>

                    <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                      <label className="block text-[11px] font-bold mb-1">
                        Diğer Loblarda Tıkalı
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={maxOtherObstructed}
                          value={safeObstructedInOther}
                          onChange={(e) =>
                            setObstructedInOther(Math.max(0, Math.min(maxOtherObstructed, Number(e.target.value) || 0)))
                          }
                          className={`w-16 px-2 py-1 rounded-lg border font-mono text-sm font-bold ${
                            isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                        <span className="text-[11px] opacity-75">z = {totalFunctionalSegments}</span>
                      </div>
                      <p className="text-[10px] opacity-65 mt-1">Yalnızca 19’dan düşülür</p>
                    </div>
                  </div>
                ) : (
                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-bold">
                        V/Q Sintigrafisinde Çıkarılacak Akciğerin Perfüzyon Payı (%Q)
                      </label>
                      <span className="font-mono text-sm font-bold text-indigo-500">%{safePerfusion}</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={75}
                      value={safePerfusion}
                      onChange={(e) => setPerfusionPct(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                    <p className="text-[11px] opacity-75 mt-1">
                      Pnömonektomi adaylarında anatomik sayım yerine <strong>kantitatif V/Q perfüzyon sintigrafisi</strong> altın standarttır (formül: <code>ppo = preop × (1 − %Q/100)</code>).
                    </p>
                  </div>
                )}

                <div className={`text-[11px] font-mono p-2.5 rounded-lg border ${isDark ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}`}>
                  {calcMode === 'segments'
                    ? `Formül: ppo = preop × (1 − y/z) = preop × (1 − ${effectiveResected}/${totalFunctionalSegments}) = preop × ${retentionFactor.toFixed(3)}`
                    : `Formül: ppo = preop × (1 − ${safePerfusion}% / 100) = preop × ${retentionFactor.toFixed(3)}`}
                </div>
              </div>
            </div>

            {/* Sağ: Canlı ppoFEV1 / ppoDLCO Sonuç & ERS/ESTS 2025 Karar Ağacı */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`p-5 rounded-2xl border ${toneStyles[thoracicTier.tone].box}`}>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">Öngörülen Post-op Rezerv</span>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneStyles[thoracicTier.tone].badge}`}>
                    {thoracicTier.badge}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700/70' : 'bg-white/90 border-slate-200'}`}>
                    <div className="text-[10px] opacity-75">ppoFEV₁ (Mekanik)</div>
                    <div
                      className={`text-2xl font-black font-mono mt-0.5 ${
                        ppoFev1 < 30 ? 'text-rose-500' : ppoFev1 < 60 ? 'text-amber-500' : 'text-emerald-500'
                      }`}
                    >
                      %{ppoFev1}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-700/70' : 'bg-white/90 border-slate-200'}`}>
                    <div className="text-[10px] opacity-75">ppoDLCO (Gaz Değişimi)</div>
                    <div
                      className={`text-2xl font-black font-mono mt-0.5 ${
                        ppoDlco < 30 ? 'text-rose-500' : ppoDlco < 60 ? 'text-amber-500' : 'text-emerald-500'
                      }`}
                    >
                      %{ppoDlco}
                    </div>
                  </div>
                </div>

                <div className="text-xs font-extrabold mb-1.5">{thoracicTier.label}</div>
                <p className="text-xs leading-relaxed mb-2.5">{thoracicTier.action}</p>
                <div className={`p-2.5 rounded-xl border text-[11px] font-semibold ${isDark ? 'bg-slate-950/50 border-slate-700/60' : 'bg-white/80 border-black/10'}`}>
                  <span className="opacity-75">Sıradaki Adım: </span>
                  {thoracicTier.nextStep}
                </div>
              </div>

              {/* ERS/ESTS 2025 vs ACCP 2013 CPET & Egzersiz Eşikleri Tablosu */}
              <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-bold flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-indigo-500" />
                  <span>ERS/ESTS 2025 &amp; ACCP 2013 Egzersiz / CPET Eşikleri</span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-amber-500">Düşük Teknolojili Tarama (ppo %30–59):</strong> Merdiven Çıkma <code>&gt; 22 m</code> · Shuttle Walk <code>≥ 400 m</code> · 6DYT <code>≥ 400 m</code> (ERS/ESTS 2025). Başarısızsa veya <code>ΔSpO₂ &gt; %4</code> → <strong>CPET!</strong>
                  </div>
                  <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-indigo-500">ERS/ESTS 2025 CPET Bantları:</strong> <code>peak VO₂ ≥ 15</code> Düşük · <code>12–15</code> Orta · <strong className="text-rose-500"><code>&lt; 12 mL/kg/dk</code> Yüksek Risk!</strong> (<em>ACCP 2013: &gt;20 / 10–20 / &lt;10</em>). Ayrıca <strong><code>VE/VCO₂</code> eğimi</strong> (ventilatuar verimsizlik), <strong>kırılganlık (Fried)</strong>, nütrisyon ve <strong>≤ 3 haftalık prehabilitasyon</strong> eklenmiştir.
                  </div>
                  <div className={`p-2.5 rounded-lg border ${isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
                    <strong>Anestezi — Tek Akciğer Ventilasyonu (OLV) Uyarısı:</strong> Pre-op <code>DLCO &lt; %40</code>, <code>PaO₂ &lt; 60 mmHg</code>, <code>PaCO₂ &gt; 45–50 mmHg</code>, sağ torakotomi (daha büyük akciğer kollabe olur) veya PH/RV yüklenmesi intra-op ağır OLV hipoksemisi habercisidir!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 3: SFT · DLCO · GRAFİ · AKG & SİGARA KURALLARI ==================== */}
      {activeTab === 'pft-guide' && (
        <div className="p-5 sm:p-6 space-y-6">
          {/* Tetkik Karar Matrisi */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-teal-500" />
              <h3 className="text-sm font-bold">
                Preoperatif Solunum Tetkikleri Karar Matrisi: “Ne Zaman İste, Ne Zaman İsteme?”
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/90 text-slate-200' : 'bg-slate-100 text-slate-800'}>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700 w-36">Tetkik</th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">
                      Göğüs Dışı Cerrahi (ACP · ESAIC · Stoelting)
                    </th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">
                      Akciğer Rezeksiyonu (ACCP 2013 · ERS/ESTS 2025)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">
                      <div>Spirometri (SFT)</div>
                      <span className="text-[10px] font-mono text-slate-400">FEV₁ · FVC · FEV₁/FVC</span>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-300 font-bold text-[11px]">
                        RUTİN İSTENMEZ!
                      </div>
                      <p className="leading-relaxed">
                        Yalnızca yaş, sigara öyküsü veya <strong>stabil/bilinen KOAH–Astım</strong> için SFT istenmez; klinik risk değerlendirmesinden (ARISCAT) üstün değildir ve <strong>tek başına ameliyat kontrendikasyonu oluşturmaz!</strong>
                      </p>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                        <strong>Gerçek Endikasyonlar:</strong> Açıklanamayan dispne/efor kısıtlılığı, tanısız KOAH/İAH şüphesi, ağır semptomatik hastada bronkodilatasyonun optimize edilip edilmediğini görmek, nöromusküler hastalıkta <code>FVC / MIP</code> ölçümü.
                      </p>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                        HER HASTADA ZORUNLU
                      </div>
                      <p className="leading-relaxed">
                        Tüm anatomik rezeksiyon adaylarında <strong>pre-op <code>FEV₁%</code></strong> ölçülür ve çıkarılacak segment/perfüzyona göre <strong><code>ppoFEV₁%</code></strong> hesaplanır.
                      </p>
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">
                      <div>DLCO</div>
                      <span className="text-[10px] font-mono text-slate-400">Diffüzyon Kapasitesi</span>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-300 font-bold text-[11px]">
                        RUTİN İSTENMEZ
                      </div>
                      <p className="leading-relaxed">
                        Yalnızca interstisyel akciğer hastalığı (İAH/IPF), sistemik skleroz, <strong>bleomisin maruziyeti</strong> veya SFT ile açıklanamayan hipoksemi/dispne varlığında değerlidir.
                      </p>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                        HER HASTADA ZORUNLU
                      </div>
                      <p className="leading-relaxed">
                        Normal <code>FEV₁</code> değerine rağmen düşük <code>DLCO</code>, akciğer rezeksiyonunda <strong>bağımsız mortalite ve PPC prediktörüdür</strong> (<code>ppoDLCO</code> her hastada hesaplanmalıdır!).
                      </p>
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">
                      <div>Akciğer Grafisi</div>
                      <span className="text-[10px] font-mono text-slate-400">PAAG / Toraks BT</span>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-300 font-bold text-[11px]">
                        RUTİN İSTENMEZ
                      </div>
                      <p className="leading-relaxed">
                        Asemptomatik hastada tarama amaçlı istenmez. <strong>Endikasyonlar:</strong> Yeni/açıklanamayan kardiyopulmoner semptom, bilinen kalp/akciğer hastalığında akut kötüleşme, seçilmiş &gt;50 yaş üst abdominal/torasik/aort cerrahisi.
                      </p>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                        ZORUNLU (TORAKS BT)
                      </div>
                      <p className="leading-relaxed">
                        Rezeksiyon planı, obstrükte/atelektatik segment sayısı, bül/amfizem dağılımı ve santral hava yolu basısı için ince kesit toraks BT şarttır.
                      </p>
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">
                      <div>Arteriyel Kan Gazı</div>
                      <span className="text-[10px] font-mono text-slate-400">PaO₂ · PaCO₂ · HCO₃⁻</span>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-300 font-bold text-[11px]">
                        RUTİN İSTENMEZ
                      </div>
                      <p className="leading-relaxed">
                        Oda havasında <strong><code>SpO₂ ≤ %92–94</code></strong>, ağır KOAH/ev O₂ kullanımı, <strong>OHS taramasında venöz <code>HCO₃⁻ ≥ 27 mEq/L</code></strong> veya nöromusküler hipoventilasyonda bazal <code>PaCO₂</code>’yi belgelemek için istenir.
                      </p>
                    </td>
                    <td className="p-3 align-top space-y-1.5">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold text-[11px]">
                        SEÇİLMİŞ YÜKSEK RİSK
                      </div>
                      <p className="leading-relaxed">
                        Düşük <code>ppoFEV₁/ppoDLCO</code>, <code>SpO₂ &lt; %92–94</code> veya hiperkapni şüphesinde alınır. <em>Mit kırıcı:</em> Tek başına <code>PaCO₂ &gt; 45 mmHg</code> artık kesin inoperabilite kriteri değildir ancak yüksek OLV/post-op risk işaretidir!
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Alt 2 Kart: Sigara Bırakma Zaman Çizelgesi + Nöromusküler SFT Eşikleri */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Sigara Bırakma Zaman Çizelgesi */}
            <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CigaretteOff className="w-4 h-4 text-emerald-500" />
                  <h4 className="text-xs font-bold uppercase tracking-wide">Pre-op Sigara Bırakma Zaman Çizelgesi</h4>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  “Bırakmak İçin Asla Geç Değil”
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  {
                    time: '12 – 48 Saat',
                    effect: 'Karboksihemoglobin (COHb) ve nikotin normale döner → O₂ taşıma kapasitesi artar, taşikardi ve miyokard iskemisi azalır!',
                    color: 'text-sky-600 dark:text-sky-400',
                  },
                  {
                    time: '1 – 2 Hafta',
                    effect: 'Balgam hacmi ve üst/alt hava yolu hiperreaktivitesi azalmaya başlar.',
                    color: 'text-teal-600 dark:text-teal-400',
                  },
                  {
                    time: '2 – 4 Hafta',
                    effect: 'Silier aktivite ve mukosiliyer klirens belirgin toparlar; küçük hava yolu fonksiyonu iyileşir.',
                    color: 'text-indigo-600 dark:text-indigo-400',
                  },
                  {
                    time: '≥ 4 – 8 Hafta',
                    effect: 'Postoperatif pulmoner komplikasyonlar (PPC) ve yara yeri enfeksiyonlarında maksimum azalma (%40+ risk düşüşü)!',
                    color: 'text-emerald-600 dark:text-emerald-400',
                  },
                ].map((row) => (
                  <div
                    key={row.time}
                    className={`p-2.5 rounded-xl border flex items-start gap-2.5 ${
                      isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'
                    }`}
                  >
                    <span className={`font-mono font-extrabold text-[11px] shrink-0 w-24 ${row.color}`}>{row.time}</span>
                    <span className="text-[11px] leading-relaxed">{row.effect}</span>
                  </div>
                ))}
              </div>

              <div className={`p-2.5 rounded-xl border text-[11px] ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                <strong>Eski Mitin Çürütülmesi:</strong> “Ameliyata 1–2 hafta kaldıysa bırakmasın, balgam artar ve PPC kötüleşir” iddiası güncel meta-analizlerle <strong>çürütülmüştür</strong> — kısa süreli bırakma PPC’yi artırmaz, aksine COHb ve hemodinamiyi derhal düzeltir!
              </div>
            </div>

            {/* Nöromusküler / Göğüs Duvarı SFT Eşikleri & Klinik İnciler */}
            <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-500" />
                <h4 className="text-xs font-bold uppercase tracking-wide">
                  Özel Durum: Nöromusküler / Kifoskolyoz SFT Eşikleri &amp; Poliklinik İncileri
                </h4>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-rose-500">FVC &lt; %50 (veya &lt; 15–20 mL/kg) / Supin FVC Düşüşü &gt; %20:</strong> Diyafram güçsüzlüğü ve post-op solunum yetmezliği yüksek riski → post-ekstübasyon <strong>profilaktik NIV</strong> ve YBÜ planla!
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-amber-500">Pik Öksürük Akımı (PCF) &lt; 270 L/dk (Kritik &lt; 160 L/dk):</strong> Etkili sekresyon temizliği bozulur → mekanik insuflasyon-eksuflasyon (öksürük destek) ve erken fizyoterapi gerekir.
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-sky-500">Maksimal İnspiratuar Basınç (MIP &lt; 30–60 cmH₂O):</strong> Nöromusküler hastalıklarda (Myastenia gravis, DMD, ALS) ekstübasyon başarısızlığını öngörür.
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-indigo-500">Altın Poliklinik Kuralı:</strong> SFT sonucu <em>“operasyona engel”</em> kararı vermek için değil, <strong>tanısız obstrüksiyon/restriksiyonu saptamak, bronkodilatasyonu optimize etmek ve akciğer rezeksiyonunda <code>ppoFEV₁/ppoDLCO</code> hesaplamak</strong> için kullanılır!
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portal İçi Çapraz Bağlantılar */}
      <div className={`px-5 sm:px-6 py-4 border-t ${isDark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-100 bg-slate-50/60'}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`text-[11px] font-bold mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            İlgili Portal Araçları:
          </span>
          {quickLinks.map((lnk) => {
            const href = buildHashHref('arac', lnk.toolId, lnk.subId);
            const routeTarget = lnk.subId ? `${lnk.toolId}&sub=${lnk.subId}` : lnk.toolId;
            return (
              <PortalLink
                key={`${lnk.toolId}-${lnk.subId || ''}`}
                href={href}
                onNavigate={() => updateHashRoute('arac', routeTarget)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-sky-500/50 hover:text-sky-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400 hover:text-sky-700'
                }`}
              >
                <span className="opacity-60 font-mono text-[10px]">{lnk.badge}</span>
                <span>{lnk.label}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </PortalLink>
            );
          })}
        </div>
      </div>

      {/* Literatür & Kaynaklar Akordeonu */}
      <div className={`px-5 sm:px-6 py-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <button
          type="button"
          onClick={() => setShowLiterature((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer py-1"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-500" />
            <span>Kılavuzlar &amp; Doğrulanmış Literatür Kaynakları (8)</span>
          </span>
          {showLiterature ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showLiterature && (
          <ul className={`mt-3 space-y-1.5 text-[11px] leading-relaxed list-disc pl-5 pb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>
              <strong>Canet J, Gallart L, Gomar C, et al.</strong> Prediction of postoperative pulmonary complications in a population-based surgical cohort (ARISCAT). <em>Anesthesiology.</em> 2010;113(6):1338–1350.
            </li>
            <li>
              <strong>Mazo V, Sabaté S, Canet J, et al.</strong> Prospective external validation of a predictive score for postoperative pulmonary complications (PERISCOPE). <em>Anesthesiology.</em> 2014;121(2):219–231.
            </li>
            <li>
              <strong>European Respiratory Society &amp; European Society of Thoracic Surgeons (ERS/ESTS).</strong> Clinical practice guideline on fitness for curative-intent treatment of lung cancer. <em>Eur Respir J.</em> 2025;66(5):2500156.
            </li>
            <li>
              <strong>Brunelli A, Kim AW, Berger KI, Addrizzo-Harris DJ.</strong> Physiologic evaluation of the patient with lung cancer being considered for resectional surgery: ACCP evidence-based clinical practice guidelines (3rd ed). <em>Chest.</em> 2013;143(5 Suppl):e166S–e190S.
            </li>
            <li>
              <strong>Brunelli A, Varela G, Salati M, et al.</strong> Recalibration of the Revised Cardiac Risk Index in lung resection candidates (ThRCRI). <em>Ann Thorac Surg.</em> 2010;90(1):199–203.
            </li>
            <li>
              <strong>Kirmeier E, Eriksson LI, Lewald H, et al.</strong> Post-anaesthesia pulmonary complications after use of muscle relaxants (POPULAR): a multicentre, prospective observational study. <em>Lancet Respir Med.</em> 2019;7(2):129–140.
            </li>
            <li>
              <strong>Qaseem A, Snow V, Fitterman N, et al.</strong> Risk assessment for and strategies to reduce perioperative pulmonary complications for patients undergoing noncardiothoracic surgery: a guideline from the American College of Physicians. <em>Ann Intern Med.</em> 2006;144(8):575–580.
            </li>
            <li>
              <strong>Hines RL, Jones SB.</strong> <em>Stoelting’s Anesthesia and Co-Existing Disease</em>, 8th ed. (2022) &amp; <strong>Gropper MA, et al.</strong> <em>Miller’s Anesthesia</em>, 9th ed. (2020) — Preoperative Pulmonary Evaluation &amp; Thoracic Anesthesia.
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default PulmonaryRiskCalculator;
