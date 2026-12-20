import React, { useState } from 'react';
import {
  Heart,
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
  Pill,
  Zap,
  ArrowRight,
  Clock,
  Sparkles,
  HeartPulse,
} from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, copyToClipboard, updateHashRoute } from '../../utils/deepLink';

interface CardiacRiskEvaluationProps {
  isDark: boolean;
}

type MainTab = 'non-cardiac' | 'cardiac-surgery' | 'tests-stents' | 'meds-cied';
type ScoreModel = 'rcri' | 'nsqip';
type SurgicalRiskTier = 'low' | 'intermediate' | 'high';
type FunctionalCap = 'good' | 'poor';
type CardiacProcType = 'cabg' | 'valve' | 'combined' | 'aorta-redo';

// Gupta PK et al., Circulation 2011;124(4):381-387 — Table 2 (21 NSQIP procedure categories)
const GUPTA_MICA_PROCEDURES: { id: string; label: string; beta: number }[] = [
  { id: 'hernia', label: 'Herni (ventral, inguinal, femoral) [Referans]', beta: 0.0 },
  { id: 'anorectal', label: 'Anorektal cerrahi', beta: -0.16 },
  { id: 'aortic', label: 'Aort cerrahisi', beta: 1.6 },
  { id: 'bariatric', label: 'Bariatrik cerrahi', beta: -0.25 },
  { id: 'brain', label: 'Beyin / İntrakraniyal cerrahi', beta: 1.4 },
  { id: 'breast', label: 'Meme cerrahisi', beta: -1.61 },
  { id: 'cardiac', label: 'Kardiyak cerrahi', beta: 1.01 },
  { id: 'ent', label: 'KBB (tiroid/paratiroid hariç)', beta: 0.71 },
  { id: 'foregut', label: 'Üst GİS / Hepatopankreatobiliyer (izole kolesistektomi hariç)', beta: 1.39 },
  { id: 'gallbladder', label: 'Safra kesesi / Apendiks / Adrenal / Dalak', beta: 0.59 },
  { id: 'intestinal', label: 'İntestinal cerrahi (duodenum distali)', beta: 1.14 },
  { id: 'neck', label: 'Boyun cerrahisi (tiroid / paratiroid dahil)', beta: 0.18 },
  { id: 'obgyn', label: 'Obstetrik / Jinekolojik cerrahi', beta: 0.76 },
  { id: 'orthopedic', label: 'Ortopedik & non-vasküler ekstremite cerrahisi', beta: 0.8 },
  { id: 'other-abdomen', label: 'Diğer abdominal cerrahi', beta: 1.13 },
  { id: 'peripheral-vascular', label: 'Periferik vasküler cerrahi (aort ve ven dışı)', beta: 0.86 },
  { id: 'skin', label: 'Cilt / Yumuşak doku cerrahisi', beta: 0.54 },
  { id: 'spine', label: 'Omurga (Spinal) cerrahi', beta: 0.21 },
  { id: 'thoracic', label: 'Torasik cerrahi (özofagus dışı)', beta: 0.4 },
  { id: 'urology', label: 'Ürolojik cerrahi', beta: -0.26 },
  { id: 'vein', label: 'Venöz cerrahi', beta: -1.09 },
];

interface CardiacChecklistItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  highlightFor?: CardiacProcType[];
  source: string;
}

const CARDIAC_SURGERY_CHECKLIST: CardiacChecklistItem[] = [
  {
    id: 'risk-score',
    category: 'Risk & Heart Team',
    title: 'EuroSCORE II / STS-PROM & Güncel Görüntüleme',
    detail:
      'Açık kalp cerrahisinde RCRI/Gupta değil EuroSCORE II ve STS-PROM kullanılır. Güncel koroner anjiyografi ve TTE (LVEF, kapak gradyanları, RV fonksiyonu, PASP) belgelenmelidir.',
    source: 'ESC/EACTS · STS',
  },
  {
    id: 'pbm-anemia',
    category: 'PBM · Anemi',
    title: 'Preoperatif Anemi & Demir Eksikliği Taraması (IV Demir)',
    detail:
      'Hb (< 13 g/dL erkek, < 12 g/dL kadın), ferritin ve TSAT bakılır. Demir eksikliği anemisinde elektif cerrahi öncesi IV demir (± EPO) transfüzyon ve AKI riskini azaltır.',
    source: 'EACTS/EACTAIC 2024 PBM',
  },
  {
    id: 'antithrombotics',
    category: 'Antitrombotik',
    title: 'Aspirin & P2Y12 / Antikoagülan Zamanlaması',
    detail:
      'CABG’de Aspirin DEVAM edilir (greft açıklığı ↑). Elektifte Tikagrelor ≥ 3 gün, Klopidogrel ≥ 5 gün, Prasugrel ≥ 7 gün önce kesilir (erken vakada trombosit fonksiyon testi [PFT] değerlendir). DOAC ≥ 48 sa, Varfarin INR < 1,5.',
    highlightFor: ['cabg', 'combined'],
    source: 'EACTS 2024 Medication & PBM',
  },
  {
    id: 'cv-meds',
    category: 'İlaçlar & KPB',
    title: 'Beta-Bloker/Statin Devam · ACEi/ARB & SGLT2i Kesme',
    detail:
      'Kronik Beta-bloker ve Statin DEVAM edilir (POAF ve mortalite↓). ACEi/ARB/ARNI KPB sonrası refrakter vazopleji riski nedeniyle 24 sa önce KESİLİR. SGLT2 inhibitörleri öglisemik DKA nedeniyle 3–4 gün önce KESİLİR.',
    source: 'EACTS 2024 Medication',
  },
  {
    id: 'glycemic',
    category: 'Metabolik',
    title: 'Glisemik Optimizasyon (HbA1c)',
    detail:
      'Tüm hastalarda HbA1c ölçülür (bilinen diyabeti olmayanlarda bile gizli DM saptanabilir). HbA1c > %6,5–7,0 derin sternal yara enfeksiyonu (mediastinit) riskini artırır → elektif öncesi optimizasyon!',
    highlightFor: ['cabg', 'combined'],
    source: 'ERAS Cardiac 2019/2024',
  },
  {
    id: 'nutrition-frailty',
    category: 'Nütrisyon · Frailty',
    title: 'Serum Albümin (< 3,0 g/dL), Kırılganlık & Prehabilitasyon',
    detail:
      'Albümin < 3,0 g/dL ve malnütrisyon mortalite/enfeksiyonu belirgin artırır → pre-op nütrisyonel destek, kırılganlık (Frailty) skorlaması, sigara/alkol bırakma ve elektifte prehabilitasyon planlanır.',
    source: 'ERAS Cardiac 2024',
  },
  {
    id: 'infection-dental',
    category: 'Enfeksiyon · Dental',
    title: 'Diş/Dental Odak Temizliği & Nazal S. aureus Dekolonizasyonu',
    detail:
      'Özellikle kapak cerrahisi (protez kapak endokarditi!) öncesi dental odak temizliği tamamlanmalıdır. Nazal MSSA/MRSA taraması + intranazal Mupirosin ve Klorheksidin banyosu sternal enfeksiyonu azaltır.',
    highlightFor: ['valve', 'combined'],
    source: 'ERAS Cardiac 2024 · ESC VHD',
  },
  {
    id: 'carotid',
    category: 'Nörolojik',
    title: 'Karotis Doppler USG Taraması',
    detail:
      'İnme/TIA öyküsü, karotis üfürümü, > 65–70 yaş, sol ana koroner (LMCA) veya yaygın periferik arter hastalığında perioperatif inme riskini değerlendirmek için karotis Doppler istenir.',
    highlightFor: ['cabg', 'combined', 'aorta-redo'],
    source: 'EACTS · AHA/ACC',
  },
  {
    id: 'aorta-redo-ct',
    category: 'Toraks BT · Aort',
    title: 'Porselen Aort & Redo Sternotomi BT Haritalaması',
    detail:
      'İleri yaş, yaygın kalsifikasyon, aort cerrahisi veya redo sternotomide Toraks BT ile çıkan aort kalsifikasyonu (kros-klemp/kanülasyon alanı) ve sternuma yapışık greft/sağ ventrikül ilişkisi görülür.',
    highlightFor: ['aorta-redo', 'valve'],
    source: 'EACTS/EACTAIC 2024 CPB',
  },
  {
    id: 'renal-fasttrack',
    category: 'Renal · Fast-Track',
    title: 'Kontrast–KPB Aralığı (AKI) & Erken Ekstübasyon (≤ 6 sa) Planı',
    detail:
      'eGFR/kreatinin kontrolü; mümkünse koroner anjiyo kontrastı ile KPB arası ≥ 24–72 sa bırakılır. Seçilmiş elektif vakalarda ERAS Cardiac 2024 gereği multimodal analjezi ve ≤ 6 saatte ekstübasyon planlanır.',
    source: 'ERAS Cardiac 2024',
  },
];

export const CardiacRiskEvaluation: React.FC<CardiacRiskEvaluationProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<MainTab>('non-cardiac');
  const [scoreModel, setScoreModel] = useState<ScoreModel>('rcri');
  const [copied, setCopied] = useState<boolean>(false);
  const [showLiterature, setShowLiterature] = useState<boolean>(false);

  // ==================== TAB 1: NON-CARDIAC (AHA/ACC 2024 + ESC 2022 + RCRI/MICA) ====================
  const [isEmergency, setIsEmergency] = useState<boolean>(false);
  const [surgicalRisk, setSurgicalRisk] = useState<SurgicalRiskTier>('intermediate');
  const [functionalCap, setFunctionalCap] = useState<FunctionalCap>('good');
  const [isFrail, setIsFrail] = useState<boolean>(false);
  const [ageOver65, setAgeOver65] = useState<boolean>(false);

  // Aktif / Stabil Olmayan Kardiyak Durumlar ("Kırmızı Duraklar")
  const [activeConditions, setActiveConditions] = useState({
    recentAcsMi: false, // < 60 gün MI veya anstabil anjina
    decompensatedHf: false, // Dekompanse KKY
    severeValvular: false, // Ciddi semptomatik AS/MS
    highRiskArrhythmia: false, // Mobitz II, Tam AV blok, kontrolsüz AF > 110, semptomatik VT
    severePhRv: false, // Ağır PH / RV yetmezliği
  });

  // RCRI State (6 kriter)
  const [rcriCriteria, setRcriCriteria] = useState({
    highRiskSurgery: false,
    ischemicHeart: false,
    heartFailure: false,
    cerebrovascular: false,
    diabetesInsulin: false,
    renalFailure: false,
  });

  // NSQIP Gupta MICA State (Gupta et al., Circulation 2011;124(4):381-387)
  const [nsqipAgeYears, setNsqipAgeYears] = useState<number>(65);
  const [nsqipFunc, setNsqipFunc] = useState<number>(0); // 0: Bağımsız, +0.65: Kısmen, +1.03: Tam
  const [nsqipAsa, setNsqipAsa] = useState<number>(-3.29); // I:-5.17, II:-3.29, III:-1.92, IV:-0.95, V:0
  const [nsqipCreatinine, setNsqipCreatinine] = useState<number>(0); // 0: <=1.5, +0.61: >1.5, -0.10: Bilinmiyor
  const [nsqipProcedureId, setNsqipProcedureId] = useState<string>('hernia');

  // ==================== TAB 2: CARDIAC SURGERY PREP STATE ====================
  const [cardiacProc, setCardiacProc] = useState<CardiacProcType>('cabg');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // ==================== CALCULATIONS (TAB 1) ====================
  const rcriScore = Object.values(rcriCriteria).filter(Boolean).length;
  const getRcriData = (score: number) => {
    switch (score) {
      case 0:
        return { percent: 3.9, ci: '%2,8 – %5,4', className: 'Sınıf I', elevated: false };
      case 1:
        return { percent: 6.0, ci: '%4,9 – %7,4', className: 'Sınıf II', elevated: true };
      case 2:
        return { percent: 10.1, ci: '%8,1 – %12,6', className: 'Sınıf III', elevated: true };
      default:
        return { percent: 15.0, ci: '%11,1 – %20,0', className: 'Sınıf IV', elevated: true };
    }
  };
  const rcriCurrent = getRcriData(rcriScore);

  const safeNsqipAge = Math.max(18, Math.min(110, Number.isFinite(nsqipAgeYears) ? nsqipAgeYears : 65));
  const selectedNsqipProc = GUPTA_MICA_PROCEDURES.find((p) => p.id === nsqipProcedureId) ?? GUPTA_MICA_PROCEDURES[0];
  const nsqipLogit =
    -5.25 + 0.02 * safeNsqipAge + nsqipFunc + nsqipAsa + nsqipCreatinine + selectedNsqipProc.beta;
  const nsqipRiskPercent = parseFloat(((1 / (1 + Math.exp(-nsqipLogit))) * 100).toFixed(2));
  const isNsqipElevated = nsqipRiskPercent >= 1.0;

  const isPatientElevatedRisk =
    scoreModel === 'rcri' ? rcriScore >= 1 : isNsqipElevated;
  const hasLowSurgRcriMismatch = surgicalRisk === 'low' && scoreModel === 'rcri' && rcriCriteria.highRiskSurgery;

  const activeRedFlags: string[] = [];
  if (activeConditions.recentAcsMi) activeRedFlags.push('AKS veya son < 60 günde geçirilmiş MI');
  if (activeConditions.decompensatedHf) activeRedFlags.push('Dekompanse Kalp Yetersizliği (NYHA IV / yeni kötüleşme)');
  if (activeConditions.severeValvular) activeRedFlags.push('Ciddi Semptomatik Kapak Hastalığı (Aort / Mitral Stenoz)');
  if (activeConditions.highRiskArrhythmia) activeRedFlags.push('Yüksek Riskli Aritmi (Mobitz II, Tam AV Blok, kontrolsüz AF > 110, VT)');
  if (activeConditions.severePhRv) activeRedFlags.push('Ağır Pulmoner Hipertansiyon / Sağ Ventrikül Yetmezliği');
  const hasActiveRedFlag = activeRedFlags.length > 0;

  // Dinamik AHA/ACC 2024 + ESC 2022 Karar Motoru
  const decision = (() => {
    if (isEmergency) {
      return {
        tone: 'rose' as const,
        badge: 'ADIM 1 · ACİL CERRAHİ',
        title: 'Ek Preoperatif Kardiyak Test İçin Cerrahiyi GECİKTİRME!',
        summary:
          'Yaşamı veya uzvu tehdit eden acil cerrahide preoperatif ileri kardiyak testler (stres testi/anjiyo) operasyonu geciktirmemelidir. İntraoperatif yakın hemodinamik monitörizasyon (gerekirse invaziv arter) ve postoperatif 24–48. saat seri hs-cTn (MINS) takibiyle hemen ilerlenir.',
        actions: [
          'Hızlı yatak başı 12-derivasyonlu EKG, temel laboratuvar ve mümkünse odaklanmış yatak başı EKO (FoCUS) ile hemodinamiyi yönlendir.',
          'İntra-op hipotansiyon (MAP < 65 mmHg), taşikardi ve anemiden (Hb < 8 g/dL) kaçın.',
          'Post-op 24–48. saat seri yüksek duyarlıklı Troponin (hs-cTn) ile sessiz MINS taraması yap.',
        ],
      };
    }

    if (hasActiveRedFlag) {
      return {
        tone: 'rose' as const,
        badge: 'ADIM 2 · AKTİF KIRMIZI DURAK',
        title: 'ELEKTİF CERRAHİYİ ERTELE — Önce Kardiyoloji Optimizasyonu!',
        summary:
          'Hastada stabil olmayan aktif kardiyak durum mevcuttur. AHA/ACC 2024 ve ESC 2022 gereği elektif non-kardiyak cerrahi kesinlikle ertelenir; kardiyoloji konsültasyonu, TTE ve kılavuza uygun tedavi/stabilizasyon sonrası yeniden değerlendirilir.',
        actions: [
          `Aktif bulgular: ${activeRedFlags.join(' · ')}.`,
          'Son < 60 gün MI’da elektif cerrahiyi en az 60 gün ertele (AHA/ACC 2024 Sınıf I).',
          'Dekompanse KKY’de diürez/övolemi ve GDMT optimizasyonu; ciddi semptomatik AS’de TAVI/SAVR değerlendirmesi şarttır.',
        ],
      };
    }

    if (surgicalRisk === 'low') {
      return {
        tone: 'emerald' as const,
        badge: 'ADIM 3 · DÜŞÜK RİSKLİ CERRAHİ (< %1)',
        title: 'Ek Preoperatif Kardiyak Test GEREKMEZ — Cerrahiye İlerle',
        summary:
          'Cerrahi risk < %1 (katarakt, yüzeyel, meme, endoskopi vb.) ve aktif stabil olmayan kardiyak durum yok. Hastanın RCRI puanı yüksek olsa bile rutin EKG, EKO veya stres testi önerilmez (AHA/ACC 2024 & ESC 2022 Sınıf III).',
        actions: [
          'Kronik kardiyovasküler ilaçları (Beta-bloker, Statin devam; HT için ACEi/ARB ve SGLT2i kuralına dikkat) düzenle.',
          'Standart ASA monitörizasyonu ile ilerle.',
        ],
      };
    }

    if (!isPatientElevatedRisk && !ageOver65 && !isFrail) {
      return {
        tone: 'emerald' as const,
        badge: 'ADIM 3–4 · DÜŞÜK HASTA RİSKİ',
        title: 'Rutin İleri Kardiyak Test Gerekmeden Cerrahiye İlerle',
        summary:
          'Orta/yüksek riskli cerrahi planlanıyor ancak belirgin kardiyak risk faktörü yok (RCRI 0 / MICA < %1). Rutin stres testi veya EKO gerekmez.',
        actions: [
          'Bilinen semptom yoksa rutin TTE/stres testi isteme.',
          'Standart hemodinamik hedefler (MAP ≥ 65 mmHg, taşikardiden kaçınma) ile yönet.',
        ],
      };
    }

    if (functionalCap === 'good' && !isFrail) {
      return {
        tone: 'amber' as const,
        badge: 'ADIM 4–5 · ARTMİŞ RİSK + İYİ FONKSİYON (≥ 4 METs)',
        title: 'İleri Stres Testi Gerekmez — Biyobelirteç (BNP / hs-cTn) & Yakın İzlem!',
        summary:
          'Hastanın kardiyak risk profili artmış (veya ≥ 65 yaş) ancak fonksiyonel kapasitesi yeterli (≥ 4 METs / DASI > 34). AHA/ACC 2024 ve ESC 2022’ye göre stres testi/anjiyo gerekmeden cerrahiye ilerlenebilir; ancak biyobelirteç ve post-op MINS takibi değerlidir.',
        actions: [
          '12-derivasyonlu pre-op EKG çek (bazal karşılaştırma için).',
          'ESC 2022 (Sınıf I/IIa) & AHA/ACC 2024: Orta/yüksek riskli cerrahide pre-op BNP/NT-proBNP ve pre-op + post-op 24–48. saat hs-cTn (sessiz MINS taraması!) değerlendir.',
          'Kronik Beta-bloker & Statin devam; ameliyat günü yeni Beta-bloker BAŞLAMA (POISE!).',
        ],
      };
    }

    return {
      tone: 'rose' as const,
      badge: 'ADIM 5–6 · YÜKSEK RİSK + KÖTÜ FONKSİYON (< 4 METs / KIRILGAN)',
      title: 'Kardiyoloji Değerlendirmesi, Biyobelirteç & Seçilmiş İleri Test!',
      summary:
        'Artmış kardiyak risk + düşük/bilinmeyen fonksiyonel kapasite (< 4 METs veya DASI ≤ 34 / kırılganlık) mevcut. Pre-op EKG, BNP/NT-proBNP, klinik şüphede TTE ve YALNIZCA sonucu cerrahi/perioperatif yönetimi değiştirecekse farmakolojik stres testi değerlendirilir!',
      actions: [
        '12-derivasyonlu EKG + pre-op BNP/NT-proBNP (NT-proBNP ≥ 125–300 yüksek risk!) + pre/post-op 24–48. saat hs-cTn (MINS) planla.',
        'Yeni/kötüleşen dispne, KKY veya üfürüm varsa TTE (EKO) iste.',
        'CARP Trial & AHA/ACC 2024: Stabil KAH’ta yalnızca ameliyatı geçmek için profilaktik koroner anjiyo/stent YAPILMAZ (Sınıf III)! Multidisipliner ekip ile cerrahi risk–fayda ve invaziv arter/YBÜ planla.',
      ],
    };
  })();

  const completedChecklistCount = CARDIAC_SURGERY_CHECKLIST.filter((i) => checkedItems[i.id]).length;

  const handleReset = () => {
    if (activeTab === 'non-cardiac') {
      setIsEmergency(false);
      setSurgicalRisk('intermediate');
      setFunctionalCap('good');
      setIsFrail(false);
      setAgeOver65(false);
      setActiveConditions({
        recentAcsMi: false,
        decompensatedHf: false,
        severeValvular: false,
        highRiskArrhythmia: false,
        severePhRv: false,
      });
      setRcriCriteria({
        highRiskSurgery: false,
        ischemicHeart: false,
        heartFailure: false,
        cerebrovascular: false,
        diabetesInsulin: false,
        renalFailure: false,
      });
      setNsqipAgeYears(65);
      setNsqipFunc(0);
      setNsqipAsa(-3.29);
      setNsqipCreatinine(0);
      setNsqipProcedureId('hernia');
    } else if (activeTab === 'cardiac-surgery') {
      setCheckedItems({});
    }
  };

  const handleCopy = () => {
    let report = '';
    if (activeTab === 'non-cardiac') {
      const surgLabel =
        surgicalRisk === 'low'
          ? 'Düşük Risk (< %1)'
          : surgicalRisk === 'intermediate'
            ? 'Orta Risk (%1–5)'
            : 'Yüksek Risk (> %5)';
      const scoreSummary =
        scoreModel === 'rcri'
          ? `RCRI: ${rcriScore}/6 (${rcriCurrent.className} · Modern CCS 30-gün MACE: %${rcriCurrent.percent}, %95 GA: ${rcriCurrent.ci})`
          : `NSQIP Gupta MICA (Gupta 2011): %${nsqipRiskPercent} (${isNsqipElevated ? 'Artmış Risk ≥ %1' : 'Düşük Risk < %1'} · Yaş: ${safeNsqipAge}, Prosedür: ${selectedNsqipProc.label})`;

      report = `[PREOPERATİF KARDİYAK RİSK & KARDİYOVASKÜLER DEĞERLENDİRME — KALP DIŞI CERRAHİ]
Kılavuz: 2024 AHA/ACC & 2022 ESC Non-Kardiyak Cerrahi Kılavuzları
Cerrahi Aciliyet: ${isEmergency ? 'ACİL' : 'Elektif / Planlı'} | Cerrahi Risk: ${surgLabel}
Aktif Stabil Olmayan Kardiyak Durum: ${hasActiveRedFlag ? activeRedFlags.join('; ') : 'Yok'}
Risk Skoru: ${scoreSummary}
Fonksiyonel Kapasite: ${functionalCap === 'good' ? 'Yeterli (≥ 4 METs / DASI > 34)' : 'Düşük veya Bilinmiyor (< 4 METs / DASI ≤ 34)'}${isFrail ? ' · Kırılgan (Frail)' : ''}${ageOver65 ? ' · Yaş ≥ 65' : ''}
Karar (${decision.badge}): ${decision.title}
Özet & Plan: ${decision.summary}`;
    } else {
      const procLabels: Record<CardiacProcType, string> = {
        cabg: 'İzole CABG',
        valve: 'Kapak Cerrahisi (AVR / MVR / TVR)',
        combined: 'Kombine CABG + Kapak Cerrahisi',
        'aorta-redo': 'Aort Cerrahisi / Redo Sternotomi',
      };
      const doneList = CARDIAC_SURGERY_CHECKLIST.filter((i) => checkedItems[i.id]).map((i) => i.title);
      const pendingList = CARDIAC_SURGERY_CHECKLIST.filter((i) => !checkedItems[i.id]).map((i) => i.title);

      report = `[AÇIK KALP CERRAHİSİ (KVC) PREOPERATİF HAZIRLIK ÖZETİ]
Kılavuzlar: 2024 EACTS Medication & PBM · 2024 ERAS Cardiac/STS · EuroSCORE II / STS-PROM
Planlanan Prosedür: ${procLabels[cardiacProc]}
Hazırlık Durumu: ${completedChecklistCount}/${CARDIAC_SURGERY_CHECKLIST.length} madde tamamlandı
Tamamlananlar: ${doneList.length > 0 ? doneList.join('; ') : 'Henüz işaretlenmedi'}
Bekleyen / Kontrol Edilecekler: ${pendingList.length > 0 ? pendingList.join('; ') : 'Tümü tamamlandı'}`;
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
    },
    amber: {
      box: isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900',
      badge: isDark ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-amber-100 text-amber-800 border-amber-300',
      bigText: isDark ? 'text-amber-400' : 'text-amber-700',
    },
    rose: {
      box: isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900',
      badge: isDark ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-rose-100 text-rose-800 border-rose-300',
      bigText: isDark ? 'text-rose-400' : 'text-rose-700',
    },
  };

  const quickLinks: { label: string; badge: string; toolId: string; subId?: string }[] = [
    { label: 'DASI (METs / VO₂peak)', badge: 'Preop', toolId: 'preop', subId: 'dasi' },
    { label: 'Antitrombotik & Rejyonel Matris', badge: 'Preop', toolId: 'preop', subId: 'antithrombotic-matrix' },
    { label: 'Ameliyat Erteleme Matrisi', badge: 'Preop', toolId: 'preop', subId: 'cancellation-matrix' },
    { label: 'Pulmoner Risk (ARISCAT / SFT)', badge: 'Preop', toolId: 'preop', subId: 'pulmonary-risk' },
    { label: 'Kırılganlık (CFS v2.0 / Mini-Cog)', badge: 'Preop', toolId: 'preop', subId: 'frailty-geriatric' },
    { label: 'Koroner Arter Hastalığı (KAH)', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'coronary-artery-disease' },
    { label: 'Aort Stenozu', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'aortic-stenosis' },
    { label: 'CIED (Pacemaker / ICD)', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'cardiac-implantable-electronic-devices' },
    { label: 'Pulmoner Hipertansiyon (Grup 1–5)', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'pulmonary-arterial-hypertension' },
    { label: 'Hipertansiyon', badge: 'Komorbidite', toolId: 'comorbidities', subId: 'hypertension' },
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
              isDark ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20' : 'bg-rose-50 text-rose-600 border border-rose-200'
            }`}
          >
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Preoperatif Kardiyak Risk &amp; Kardiyovasküler Değerlendirme
              </h2>
              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  isDark ? 'bg-rose-500/15 text-rose-300 border-rose-500/30' : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                AHA/ACC 2024 · ESC 2022 · EACTS 2024
              </span>
            </div>
            <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Kalp dışı cerrahide RCRI/Gupta &amp; 6 basamaklı karar motoru, açık kalp cerrahisi (EACTS/ERAS 2024) hazırlığı, tetkik/stent matrisi ve kronik CV ilaçlar
            </p>
          </div>
        </div>

        {(activeTab === 'non-cardiac' || activeTab === 'cardiac-surgery') && (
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
                    ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-500'
                    : 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Rapor Kopyalandı' : 'Notu Kopyala'}</span>
            </button>
          </div>
        )}
      </div>

      {/* 4 Sekme Seçici */}
      <div className={`px-5 sm:px-6 pt-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="flex flex-wrap gap-2 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('non-cardiac')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'non-cardiac'
                ? isDark
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-sm'
                  : 'bg-rose-50 text-rose-800 border-rose-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>1. Kalp Dışı · RCRI/MICA &amp; Algoritma</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cardiac-surgery')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'cardiac-surgery'
                ? isDark
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40 shadow-sm'
                  : 'bg-indigo-50 text-indigo-800 border-indigo-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>2. Açık Kalp (KVC) Hazırlık Rehberi</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tests-stents')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'tests-stents'
                ? isDark
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm'
                  : 'bg-sky-50 text-sky-800 border-sky-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>3. EKG · EKO · MINS &amp; Stent Süreleri</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('meds-cied')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'meds-cied'
                ? isDark
                  ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm'
                  : 'bg-teal-50 text-teal-800 border-teal-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>4. Kronik CV İlaçlar &amp; CIED</span>
          </button>
        </div>
      </div>

      {/* ==================== SEKME 1: KALP DIŞI CERRAHİ — ALGORİTMA + RCRI / MICA ==================== */}
      {activeTab === 'non-cardiac' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sol Sütun: Basamaklı Girdiler + RCRI / MICA */}
            <div className="lg:col-span-7 space-y-4">
              {/* Adım 1 & 3: Cerrahi Aciliyet, Cerrahi Risk & Fonksiyonel Kapasite */}
              <div className={`p-4 rounded-xl border space-y-3.5 ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold">Adım 1–4: Cerrahi Risk, Aciliyet &amp; Fonksiyonel Kapasite</span>
                  <label
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      isEmergency
                        ? 'bg-rose-600 text-white border-rose-600'
                        : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : 'bg-white border-slate-300 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isEmergency}
                      onChange={() => setIsEmergency((v) => !v)}
                      className="accent-rose-500"
                    />
                    <span>Acil Cerrahi (Emergency)</span>
                  </label>
                </div>

                {/* Cerrahi Risk Katmanı */}
                <div>
                  <div className="text-[11px] font-semibold opacity-75 mb-1.5">Planlanan Cerrahinin İntrinsik Kardiyak Riski (ESC 2022 / AHA 2024):</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'low' as const, label: 'Düşük (< %1)', desc: 'Katarakt, meme, yüzeyel, endoskopi' },
                      { id: 'intermediate' as const, label: 'Orta (%1 – %5)', desc: 'İntraperitoneal, ortopedi, KBB, üroloji' },
                      { id: 'high' as const, label: 'Yüksek (> %5)', desc: 'Aort/majör vasküler, özofagus, KC/pankreas' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSurgicalRisk(opt.id)}
                        className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          surgicalRisk === opt.id
                            ? isDark
                              ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                              : 'bg-rose-600 border-rose-600 text-white'
                            : isDark
                              ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <div className="text-xs font-bold">{opt.label}</div>
                        <div className={`text-[10px] mt-0.5 leading-tight ${surgicalRisk === opt.id ? 'opacity-90' : 'opacity-65'}`}>
                          {opt.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fonksiyonel Kapasite + Yaş/Kırılganlık */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setFunctionalCap('good')}
                      className={`p-2 rounded-lg border text-xs font-semibold cursor-pointer text-center ${
                        functionalCap === 'good'
                          ? isDark
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : 'bg-emerald-600 border-emerald-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      ≥ 4 METs / DASI &gt; 34
                    </button>
                    <button
                      type="button"
                      onClick={() => setFunctionalCap('poor')}
                      className={`p-2 rounded-lg border text-xs font-semibold cursor-pointer text-center ${
                        functionalCap === 'poor'
                          ? isDark
                            ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                            : 'bg-rose-600 border-rose-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      &lt; 4 METs / Bilinmiyor
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <label
                      className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        ageOver65
                          ? isDark
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-amber-50 border-amber-400 text-amber-900'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input type="checkbox" checked={ageOver65} onChange={() => setAgeOver65((v) => !v)} className="accent-amber-500" />
                      <span>Yaş ≥ 65 (ESC)</span>
                    </label>
                    <label
                      className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        isFrail
                          ? isDark
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-amber-50 border-amber-400 text-amber-900'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input type="checkbox" checked={isFrail} onChange={() => setIsFrail((v) => !v)} className="accent-amber-500" />
                      <span>Kırılgan (Frail)</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Adım 2: Aktif / Stabil Olmayan Kardiyak Durumlar */}
              <div className={`p-4 rounded-xl border space-y-2.5 ${isDark ? 'bg-rose-500/5 border-rose-500/25' : 'bg-rose-50/50 border-rose-200'}`}>
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  <span className="text-xs font-bold">Adım 2: Aktif / Stabil Olmayan Kardiyak Durumlar (“Kırmızı Duraklar”)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'recentAcsMi' as const, label: 'AKS veya Son < 60 Gün MI' },
                    { key: 'decompensatedHf' as const, label: 'Dekompanse Kalp Yetersizliği' },
                    { key: 'severeValvular' as const, label: 'Ciddi Semptomatik AS / MS' },
                    { key: 'highRiskArrhythmia' as const, label: 'Mobitz II / Tam Blok / AF > 110 / VT' },
                    { key: 'severePhRv' as const, label: 'Ağır Pulmoner HT / RV Yetmezliği' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        activeConditions[item.key]
                          ? isDark
                            ? 'bg-rose-500/25 border-rose-400 text-rose-100 font-semibold'
                            : 'bg-rose-100 border-rose-400 text-rose-900 font-semibold'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={activeConditions[item.key]}
                        onChange={() => setActiveConditions((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                        className="accent-rose-600"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Entegre MACE Risk Skoru (RCRI / NSQIP Gupta MICA) */}
              <div className={`p-4 rounded-xl border space-y-3.5 ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-bold">MACE Risk Hesaplayıcı (RCRI · NSQIP Gupta MICA)</span>
                  <div className="inline-flex rounded-lg border overflow-hidden text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setScoreModel('rcri')}
                      className={`px-3 py-1 cursor-pointer transition-colors ${
                        scoreModel === 'rcri'
                          ? 'bg-rose-600 text-white'
                          : isDark
                            ? 'bg-slate-900 text-slate-400'
                            : 'bg-white text-slate-600'
                      }`}
                    >
                      RCRI (Lee / CCS)
                    </button>
                    <button
                      type="button"
                      onClick={() => setScoreModel('nsqip')}
                      className={`px-3 py-1 cursor-pointer transition-colors ${
                        scoreModel === 'nsqip'
                          ? 'bg-blue-600 text-white'
                          : isDark
                            ? 'bg-slate-900 text-slate-400'
                            : 'bg-white text-slate-600'
                      }`}
                    >
                      NSQIP Gupta MICA
                    </button>
                  </div>
                </div>

                {scoreModel === 'rcri' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      {
                        key: 'highRiskSurgery' as const,
                        label: 'Yüksek Riskli Cerrahi',
                        sub: 'İntraperitoneal, intratorasik veya suprainguinal vasküler',
                      },
                      {
                        key: 'ischemicHeart' as const,
                        label: 'İskemik Kalp Hastalığı',
                        sub: 'MI öyküsü, pozitif stres testi, nitrat/anjina, patolojik Q',
                      },
                      {
                        key: 'heartFailure' as const,
                        label: 'Kalp Yetersizliği Öyküsü',
                        sub: 'KKY, pulmoner ödem, PND, S3 gallop, bilateral raller',
                      },
                      {
                        key: 'cerebrovascular' as const,
                        label: 'Serebrovasküler Hastalık',
                        sub: 'Geçirilmiş inme (SVO) veya geçici iskemik atak (TIA)',
                      },
                      {
                        key: 'diabetesInsulin' as const,
                        label: 'İnsülin Bağımlı Diyabet',
                        sub: 'Pre-op insülin tedavisi (tek başına OAD hariç)',
                      },
                      {
                        key: 'renalFailure' as const,
                        label: 'Pre-op Kreatinin > 2,0 mg/dL',
                        sub: 'Serum kreatinin > 2,0 mg/dL (> 177 µmol/L)',
                      },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                          rcriCriteria[item.key]
                            ? isDark
                              ? 'bg-rose-500/15 border-rose-500/40 text-rose-100'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                            : isDark
                              ? 'bg-slate-900/70 border-slate-700 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={rcriCriteria[item.key]}
                          onChange={() => setRcriCriteria((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                          className="accent-rose-500 mt-0.5"
                        />
                        <div>
                          <div className="font-bold">{item.label}</div>
                          <div className="text-[10px] opacity-75 mt-0.5">{item.sub}</div>
                        </div>
                      </label>
                    ))}
                    {hasLowSurgRcriMismatch && (
                      <div className={`sm:col-span-2 p-2.5 rounded-lg border text-[11px] flex items-start gap-2 ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-900'}`}>
                        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                        <span>
                          <strong>Tutarsızlık Uyarısı:</strong> Adım 1’de <em>Düşük Riskli Cerrahi (&lt; %1)</em> seçili ancak RCRI içinde <em>Yüksek Riskli Cerrahi</em> işaretli. İntraperitoneal/intratorasik/vasküler vaka ise Adım 1’i Orta/Yüksek risk olarak güncelleyin.
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[11px] font-bold mb-1">1. Hasta Yaşı (Yıl · +0,02/yıl)</label>
                      <input
                        type="number"
                        min={18}
                        max={110}
                        value={nsqipAgeYears}
                        onChange={(e) => setNsqipAgeYears(Number(e.target.value))}
                        className={`w-full p-2 rounded-lg border font-mono text-xs ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold mb-1">2. Fonksiyonel Durum</label>
                      <select
                        value={nsqipFunc}
                        onChange={(e) => setNsqipFunc(Number(e.target.value))}
                        className={`w-full p-2 rounded-lg border text-xs ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value={0}>Bağımsız (0)</option>
                        <option value={0.65}>Kısmen Bağımlı (+0,65)</option>
                        <option value={1.03}>Tam Bağımlı (+1,03)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold mb-1">3. ASA Sınıfı</label>
                      <select
                        value={nsqipAsa}
                        onChange={(e) => setNsqipAsa(Number(e.target.value))}
                        className={`w-full p-2 rounded-lg border text-xs ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value={-5.17}>ASA I — Sağlıklı (−5,17)</option>
                        <option value={-3.29}>ASA II — Hafif sistemik hastalık (−3,29)</option>
                        <option value={-1.92}>ASA III — Ağır sistemik hastalık (−1,92)</option>
                        <option value={-0.95}>ASA IV — Yaşamı tehdit eden hastalık (−0,95)</option>
                        <option value={0}>ASA V — Moribund (0)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold mb-1">4. Pre-op Serum Kreatinin</label>
                      <select
                        value={nsqipCreatinine}
                        onChange={(e) => setNsqipCreatinine(Number(e.target.value))}
                        className={`w-full p-2 rounded-lg border text-xs ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value={0}>Normal (≤ 1,5 mg/dL · 0)</option>
                        <option value={0.61}>Yüksek (&gt; 1,5 mg/dL · +0,61)</option>
                        <option value={-0.1}>Bilinmiyor (−0,10)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold mb-1">5. NSQIP Cerrahi Prosedür Kategorisi (21 Grup · Gupta 2011)</label>
                      <select
                        value={nsqipProcedureId}
                        onChange={(e) => setNsqipProcedureId(e.target.value)}
                        className={`w-full p-2 rounded-lg border text-xs ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        {GUPTA_MICA_PROCEDURES.map((proc) => (
                          <option key={proc.id} value={proc.id}>
                            {proc.label} ({proc.beta > 0 ? `+${proc.beta.toFixed(2)}` : proc.beta.toFixed(2)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sağ Sütun: Canlı MACE Skoru + Dinamik AHA/ACC 2024 Karar Kartı */}
            <div className="lg:col-span-5 space-y-4">
              {/* Skor Özeti */}
              <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    {scoreModel === 'rcri' ? 'RCRI (Modern CCS Kohortu)' : 'NSQIP Gupta MICA (2011)'}
                  </span>
                  <span
                    className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      isPatientElevatedRisk
                        ? toneStyles.rose.badge
                        : toneStyles.emerald.badge
                    }`}
                  >
                    {scoreModel === 'rcri' ? `${rcriScore}/6 · ${rcriCurrent.className}` : isNsqipElevated ? '≥ %1 Artmış Risk' : '< %1 Düşük Risk'}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className={`text-4xl font-black font-mono ${isPatientElevatedRisk ? 'text-rose-500' : 'text-emerald-500'}`}>
                    %{scoreModel === 'rcri' ? rcriCurrent.percent : nsqipRiskPercent}
                  </span>
                  <span className="text-xs opacity-75">
                    {scoreModel === 'rcri' ? `30-gün MACE (%95 GA: ${rcriCurrent.ci})` : '30-gün MI / Kardiyak Arrest'}
                  </span>
                </div>
                <p className="text-[11px] opacity-75 mt-2">
                  {scoreModel === 'rcri' ? (
                    <>
                      Not: Modern CCS dış doğrulamasında (rutin post-op troponin takipli) RCRI 0’da bile bazal MACE %3,9’dur; <strong>≥ 1 puan</strong> artmış risk kabul edilir.
                    </>
                  ) : (
                    <>
                      Yayınlanmış Gupta MICA (<em>Circulation</em> 2011) lojistik regresyonu: <code>x = −5,25 + 0,02×Yaş + β</code>. <strong>≥ %1</strong> artmış perioperatif MICA riskidir.
                    </>
                  )}
                </p>
              </div>

              {/* Dinamik AHA/ACC 2024 + ESC 2022 Eylem Kartı */}
              <div className={`p-5 rounded-2xl border space-y-3 ${toneStyles[decision.tone].box}`}>
                <span className={`inline-block text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneStyles[decision.tone].badge}`}>
                  {decision.badge}
                </span>
                <h3 className="text-sm font-extrabold leading-snug">{decision.title}</h3>
                <p className="text-xs leading-relaxed">{decision.summary}</p>
                <div className={`pt-2.5 border-t space-y-1.5 ${isDark ? 'border-slate-700/60' : 'border-black/10'}`}>
                  <div className="text-[11px] font-bold uppercase tracking-wide opacity-80">Önerilen Klinik Adımlar:</div>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed">
                    {decision.actions.map((act, idx) => (
                      <li key={idx}>{act}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Açık Kalp Cerrahisi Yönlendirme Notu */}
              <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900'}`}>
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
                <div>
                  <strong>Hasta Açık Kalp Cerrahisine (CABG / Kapak / Aort) mi Gidiyor?</strong> RCRI ve Gupta MICA yalnızca <em>kalp dışı cerrahi</em> içindir! Açık kalp hazırlığı için{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab('cardiac-surgery')}
                    className="underline font-bold cursor-pointer"
                  >
                    Sekme 2: Açık Kalp (KVC) Hazırlık Rehberi
                  </button>
                  ’ne geçin.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 2: AÇIK KALP CERRAHİSİ (KVC) PREOPERATİF HAZIRLIK ==================== */}
      {activeTab === 'cardiac-surgery' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className={`p-4 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-900'}`}>
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
            <div>
              <strong>Açık Kalp Cerrahisi Preoperatif Rehberleri (2024–2025):</strong> Kalp dışı cerrahiden farklı olarak <strong>2024 EACTS Perioperative Medication</strong> (<em>ezae355</em>), <strong>2024 EACTS/EACTAIC/EBCP Patient Blood Management</strong> (<em>ezae352</em>), <strong>2024 ERAS Cardiac/STS Konsensüsü</strong> ve <strong>EuroSCORE II / STS-PROM</strong> esas alınır.
            </div>
          </div>

          {/* Prosedür Seçici + İlerleme Çubuğu */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-8 flex flex-wrap gap-2">
              {[
                { id: 'cabg' as const, label: 'İzole CABG' },
                { id: 'valve' as const, label: 'Kapak Cerrahisi (AVR / MVR / TVR)' },
                { id: 'combined' as const, label: 'Kombine CABG + Kapak' },
                { id: 'aorta-redo' as const, label: 'Aort Cerrahisi / Redo Sternotomi' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCardiacProc(p.id)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    cardiacProc === p.id
                      ? isDark
                        ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                        : 'bg-indigo-600 border-indigo-600 text-white'
                      : isDark
                        ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className={`lg:col-span-4 p-3 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span>KVC Pre-Op Hazırlık Kontrolü</span>
                <span className="font-mono text-indigo-500">
                  {completedChecklistCount} / {CARDIAC_SURGERY_CHECKLIST.length}
                </span>
              </div>
              <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`}>
                <div
                  className="h-full bg-indigo-500 transition-all duration-300"
                  style={{ width: `${Math.round((completedChecklistCount / CARDIAC_SURGERY_CHECKLIST.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Risk Skorları Karşılaştırma Bandı */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-[11px] font-bold text-indigo-500 uppercase">EuroSCORE II (Avrupa · ESC/EACTS)</div>
              <p className="text-[11px] mt-1 leading-relaxed">
                18 klinik/kardiyak/operatif değişkenle hastane içi mortalite öngörür. <strong>&lt; %4</strong> düşük, <strong>%4–8</strong> orta, <strong>&gt; %8</strong> yüksek cerrahi risk (Heart Team — SAVR vs TAVI kararında temel araç!).
              </p>
            </div>
            <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-[11px] font-bold text-sky-500 uppercase">STS-PROM (ABD · STS / AHA-ACC)</div>
              <p className="text-[11px] mt-1 leading-relaxed">
                Yalnızca mortalite değil <strong>inme, böbrek yetmezliği, reoperasyon, uzamış MV ve derin sternal enfeksiyon</strong> risklerini de ayrı ayrı verir (kapak + kombine cerrahide yüksek kalibrasyon).
              </p>
            </div>
            <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
              <div className="text-[11px] font-bold uppercase">Skorların Dışında Kalan Kırmızı Bayraklar</div>
              <p className="text-[11px] mt-1 leading-relaxed">
                <strong>Porselen aort</strong>, ileri <strong>kırılganlık (Frailty)</strong>, göğüs radyoterapisi, siroz ve ciddi pulmoner hipertansiyon skorlarda tam yakalanmayabilir → <strong>Heart Team</strong> kararı şart!
              </p>
            </div>
          </div>

          {/* İnteraktif 10 Maddelik KVC Pre-Op Hazırlık Kontrol Listesi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CARDIAC_SURGERY_CHECKLIST.map((item) => {
              const isChecked = Boolean(checkedItems[item.id]);
              const isHighlighted = item.highlightFor?.includes(cardiacProc);
              return (
                <label
                  key={item.id}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    isChecked
                      ? isDark
                        ? 'bg-emerald-500/10 border-emerald-500/40'
                        : 'bg-emerald-50 border-emerald-300'
                      : isHighlighted
                        ? isDark
                          ? 'bg-indigo-500/10 border-indigo-400/50'
                          : 'bg-indigo-50/70 border-indigo-300'
                        : isDark
                          ? 'bg-slate-800/40 border-slate-700/80 hover:border-slate-600'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className="accent-emerald-500 mt-1 shrink-0"
                  />
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-500">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isHighlighted && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">
                            Bu Prosedürde Kritik
                          </span>
                        )}
                        <span className="text-[10px] font-mono opacity-65">{item.source}</span>
                      </div>
                    </div>
                    <div className={`text-xs font-bold ${isChecked ? 'line-through opacity-75' : ''}`}>{item.title}</div>
                    <p className="text-[11px] leading-relaxed opacity-85">{item.detail}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== SEKME 3: TETKİK KARAR MATRİSİ & STENT / MI ZAMANLAMASI ==================== */}
      {activeTab === 'tests-stents' && (
        <div className="p-5 sm:p-6 space-y-6">
          {/* Tetkik Karar Matrisi */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-sky-500" />
              <h3 className="text-sm font-bold">
                Kalp Dışı Cerrahide Kardiyak Tetkik Karar Matrisi (AHA/ACC 2024 &amp; ESC 2022)
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/90 text-slate-200' : 'bg-slate-100 text-slate-800'}>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700 w-40">Tetkik</th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">Ne Zaman İSTENİR (✅)</th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">Ne Zaman İSTENMEZ (❌)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">12-Derivasyonlu EKG</td>
                    <td className="p-3 align-top leading-relaxed">
                      Bilinen KAH, aritmi, PAH, KVH, yapısal kalp hastalığı + <strong>orta/yüksek riskli cerrahi</strong>; ESC 2022’de ek olarak <strong>≥ 65 yaş veya CV risk faktörü + orta/yüksek riskli cerrahi</strong>.
                    </td>
                    <td className="p-3 align-top leading-relaxed text-rose-600 dark:text-rose-300">
                      <strong>Düşük riskli cerrahide (&lt; %1)</strong> asemptomatik hastada rutin EKG istenmez (<strong>Sınıf III</strong>)!
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">Transtorasik EKO (TTE)</td>
                    <td className="p-3 align-top leading-relaxed">
                      Yeni/açıklanamayan dispne, klinik kötüleşen KKY, yeni/şüpheli orta-ciddi üfürüm (özellikle <strong>Aort Stenozu!</strong>) veya son 1 yılda TTE’si olmayan bilinen ciddi kapak hastalığı.
                    </td>
                    <td className="p-3 align-top leading-relaxed text-rose-600 dark:text-rose-300">
                      Asemptomatik hastada rutin sol ventrikül fonksiyon taraması <strong>ÖNERİLMEZ (Sınıf III)</strong>!
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">
                      <div>BNP / NT-proBNP &amp; hs-cTn</div>
                      <span className="text-[10px] font-mono text-amber-500">MINS Taraması!</span>
                    </td>
                    <td className="p-3 align-top leading-relaxed">
                      <strong>ESC 2022 (Sınıf I):</strong> ≥ 65 yaş veya bilinen KVH/risk faktörü + orta/yüksek riskli cerrahide <strong>pre-op + post-op 24–48. saat hs-cTn</strong> (ve Sınıf IIa BNP/NT-proBNP: <code>NT-proBNP ≥ 125</code> ESC / <code>≥ 300 pg/mL</code> CCS). <strong>AHA/ACC 2024:</strong> Yüksek riskte risk katmanlaması (Sınıf IIa/IIb).
                    </td>
                    <td className="p-3 align-top leading-relaxed text-rose-600 dark:text-rose-300">
                      Düşük riskli cerrahide veya genç/risk faktörsüz sağlıklı hastalarda rutin tarama önerilmez.
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">Stres Testi / Koroner BT</td>
                    <td className="p-3 align-top leading-relaxed">
                      Artmış kardiyak risk + <strong>kötü/bilinmeyen fonksiyonel kapasite (&lt; 4 METs)</strong> + <strong>test sonucu cerrahi veya perioperatif yönetimi gerçekten değiştirecekse</strong>!
                    </td>
                    <td className="p-3 align-top leading-relaxed text-rose-600 dark:text-rose-300">
                      Düşük riskli cerrahi, ≥ 4 METs iyi efor kapasitesi veya sonucu yönetimi değiştirmeyecek hastalarda <strong>Sınıf III — İSTEME!</strong>
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">Koroner Anjiyo &amp; Profilaktik Stent</td>
                    <td className="p-3 align-top leading-relaxed">
                      Yalnızca <strong>cerrahiden bağımsız kendi standart endikasyonu varsa</strong> (AKS, yüksek riskli sol ana koroner &gt; %50 darlık, refrakter anjina).
                    </td>
                    <td className="p-3 align-top leading-relaxed text-rose-600 dark:text-rose-300">
                      <strong>CARP Trial &amp; AHA/ACC 2024 (Sınıf III):</strong> Stabil KAH’ta “ameliyatı güvenli geçsin diye” profilaktik stent/CABG mortaliteyi azaltmaz, aksine DAPT kanama/gecikme yaratır!
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* MINS Özel Kutusu */}
          <div className={`p-4 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
            <div>
              <strong>MINS (Myocardial Injury After Noncardiac Surgery) Neden Kritik?</strong> Non-kardiyak cerrahi sonrası troponin yüksekliği ile saptanan miyokard hasarının <strong>~%85’i analjezi/anestezi nedeniyle tamamen GÖĞÜS AĞRISIZDIR!</strong> Ancak 30 günlük mortaliteyi 4–5 kat artırır → yüksek riskli hastalarda pre-op bazal + post-op 24–48. saat <code>hs-cTn</code> takibi ve MINS yakalanırsa kardiyoloji + sekonder korunma (Aspirin/Statin) hayat kurtarır!
            </div>
          </div>

          {/* Stent / MI / Revaskülarizasyon Bekleme Süreleri */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-rose-500" />
              <h3 className="text-sm font-bold">
                MI, Koroner Stent &amp; Revaskülarizasyon Sonrası Elektif Non-Kardiyak Cerrahi Bekleme Süreleri (AHA/ACC 2024 &amp; ESC 2022)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                {
                  title: 'Geçirilmiş MI / AKS (Stentsiz / Medikal)',
                  wait: '≥ 60 Gün',
                  tone: 'rose' as const,
                  detail: 'AHA/ACC 2024 Sınıf I: Son < 60 günde geçirilmiş MI sonrası elektif cerrahi ertelenmelidir (reinfarktüs ve mortalite çok yüksek!).',
                },
                {
                  title: 'Kronik KAH — Güncel İlaç Salınımlı Stent (DES)',
                  wait: '≥ 3–6 Ay (< 30 Gün KESİN ❌)',
                  tone: 'amber' as const,
                  detail: 'AHA/ACC 2024: Elektifte ≥ 3–6 ay (zamana duyarlı cerrahide multidisipliner kararla ≥ 3 ay; ESC 2022 seçilmiş olguda ≥ 1–3 ay). İlk 30 günde elektif KESİNLİKLE ertelenir!',
                },
                {
                  title: 'AKS / MI Sonrası DES',
                  wait: '≥ 6–12 Ay (İdeal 12 Ay)',
                  tone: 'rose' as const,
                  detail: 'AHA/ACC 2024: AKS sonrası DES’te elektif cerrahi ideal 12 ay ertelenir; zamana duyarlıda en az ≥ 3–6 ay (stent trombozu mortalitesi %20–40!).',
                },
                {
                  title: 'Balon Anjiyoplasti (POBA)',
                  wait: '≥ 14 Gün',
                  tone: 'emerald' as const,
                  detail: 'Stent yerleştirilmeyen balon anjiyoplasti sonrası damar iyileşmesi için en az 14 gün beklenir.',
                },
                {
                  title: 'Çıplak Metal Stent (BMS)',
                  wait: '≥ 30 Gün',
                  tone: 'amber' as const,
                  detail: 'Endotelizasyon ve zorunlu DAPT süresi nedeniyle en az 30 gün ertelenir (güncel pratikte nadir).',
                },
                {
                  title: 'DAPT & Aspirin Kuralı',
                  wait: 'Aspirin DEVAM (Mümkünse!)',
                  tone: 'emerald' as const,
                  detail: 'P2Y12 kesilmek zorunda kalınırsa (nöroşirürji/arka göz hariç) Aspirin devam ettirilir; yüksek trombotik riskte Cangrelor/Tirofiban köprüleme düşünülür.',
                },
              ].map((card) => (
                <div key={card.title} className={`p-3.5 rounded-xl border space-y-1.5 ${toneStyles[card.tone].box}`}>
                  <div className="font-bold text-xs">{card.title}</div>
                  <div className={`text-sm font-black font-mono ${toneStyles[card.tone].bigText}`}>{card.wait}</div>
                  <p className="text-[11px] leading-relaxed opacity-90">{card.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 4: KRONİK CV İLAÇLAR (KALP DIŞI VS AÇIK KALP) & CIED ==================== */}
      {activeTab === 'meds-cied' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-teal-500" />
              <h3 className="text-sm font-bold">
                Kronik Kardiyovasküler İlaçların Ameliyat Sabahı Yönetimi: Kalp Dışı vs Açık Kalp Cerrahisi
              </h3>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={isDark ? 'bg-slate-800/90 text-slate-200' : 'bg-slate-100 text-slate-800'}>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700 w-44">İlaç Sınıfı</th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">Kalp Dışı Cerrahi (AHA/ACC 2024 · ESC 2022)</th>
                    <th className="p-3 font-bold border-b border-slate-200 dark:border-slate-700">Açık Kalp Cerrahisi (EACTS 2024 Medication)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">Beta-Blokerler</td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">Kronikse DEVAM!</span> Ameliyat günü yeni başlama <strong>YASAK (POISE — inme/mortalite↑)</strong>; yeni başlanacaksa ≥ 7 gün önce titre et.
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">DEVAM ET!</span> Post-op atriyal fibrilasyon (POAF) ve mortaliteyi belirgin azaltır (uzun etkilide kısa etkiliye geçiş düşünülebilir).
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">ACEi / ARB / ARNI (Entresto®)</td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-amber-600 dark:text-amber-400">HT için: 24 sa önce KES</span> (intra-op refrakter hipotansiyon↓). <em>STOP-or-NOT (JAMA 2024):</em> Majör komplikasyon benzer ama devam edenlerde hipotansiyon ↑! <strong>HFrEF / KKY içinse DEVAM</strong> edilebilir.
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-rose-600 dark:text-rose-400">24 Saat Önce KES!</span> KPB sonrası ciddi <strong>vazoplejik sendrom</strong> ve yüksek vazopresör ihtiyacını azaltır.
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">SGLT2 İnhibitörleri (Empa / Dapa / Ertu)</td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-rose-600 dark:text-rose-400">3–4 Gün Önce KES!</span> (Ertugliflozin 4 gün, diğerleri 3 gün — <strong>öglisemik DKA</strong> riski!).
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-rose-600 dark:text-rose-400">3–4 Gün Önce KES!</span> KPB ve açlık stresi öglisemik ketoasidozu hızla tetikler.
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">Aspirin (ASA)</td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-amber-600 dark:text-amber-400">Sekonder korunmada (stent/KAH) DEVAM</span> (intrakraniyal/arka göz hariç). Primer korunmada 5–7 gün önce kesilebilir.
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">CABG’de KESİLMEZ — DEVAM!</span> Erken greft trombozunu ve MI’yı azaltır (izole yüksek kanamalı non-CABG’de bireyselleştir).
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">P2Y12 İnhibitörleri</td>
                    <td className="p-3 align-top">
                      Stent zamanlama kurallarına uy; yüksek kanamalı cerrahide Tikagrelor 3–5 g · Klopidogrel 5 g · Prasugrel 7 g kes (Aspirin koru!).
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-rose-600 dark:text-rose-400">EACTS 2024:</span> <strong>Tikagrelor ≥ 3 gün · Klopidogrel ≥ 5 gün · Prasugrel ≥ 7 gün</strong> önce kes (erken cerrahide PFT!).
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/20' : 'bg-slate-50/50'}>
                    <td className="p-3 font-bold align-top">Statinler</td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">DEVAM ET!</span> (Vasküler/yüksek riskli cerrahide pre-op başlama faydalı).
                    </td>
                    <td className="p-3 align-top">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">DEVAM ET!</span> (Pre-op yeni başlama tartışmalı ama kronik tedaviyi kesmek zararlıdır).
                    </td>
                  </tr>

                  <tr className={isDark ? 'bg-slate-900/40' : 'bg-white'}>
                    <td className="p-3 font-bold align-top">Klonidin / Santral α₂ · KKB · Antiaritmik · Diüretik</td>
                    <td className="p-3 align-top" colSpan={2}>
                      <strong>Klonidin:</strong> <span className="text-rose-600 dark:text-rose-400 font-bold">ASLA ANİ KESME</span> (rebound HT krizi!). <strong>KKB &amp; Amiodaron / Digoksin:</strong> DEVAM ET (Digoksinde K⁺/Mg²⁺ bak!). <strong>Diüretikler:</strong> HT için ameliyat sabahı genelde kesilir (hipovolemi/hipokalemi↓); aktif konjesyonlu KKY’de devam edilebilir.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* CIED (Pacemaker / ICD) Yatak Başı Özet Kartı */}
          <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-100' : 'bg-indigo-50 border-indigo-200 text-indigo-950'}`}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500" />
                <h4 className="text-xs font-bold uppercase tracking-wide">CIED (Pacemaker / ICD / CRT) Hızlı Preoperatif Kuralları</h4>
              </div>
              <PortalLink
                href={buildHashHref('arac', 'comorbidities', 'cardiac-implantable-electronic-devices')}
                onNavigate={() => updateHashRoute('arac', 'comorbidities&sub=cardiac-implantable-electronic-devices')}
                className="inline-flex items-center gap-1 text-[11px] font-bold underline"
              >
                <span>Detaylı CIED Protokolüne Git</span>
                <ArrowRight className="w-3 h-3" />
              </PortalLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
              <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-indigo-200'}`}>
                <strong>1. Cihaz Kontrolü:</strong> Pacemaker son <strong>12 ay</strong>, ICD/CRT son <strong>6 ay</strong> içinde sorgulanmış olmalı; <em>pacing bağımlı mı</em> ve mıknatıs yanıtı belgelenmelidir.
              </div>
              <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-indigo-200'}`}>
                <strong>2. EMI (Koter) Riski:</strong> Göbek üstü veya cihaza <strong>&lt; 15 cm</strong> monopolar koterde etkileşim yüksek → <strong>bipolar koter</strong>, kısa (&lt; 5 sn) atımlar ve koter plağını cihazdan uzağa yerleştir!
              </div>
              <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-rose-500/15 border-rose-500/40' : 'bg-rose-50 border-rose-200'}`}>
                <strong>3. Mıknatıs Altın Kuralı:</strong> <strong>Pacemaker</strong> üzerine mıknatıs → asenkron mod (DOO/VOO). <strong>ICD</strong> üzerine mıknatıs → <strong>YALNIZCA şok/ATP’yi kapatır, pacing’i asenkron YAPMAZ!</strong> (Defib pedleri her zaman yapışık!)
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
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-rose-500/50 hover:text-rose-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-rose-400 hover:text-rose-700'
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
            <BookOpen className="w-4 h-4 text-rose-500" />
            <span>Kılavuzlar &amp; Doğrulanmış Literatür Kaynakları (8)</span>
          </span>
          {showLiterature ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showLiterature && (
          <ul className={`mt-3 space-y-1.5 text-[11px] leading-relaxed list-disc pl-5 pb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>
              <strong>Thompson A, Fleischmann KE, Smilowitz NR, et al.</strong> 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM Guideline for Perioperative Cardiovascular Management for Noncardiac Surgery. <em>Circulation.</em> 2024; doi:10.1161/CIR.0000000000001285.
            </li>
            <li>
              <strong>Halvorsen S, Mehilli J, Cassese S, et al.</strong> 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. <em>Eur Heart J.</em> 2022;43(39):3826–3924.
            </li>
            <li>
              <strong>Jeppsson A, Rocca B, Hansson EC, et al.</strong> 2024 EACTS Guidelines on perioperative medication in adult cardiac surgery. <em>Eur J Cardiothorac Surg.</em> 2025;67(1):ezae355.
            </li>
            <li>
              <strong>Casselman FPA, et al.</strong> 2024 EACTS/EACTAIC Guidelines on patient blood management in adult cardiac surgery in collaboration with EBCP. <em>Eur J Cardiothorac Surg.</em> 2025;67(5):ezae352.
            </li>
            <li>
              <strong>Engelman DT, Ben Ali W, Williams JB, et al.</strong> Guidelines for Perioperative Care in Cardiac Surgery: ERAS Society Recommendations. <em>JAMA Surg.</em> 2019;154(8):755–766 (ve 2024 ERAS Cardiac / ERAS International / STS Joint Consensus Statement).
            </li>
            <li>
              <strong>Legrand M, Falcone J, Cholley B, et al.</strong> Continuation vs Discontinuation of Renin-Angiotensin System Inhibitors Before Major Noncardiac Surgery: The Stop-or-Not Randomized Clinical Trial. <em>JAMA.</em> 2024;332(12):970.
            </li>
            <li>
              <strong>Devereaux PJ, et al.</strong> Canadian Cardiovascular Society Guidelines on Perioperative Cardiac Risk Assessment and Management. <em>Can J Cardiol.</em> 2017;33(1):17–32 (Modern RCRI doğrulama oranları ve MINS).
            </li>
            <li>
              <strong>Nashef SAM, Roques F, Sharples LD, et al.</strong> EuroSCORE II. <em>Eur J Cardiothorac Surg.</em> 2012;41(4):734–744.
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default CardiacRiskEvaluation;
