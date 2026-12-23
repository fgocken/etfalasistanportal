import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  ExternalLink,
  Flame,
  RotateCcw,
  ShieldAlert,
  Syringe,
  Thermometer,
  Zap,
} from 'lucide-react';
import {
  AdverseEffectsBlock,
  CompatibilityAndLineBlock,
  ContraindicationsGridBlock,
  DeepPharmacodynamicsBlock,
  DrugReferencesAndInteractionsBlock,
  GeriatricAndObesityBlock,
  HighAlertSafetyBlock,
  MechanismOfActionBlock,
  MonographAccordionSection,
  MonographCopyButton,
  MonographQuickNav,
  OrganImpairmentGridBlock,
  PregnancyLactationBlock,
  SpecialClinicalCautionsBlock,
  TurkeyFormulationBlock,
  useMonographAccordion,
} from './shared/DrugMonographBlocks';
import { STANDALONE_ORGAN_PART1 } from '../../data/organImpairment/standaloneOrganPart1';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, updateHashRoute } from '../../utils/deepLink';

interface Props {
  isDark: boolean;
}

type DantroleneTabId = 'mh_acute' | 'mh_maint' | 'nms_hyper' | 'oral_spast';
type DantrolenePrepId = 'dantrium_20' | 'agilus_120' | 'ryanodex_250';
type CrisisResponseId = 'responding' | 'partial' | 'refractory';

interface TabConfig {
  id: DantroleneTabId;
  shortLabel: string;
  title: string;
  target: string;
  protocolNote: string;
}

interface PrepConfig {
  id: DantrolenePrepId;
  shortName: string;
  fullName: string;
  mgPerVial: number;
  waterMlPerVial: number;
  finalVolMlPerVial: number;
  concMgMl: number;
  mannitolGPerVial: number;
  dissolveTime: string;
  availabilityNote: string;
}

const PREP_CONFIGS: Record<DantrolenePrepId, PrepConfig> = {
  dantrium_20: {
    id: 'dantrium_20',
    shortName: 'Dantrium® / Revonto® 20 mg (TR Standart)',
    fullName: 'Dantrium® / Revonto® 20 mg Liyofilize Flakon (+ 60 mL Steril Enjeksiyonluk Su)',
    mgPerVial: 20,
    waterMlPerVial: 60,
    finalVolMlPerVial: 60,
    concMgMl: 20 / 60, // 0,333 mg/mL
    mannitolGPerVial: 3,
    dissolveTime: '2–3 dk (güçlü çalkalama · 3–4 kişi eşzamanlı)',
    availabilityNote: 'Türkiye & Avrupa standart MH arabası stoğu (min 36 flakon = 720 mg hazır olmalı)',
  },
  agilus_120: {
    id: 'agilus_120',
    shortName: 'Agilus® 120 mg (EMA 2024 · Mannitolsüz)',
    fullName: 'Agilus® 120 mg Yeni Nesil Flakon (+ 20 mL Steril Enjeksiyonluk Su · HP-β-CD)',
    mgPerVial: 120,
    waterMlPerVial: 20,
    finalVolMlPerVial: 22.6,
    concMgMl: 5.3,
    mannitolGPerVial: 0,
    dissolveTime: '< 1 dakika (hızlı çözünür · 1–2 flakon başlangıç dozu)',
    availabilityNote: 'EMA 2024 onaylı yeni nesil Avrupa formülasyonu — mannitol içermez (HP-β-CD bazlı), sulandırıldıktan sonra 25 °C’de 24 saat stabildir',
  },
  ryanodex_250: {
    id: 'ryanodex_250',
    shortName: 'Ryanodex® 250 mg (ABD / FDA Nano-Süspansiyon)',
    fullName: 'Ryanodex® 250 mg Nano-Süspansiyon Flakon (+ 5 mL Steril Enjeksiyonluk Su)',
    mgPerVial: 250,
    waterMlPerVial: 5,
    finalVolMlPerVial: 5,
    concMgMl: 50,
    mannitolGPerVial: 0.125,
    dissolveTime: '10–15 saniye (tek flakon tüm erişkin yükleme dozunu karşılar!)',
    availabilityNote: 'ABD (FDA) onaylı; Türkiye’de rutin hastane stoğunda genellikle bulunmaz',
  },
};

const TAB_CONFIGS: Record<DantroleneTabId, TabConfig> = {
  mh_acute: {
    id: 'mh_acute',
    shortLabel: '1. MH Akut Kriz (2,5 mg/kg)',
    title: 'Malign Hipertermi (MH) Akut Kriz — Acil Yükleme & Tekrar Bolus (MHAUS / EMHG)',
    target: 'EtCO₂ ↓ · Taşikardi ↓ · Kas Rijiditesi ↓ · Ateş Stabilizasyonu',
    protocolNote:
      'MHAUS & EMHG 2020–2024: Tetikleyici volatil anestezik (Sevofluran, Desfluran, İzofluran) ve Süksinilkolin derhal kesilir; %100 O₂ (≥ 10 L/dk) + aktif kömür filtresi takılır ve GERÇEK VÜCUT AĞIRLIĞI (TBW) üzerinden 2,5 mg/kg hızlı IV bolus uygulanır (EMHG: 2–2,5 mg/kg). Hipermetabolizma bulguları gerileyene dek her 5–10 dk’da bir 1–2,5 mg/kg tekrarlanır (tipik üst sınır 10 mg/kg; ancak semptomlar sürüyorsa 20–30 mg/kg’a kadar çıkılabilir — 10 mg/kg’da hiç yanıt yoksa ayırıcı tanıyı gözden geçir!).',
  },
  mh_maint: {
    id: 'mh_maint',
    shortLabel: '2. MH Post-Kriz İdame (24–48 sa)',
    title: 'MH Stabilizasyon Sonrası Nüks (Rekrüdesans) Profilaksisi — 24–48 Saat YBÜ İdame',
    target: 'İlk 24–48 saatte %20–25 nüks (rekrüdesans) riskinin önlenmesi',
    protocolNote:
      'Akut kriz yatıştıktan sonra ilk 24–48 saat içinde olguların %20–25’inde MH nüksü gelişir! MHAUS: En az 24 saat boyunca 1 mg/kg IV q4–6h (veya 0,25 mg/kg/saat sürekli IV infüzyon) sürdürülür. EtCO₂, vücut ısısı, kalp hızı ve CK trendi 24 saat boyunca normal seyredip rijidite tekrarlamadığında kesilir (veya doz aralığı q8–12h’ye açılarak sonlandırılır).',
  },
  nms_hyper: {
    id: 'nms_hyper',
    shortLabel: '3. NMS / Hipermetabolik (1–2,5 mg/kg)',
    title: 'Ağır Nöroleptik Malign Sendrom (NMS) & Refrakter İlaç Kaynaklı Hipertermi',
    target: 'Ağır kurşun boru rijiditesi, CK > 10.000 U/L ve > 40 °C ateşin hızla kırılması',
    protocolNote:
      'Şiddetli NMS’de (Woodbury Evre IV–V: ağır rijidite, > 40 °C hipertermi, otonomik fırtına, rabdomiyoliz) 1–2,5 mg/kg IV q6h (maks 10 mg/kg/gün) genellikle oral/NG Bromokriptin (2,5–5 mg q8h) + IV Benzodiazepin (Lorazepam/Diazepam) + aktif soğutma ile kombine edilir. Ağır MDMA/kokain hipertermisi veya refrakter Serotonin Sendromunda 1. basamak değildir; yalnızca paralizi/sedasyona yanıtsız seçilmiş olgularda kurtarma ajanı olarak düşünülür.',
  },
  oral_spast: {
    id: 'oral_spast',
    shortLabel: '4. Oral Kronik Spastisite',
    title: 'Üst Motor Nöron (ÜMN) Kaynaklı Kronik Spastisite — Oral Titrasyon & Hepatotoksisite',
    target: 'MS, SVO, Serebral Palsi, Spinal Kord Yaralanması (SKY) kronik spastisitesi',
    protocolNote:
      'Erişkin: 25 mg/gün PO × 7 gün → 25 mg TID × 7 gün → 50 mg TID × 7 gün → 100 mg TID–QID (maks 400 mg/gün). Pediatrik (≥ 5 yaş): 0,5 mg/kg/gün PO ile başla → haftalık 0,5 mg/kg artışlarla maks 3 mg/kg BID–QID (tavan 400 mg/gün). FDA BLACK BOX UYARISI: Kronik oral kullanımda fatal hepatotoksisite riski vardır (özellikle > 35 yaş, kadın, > 300–400 mg/gün, > 60 gün) — 45 günde klinik yarar yoksa kesin!',
  },
};

export const DantroleneProtocol: React.FC<Props> = ({ isDark }) => {
  // --- AKORDİYON STATE ---
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  // --- HESAPLAYICI STATE ---
  const [activeTab, setActiveTab] = useState<DantroleneTabId>('mh_acute');
  const [prepId, setPrepId] = useState<DantrolenePrepId>('dantrium_20');
  const [weightKg, setWeightKg] = useState<number>(70);
  const [nmsDoseMgKg, setNmsDoseMgKg] = useState<number>(1.5);
  const [maintIntervalH, setMaintIntervalH] = useState<4 | 6>(6);
  const [responseId, setResponseId] = useState<CrisisResponseId>('responding');

  const weightSliderId = useId();
  const nmsSliderId = useId();

  const tabCfg = TAB_CONFIGS[activeTab];
  const prep = PREP_CONFIGS[prepId];

  const calc = useMemo(() => {
    const isMorbidObese = weightKg > 120;
    const isPediatric = weightKg < 40;

    // 1. MH Akut Kriz (2,5 mg/kg TBW)
    const rawInitialMg = weightKg * 2.5;
    // MHAUS TBW üzerinden verir; bazı kaynaklarda morbid obezlerde ilk tek bolus pragmatik 300 mg ile başlanıp 5 dk içinde titre edilir
    const initialMg = Math.round(rawInitialMg);
    const initialVials = Math.ceil(initialMg / prep.mgPerVial);
    const initialWaterMl = initialVials * prep.waterMlPerVial;
    const initialFinalMl = Number((initialMg / prep.concMgMl).toFixed(1));
    const initialMannitolG = Number((initialVials * prep.mannitolGPerVial).toFixed(2));

    // Tekrar bolus (1 mg/kg - 2,5 mg/kg)
    const repeat1Mg = Math.round(weightKg * 1.0);
    const repeat1Vials = Math.ceil(repeat1Mg / prep.mgPerVial);

    // 10 mg/kg Kümülatif Kriz Stoğu
    const cum10Mg = Math.round(weightKg * 10);
    const cum10Vials = Math.ceil(cum10Mg / prep.mgPerVial);
    const cum10WaterMl = cum10Vials * prep.waterMlPerVial;
    const cum10MannitolG = Number((cum10Vials * prep.mannitolGPerVial).toFixed(1));

    // 2. MH Post-Kriz İdame (1 mg/kg q4-6h vs 0,25 mg/kg/sa infüzyon)
    const maintBolusMg = Math.round(weightKg * 1.0);
    const maintBolusVials = Math.ceil(maintBolusMg / prep.mgPerVial);
    const maintDosesPerDay = 24 / maintIntervalH;
    const maintDailyBolusMg = maintBolusMg * maintDosesPerDay;
    // Her aralıklı bolusta taze sulandırılmış flakon gerekir (6 saatlik stabilite / tek kullanımlık flakon kuralı)
    const maintDailyBolusVials = maintBolusVials * maintDosesPerDay;

    const contMgPerHr = Number((weightKg * 0.25).toFixed(1));
    const contMlPerHr = Number((contMgPerHr / prep.concMgMl).toFixed(1));
    const contDailyMg = Math.round(contMgPerHr * 24);
    const contDailyVials = Math.ceil(contDailyMg / prep.mgPerVial);
    const contDailyWaterMl = contDailyVials * prep.waterMlPerVial;

    // 3. NMS / Hipermetabolik (1 - 2,5 mg/kg q6h, maks 10 mg/kg/gün)
    const nmsSingleMg = Math.round(weightKg * nmsDoseMgKg);
    const nmsSingleVials = Math.ceil(nmsSingleMg / prep.mgPerVial);
    const nmsSingleWaterMl = nmsSingleVials * prep.waterMlPerVial;
    const nmsDailyMaxMg = Math.round(weightKg * 10);

    // 4. Oral Spastisite
    const oralStartText = isPediatric
      ? `${Math.max(5, Math.round(weightKg * 0.5))} mg/gün PO (0,5 mg/kg/gün × 1)`
      : '25 mg/gün PO (× 7 gün, ardından haftalık kademeli artış)';
    const oralMaxSingleMg = isPediatric ? Math.min(100, Math.round(weightKg * 3)) : 100;
    const oralMaxDailyMg = isPediatric ? Math.min(400, Math.round(weightKg * 12)) : 400;

    return {
      isMorbidObese,
      isPediatric,
      initialMg,
      initialVials,
      initialWaterMl,
      initialFinalMl,
      initialMannitolG,
      repeat1Mg,
      repeat1Vials,
      cum10Mg,
      cum10Vials,
      cum10WaterMl,
      cum10MannitolG,
      maintBolusMg,
      maintBolusVials,
      maintDosesPerDay,
      maintDailyBolusMg,
      maintDailyBolusVials,
      contMgPerHr,
      contMlPerHr,
      contDailyMg,
      contDailyVials,
      contDailyWaterMl,
      nmsSingleMg,
      nmsSingleVials,
      nmsSingleWaterMl,
      nmsDailyMaxMg,
      oralStartText,
      oralMaxSingleMg,
      oralMaxDailyMg,
    };
  }, [weightKg, prep, nmsDoseMgKg, maintIntervalH]);

  const copySummaryText = useMemo(() => {
    if (activeTab === 'mh_acute') {
      return `DANTROLEN SODYUM — MH AKUT KRİZ (${weightKg} kg TBW | ${prep.shortName}): İlk Bolus 2,5 mg/kg = ${calc.initialMg} mg hızlı IV (${calc.initialVials} flakon + ${calc.initialWaterMl} mL Koruyucusuz Steril Enjeksiyonluk Su [AQUA] → ${calc.initialFinalMl} mL; SF/D5W KULLANMA!). Mannitol yükü: ${calc.initialMannitolG} g. Yanıta kadar q5–10 dk 1–2,5 mg/kg tekrarla (10 mg/kg kümülatif stok = ${calc.cum10Mg} mg = ${calc.cum10Vials} flakon + ${calc.cum10WaterMl} mL AQUA). [UYARI: Verapamil/Diltiazem KESİNLİKLE YASAK!]`;
    }
    if (activeTab === 'mh_maint') {
      return `DANTROLEN SODYUM — MH POST-KRİZ İDAME 24–48 SA (${weightKg} kg TBW | ${prep.shortName}): Aralıklı ${calc.maintBolusMg} mg (1 mg/kg) IV q${maintIntervalH}h (${calc.maintBolusVials} flakon/doz × ${calc.maintDosesPerDay} doz = ${calc.maintDailyBolusVials} flakon/24 sa · ${calc.maintDailyBolusMg} mg) VEYA Sürekli İnfüzyon 0,25 mg/kg/sa = ${calc.contMgPerHr} mg/sa (${calc.contMlPerHr} mL/sa · 24 sa ${calc.contDailyVials} flakon). İlk 24–48 saatte %20–25 rekrüdesans takibi (EtCO₂, ateş, CK, K⁺, miyoglobinüri)!`;
    }
    if (activeTab === 'nms_hyper') {
      return `DANTROLEN SODYUM — NMS / HİPERMETABOLİK SENDROM (${weightKg} kg | ${nmsDoseMgKg.toFixed(1)} mg/kg | ${prep.shortName}): ${calc.nmsSingleMg} mg IV q6h (${calc.nmsSingleVials} flakon + ${calc.nmsSingleWaterMl} mL AQUA; günlük tavan 10 mg/kg = ${calc.nmsDailyMaxMg} mg/gün). Kombine tedavi: Bromokriptin 2,5–5 mg q8h NG + IV Benzodiazepin + aktif soğutma.`;
    }
    return `DANTROLEN SODYUM — ORAL KRONİK SPASTİSİTE (${weightKg} kg): Başlangıç ${calc.oralStartText}; haftalık kademeli titrasyonla tavan ${calc.oralMaxDailyMg} mg/gün (bölünmüş doz). [FDA Black Box: Aktif KC hastalığında kontrendike; bazal ve aylık ALT/AST/bilirubin izlemi zorunlu!]`;
  }, [activeTab, weightKg, prep.shortName, calc, maintIntervalH, nmsDoseMgKg]);

  return (
    <div className="space-y-8 font-sans">
      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 1. HIZLI BÖLÜM NAVİGASYON BARI                                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Etki Mekanizması' },
          { id: 'sec-pkpd', label: 'PK / ADME' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'MH Flakon Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR & Yeni Formüller' },
          { id: 'sec-uyumluluk', label: 'Sulandırma & Damar' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'Özel Durumlar' },
          { id: 'sec-derin-pd', label: 'Derin Farmakodinami' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 2. ISMP HIGH-ALERT & TALL-MAN GÜVENLİĞİ (VARSAYILAN KAPALI)         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="dantrolene (DANTROLEN SODYUM)"
        confusionRiskWith="Dantrium® 20 mg (+60 mL AQUA) vs Agilus® 120 mg (+20 mL AQUA) vs Ryanodex® 250 mg (+5 mL AQUA) · Verapamil/Diltiazem (X-Düzeyi Ölümcül Etkileşim!)"
        criticalAlerts={[
          'SADECE KORUYUCUSUZ STERİL ENJEKSİYONLUK SU (AQUA) İLE SULANDIR — ASLA %0,9 NaCl (SF) VEYA %5 DEKSTROZ KULLANMA! Elektrolitli/asidik sıvılarla (SF, D5W, Ringer Laktat, bakteriyostatik su) temas ettiğinde anında çökelir ve çözünmez! Her 20 mg Dantrium®/Revonto® flakon 60 mL steril enjeksiyonluk su ile (ılık ~38 °C su çözünmeyi hızlandırır) şiddetle çalkalanarak hazırlanır.',
          'VERAPAMİL / DİLTİAZEM (KALSİYUM KANAL BLOKERLERİ) İLE ÖLÜMCÜL KARDİYOVASKÜLER KOLLAPS & HİPERKALEMİ (X-DÜZEYİ YASAK!): Dantrolen ile eşzamanlı non-DHP KKB uygulaması ağır hiperkalemi, derin miyokard depresyonu ve dönüşümsüz kardiyak arreste yol açar! MH krizindeki taşikardi ve aritmilerde ASLA Verapamil/Diltiazem verilmez — bunun yerine Amiodaron, Lidokain veya kısa etkili β-bloker (Esmolol) kullanılır.',
          'ALKALİ ÇÖZELTİ (pH ~9,5) = AĞIR EKSTRAVAZASYON NEKROZU & FLEBİT: Sulandırılmış Dantrolen yüksek alkalidir; periferik damar dışına kaçarsa doku nekrozu yapar. Akut krizde tedaviyi geciktirmeden geniş proksimal periferik venden başla, ancak olanak bulur bulmaz SANTRAL VENÖZ KATETERE (SVK) geç ve infüzyon bölgesini sürekli izle!',
          'MH ARABASI STOK & 3 FORMÜLASYON FARKI: Klasik 20 mg flakonlarda 70 kg erişkinde 10 mg/kg için 35 flakon gerekir (MHAUS/EMHG minimum stok: 10 dk içinde erişilebilir ≥ 36 flakon = 720 mg + ≥ 2.500 mL steril su!). Agilus® 120 mg (+20 mL AQUA = 5,3 mg/mL) ve Ryanodex® 250 mg (+5 mL AQUA = 50 mg/mL) çok daha konsantredir — sulandırma hacimleri asla karıştırılmamalıdır!',
          'FDA BLACK BOX HEPATOTOKSİSİTE (KRONİK ORAL KULLANIM): Kronik oral spastisite tedavisinde (> 60 gün, > 300 mg/gün, kadın, > 35 yaş) fatal hepatit bildirilmiştir; aktif karaciğer hastalığında oral kullanım kontrendikedir. ANCAK AKUT MH KRİZİNDE IV DANTROLEN’İN KONTRENDİKASYONU YOKTUR!',
        ]}
        antidoteOrRescue="Dantrolen’in spesifik bir farmakolojik antidotu yoktur. 1) Uzamış kas güçsüzlüğü / solunum depresyonu gelişirse (post-kriz idame veya myastenia gravis/kas distrofisi hastasında): Mekanik ventilasyon ve havayolu desteğini kas gücü ve solunum mekanikleri (NIF, tidal volüm) tamamen düzelene dek sürdür (Dantrolen NMB değildir — Neostigmin veya Sugammadeks Dantrolen güçsüzlüğünü ÇEVİRMEZ!). 2) Ekstravazasyonda: İnfüzyonu anında durdur, kateterden aspire et, ekstremiteyi eleve et, soğuk/ılık kompres ve plastik cerrahi değerlendirmesi yap. 3) Yanlışlıkla Verapamil/Diltiazem ile kombine edilip hiperkalemi + kollaps gelişirse: %10 IV Kalsiyum Klorür/Glukonat + İnsülin/Dekstroz + Sodyum Bikarbonat + Adrenalin/Noradrenalin + gerekirse VA-ECMO!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 3. KİMLİK, KLİNİK ÖZET HEADER                                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section
        id="sec-ozet"
        className={`p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
              <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/15">
                RYR1 Antagonisti · Malign Hipertermi Spesifik Antidotu
              </span>
              <span aria-hidden="true">·</span>
              <span>Dantrium® 20 mg · Revonto® 20 mg · Agilus® 120 mg · Ryanodex® 250 mg</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ATC: M03CA01</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Dantrolen Sodyum Monografisi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> İskelet
              kası sarkoplazmik retikulumundaki <strong>Ryanodin Reseptör Tip 1 (RYR1)</strong> kanalını doğrudan inhibe
              eden hidantoin türevi <strong>direkt etkili iskelet kası gevşeticisi</strong>. Volatil anestezikler ve
              Süksinilkolin ile tetiklenen <strong>Malign Hipertermi (MH)</strong> krizinin dünyadaki{' '}
              <strong>tek spesifik antidotudur</strong> — Dantrolen’in klinik pratiğe girmesiyle MH mortalitesi{' '}
              <strong>%70–80’den &lt; %5–10 düzeyine</strong> düşmüştür (MHAUS / EMHG 2020–2024). Nöromüsküler kavşak
              blokerlerinden farklı olarak asetilkolin reseptörünü etkilemez; eksitasyon–kontraksiyon eşleşmesini
              doğrudan kas hücresi içinde keser.
            </p>
          </div>
        </div>

        {/* Hızlı Klinik Süper Güç Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div
            className={`p-4 rounded-xl border ${
              isDark
                ? 'bg-rose-950/25 border-rose-900/50 text-rose-200'
                : 'bg-rose-50/70 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-rose-600 dark:text-rose-400">
              <Flame className="w-4 h-4 shrink-0" />
              <span>MH Krizinde Tek Hayat Kurtarıcı: 2,5 mg/kg TBW</span>
            </div>
            <p className="text-xs leading-relaxed">
              Gerçek vücut ağırlığına (TBW) göre <strong>2,5 mg/kg hızlı IV bolus</strong> ile başlanır; EtCO₂,
              taşikardi ve rijidite çözülene dek q5–10 dk <strong>1–2,5 mg/kg</strong> tekrarlanır (tipik üst sınır 10
              mg/kg; gerekirse aşılabilir). İlk 24–48 sa <strong>%20–25 nüks</strong> için idame şarttır!
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <Droplets className="w-4 h-4 shrink-0" />
              <span>Sadece Steril Su (AQUA) — SF / D5W Çökeltir!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Klasik <strong>20 mg Dantrium®/Revonto®</strong> flakonu yalnızca <strong>60 mL koruyucusuz steril enjeksiyonluk su</strong>{' '}
              ile sulandırılır (<strong>0,333 mg/mL</strong> + <strong>3 g mannitol/flakon</strong>). %0,9 NaCl veya D5W
              asla kullanılmaz! Krizde 3–4 kişi eşzamanlı flakon çalkalamalıdır.
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark
                ? 'bg-sky-950/25 border-sky-900/50 text-sky-200'
                : 'bg-sky-50/70 border-sky-200 text-sky-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-sky-600 dark:text-sky-400">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>KKB (Verapamil/Diltiazem) = Ölümcül Hiperkalemi!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Dantrolen kalp kası RYR2’sini minimal etkiler; ancak <strong>Verapamil veya Diltiazem</strong> ile
              birlikte verildiğinde ölümcül hiperkalemi ve kardiyak arrest tetikler! MH aritmilerinde{' '}
              <strong>Amiodaron, Lidokain veya Esmolol</strong> seçilir.
            </p>
          </div>
        </div>

        {/* Hızlı Portal Çapraz Bağlantı Şeridi */}
        <div
          className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${
            isDark ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <span className="font-bold text-slate-500 dark:text-slate-400 mr-1">İlişkili Portal Protokolleri:</span>
          <PortalLink
            href={buildHashHref('arac', 'emergencies', 'mh')}
            onNavigate={() => updateHashRoute('arac', 'emergencies&sub=mh')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition-colors"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Malign Hipertermi (MH) Acil Kriz Protokolü</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'sodium-bicarbonate')}
            onNavigate={() => updateHashRoute('tedavi', 'sodium-bicarbonate')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Sodyum Bikarbonat %8,4</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'amiodarone')}
            onNavigate={() => updateHashRoute('tedavi', 'amiodarone')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Amiodaron (MH Aritmi)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'esmolol')}
            onNavigate={() => updateHashRoute('tedavi', 'esmolol')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Esmolol (MH Taşikardi)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'potassium')}
            onNavigate={() => updateHashRoute('tedavi', 'potassium')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Hiperkalemi Yönetimi</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. ETKİ MEKANİZMASI                                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Dantrolen, iskelet kası sarkoplazmik retikulum (SR) membranındaki Ryanodin Reseptör Tip 1 (RYR1) kalsiyum salınım kanalına doğrudan bağlanarak (Mg²⁺ bağımlı allosterik stabilizasyonla) kanalın kapalı konformasyonunu stabilize eder. Böylece aksiyon potansiyeli nöromüsküler kavşaktan T-tübüllere sorunsuz iletilse dahi SR’den sitozole kontrolsüz Ca²⁺ boşalması durdurulur; MH’deki sürekli aktin–miyozin kasılması, ATP tükenmesi, masif CO₂/laktat üretimi, ısı artışı ve rabdomiyoliz hızla kırılır."
        pillars={[
          {
            title: 'RYR1 Seçiciliği & Eksitasyon–Kontraksiyon Ayrışması',
            detail:
              'RYR1 kanalındaki N-terminal (amino asit 590–609) bölgeye bağlanarak sarkoplazmik Ca²⁺ salınımını baskılar. Nöromüsküler kavşakta ACh salınımını veya nikotinik reseptörü etkilemediğinden TOF ile tipik NMB gibi monitörize edilmez ve Neostigmin/Sugammadeks ile geri döndürülemez.',
          },
          {
            title: 'Kardiyak & Düz Kası Koruma (RYR1 vs RYR2)',
            detail:
              'Kalp kasında baskın izoform RYR2’dir; Dantrolen normal koşullarda kalp kası kontraktilitesini ve vasküler düz kası minimal etkiler. Ancak eşzamanlı Verapamil/Diltiazem verildiğinde bu güvenlik penceresi yıkılarak ağır miyokard depresyonu ve hiperkalemi doğar!',
          },
          {
            title: 'Hipermetabolik Fırtınanın Durdurulması',
            detail:
              'Sitozolik Ca²⁺ düşer düşmez SERCA pompaları ve miyozin ATPaz’ın aşırı O₂/ATP tüketimi kesilir; dakikalar içinde önce EtCO₂ düşüşü ve taşikardi/rijidite gerilemesi, ardından asidoz ve ateşin kontrolü sağlanır.',
          },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 5. FARMAKOKİNETİK (ADME) AKORDİYON (VARSAYILAN KAPALI)              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section
        id="sec-pkpd"
        className={`scroll-mt-20 rounded-2xl border transition-all overflow-hidden ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <button
          type="button"
          onClick={() => setPkOpen(!pkOpen)}
          aria-expanded={pkOpen}
          className={`w-full p-5 sm:p-6 flex items-center justify-between text-left transition-colors cursor-pointer ${
            isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME) Özellikleri</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-rose-500/15 text-rose-700 dark:text-rose-300">
                  t½: 4–12 sa (IV) · Hepatik 5-OH-Dantrolen
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Lipofilik, suda çok az çözünen hidantoin türevi; %80–90 albümine bağlı, hepatik hidroksilasyon/indirgenme ile eliminasyon.
              </p>
            </div>
          </div>
          {pkOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
          )}
        </button>

        {pkOpen && (
          <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mt-4">
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  IV Etki Başlangıcı
                </span>
                <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                  1 – 5 Dakika
                </span>
                <span className="text-[10px] text-slate-400">Pik kas gevşemesi ~5–15 dk</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Terapötik Plazma Düzeyi
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  ≥ 2,8–4,2 mcg/mL
                </span>
                <span className="text-[10px] text-slate-400">2,5 mg/kg IV ile ~4–6 sa korunur</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon Yarı Ömrü (t½)
                </span>
                <span className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 mt-1 block">
                  4 – 12 Saat (IV)
                </span>
                <span className="text-[10px] text-slate-400">Oral ~8,7 sa · Pediatrik ~7–10 sa</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Protein Bağlama &amp; Atılım
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  %80–90 Albümin
                </span>
                <span className="text-[10px] text-slate-400">Hepatik (%79 5-OH) · İdrar (%25 met.)</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>Emilim &amp; Dağılım:</strong> Oral emilim yavaş ve değişkendir (~%35–70 biyoyararlanım; pik
                plazma düzeyi ~5 saat) — bu nedenle <strong>akut MH tedavisinde veya profilaksisinde oral Dantrolen KULLANILMAZ</strong>.
                IV 2,4–2,5 mg/kg bolus ile plazma düzeyi hemen ~4,2 mcg/mL’ye ulaşır ve ~5 saat boyunca terapötik eşik
                (~2,8–3,0 mcg/mL) üzerinde kalır (idamenin q4–6h planlanmasının farmakokinetik nedeni budur!). Plazma
                albüminine yüksek oranda (~%80–90) geri dönüşümlü bağlanır ve plasentayı geçer (fetal/maternal oran
                ~0,4).
              </p>
              <p>
                <strong>Metabolizma &amp; Eliminasyon:</strong> Karaciğer mikrozomal enzimleriyle (1) oksidatif
                hidroksilasyonla <strong>5-hidroksidantrolen</strong> (ana ilacın ~%20–50’si kadar kas gevşetici
                aktiviteye sahip zayıf aktif metabolit; t½ ~15,5 sa) ve (2) nitro indirgenmesi + asetilasyonla inaktif{' '}
                <strong>asetamidodantrolen</strong> metabolitlerine dönüştürülür. İdrarla atılan toplam dozun ~%79’u
                5-hidroksidantrolen, ~%17’si asetamidodantrolen ve yalnızca <strong>&lt; %1–4’ü değişmemiş Dantrolen</strong>dir;
                ayrıca belirgin safra/feçes atılımı da vardır.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 6. KONTRENDİKASYONLAR                                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'AKUT MALİGN HİPERTERMİ KRİZİNDE IV DANTROLEN’İN MUTLAK KONTRENDİKASYONU YOKTUR! (Tedavisiz MH > %70–80 fatal olduğundan gebelik, karaciğer/böbrek yetmezliği, ileri yaş veya kas hastalığı akut krizde IV Dantrolen verilmesini ASLA engellemez!)',
          'Eşzamanlı Kalsiyum Kanal Blokeri (özellikle Verapamil ve Diltiazem) uygulaması: Şiddetli hiperkalemi, ağır miyokard depresyonu ve ölümcül kardiyovasküler kollaps oluşturur (X-düzeyi etkileşim!).',
          'KRONİK ORAL Dantrolen için: Aktif karaciğer hastalığı (akut/kronik hepatit, siroz, açıklanamayan transaminaz yüksekliği — FDA Black Box fatal hepatotoksisite!).',
          'KRONİK ORAL Dantrolen için: Spastisitenin ayakta durma, denge veya fonksiyonel ambulasyon için zorunlu olduğu olgular.',
        ]}
        relativeItems={[
          'Nöromüsküler hastalıklar (Myastenia Gravis, Lambert-Eaton, Duchenne/Becker kas distrofisi, miyotonik distrofi): Dantrolen belirgin ve uzamış kas güçsüzlüğü / solunum depresyonu yapabilir — ancak MH gelişirse yine de TAM DOZ verilir ve ekstübasyon ertelenir!',
          'İleri KOAH / kısıtlayıcı akciğer hastalığı ve zayıf solunum rezervi: Solunum kas gücü geçici olarak azalır (idame fazında ekstübasyon öncesi yakın solunum takibi şarttır).',
          'Ağır kardiyak yetmezlik / miyokardit ve oligoanürik böbrek yetmezliği: Klasik 20 mg flakonların yüksek sıvı (60 mL/flakon) ve mannitol (3 g/flakon) yükü pulmoner ödem veya hiperozmolariteyi tetikleyebilir — mümkünse konsantre formülasyon (Agilus®/Ryanodex®) veya yakın sıvı/RRT yönetimi seçilir.',
          'Kronik oral kullanımda > 35 yaş, kadın cinsiyet ve eşzamanlı östrojen / hepatotoksik ilaç kullanımı (hepatotoksisite insidansı belirgin artar).',
        ]}
        clinicalNote="Altın Kural: Oral spastisite kontrendikasyonlarını (aktif karaciğer hastalığı) AKUT MH KRİZİNE asla taşıma! Şüpheli MH krizinde tanıyı %100 kesinleştirmeyi beklemeden 2,5 mg/kg IV Dantrolen’i derhal uygula — erken Dantrolen uygulaması her 10 dakikalık gecikmede artan komplikasyon ve mortaliteyi dramatik olarak önler!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. KLİNİK ENDİKASYONLAR & DOZ REJİMLERİ                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri"
        icon={<BookOpen className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">MH: 2,5 mg/kg IV · İdame: 1 mg/kg q4–6h</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-rose-500 shrink-0" />
                Malign Hipertermi (MH) — Akut Kriz (Erişkin &amp; Pediatri)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                MHAUS / EMHG 1A
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Başlangıç Bolus:</strong> Gerçek vücut ağırlığına (TBW) göre <strong>2,5 mg/kg hızlı IV puşe</strong>{' '}
              (EMHG 2020: 2–2,5 mg/kg; pediatri ve erişkin aynı mg/kg!). <strong>Tekrar Dozlar:</strong> EtCO₂ düşüşü,
              taşikardi/rijidite gerilemesi sağlanana kadar her 5–10 dk’da bir <strong>1–2,5 mg/kg IV</strong>{' '}
              tekrarlanır. Tipik kümülatif tavan <strong>10 mg/kg</strong>’dır; ancak klinik MH sürüyorsa 10 mg/kg
              aşılabilir (20–30 mg/kg’a dek). 10 mg/kg’da hiçbir düzelme yoksa mutlaka ayırıcı tanıyı gözden geçir!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                MH Post-Kriz Nüks (Rekrüdesans) Profilaksisi
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                24–48 Saat YBÜ
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Kriz kontrol altına alındıktan sonra ilk 24–48 saat içinde <strong>%20–25 nüks</strong> riski vardır!{' '}
              <strong>1 mg/kg IV q4–6h</strong> (aralıklı bolus) VEYA <strong>0,25 mg/kg/saat sürekli IV infüzyon</strong>{' '}
              en az 24 saat (stabilizasyon + CK düşüş trendi + ateş/EtCO₂/rijidite yokluğu 24 saat kesinleşene dek)
              uygulanır. <em>(Güncel EMHG/MHAUS: Bilinen MH duyarlı hastada tetikleyicisiz TIVA planlandığında rutin preoperatif profilaktik Dantrolen artık ÖNERİLMEZ!)</em>
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-sky-500 shrink-0" />
                Nöroleptik Malign Sendrom (NMS) &amp; Hipermetabolik Krizler
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                Şiddetli NMS / Kurtarma
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Şiddetli NMS (Kurşun boru rijiditesi, &gt; 40 °C, CK &gt; 10.000):</strong>{' '}
              <strong>1–2,5 mg/kg IV q6h</strong> (maks <strong>10 mg/kg/gün</strong>), Bromokriptin (2,5–5 mg q8h
              PO/NG) + IV Benzodiazepin + aktif soğutma ile birlikte. <strong>Ağır MDMA/Kokain veya Refrakter Serotonin Sendromu:</strong>{' '}
              1. basamak değildir (öncelik sedasyon + NMB paralizi + soğutma); yalnızca refrakter hipertermide kurtarma
              seçeneğidir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-indigo-500 shrink-0" />
                Kronik Spastisite (Oral Kapsül — ÜMN Lezyonları)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shrink-0">
                FDA Black Box KCFT!
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              MS, SVO, Serebral Palsi veya SKY spastisitesinde <strong>25 mg/gün PO × 7 gün</strong> → haftalık artışla
              25 mg TID → 50 mg TID → 100 mg TID–QID (<strong>maks 400 mg/gün</strong>). Pediatri (≥ 5 yaş):{' '}
              <strong>0,5 mg/kg/gün PO</strong> → maks 3 mg/kg BID–QID (tavan 400 mg/gün). 45 günde fayda yoksa kes;
              bazal ve aylık KCFT zorunludur!
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 8. İNTERAKTİF MH FLAKON, STERİL SU & MANNİTOL HESAPLAYICISI          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Dantrolen MH Kriz, Flakon, Steril Su & İdame Hesaplayıcısı"
        subtitle="Dantrium® 20 mg (+60 mL AQUA), Agilus® 120 mg (+20 mL AQUA) ve Ryanodex® 250 mg (+5 mL AQUA) karşılaştırmalı acil sulandırma planı."
        icon={
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-rose-500/15 text-rose-600 dark:text-rose-400">
            <Syringe className="w-5 h-5" />
          </div>
        }
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Klinik modu, hastanın gerçek vücut ağırlığını (TBW) ve elindeki flakon formülasyonunu seç:
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('mh_acute');
                setPrepId('dantrium_20');
                setWeightKg(70);
                setNmsDoseMgKg(1.5);
                setMaintIntervalH(6);
                setResponseId('responding');
              }}
              className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              title="Varsayılan değerlere sıfırla"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Klinik Mod Sekmeleri */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(TAB_CONFIGS) as DantroleneTabId[]).map((tabId) => {
            const cfg = TAB_CONFIGS[tabId];
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                    : isDark
                    ? 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Aktif Mod Bilgi Şeridi */}
        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
            isDark ? 'bg-rose-950/25 border-rose-900/50 text-rose-200' : 'bg-rose-50/70 border-rose-200 text-rose-950'
          }`}
        >
          <div className="font-bold text-rose-600 dark:text-rose-400 mb-1 flex flex-wrap items-center justify-between gap-2">
            <span>{tabCfg.title}</span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-rose-500/15">{tabCfg.target}</span>
          </div>
          <p>{tabCfg.protocolNote}</p>
        </div>

        {/* Kontrol Paneli: Ağırlık + Formülasyon */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Ağırlık (TBW) Slider */}
          <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={weightSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Gerçek Vücut Ağırlığı (TBW)
              </label>
              <div className="flex items-center gap-2">
                {calc.isPediatric && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300">
                    Pediatri (&lt; 40 kg)
                  </span>
                )}
                {calc.isMorbidObese && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    Obezite (&gt; 120 kg)
                  </span>
                )}
                <span className="font-mono text-base font-extrabold text-rose-600 dark:text-rose-400">
                  {weightKg} kg
                </span>
              </div>
            </div>
            <input
              id={weightSliderId}
              type="range"
              min={3}
              max={180}
              step={1}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {[10, 20, 40, 70, 90, 120, 150].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeightKg(w)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                    weightKg === w
                      ? 'bg-rose-600 text-white border-rose-600'
                      : isDark
                      ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {w} kg
                </button>
              ))}
            </div>

            {/* Mod-Özel Ek Kontrol */}
            {activeTab === 'mh_maint' && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Aralıklı İdame Sıklığı (1 mg/kg):
                </span>
                <div className="flex gap-1.5">
                  {([4, 6] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setMaintIntervalH(h)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono border cursor-pointer ${
                        maintIntervalH === h
                          ? 'bg-amber-600 text-white border-amber-600'
                          : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      q{h}h ({24 / h}×/gün)
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'nms_hyper' && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={nmsSliderId} className="font-semibold text-slate-600 dark:text-slate-300">
                    NMS / Hipermetabolik Doz (1,0–2,5 mg/kg):
                  </label>
                  <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
                    {nmsDoseMgKg.toFixed(1)} mg/kg
                  </span>
                </div>
                <input
                  id={nmsSliderId}
                  type="range"
                  min={1.0}
                  max={2.5}
                  step={0.5}
                  value={nmsDoseMgKg}
                  onChange={(e) => setNmsDoseMgKg(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Formülasyon Seçici (IV Modlarda) */}
          <div className={`p-4 rounded-xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-between">
              <span>IV Flakon Formülasyonu (Sulandırma Hesabı)</span>
              <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                {prep.concMgMl < 1 ? '0,333' : prep.concMgMl} mg/mL
              </span>
            </div>
            <div className="space-y-1.5">
              {(Object.keys(PREP_CONFIGS) as DantrolenePrepId[]).map((pid) => {
                const p = PREP_CONFIGS[pid];
                const selected = prepId === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    disabled={activeTab === 'oral_spast'}
                    onClick={() => setPrepId(pid)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      selected
                        ? isDark
                          ? 'bg-rose-950/40 border-rose-500/60 text-rose-100'
                          : 'bg-rose-50 border-rose-400 text-rose-950'
                        : isDark
                        ? 'bg-slate-900/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span>{p.shortName}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-500/15">
                        +{p.waterMlPerVial} mL AQUA
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {p.dissolveTime} · Mannitol: {p.mannitolGPerVial === 0 ? 'YOK (HP-β-CD)' : `${p.mannitolGPerVial} g/flakon`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* HESAPLAMA ÇIKTI KARTLARI */}
        {activeTab === 'mh_acute' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                  1. İlk Yükleme Dozu (2,5 mg/kg)
                </span>
                <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                  {calc.initialMg} mg
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  Çekilecek hacim: <span className="font-mono">{calc.initialFinalMl} mL</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Hızlı IV puşe (en kısa sürede!)
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                  2. Açılacak Flakon &amp; Steril Su
                </span>
                <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                  {calc.initialVials} Flakon
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  + <span className="font-mono">{calc.initialWaterMl} mL</span> Koruyucusuz AQUA
                </div>
                <div className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold mt-0.5">
                  SF / D5W / RL KESİNLİKLE KULLANMA!
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
                <span className="text-[10px] uppercase font-bold text-sky-700 dark:text-sky-400">
                  3. İlk Bolus Mannitol Yükü
                </span>
                <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                  {calc.initialMannitolG} g
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {prep.mannitolGPerVial === 0
                    ? 'Agilus® mannitolsüzdür — miyoglobinüride ayrıca diürez planla!'
                    : `Her flakonda ${prep.mannitolGPerVial} g mannitol (ek mannitolü dikkatle ver)`}
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/30 border-emerald-800/60' : 'bg-emerald-50 border-emerald-200'}`}>
                <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400">
                  4. 10 mg/kg Kümülatif Kriz Stoğu
                </span>
                <div className="text-2xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300 mt-1">
                  {calc.cum10Vials} Flakon
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  {calc.cum10Mg} mg · <span className="font-mono">{calc.cum10WaterMl} mL</span> AQUA
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Tekrar bolus: {calc.repeat1Mg}–{calc.initialMg} mg ({calc.repeat1Vials}–{calc.initialVials} flk) q5–10 dk
                </div>
              </div>
            </div>

            {calc.isMorbidObese && (
              <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-amber-950/30 border-amber-700/60 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-950'}`}>
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong>Morbid Obezite Notu ({weightKg} kg TBW):</strong> MHAUS &amp; EMHG gerçek vücut ağırlığı
                  (TBW) üzerinden <strong>2,5 mg/kg ({calc.initialMg} mg)</strong> dozlanmasını önerir. Klasik 20 mg
                  flakon kullanılıyorsa hazırlık süresini geciktirmemek için ilk <strong>300 mg (15 flakon)</strong>{' '}
                  hızla verilirken kalan flakonlar paralel olarak çalkalanıp klinik yanıta (EtCO₂, taşikardi) göre
                  kesintisiz tamamlanır!
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'mh_maint' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-amber-950/25 border-amber-800/60' : 'bg-amber-50/80 border-amber-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
                  Seçenek A — Aralıklı IV Bolus (1 mg/kg q{maintIntervalH}h)
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300">
                  Standart MHAUS
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300">
                {calc.maintBolusMg} mg IV q{maintIntervalH}h
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Her doz için taze sulandırılmış <strong>{calc.maintBolusVials} flakon</strong> ({prep.shortName})
                gerekir. 24 saatlik toplam ({calc.maintDosesPerDay} doz): <strong>{calc.maintDailyBolusMg} mg</strong>{' '}
                (<strong>
                  {calc.maintBolusVials} × {calc.maintDosesPerDay} = {calc.maintDailyBolusVials} flakon/24 sa
                </strong>
                ; her bolusta 6 saatlik stabilite nedeniyle taze flakon açılır). Her bolus 1–3 dk içinde güvenli
                proksimal veya santral hattan uygulanır.
              </p>
            </div>

            <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-sky-950/25 border-sky-800/60' : 'bg-sky-50/80 border-sky-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-sky-700 dark:text-sky-400">
                  Seçenek B — Sürekli IV İnfüzyon (0,25 mg/kg/saat)
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-800 dark:text-sky-300">
                  Stabil Plazma Düzeyi
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300">
                {calc.contMgPerHr} mg/saat ({calc.contMlPerHr} mL/sa)
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                24 saatlik toplam: <strong>{calc.contDailyMg} mg</strong> (~<strong>{calc.contDailyVials} flakon</strong>{' '}
                + <strong>{calc.contDailyWaterMl} mL AQUA</strong>). KRİTİK STABİLİTE: Dantrium® / Revonto® / Ryanodex®
                ışık korumasında en fazla <strong>6 saat</strong> stabildir (enjektörler her 6 saatte bir yenilenmeli);{' '}
                <strong>Agilus® 120 mg (EMA 2024)</strong> ise sulandırıldıktan sonra 25 °C’de{' '}
                <strong>24 saat stabildir</strong>. SVK’dan verilmelidir!
              </p>
            </div>
          </div>
        )}

        {activeTab === 'nms_hyper' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
              <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
                Tek Doz IV Bolus ({nmsDoseMgKg.toFixed(1)} mg/kg)
              </span>
              <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                {calc.nmsSingleMg} mg IV
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                q6h aralıkla (klinik rijidite &amp; ateş yanıtına göre)
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
              <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">
                Doz Başına Flakon &amp; Steril Su
              </span>
              <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                {calc.nmsSingleVials} Flakon
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                + <span className="font-mono font-bold">{calc.nmsSingleWaterMl} mL</span> Steril Enjeksiyonluk Su
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
              <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                Günlük Kümülatif Tavan (10 mg/kg/gün)
              </span>
              <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                {calc.nmsDailyMaxMg} mg/gün
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Bromokriptin (2,5–5 mg q8h NG) + IV BZD ile kombine!
              </div>
            </div>
          </div>
        )}

        {activeTab === 'oral_spast' && (
          <div className="space-y-3">
            {weightKg < 15 && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                  isDark ? 'bg-rose-950/40 border-rose-500/50 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <strong>&lt; 5 Yaş / &lt; 15 kg Uyarısı (Oral Spastisite Onaysızdır!):</strong> Oral dantrolen kapsül{' '}
                  <strong>5 yaş altı çocuklarda onaylı değildir</strong> (güvenlilik ve etkinlik kanıtlanmamıştır). Bu
                  yaş/ağırlık grubunda kronik spastisite için oral dantrolen yerine pediatrik nöroloji eşliğinde
                  alternatif tedaviler değerlendirilmelidir.
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-indigo-950/30 border-indigo-800/60' : 'bg-indigo-50 border-indigo-200'}`}>
                <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
                  Başlangıç Dozu ({calc.isPediatric ? 'Pediatri ≥ 5 yaş' : 'Erişkin'})
                </span>
                <div className="text-base font-extrabold text-indigo-700 dark:text-indigo-300 mt-1">
                  {calc.oralStartText}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Her basamakta en az 7 gün beklenerek titre edilir.
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">
                  Günlük Tavan Doz
                </span>
                <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                  {calc.oralMaxDailyMg} mg/gün
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Tek seferde maks {calc.oralMaxSingleMg} mg (3–4 bölünmüş doz)
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                  FDA Black Box KCFT Kuralı
                </span>
                <div className="text-sm font-bold text-rose-700 dark:text-rose-300 mt-1">
                  Aktif KC Hastalığında YASAK!
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Bazal + aylık ALT/AST/Bilirubin izle; 45 günde fayda yoksa kes!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* İNTERAKTİF MH YANIT OKUYUCU & AYIRICI TANI DEKODERİ */}
        <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-rose-500" />
              <span>İlk 2,5 mg/kg Dantrolen Bolusu Sonrası Klinik Yanıt Okuyucu</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'responding', label: '1. EtCO₂ & Taşikardi Geriliyor' },
                  { id: 'partial', label: '2. Kısmi Yanıt / Sürüyor' },
                  { id: 'refractory', label: '3. 10 mg/kg’a Rağmen Yanıtsız!' },
                ] as { id: CrisisResponseId; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setResponseId(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    responseId === opt.id
                      ? 'bg-rose-600 text-white border-rose-600'
                      : isDark
                      ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
              responseId === 'responding'
                ? isDark
                  ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : responseId === 'partial'
                ? isDark
                  ? 'bg-amber-950/30 border-amber-800/60 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
                : isDark
                ? 'bg-rose-950/30 border-rose-800/60 text-rose-200'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            {responseId === 'responding' && (
              <p>
                <strong>Başarılı Kriz Kontrolü → YBÜ &amp; 24–48 Saat Rekrüdesans Korumasına Geç!</strong> EtCO₂,
                taşikardi, metabolik asidoz ve rijidite belirgin düştüyse hastayı en az 24–36 saat YBÜ’ye al.{' '}
                <strong>1 mg/kg IV q4–6h</strong> (veya <strong>0,25 mg/kg/saat infüzyon</strong>) ile nüksü (%20–25)
                önle; 6 saatte bir CK, K⁺, ABG, laktat, koagülasyon (DIC!) ve saatlik idrar çıkışı (hedef ≥ 1–2 mL/kg/sa)
                izle!
              </p>
            )}
            {responseId === 'partial' && (
              <p>
                <strong>Tekrar Boluslara Devam Et (q5–10 dk · 1–2,5 mg/kg IV)!</strong> Tetikleyici vaporizatörün
                gerçekten kapalı olduğundan, yüksek akımlı (%100 O₂ ≥ 10 L/dk) yıkama + aktif kömür filtresi takılı
                olduğundan emin ol. Eşzamanlı olarak hiperkalemi (Kalsiyum + İnsülin/Dekstroz + NaHCO₃), metabolik
                asidoz, aktif soğutma (hedef &lt; 38,5 °C — 38 °C’de soğutmayı durdur, hipotermiden kaçın!) ve
                aritmileri (Amiodaron / Lidokain / Esmolol — ASLA KKB!) yönet.
              </p>
            )}
            {responseId === 'refractory' && (
              <p>
                <strong>10 mg/kg Eşiği Aşıldıysa İki Olasılığı Aynı Anda Değerlendir:</strong> (1) Bazı masif MH
                krizlerinde (özellikle yüksek kas kütleli hastalarda) kontrol için <strong>10–30 mg/kg</strong>{' '}
                gerekebilir — MH tanısı güçlüyse Dantrolen’i kesmeden sürdür; (2) Ancak hiçbir fizyolojik yanıt yoksa{' '}
                <strong>AYIRICI TANIYI</strong> derhal tara: Sepsis/septik şok, Feokromositoma krizi, Tiroid
                fırtınası, Nöroleptik Malign Sendrom, Serotonin Sendromu, CO₂ insuflasyon/emfizemi, nöromüsküler
                miyopati/hiperkalemik rabdomiyoliz, anafilaksi veya iatrojenik aşırı ısıtma!
              </p>
            )}
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 9. TÜRKİYE & ULUSLARARASI FORMÜLASYON REHBERİ                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Dantrium® / Revonto® 20 mg IV Liyofilize Flakon (Türkiye & Avrupa Standart MH Stoğu)',
            presentation: 'Turuncu liyofilize toz içeren 70 mL cam flakon: 20 mg Dantrolen sodyum + 3.000 mg (3 g) Mannitol + NaOH',
            concentration: '0,333 mg/mL (60 mL Koruyucusuz Steril Su ile)',
            saltOrBaseNote:
              'Türkiye’de MH arabalarının standart preparatıdır (TİTCK / yurtdışı ilaç temin listesi ile hastane ameliyathane acil stoklarında tutulur). MHAUS & EMHG 2020 kılavuzu: Ameliyathanede < 10 dk içinde erişilebilir EN AZ 36 flakon (720 mg) + en az 2.500 mL koruyucusuz steril enjeksiyonluk su hazır bulunmalıdır!',
            alertLevel: 'high',
          },
          {
            name: 'Agilus® 120 mg IV Enjeksiyonluk Toz Flakon (EMA 2024 Onaylı Yeni Nesil)',
            presentation: '120 mg Dantrolen sodyum + Hidroksipropil-beta-siklodekstrin (HP-β-CD) — MANNİTOL İÇERMEZ!',
            concentration: '5,3 mg/mL (20 mL Steril Enjeksiyonluk Su ile · final hacim ~22,6 mL)',
            saltOrBaseNote:
              '1 dakikadan kısa sürede berrak çözünür ve sulandırıldıktan sonra 25 °C’de 24 saat stabildir (Dantrium®/Revonto®/Ryanodex® için 6 saat)! 70 kg erişkinde ilk 2,5 mg/kg (175 mg) dozu sadece 2 flakon (40 mL su) ile hazırlanır. Mannitol içermediği için miyoglobinüride zorlu diürez gereksinimi ayrıca değerlendirilmeli; ağır böbrek yetmezliğinde HP-β-CD birikimi izlenmelidir (akut MH’de engel değildir).',
            alertLevel: 'standard',
          },
          {
            name: 'Ryanodex® 250 mg IV Nano-Süspansiyon Flakon (ABD / FDA — Türkiye’de Rutin Stokta Yok)',
            presentation: '250 mg Dantrolen sodyum + 125 mg Mannitol içeren konsantre liyofilize nano-süspansiyon flakonu',
            concentration: '50 mg/mL (Sadece 5 mL Koruyucusuz Steril Enjeksiyonluk Su ile!)',
            saltOrBaseNote:
              '10–15 saniyede hazırlanır ve tek 1 flakon (5 mL) 100 kg’a kadar erişkinin ilk 2,5 mg/kg yükleme dozunu karşılar (MHAUS minimum stok: 3 flakon = 750 mg). Dantrium®’dan 150× daha konsantredir — hacim hatasına dikkat!',
            alertLevel: 'standard',
          },
          {
            name: 'Dantrium® 25 mg / 50 mg / 100 mg Oral Kapsül (Kronik Spastisite)',
            presentation: 'Ağızdan spastisite tedavisi için sert jelatin kapsül',
            concentration: '25 · 50 · 100 mg Kapsül',
            saltOrBaseNote:
              'AKUT MH KRİZİNDE ASLA KULLANILMAZ (emilim yavaş/değişken). Yalnızca ÜMN spastisitesinde haftalık titrasyon ve aylık KCFT takibi ile kullanılır.',
            alertLevel: 'standard',
          },
        ]}
        standardDilutions={[
          'Dantrium® / Revonto® 20 mg: Her flakona TAM 60 mL Koruyucusuz Steril Enjeksiyonluk Su (AQUA) ekle (mümkünse ~38 °C ılık su çözünmeyi hızlandırır!) → çözelti berrak sarı-turuncu olana dek şiddetle çalkala (0,333 mg/mL).',
          'Agilus® 120 mg: Her flakona TAM 20 mL Steril Enjeksiyonluk Su ekle → ~1 dk çalkala (5,3 mg/mL; toplam hacim ~22,6 mL; 25 °C’de 24 saat stabil).',
          'Ryanodex® 250 mg: Her flakona TAM 5 mL Koruyucusuz Steril Enjeksiyonluk Su ekle → ~10–15 sn çalkala (50 mg/mL; opalesan turuncu nano-süspansiyon).',
          'İnfüzyon Filtresi: Klasik 20 mg flakonlarda çözünmemiş partikül geçişini önlemek için uygun infüzyon filtresi veya dikkatli görsel berraklık kontrolü önerilir (Ryanodex® süspansiyon olduğu için inline filtre KULLANILMAZ!).',
        ]}
        concentrationTrapWarning="3 FARKLI FORMÜLASYON = 150 KAT KONSANTRASYON FARKI! Klasik 20 mg Dantrium® (+60 mL AQUA = 0,333 mg/mL), Agilus® 120 mg (+20 mL AQUA = 5,3 mg/mL) ve Ryanodex® 250 mg (+5 mL AQUA = 50 mg/mL) flakonların su hacimleri birbirinin yerine ASLA kullanılamaz — ve HİÇBİRİ %0,9 NaCl (SF) veya %5 Dekstroz ile sulandırılmaz!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 10. DAMAR YOLU, STABİLİTE & UYGULAMA KURALLARI                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="central-preferred"
        accessSummary="Yüksek alkali çözelti (pH ~9,5) olduğundan SANTRAL VENÖZ KATETER (SVK) tercih edilir. ANCAK AKUT MH KRİZİNDE SVK TAKMAK İÇİN İLK DOZU ASLA GECİKTİRME! İlk 2,5 mg/kg bolusu derhal geniş proksimal periferik venden (≥ 18G, akan hat) hızlıca ver; stabilizasyon sürecinde SVK açarak idame ve ek dozları SVK’dan sürdür."
        phRange="9,0 – 10,0 (~9,5 — Kuvvetli Alkali Çözelti!)"
        osmolalityNote="Dantrium®/Revonto® 20 mg flakon 60 mL su ile sulandırıldığında 3 g mannitol içeriği sayesinde ~280–310 mOsm/kg (yaklaşık izoozmolar) ancak pH ~9,5 nedeniyle ciddi kimyasal irritan ve vezikan özelliktedir!"
        compatibleDiluents={[
          'YALNIZCA Koruyucusuz Steril Enjeksiyonluk Su (AQUA — USP/Ph.Eur.) — TEK GEÇERLİ SULANDIRICI!',
        ]}
        stabilityNote="Sulandırılmamış flakonlar 15–30 °C oda sıcaklığında ışıktan korunarak saklanır. Sulandırılmış Dantrium® / Revonto® / Ryanodex® çözeltisi DOĞRUDAN IŞIKTAN KORUNARAK 15–25 °C oda sıcaklığında EN FAZLA 6 SAAT stabildir; yeni nesil Agilus® 120 mg (EMA 2024) ise sulandırıldıktan sonra 25 °C’de 24 SAAT stabildir! HİÇBİRİNİ BUZDOLABINA (2–8 °C) KOYMAYIN — soğutulursa Dantrolen hızla kristalleşip çökelir!"
        ySiteCompatible={[
          'Özel ayrılmış (dedicated) IV/SVK hattı zorunludur — hiçbir başka ilaçla aynı Y-portundan karıştırılmamalıdır!',
        ]}
        ySiteIncompatible={[
          '%0,9 NaCl (SF) — ÇÖKELTİR!',
          '%5 Dekstroz (D5W) — ÇÖKELTİR!',
          'Ringer Laktat & Asidik/Elektrolitli Tüm Sıvılar — ÇÖKELTİR!',
          'Bakteriyostatik Enjeksiyonluk Su (paraben/benzil alkol) — ÇÖKELTİR!',
          'Tüm katekolaminler, antiaritmikler, sedatifler ve antibiyotikler (yüksek pH ~9,5 nedeniyle anında çökelti!)',
        ]}
        extravasationProtocol="pH ~9,5 alkali çözelti doku dışına kaçarsa şiddetli tromboflebit ve tam kat doku nekrozu yapar! Şüphede infüzyonu anında durdur, kateteri çekmeden olabildiğince aspire et, ekstremiteyi eleve et, infüzyon bölgesini işaretle, soğuk/ılık lokal bakım uygula ve plastik cerrahi konsültasyonu iste. (Kriz sırasında yeni geniş damar yolundan tedaviyi kesintisiz sürdür!)"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="AKUT MH KRİZİNDE böbrek yetmezliğinde (eGFR < 15, IHD, PD, CRRT dahil) Dantrolen dozu ASLA AZALTILMAZ (tam 2,5 mg/kg TBW!). Ancak oligoanüride klasik 20 mg flakonların yüksek mannitol yükü (3 g/flakon) ve sıvı dengesi yakından izlenmelidir."
        renalDetails={[
          'Değişmemiş Dantrolen’in idrarla atılımı < %1–4’tür; esas klirens karaciğerdedir ve hemodiyaliz/CRRT ile belirgin uzaklaştırılmaz.',
          'MH krizinde gelişen rabdomiyoliz ve miyoglobinüri akut böbrek hasarının ana nedenidir: Klasik Dantrium®/Revonto® flakonundaki 3 g/flakon mannitol doğal osmotik diürez sağlar (ek mannitol verirken toplam dozu hesapla!).',
          'Oligoanürik KBY/ABH hastasında çoklu 20 mg flakonlar hipervolemi, pulmoner ödem ve hiperozmolar hiponatremi yapabilir; yeni nesil Agilus® (120 mg) ise HP-β-CD içerdiğinden anüride böbrek/RRT takibi gerektirir.',
        ]}
        hepaticSummary="KRİTİK AYRIM: Akut MH krizinde ağır sirozda (Child-Pugh C) dahi IV Dantrolen TAM DOZ (2,5 mg/kg) verilir! Buna karşın KRONİK ORAL Dantrolen, FDA Black Box fatal hepatotoksisite nedeniyle aktif karaciğer hastalığında MUTLAK KONTRENDİKEDİR."
        hepaticDetails={[
          'Dantrolen ağırlıklı olarak hepatik hidroksilasyon (5-hidroksidantrolen) ve indirgenme ile temizlenir; sirozda eliminasyon yarı ömrü (normalde 4–12 sa) uzayabilir.',
          'Akut MH’de hepatotoksisite korkusuyla IV Dantrolen’den kaçınmak veya dozu düşürmek ölümcüldür — tam doz verilir, yalnızca 24–48 saatlik idamede kas güçsüzlüğü ve KCFT izlenir.',
          'Kronik oral kullanımda hepatotoksisite (%0,5–1,8 asemptomatik enzim artışı; %0,1–0,3 fatal hepatit) en sık tedavinin 3–12. ayları arasında, > 35 yaş kadınlarda ve > 300–400 mg/gün dozlarda görülür.',
        ]}
        {...STANDALONE_ORGAN_PART1['dantrolene']}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 12. GERİATRİ & OBEZİTE DOZ YÖNETİMİ                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="MH: Standart 2,5 mg/kg TBW · Post-Kriz Solunum Takibi!"
        geriatricPoints={[
          'Akut MH krizinde ileri yaşta doz azaltımı YAPILMAZ — tam 2,5 mg/kg TBW ile başlanır ve klinik yanıta göre titre edilir.',
          'Yaşlı hastalarda sınırlı kardiyopulmoner rezerv nedeniyle (1) klasik 20 mg flakonların yüksek hacim + mannitol yüküne bağlı akciğer ödemi ve (2) Dantrolen kaynaklı kas güçsüzlüğüne bağlı uzamış ekstübasyon/aspirasyon riski daha yüksektir.',
          'Kronik oral spastisite kullanımında > 35 yaş (özellikle kadınlar) hepatotoksisite açısından yüksek risklidir; en düşük etkin doz ve sık KCFT takibi zorunludur.',
        ]}
        obesityWeightScalarBadge="Gerçek Vücut Ağırlığı (TBW) — IBW İle Yetersiz Dozlama Yapma!"
        obesityPoints={[
          'MHAUS & EMHG 2020: Dantrolen yüksek oranda lipofilik olduğundan obez hastalarda İdeal Vücut Ağırlığı (IBW) kullanmak yetersiz plazma düzeyine yol açar — doz mutlaka GERÇEK VÜCUT AĞIRLIĞI (TBW) üzerinden 2,5 mg/kg hesaplanır!',
          'Morbid obezitede (> 120 kg) 20 mg klasik flakonlarla 15–20 flakonun tek seferde sulandırılması dakikalar sürebileceğinden, ilk 300 mg (15 flakon) hızla puşelenirken eşzamanlı ekip kalan flakonları hazırlayıp EtCO₂ ve taşikardi yanıtına göre dozu tamamlar.',
          'Obez hastalarda çoklu 20 mg flakonların sıvı/mannitol yükünü ve hazırlık süresini azaltmak için varsa Agilus® 120 mg veya Ryanodex® 250 mg büyük operasyonel avantaj sağlar.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebede akut Malign Hipertermi geliştiğinde anne ve fetüsün yaşamını kurtarmak için IV Dantrolen TAM DOZ (2,5 mg/kg TBW) DERHAL UYGULANIR! Maternal hipoksi, ağır asidoz ve hipertermi fetüs için Dantrolen’den kat kat daha ölümcüldür."
        pregnancyDetails={[
          'Dantrolen plasentayı geçer (umbilikal/maternal plazma oranı ~0,4) ve yenidoğanda geçici hafif hipotoni / solunum depresyonu yapabilir — ancak akut MH krizinde maternal stabilizasyon mutlak önceliktir ve neonatoloji ekibi doğumda hazır bulundurulmalıdır.',
          'Gebede MH geliştiğinde standart sol lateral uterin kaydırma (aortokaval dekompresyon) ve sürekli fetal kalp hızı (FKH) izlemi uygulanır; fetal distres çoğu zaman maternal hipermetabolizma ve asidoz Dantrolen ile kontrol edilince düzelir.',
          'Dantrolen’in postpartum dönemde teorik uterus atonisi riski tartışılmışsa da klinik olgularda ciddi atoni nadirdir; yine de doğum sonrası uterotonikler (Oksitosin) hazır tutulmalıdır. Bilinen MH duyarlı gebede tetikleyicisiz rejyonel (epidural/spinal) veya TIVA planlandığında profilaktik Dantrolen ÖNERİLMEZ.',
        ]}
        lactationSummary="Dantrolen anne sütüne geçer (t½ ~9–12 saat); akut IV MH tedavisi sonrası emzirmeye geçici olarak ara verilmesi (genellikle son IV dozdan sonra 48–60 saat / ~5 yarı ömür) ve bu sürede sütün sağılıp atılması önerilir."
        lactationDetails={[
          'Dantrium®/Ryanodex®/Agilus® ürün bilgileri, maternal IV Dantrolen uygulaması sonrası infantta hipotoni ve solunum depresyonu riskine karşı son dozdan sonra en az 48–60 saat (FDA/EMA: ~3 gün) emzirilmemesini tavsiye eder.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'İskelet Kası Güçsüzlüğü, Hipotoni & Solunum Depresyonu',
            incidenceOrSeverity: '%20 – %30+ (Beklenen Farmakolojik Etki)',
            tone: 'amber',
            detail:
              'RYR1 inhibisyonunun doğrudan sonucudur; kavrama gücü %40–75 azalır, yutma güçlüğü/aspirasyon ve yüzeyel solunum gelişebilir. Post-kriz dönemde ekstübasyon öncesi solunum mekanikleri mutlaka doğrulanmalıdır.',
          },
          {
            title: 'Tromboflebit, Venöz İrritasyon & Ekstravazasyon Doku Nekrozu',
            incidenceOrSeverity: '%9 – %15 (pH ~9,5 Alkali Çözelti!)',
            tone: 'rose',
            detail:
              'Periferik küçük venlerden verildiğinde ağır flebit, doku dışına kaçtığında tam kat nekroz oluşturur. Mümkün olan en kısa sürede SVK’dan uygulanmalı ve IV giriş yeri sık kontrol edilmelidir.',
          },
          {
            title: 'Hiperkalemi & Kardiyovasküler Kollaps (KKB Kombinasyonunda!)',
            incidenceOrSeverity: 'Ölümcül (X-Düzeyi Etkileşim)',
            tone: 'rose',
            detail:
              'Verapamil veya Diltiazem ile birlikte verildiğinde ağır hiperkalemi, derin miyokard depresyonu ve refrakter kardiyak arrest gelişir. MH krizinde KKB kesinlikle yasaktır!',
          },
          {
            title: 'Sıvı Yükü, Pulmoner Ödem & Mannitol İlişkili Elektrolit Değişiklikleri',
            incidenceOrSeverity: '%3 – %10 (Çoklu 20 mg Flakonlarda)',
            tone: 'indigo',
            detail:
              '10 flakon Dantrium® = 600 mL serbest su + 30 g mannitol demektir. Kalp yetmezliği veya anüride pulmoner ödem ve hiperozmolar hiponatremi; normal böbrekte ise yoğun diürezle hipokalemi/hipovolemi yapabilir.',
          },
          {
            title: 'Hepatotoksisite (FDA Black Box — Esas Olarak Kronik Oral)',
            incidenceOrSeverity: 'Oral: %0,5–1,8 (Fatal %0,1–0,3)',
            tone: 'rose',
            detail:
              'Kronik oral kullanımda (> 60 gün, > 300 mg/gün, kadın, > 35 yaş) idiosinkratik hepatoselüler nekroz bildirilmiştir. Kısa süreli IV MH tedavisinde klinik olarak anlamlı hepatotoksisite son derece nadirdir.',
          },
          {
            title: 'Sedasyon, Baş Dönmesi, Diplopi, Bulantı / Diyare & Ciltte Kızarıklık',
            incidenceOrSeverity: '%10 – %25 (Hafif–Orta)',
            tone: 'teal',
            detail:
              'Santral sinir sistemi geçişine bağlı sersemlik, konuşma güçlüğü (dizartri) ve gastrointestinal yakınmalar görülebilir; genellikle 24–48 saat içinde geriler.',
          },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 15. ÖZEL KLİNİK DURUMLAR                                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'Preoperatif Profilaktik Dantrolen Artık ÖNERİLMEZ (MHAUS / EMHG 2020)',
            detail:
              'Bilinen MH duyarlı (MHS) hastada tetikleyici olmayan anestezi (TIVA / rejyonel + buharlaştırıcısı çıkarılmış ve aktif kömür filtresiyle yıkanmış anestezi cihazı) uygulandığında preoperatif profilaktik oral veya IV Dantrolen verilmesi artık önerilmez! Gereksiz kas güçsüzlüğü, bulantı ve flebit yapar; bunun yerine ameliyathanede tam MH arabası (≥ 36 flakon) hazır bekletilir.',
          },
          {
            title: 'Masseter Kas Spazmı (MMS — “Çene Rijiditesi”) Yönetimi',
            detail:
              'Süksinilkolin sonrası izole hafif çene sertliği her zaman MH değildir; ancak belirgin “çelik gibi” masseter spazmı (ağız hiç açılmıyor + ekstremite sertliği veya açıklanamayan EtCO₂/taşikardi artışı) %20–50 oranında MH habercisidir! Elektif cerrahi derhal ertelenir, volatil anestezikler kesilip TIVA’ya geçilir; hipermetabolizma bulgusu belirirse saniye kaybetmeden 2,5 mg/kg IV Dantrolen başlanır ve hasta ≥ 12–24 saat CK/miyoglobinüri takibine alınır.',
          },
          {
            title: 'Dantrolen’i NMB Gibi Monitörize Etme & Reversal Verme Hatası!',
            detail:
              'Dantrolen nikotinik ACh reseptörünü değil sarkoplazmik retikulum RYR1 kanalını bloke eder. Bu nedenle Neostigmin veya Sugammadeks Dantrolen’e bağlı kas güçsüzlüğünü GERİ DÖNDÜRMEZ! Ayrıca non-depolarizan NMB’lerin (Roküronyum/Veküronyum) etkisini belirgin potansiyalize ettiğinden post-kriz dönemde nöromüsküler ve solunum takibi kritik önemdedir.',
          },
          {
            title: 'MH Arabası Lojistiği: “10 Dakika Kuralı” & Ekip Organizasyonu',
            detail:
              'MHAUS ve EMHG 2020 standartlarına göre volatil anestezik veya Süksinilkolin kullanılan her ameliyathanede en geç 10 dakika içinde erişilebilir en az 36 flakon Dantrium®/Revonto® 20 mg (720 mg) + en az 2.500 mL koruyucusuz steril su + 60 mL enjektörler + aktif kömür filtreleri + buz/soğuk SF hazır olmalıdır. MH anons edildiğinde 3–4 kişi yalnızca Dantrolen sulandırmaya atanmalıdır!',
          },
          {
            title: 'Akut Kriz Sonrası Genetik / Kafein-Halotan Kontraktür Testi (IVCT / CHCT) Yönlendirmesi',
            detail:
              'MH atağı geçiren her hasta ve birinci derece akrabaları taburculukta yazılı “Malign Hipertermi Duyarlılık Kartı” ile bilgilendirilmeli, RYR1 / CACNA1S / STAC3 genetik taraması ve referans MH merkezinde değerlendirme için yönlendirilmelidir.',
          },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 16. DERİN FARMAKODİNAMİK ANALİZ (KAPALI AKORDİYON)                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <DeepPharmacodynamicsBlock
        isDark={isDark}
        sectionId="sec-derin-pd"
        defaultOpen={false}
        receptorMechanism={{
          title: 'Moleküler Hedef: İskelet Kası Ryanodin Reseptör Tip 1 (RYR1) & DHPR Triadı',
          summary:
            'İskelet kasında T-tübül zarındaki voltaj sensörü olan dihidropiridin reseptörü (DHPR — Cav1.1 / CACNA1S) ile sarkoplazmik retikulum (SR) terminal sisternasındaki dev homotetramerik kalsiyum salınım kanalı RYR1 (2,2 MDa) mekanik olarak kenetlidir. MH duyarlı bireylerde (~%70–80 RYR1, ~%1–2 CACNA1S, nadir STAC3 mutasyonları) volatil anestezikler veya Süksinilkolin, RYR1 kanalının açılma eşiğini patolojik biçimde düşürür ve kanal kapanamaz hale gelir.',
          points: [
            'Dantrolen Bağlanma Bölgesi (RYR1 N-Terminal Domain, aa 590–609): Dantrolen, RYR1’in N-terminal ve santral domenleri arasındaki “zipping/unzipping” (fermuar) etkileşimini stabilize ederek kanalın istirahat kapalı durumunu korur.',
            'Mg²⁺ Bağımlı İnhibisyon Mekanizması: Dantrolen’in RYR1 üzerindeki inhibe edici etkisi hücre içi serbest Mg²⁺ varlığına ve ATP/kalmodülin dengesine bağımlıdır; RYR1’in inhibitör Mg²⁺ bölgesine afinitesini artırarak kontrolsüz Ca²⁺ kaçağını durdurur.',
            'İzoform Seçiciliği (RYR1 & RYR3 >> RYR2): Kalp kasındaki RYR2 izoformunda benzer bağlanma dizisi bulunmasına karşın üç boyutlu domen konformasyonu nedeniyle fizyolojik koşullarda Dantrolen RYR2’ye bağlanmaz — böylece kalp kontraktilitesi korunur.',
          ],
        }}
        intracellularSignaling={{
          title: 'MH Hipermetabolik Kaskadı & Dantrolen ile Kırılma Noktası',
          summary:
            'Kontrolsüz SR Ca²⁺ boşalması iskelet kasında saniyeler içinde zincirleme biyokimyasal felaket başlatır; Dantrolen bu zinciri en tepedeki Ca²⁺ musluğunu kapatarak keser:',
          points: [
            'Sürekli Miyozin–Aktin Köprülenmesi & ATP Çöküşü: Yüksek sitozolik Ca²⁺, troponin-C’ye sürekli bağlanarak jeneralize kas rijiditesi oluşturur; miyozin ATPaz ve SR Ca²⁺-ATPaz (SERCA) pompaları tüm hücresel ATP’yi tüketir.',
            'O₂ Tüketimi (3×↑), CO₂ Patlaması (EtCO₂↑↑) & Anaerobik Laktik Asidoz: Aerobik metabolizma sınırları aşılır, masif CO₂ üretimi (en erken ve en duyarlı klinik bulgu!) ile derin mikst respiratuar + metabolik (laktik) asidoz gelişir.',
            'Sarkolemma Yıkımı & Ölümcül Hiperkalemi / Rabdomiyoliz: ATP tükenince Na⁺/K⁺-ATPaz durur, kas hücre zarı parçalanır → K⁺, miyoglobin, CK ve fosfat hızla dolaşıma boşalır (VF/asistoli + miyoglobinürik ABH + DIC!).',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'İskelet Kası & Diyafram → Nöromüsküler Sistem',
            tissueTarget: 'Tip I & Tip II İskelet Kası · Diyafram · İnterkostal Kaslar',
            accent: 'indigo',
            points: [
              'Tavan (Ceiling) Kas Gevşetici Etki: Dantrolen tam paralizi oluşturmaz; terapötik IV dozlarda (2,4–2,5 mg/kg) tek seğirme (twitch) yüksekliğini yaklaşık %70–75 azaltır — bu nedenle hasta solunum çabasını tamamen kaybetmese de tidal volüm ve öksürük gücü belirgin düşer.',
              'NMB Sinerjisi: Roküronyum/Veküronyum bloğunun derinliğini ve süresini uzatır; ekstübasyon öncesi kantitatif TOF ≥ 0,9 + klinik solunum gücü birlikte doğrulanmalıdır.',
            ],
          },
          {
            systemTitle: 'Miyokard & İleti Sistemi → Kardiyovasküler Sistem',
            tissueTarget: 'RYR2 (Korunmuş) · L-Tipi Ca²⁺ Kanalı (KKB Etkileşim Noktası!)',
            accent: 'rose',
            points: [
              'Tek Başına Minimal Hemodinamik Etki: Sağlıklı miyokardda doğrudan negatif inotropi veya AV blok yapmaz; MH krizindeki taşikardi ve aritmilerin düzelmesi, hipermetabolizma, asidoz ve katekolamin fırtınasının kırılmasına bağlıdır.',
              'KKB (Verapamil / Diltiazem) ile Ölümcül Sinerji: L-tipi Ca²⁺ kanalı (ICa,L) bloke edildiğinde sarkoplazmik Ca²⁺ döngüsü ve potasyum homeostazı bozulur → serum K⁺ hızla yükselir, miyokard kontraktilitesi çöker ve kardiyak arrest gelişir!',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'Terapötik Eşik (~2,8–4,2 mcg/mL) & Rekrüdesans Kinetiği',
          summary:
            'Klinik PK/PD çalışmalarında 2,4–2,5 mg/kg IV bolus, 4–6 saat boyunca MH’yi baskılayan terapötik plazma konsantrasyonunu (≥ 2,8 mcg/mL) sağlar. Plazma düzeyi ~6 saat sonra eşik altına indiğinde kas hücresinde hâlâ rezidüel tetikleyici veya metabolik stres varsa %20–25 olguda ikinci MH dalgası (rekrüdesans) başlar.',
          points: [
            'İdame Doz Gerekçesi: q4–6h 1 mg/kg IV veya 0,25 mg/kg/saat sürekli infüzyon, plazma Dantrolen düzeyini 24–48 saat boyunca kesintisiz terapötik pencerede tutar.',
            'Hızlı Formülasyon Avantajı: Agilus® (120 mg / 20 mL) ve Ryanodex® (250 mg / 5 mL), klasik Dantrium®’da 10–15 dakika süren çalkalama darboğazını 1 dakikanın altına indirerek “krizden ilaca geçen süreyi” dramatik kısaltır.',
          ],
        }}
        clinicalPearls={[
          'EtCO₂ Artışı Ateşten Önce Gelir: Ateş MH’nin geç bulgusudur! Açıklanamayan hızlı EtCO₂ yükselmesi + sinüs taşikardisi + rijidite varsa ateşin 39–40 °C’ye çıkmasını beklemeden Dantrolen’i hazırla ve başla.',
          'Soğutmayı 38 °C’de Durdur: Agresif soğutma hedefi < 38,5 °C’dir; 38 °C’nin altında devam edilirse derin hipotermi, koagülopati ve aritmi gelişir.',
          'Mannitol Hesabını Unutma: Klasik Dantrium®’un 10 flakonu zaten 30 g mannitol içerir; Agilus® (120 mg) ise hiç mannitol içermez — kullandığın flakona göre sıvı/diürez stratejini ayarla!',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Dantrolen Sodyum"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Verapamil · Diltiazem (ve Diğer Kalsiyum Kanal Blokerleri)',
            mechanism: 'Sinerjistik L-Tipi Ca²⁺ Kanal Blokajı + RYR1/Ca²⁺ Homeostaz Bozulması & Hızlı K⁺ Çıkışı',
            clinicalEffect: 'Şiddetli hiperkalemi, ağır miyokard depresyonu, derin hipotansiyon, AV blok ve dönüşümsüz kardiyak arrest!',
            management: 'KESİNLİKLE BİRLİKTE VERME! MH krizinde taşikardi ve aritmiler için KKB yerine Amiodaron, Lidokain veya kısa etkili β-bloker (Esmolol) kullan. Hasta kronik KKB alıyorken MH gelişirse Dantrolen yine de verilir ama K⁺ ve EKG saniyeler içinde yakından izlenir.',
          },
          {
            severity: 'D',
            agent: 'Non-Depolarizan Nöromüsküler Blokerler (Roküronyum · Veküronyum · Sisatraküryum)',
            mechanism: 'Aditif / Sinerjistik Eksitasyon–Kontraksiyon ve Nöromüsküler Blokaj Potansiyalizasyonu',
            clinicalEffect: 'Uzamış derin kas güçsüzlüğü, gecikmiş derlenme ve postoperatif solunum yetmezliği.',
            management: 'MH krizinde ek NMB ihtiyacını minimize et; derlenme fazında kantitatif TOF ve solunum mekanikleri (NIF, TV) tam düzelmeden ekstübe etme. (Neostigmin/Sugammadeks Dantrolen etkisini çevirmez!)',
          },
          {
            severity: 'D',
            agent: 'Östrojenler & Hepatotoksik İlaçlar (Kronik Oral Dantrolen Kullanımında)',
            mechanism: 'Aditif İdiosinkratik Hepatoselüler Toksisite Riski',
            clinicalEffect: 'Özellikle > 35 yaş östrojen kullanan kadınlarda kronik oral Dantrolen ile ciddi/fatal hepatit riski belirgin artar.',
            management: 'Kronik oral kullanımda hepatotoksik kombinasyonlardan kaçın ve bazal + aylık ALT/AST/bilirubin izle. (Akut IV MH krizinde engel değildir!)',
          },
          {
            severity: 'C',
            agent: 'SSS Depresanları (Opioidler · Benzodiazepinler · Sedatifler)',
            mechanism: 'Aditif Santral Sinir Sistemi ve Solunum Depresyonu',
            clinicalEffect: 'Artmış sedasyon, baş dönmesi, dizartri ve hava yolu reflekslerinde zayıflama.',
            management: 'NMS veya post-MH YBÜ idamesinde Benzodiazepin/Opioid ile birlikte verilirken havayolu ve solunum yakın monitörize edilir.',
          },
          {
            severity: 'C',
            agent: 'Yüksek Protein Bağlanan İlaçlar (Varfarin · Klofibrat · Tolbutamid)',
            mechanism: 'Plazma Albümin Bağlanma Bölgelerinde Yarışma (Dantrolen %80–90 Albümine Bağlı)',
            clinicalEffect: 'Dantrolen veya eşzamanlı ilacın serbest fraksiyonunda geçici artış (INR yükselmesi).',
            management: 'Kronik veya çoklu doz sonrası antikoagülan alan hastalarda INR ve klinik etki izlemi yapılır.',
          },
        ]}
        references={[
          {
            authors: 'Rüffert H, Bastian B, Bendixen D, et al. (European Malignant Hyperthermia Group — EMHG).',
            title: 'Consensus guidelines on perioperative management of malignant hyperthermia suspected or susceptible patients from the European Malignant Hyperthermia Group.',
            journal: 'British Journal of Anaesthesia',
            year: 2021,
            note: 'EMHG 2020/2021: Akut MH’de 2–2,5 mg/kg TBW IV Dantrolen, < 10 dk’da 36 flakon stok zorunluluğu, KKB yasağı ve MHS hastalarda rutin profilaktik Dantrolen’in kaldırılması.',
          },
          {
            authors: 'Malignant Hyperthermia Association of the United States (MHAUS).',
            title: 'Emergency Therapy for Malignant Hyperthermia & Dantrolene Dosing Guidelines.',
            journal: 'MHAUS Clinical Guidelines',
            year: 2024,
            note: '2,5 mg/kg TBW IV hızlı bolus, q5–10 dk 1–2,5 mg/kg tekrar (10 mg/kg eşiği ve ayırıcı tanı), 24–48 sa 1 mg/kg q4–6h veya 0,25 mg/kg/sa idame, Dantrium® vs Ryanodex® stok standartları.',
          },
          {
            authors: 'Larach MG, Gronert GA, Allen GC, Brandom BW, Lehman EB.',
            title: 'Clinical presentation, treatment, and complications of malignant hyperthermia in North America from 1987 to 2006.',
            journal: 'Anesthesia & Analgesia',
            year: 2010,
            note: 'Dantrolen uygulama gecikmesinin her 10 dakikada MH komplikasyonlarını belirgin artırdığını ve ~%20 rekrüdesans riskini gösteren temel kayıt çalışması.',
          },
          {
            authors: 'European Medicines Agency (EMA).',
            title: 'Agilus® 120 mg (dantrolene sodium, hemiheptahydrate) European Public Assessment Report (EPAR) & Summary of Product Characteristics.',
            journal: 'EMA',
            year: 2024,
            note: 'Yeni nesil mannitolsüz HP-β-CD bazlı 120 mg Dantrolen flakonu (+20 mL steril su = 5,3 mg/mL, < 1 dk çözünme) farmakokinetik ve klinik güvenlik verileri.',
          },
          {
            authors: 'FDA Prescribing Information — Par Pharmaceutical / Eagle Pharmaceuticals.',
            title: 'Dantrium® Intravenous (20 mg), Revonto® (20 mg), Ryanodex® (250 mg) & Dantrium® Oral Capsules Labeling.',
            journal: 'U.S. Food and Drug Administration',
            year: 2023,
            note: 'Koruyucusuz steril enjeksiyonluk su zorunluluğu, 6 saat oda sıcaklığı ışık koruma stabilitesi, pH ~9,5 ekstravazasyon uyarısı, Verapamil hiperkalemi etkileşimi ve oral FDA Black Box hepatotoksisite uyarısı.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/dantrolene.html"
        medscapeUrl="https://reference.medscape.com/drug-interactionchecker"
      />
    </div>
  );
};
