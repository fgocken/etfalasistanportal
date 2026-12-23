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
  HeartPulse,
  RotateCcw,
  ShieldAlert,
  Syringe,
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
import { STANDALONE_ORGAN_PART2 } from '../../data/organImpairment/standaloneOrganPart2';
import { ObesityDosingScaler } from './shared/ObesityDosingScaler';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, updateHashRoute } from '../../utils/deepLink';

interface Props {
  isDark: boolean;
}

type LipidTabId = 'last_asra' | 'non_la_tox' | 'tpn_nutrition' | 'post_resus';
type NonLaToxinId = 'bupivacaine_la' | 'ccb_bb' | 'tca' | 'bupropion_lamo' | 'hydrophilic_no';
type PostLastScenarioId = 'cns_only' | 'cvs_tox' | 'arrest_ecmo';

interface TabConfig {
  id: LipidTabId;
  shortLabel: string;
  title: string;
  target: string;
  protocolNote: string;
}

interface NonLaToxinConfig {
  id: NonLaToxinId;
  label: string;
  evidenceGrade: string;
  tone: 'emerald' | 'amber' | 'rose';
  guidance: string;
}

const TAB_CONFIGS: Record<LipidTabId, TabConfig> = {
  last_asra: {
    id: 'last_asra',
    shortLabel: '1. LAST Acil Kurtarma (ASRA 2020)',
    title: 'Lokal Anestezik Sistemik Toksisitesi (LAST) — ASRA 2020 %20 Lipid Kurtarma Protokolü',
    target: '≥70 kg: 100 mL Bolus + 200–250 mL (15–20 dk) · <70 kg: 1,5 mL/kg + 0,25 mL/kg/dk',
    protocolNote:
      'ASRA 2020 LAST Checklist: Kardiyak arrest beklenmeden ilk ciddi nörolojik (nöbet) veya kardiyovasküler instabilite belirtisinde %20 İntralipid derhal başlatılır! ≥70 kg erişkinde hata riskini azaltan sabit doz (100 mL IV 2–3 dk’da → 200–250 mL 15–20 dk’da), <70 kg hastada kilo bazlı şema (1,5 mL/kg 2–3 dk’da → 0,25 mL/kg/dk) uygulanır. İnstabilite sürerse bolus 5–10 dk arayla 1–2 kez tekrarlanır ve infüzyon iki katına çıkarılır. Maksimum kümülatif tavan: ~12 mL/kg IBW (erişkinde ilk 30 dk’da ~1.000 mL aşılmaz!).',
  },
  non_la_tox: {
    id: 'non_la_tox',
    shortLabel: '2. Non-LA Lipofilik Zehirlenme (ACMT)',
    title: 'Lokal Anestezik Dışı Lipofilik İlaç Aşırı Dozu — Refrakter Şok / Arrest Kurtarma',
    target: '1,5 mL/kg (maks 100 mL) 2–3 dk → 0,25 mL/kg/dk (30–60 dk) · Yalnızca Refrakter Kriz!',
    protocolNote:
      'ACMT & Lipid Emulsion Therapy Workgroup (Gosselin et al., Clin Toxicol 2016): Bupivakain/LA dışındaki yüksek lipofilik (LogP > 2) ilaç zehirlenmelerinde %20 lipid 1. basamak DEĞİLDİR! Önce standart resüsitasyon (vazopressör, yüksek doz insülin-öglisemi [HIET], NaHCO₃, kalsiyum, glukagon, atropin) uygulanır; yalnızca standart tedaviye yanıtsız hayatı tehdit edici kardiyak arrest veya dirençli şokta kurtarma olarak verilir. Oral aşırı dozlarda erken lipid uygulaması gastrointestinal emilimi teorik olarak artırabileceğinden hemodinamik çöküş olmadan verilmez!',
  },
  tpn_nutrition: {
    id: 'tpn_nutrition',
    shortLabel: '3. YBÜ TPN Lipid & Propofol Bütçesi',
    title: 'Yoğun Bakım Parenteral Beslenme (TPN) Lipid Dozu & Propofol Kalori Düşümü',
    target: '0,7–1,5 g/kg/gün Toplam Lipid (2 kcal/mL) · Hız ≤0,11 g/kg/sa · TG <400 mg/dL',
    protocolNote:
      'ASPEN / ESPEN 2022–2023: %20 İntralipid her 100 mL’de 20 g lipid ve 200 kcal (2 kcal/mL) sağlar. Eşzamanlı Propofol %1 (0,1 g/mL = 1,1 kcal/mL) veya %2 (0,1 g/mL lipid — aynı %10 taşıyıcı!) infüzyonu alan YBÜ hastasında Propofol’den gelen lipid yükü günlük toplam lipid bütçesinden (≤1,0–1,5 g/kg/gün) mutlaka düşülmelidir! Aksi halde hipertrigliseridemi (>400 mg/dL), akut pankreatit ve kolestaz gelişir.',
  },
  post_resus: {
    id: 'post_resus',
    shortLabel: '4. Post-LAST İzlem & ECMO Kriterleri',
    title: 'LAST Kurtarma Sonrası İzlem Süresi, Lipemi Laboratuvar Yönetimi & VA-ECMO Eskalasyonu',
    target: 'MSS: ≥2 sa · KVS: ≥4–6 sa · Kardiyak Arrest: ≥24 sa YBÜ + Amilaz/Lipaz İzlemi',
    protocolNote:
      'ASRA 2020: Başarılı resüsitasyon sonrası hem lokal anesteziğin doku depolarından geç salınımına bağlı rebound toksisite hem de yüksek doz lipid emülsiyonunun komplikasyonları (pankreatit, lipemi kaynaklı laboratuvar paraziti, ARDS, ECMO/CRRT devre tıkanması) yakından izlenir. Lipid ve modifiye KPR’ye rağmen 15–20 dk’da ROSC sağlanamıyorsa erken VA-ECMO / CPB hayat kurtarıcıdır.',
  },
};

const NON_LA_TOXINS: Record<NonLaToxinId, NonLaToxinConfig> = {
  bupivacaine_la: {
    id: 'bupivacaine_la',
    label: 'Bupivakain / Levobupivakain / Ropivakain (LAST)',
    evidenceGrade: 'Güçlü Öneri (1A · ASRA 2020)',
    tone: 'emerald',
    guidance:
      '1. basamak spesifik antidottur! İlk ciddi MSS veya KVS bulgusunda gecikmeden başlatın; modifiye ACLS (Adrenalin ≤1 mcg/kg, Lidokain/Vazopressin YASAK!) ile birlikte uygulayın.',
  },
  ccb_bb: {
    id: 'ccb_bb',
    label: 'Verapamil · Diltiazem · Propranolol (Lipofilik KKB / β-Bloker)',
    evidenceGrade: 'Refrakter Şok / Arrest Kurtarma (ACMT)',
    tone: 'amber',
    guidance:
      '1. basamak değildir! Önce Kalsiyum + Yüksek Doz İnsülin-Öglisemi (HIET) + Vazopressör + (β-blokerde) Glukagon uygulanır; standart tedaviye yanıtsız refrakter şok/arrestte %20 lipid kurtarma olarak eklenir.',
  },
  tca: {
    id: 'tca',
    label: 'Trisiklik Antidepresanlar (Amitriptilin · Klomipramin · İmipramin)',
    evidenceGrade: 'Refrakter Arrest Kurtarma (ACMT)',
    tone: 'amber',
    guidance:
      '1. basamak tedavi IV %8,4 Sodyum Bikarbonat (hedef pH 7,45–7,55, QRS daralması) + Noradrenalin + Benzodiazepin’dir! Yalnızca bikarbonat ve vazopressöre dirençli kardiyak arrest/şokta %20 lipid düşünülür.',
  },
  bupropion_lamo: {
    id: 'bupropion_lamo',
    label: 'Bupropion · Lamotrijin · Ketiapin · Haloperidol',
    evidenceGrade: 'Seçilmiş Refrakter Arrest (ACMT)',
    tone: 'amber',
    guidance:
      'Yüksek lipofilik ajanlardır (LogP > 2,5); ancak rutin/erken verilmez. Yalnızca maksimal destek, BZD ve NaHCO₃’a (Lamotrijin/Bupropion QRS genişlemesi) yanıtsız hayatı tehdit edici kardiyojenik şok/arrestte kurtarma olarak değerlendirilir.',
  },
  hydrophilic_no: {
    id: 'hydrophilic_no',
    label: 'Hidrofilik Toksinler (Parasetamol · Lityum · Digoksin · Metformin · Atenolol)',
    evidenceGrade: 'ETKİSİZ / ÖNERİLMEZ!',
    tone: 'rose',
    guidance:
      'Düşük lipofilisiteli (LogP < 1) ajanlar lipid fazına geçmez! %20 İntralipid ETKİSİZDİR ve gereksiz lipemi/pankreatit/sıvı yükü oluşturur — her ajanın kendi spesifik antidotunu (NAC, DigiFab®, HD/CRRT vb.) kullanın.',
  },
};

export const IntralipidProtocol: React.FC<Props> = ({ isDark }) => {
  // --- AKORDİYON STATE ---
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  // --- HESAPLAYICI STATE ---
  const [activeTab, setActiveTab] = useState<LipidTabId>('last_asra');
  const [weightKg, setWeightKg] = useState<number>(70);
  const [nonLaToxin, setNonLaToxin] = useState<NonLaToxinId>('ccb_bb');
  const [tpnTargetGKg, setTpnTargetGKg] = useState<number>(1.0);
  const [propofolMlHr, setPropofolMlHr] = useState<number>(15);
  const [tpnHours, setTpnHours] = useState<number>(18);
  const [postScenario, setPostScenario] = useState<PostLastScenarioId>('cvs_tox');

  const weightSliderId = useId();
  const tpnTargetSliderId = useId();
  const propofolSliderId = useId();

  const tabCfg = TAB_CONFIGS[activeTab];
  const toxinCfg = NON_LA_TOXINS[nonLaToxin];

  const calc = useMemo(() => {
    const isAdultFixedTier = weightKg >= 70;
    const isPediatric = weightKg < 40;

    // 1. ASRA 2020 LAST Dosing
    const bolusMl = isAdultFixedTier ? 100 : Number((weightKg * 1.5).toFixed(1));
    const infMlPerMin = isAdultFixedTier ? 12.5 : Number((weightKg * 0.25).toFixed(1)); // 250 mL / 20 dk = 12.5 mL/dk
    const infMlPerHr = isAdultFixedTier ? 750 : Math.round(weightKg * 15);
    const infDoubleMlPerHr = isAdultFixedTier ? 1500 : Math.round(weightKg * 30);
    const maxCumulativeMl = Math.min(1000, Math.round(weightKg * 12)); // ASRA 2020: 12 mL/kg IBW (~1000 mL erişkinde ilk 30 dk)
    const raw12MlKg = Math.round(weightKg * 12);
    const bags500Count = Math.max(1, Math.ceil(maxCumulativeMl / 500));
    const bags250Count = Math.max(1, Math.ceil(maxCumulativeMl / 250));
    const modEpiMaxMcg = Math.round(weightKg * 1); // <= 1 mcg/kg (erişkinde 10-50 mcg, maks <= 1 mcg/kg)

    // 2. Non-LA Lipophilic Overdose
    const nonLaBolusMl = Math.min(100, Number((weightKg * 1.5).toFixed(1)));
    const nonLaInfMlHr = Math.min(1000, Math.round(weightKg * 15));
    const nonLaInf30MinMl = Math.round(nonLaInfMlHr * 0.5);

    // 3. YBÜ TPN Lipid & Propofol Budget
    const totalTargetLipidG = Number((weightKg * tpnTargetGKg).toFixed(1));
    // Propofol %1 ve %2'nin her ikisi de %10 lipid (0,1 g lipid / mL = 1,1 kcal/mL) taşır!
    const propofolDailyMl = propofolMlHr * 24;
    const propofolLipidG = Number((propofolDailyMl * 0.1).toFixed(1));
    const propofolKcal = Math.round(propofolDailyMl * 1.1);
    const remainingLipidG = Math.max(0, Number((totalTargetLipidG - propofolLipidG).toFixed(1)));
    const intralipid20Ml = Math.round(remainingLipidG / 0.2); // %20 = 0,2 g/mL
    const intralipid20Kcal = intralipid20Ml * 2; // 2 kcal/mL
    const intralipidRateMlHr = tpnHours > 0 ? Number((intralipid20Ml / tpnHours).toFixed(1)) : 0;
    const maxSafeTpnRateMlHr = Number(((weightKg * 0.11) / 0.2).toFixed(1)); // <= 0,11 g/kg/sa lipid
    const exceedsPropofolBudget = propofolLipidG >= totalTargetLipidG;

    return {
      isAdultFixedTier,
      isPediatric,
      bolusMl,
      infMlPerMin,
      infMlPerHr,
      infDoubleMlPerHr,
      maxCumulativeMl,
      raw12MlKg,
      bags500Count,
      bags250Count,
      modEpiMaxMcg,
      nonLaBolusMl,
      nonLaInfMlHr,
      nonLaInf30MinMl,
      totalTargetLipidG,
      propofolLipidG,
      propofolKcal,
      remainingLipidG,
      intralipid20Ml,
      intralipid20Kcal,
      intralipidRateMlHr,
      maxSafeTpnRateMlHr,
      exceedsPropofolBudget,
    };
  }, [weightKg, tpnTargetGKg, propofolMlHr, tpnHours]);

  const copySummaryText = useMemo(() => {
    if (activeTab === 'last_asra') {
      const tierText = calc.isAdultFixedTier
        ? `≥70 kg Sabit Şema: Bolus 100 mL IV (2–3 dk) → İnfüzyon 200–250 mL (15–20 dk · ~750–1000 mL/sa)`
        : `<70 kg Kilo Bazlı: Bolus ${calc.bolusMl} mL (1,5 mL/kg · 2–3 dk) → İnfüzyon ${calc.infMlPerHr} mL/sa (0,25 mL/kg/dk)`;
      return `İNTRALİPİD %20 — LAST ACİL KURTARMA (ASRA 2020 · ${weightKg} kg IBW): ${tierText}. Persistan kollapsta bolusu q5–10 dk 1–2× tekrarla + infüzyonu 2× artır. Maksimum kümülatif tavan: 12 mL/kg = ${calc.raw12MlKg} mL (erişkinde ilk 30 dk maks ~1000 mL). [MODİFİYE ACLS: Adrenalin ≤1 mcg/kg (≤${calc.modEpiMaxMcg} mcg) — 1 mg VERME! Lidokain, Vazopressin, KKB, β-bloker & Propofol YASAK!]`;
    }
    if (activeTab === 'non_la_tox') {
      return `İNTRALİPİD %20 — NON-LA LİPOFİLİK ZEHİRLENME KURTARMA (ACMT · ${weightKg} kg | ${toxinCfg.label}): ${
        nonLaToxin === 'hydrophilic_no'
          ? 'ETKİSİZ / ÖNERİLMEZ (Hidrofilik ajan — spesifik antidot kullan!).'
          : `Refrakter şok/arrestte Bolus ${calc.nonLaBolusMl} mL (1,5 mL/kg, 2–3 dk) → İnfüzyon ${calc.nonLaInfMlHr} mL/sa (0,25 mL/kg/dk × 30–60 dk; tavan 12 mL/kg = ${calc.raw12MlKg} mL).`
      }`;
    }
    if (activeTab === 'tpn_nutrition') {
      return `İNTRALİPİD %20 — YBÜ TPN LİPİD BÜTÇESİ (${weightKg} kg | Hedef ${tpnTargetGKg.toFixed(1)} g/kg/gün = ${calc.totalTargetLipidG} g/gün): Propofol (${propofolMlHr} mL/sa) lipid yükü = ${calc.propofolLipidG} g/gün (${calc.propofolKcal} kcal) → Kalan %20 İntralipid: ${calc.intralipid20Ml} mL/gün (${calc.remainingLipidG} g · ${calc.intralipid20Kcal} kcal), ${tpnHours} saatte ${calc.intralipidRateMlHr} mL/sa (maks güvenli hız ≤${calc.maxSafeTpnRateMlHr} mL/sa; TG <400 mg/dL izle!).`;
    }
    return `POST-LAST İZLEM (${weightKg} kg IBW): ${
      postScenario === 'cns_only'
        ? 'Yalnızca MSS belirtisi → ≥2 saat sürekli EKG/SpO₂/nörolojik izlem.'
        : postScenario === 'cvs_tox'
        ? 'Kardiyovasküler toksisite → ≥4–6 saat sürekli EKG/invaziv KB/ritim izlemi + lipaz/amilaz.'
        : 'Kardiyak arrest / refrakter kriz → ≥24 saat 3. Basamak YBÜ + erken VA-ECMO (15–20 dk ROSC yoksa) + amilaz/lipaz/TG + lipemi santrifüj uyarısı.'
    }`;
  }, [activeTab, calc, weightKg, toxinCfg.label, nonLaToxin, tpnTargetGKg, propofolMlHr, tpnHours, postScenario]);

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
          { id: 'sec-etki', label: 'Lipid Mekik' },
          { id: 'sec-pkpd', label: 'PK / Metabolizma' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'ASRA 2020 Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR %20 Preparatlar' },
          { id: 'sec-uyumluluk', label: 'Damar Yolu & Stabilite' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'Özel Durumlar & ECMO' },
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
        tallManName="lipid emulsion %20 (İNTRALİPİD %20)"
        confusionRiskWith="Propofol %1/%2 (ASLA LAST antidotu yerine KULLANMA! — süt beyazı dış görünüş benzerliği!) · %10 vs %20 vs %30 Lipid Emülsiyonları"
        criticalAlerts={[
          'ASLA PROPOFOL’Ü %20 LİPİD ANTİDOTU YERİNE KULLANMA! İkisi de süt beyazı emülsiyondur; ancak Propofol yalnızca %10 soya yağı içerir ve güçlü kardiyak depresan + vazodilatördür — LAST krizinde kardiyak kollapsı ölümcül biçimde derinleştirir!',
          'SADECE %20 LİPİD EMÜLSİYONU KULLAN (%10 DEĞİL, %30 DEĞİL!): Tüm ASRA 2020 / AAGBI kurtarma dozları %20 (200 mg/mL) derişim içindir. Her blok odası ve ameliyathane LAST Acil Kutusu’nda en az 1.000 mL %20 Lipid Emülsiyonu hazır bulunmalıdır!',
          'MODİFİYE ACLS ZORUNLUDUR — STANDART 1 mg ADRENALİN VERME! LAST arrestinde standart 1 mg Adrenalin pulmoner vazokonstriksiyonu, miyokard laktat asidozunu ve aritmileri şiddetlendirip lipid kurtarma etkisini bozar → Adrenalin ≤ 1 mcg/kg (erişkinde 10–50 mcg küçük boluslar) kullan! Lidokain, Vazopressin, KKB ve β-blokerler KESİNLİKLE YASAKTIR!',
          'MAKSİMUM KÜMÜLATİF TAVAN (~12 mL/kg IBW · ERİŞKİNDE ~1.000 mL): Tavan aşılırsa Yağ Yüklenmesi Sendromu, akut pankreatit, ARDS, ağır laboratuvar lipemi paraziti ve VA-ECMO / CRRT devre tıkanması gelişir! 15–20 dk’da ROSC yoksa erken VA-ECMO aktive et!',
          'AÇILMIŞ TORBAYI BEKLETME & DEHP’SİZ SET: Steril yağ emülsiyonu mikrobiyal üreme için zengin ortamdır — açılan torba/şişe LAST acilinde tek seferlik, TPN’de en fazla 12–24 saat içinde tüketilmelidir. %20 lipid infüzyonunda rutin 0,22 µm bakteriyel filtre KULLANILMAZ (emülsiyon geçmez ve tıkanır; TPN’de ≥ 1,2 µm lipid filtresi, acil LAST’ta filtresiz doğrudan hızlı hat!).',
        ]}
        antidoteOrRescue="Lipid aşırı dozu / Yağ Yüklenmesi Sendromu’nda (Fat Overload Syndrome — hipertrigliseridemi, ateş, hepatosplenomegali, koagülopati, pankreatit, ARDS): 1) Lipid infüzyonunu derhal durdur. 2) Destekleyici yoğun bakım (solunum/oksijenasyon, akut pankreatit sıvı yönetimi, koagülopati düzeltmesi). 3) Ağır hipertrigliseridemi (>1.000–2.000 mg/dL) ve pankreatit/organ yetmezliğinde plazmaferez (TPE) veya düşük doz IV insülin (LPL aktivasyonu) düşünülebilir. 4) Ağır lipemik kan örnekleri laboratuvarda yüksek hızlı santrifüj / lipid klirens protokolü ile analiz edilmelidir."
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
                %20 İntravenöz Lipid Emülsiyonu · LAST Spesifik Antidotu
              </span>
              <span aria-hidden="true">·</span>
              <span>Intralipid® %20 · Lipofundin® MCT/LCT %20 · ClinOleic® %20 · SMOFlipid® %20</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ATC: B05BA02</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İntralipid %20 (Lipid Emülsiyonu) Monografisi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong>{' '}
              Saflaştırılmış soya yağı (%20 = 200 mg/mL uzun zincirli trigliserid), yumurta fosfolipidleri ve gliserolden
              oluşan steril, izotonik, süt beyazı su-içinde-yağ emülsiyonu. Rejyonel anestezi veya lokal infiltrasyon
              sırasında gelişen hayatı tehdit edici <strong>Lokal Anestezik Sistemik Toksisitesinin (LAST)</strong>{' '}
              dünyadaki <strong>tek spesifik kurtarma antidotudur</strong> (ASRA 2020 &amp; AAGBI Sınıf 1A) — lipid
              kurtarma tedavisinin rutinleşmesiyle LAST mortalitesi <strong>%10–20’den &lt; %1–3 düzeyine</strong>{' '}
              inmiştir. Modern <strong>“Lipid Mekik” (Lipid Shuttle)</strong> mekanizmasıyla Bupivakain başta olmak üzere
              lipofilik lokal anestezikleri kalp ve beyinden hızla uzaklaştırırken aynı anda miyokardiyal ATP üretimini
              ve kontraktiliteyi destekler.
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
              <Zap className="w-4 h-4 shrink-0" />
              <span>ASRA 2020 Hızlı Şema: ≥70 kg Sabit 100 mL</span>
            </div>
            <p className="text-xs leading-relaxed">
              <strong>≥ 70 kg:</strong> <strong>100 mL</strong> IV bolus (2–3 dk) → <strong>200–250 mL</strong> (15–20
              dk). <strong>&lt; 70 kg:</strong> <strong>1,5 mL/kg</strong> bolus → <strong>0,25 mL/kg/dk</strong>.
              Arrest bekleme — ilk ciddi MSS/KVS bulgusunda başla! Tavan: <strong>~12 mL/kg IBW</strong>.
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>Modifiye ACLS: Adrenalin ≤1 mcg/kg · Propofol YASAK</span>
            </div>
            <p className="text-xs leading-relaxed">
              LAST’ta standart <strong>1 mg Adrenalin</strong> lipid kurtarmayı bozar (≤1 mcg/kg = 10–50 mcg ver!).{' '}
              <strong>Lidokain, Vazopressin, KKB, β-bloker</strong> yasaktır; nöbette <strong>IV Midazolam</strong>{' '}
              (Propofol değil!), ventriküler aritmide <strong>Amiodaron</strong> seçilir.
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
              <Droplets className="w-4 h-4 shrink-0" />
              <span>LAST Kutusu Stoğu &amp; TPN Enerji Değeri</span>
            </div>
            <p className="text-xs leading-relaxed">
              Her blok odasında <strong>≥ 1.000 mL %20 Lipid</strong> hazır olmalıdır (Intralipid®, Lipofundin® veya
              ClinOleic® %20 — acilde eldeki %20 ile beklemeden başla!). TPN’de <strong>2 kcal/mL</strong> (Propofol
              lipidi düşülerek maks 1–1,5 g/kg/gün).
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
            href={buildHashHref('arac', 'emergencies', 'last')}
            onNavigate={() => updateHashRoute('arac', 'emergencies&sub=last')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition-colors"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>LAST Acil Kriz Protokolü</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'lidocaine')}
            onNavigate={() => updateHashRoute('tedavi', 'lidocaine')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Lidokain (LA Toksik Doz)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'epinephrine')}
            onNavigate={() => updateHashRoute('tedavi', 'epinephrine')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Adrenalin (≤1 mcg/kg Modifiye)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'amiodarone')}
            onNavigate={() => updateHashRoute('tedavi', 'amiodarone')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Amiodaron (LAST Aritmi)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'midazolam')}
            onNavigate={() => updateHashRoute('tedavi', 'midazolam')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Midazolam (Nöbet 1. Tercih)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. ETKİ MEKANİZMASI (LİPİD MEKİK / MULTİMODAL)                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="%20 Lipid Emülsiyonu yalnızca pasif bir 'Lipid Çökeltisi' (Lipid Sink) değildir — güncel deneysel ve klinik kanıtlar (Weinberg 2012; ASRA 2020) çok yönlü dinamik 'Lipid Mekik' (Lipid Shuttle) mekanizmasını göstermiştir: İntravasküler lipid damlacıkları yüksek perfüzyonlu ve toksine duyarlı organlardan (kalp ve beyin) lipofilik lokal anesteziği hızla çekip metabolizasyon ve depolanma organlarına (karaciğer ve iskelet kası) taşır; eşzamanlı olarak miyosit mitokondrisinde ATP üretimini ve doğrudan kardiyak kontraktiliteyi (pozitif inotropi) geri kazandırır."
        pillars={[
          {
            title: '1. Dinamik “Lipid Mekik” (Lipid Shuttle / Partitioning)',
            detail:
              'Lipofilik Bupivakain (LogP ~3,4) sulu plazmadan lipid fazına hızla geçer; böylece kalp miyositlerindeki Nav1.5 sodyum kanallarından ve beyin nöronlarından temizlenip karaciğer/kas dokusuna yeniden dağıtılır.',
          },
          {
            title: '2. Direkt Kardiyotonik (Pozitif İnotropik & Vasküler) Etki',
            detail:
              'Serbest yağ asitleri ve hızlı lipid volümü kardiyak kontraktiliteyi, ön yükü ve sistemik vasküler direnci artırarak kalp debisini toparlar — bu sayede kalpten lokal anesteziğin yıkanması (washout) hızlanır.',
          },
          {
            title: '3. Mitokondriyal ATP Restorasyonu & Hücre Koruma',
            detail:
              'Bupivakain karnitin–açilkarnitin translokazı bloke ederek kalbin ana yakıtı olan yağ asidi β-oksidasyonunu durdurur. Yüksek lipid substratı bu bloğu aşarak ATP sentezini canlandırır ve Akt/GSK-3β yoluyla mitokondriyal geçirgenlik poru (mPTP) açılmasını engeller.',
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
                <span>Farmakokinetik &amp; Fizikokimyasal Özellikler</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-rose-500/15 text-rose-700 dark:text-rose-300">
                  200 mg/mL · 2 kcal/mL · LPL Hidrolizi
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Şilomikron benzeri 250–500 nm yağ damlacıkları; endotelyal lipoprotein lipaz (LPL) ile serbest yağ asitlerine yıkım ve hepatik/periferik klirens.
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
                  LAST Etki Başlangıcı
                </span>
                <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                  1 – 5 Dakika
                </span>
                <span className="text-[10px] text-slate-400">İntravasküler faz anında oluşur</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Lipid &amp; Kalori İçeriği
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  0,2 g/mL · 2 kcal/mL
                </span>
                <span className="text-[10px] text-slate-400">100 mL = 20 g yağ / 200 kcal</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Ozmolarite &amp; pH
                </span>
                <span className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 mt-1 block">
                  ~260–350 mOsm/L
                </span>
                <span className="text-[10px] text-slate-400">pH ~6,0–8,9 (Periferik güvenli)</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Klirens &amp; Yarı Ömür
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  LPL · t½ ~30–60 dk
                </span>
                <span className="text-[10px] text-slate-400">Yüksek dozda sıfırıncı derece doygunluk</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>İntravasküler Dağılım &amp; Doygunluk Kinetiği:</strong> %20 İntralipid damlacıkları (~250–500
                nm) tamamen intravasküler kompartmanda kalarak şilomikronları taklit eder; damar endotelindeki{' '}
                <strong>lipoprotein lipaz (LPL)</strong> enzimi tarafından serbest yağ asitlerine ve gliserole hidrolize
                edilir, artıkları ise karaciğer ve retiküloendotelyal sistem (RES) tarafından temizlenir. Fizyolojik TPN
                hızlarında t½ ~30–60 dk iken, LAST kurtarmadaki masif boluslarda LPL ve RES hızla doyar (sıfırıncı
                derece kinetik) ve plazma lipemisi 6–24 saat sürebilir!
              </p>
              <p>
                <strong>Neden Bupivakainde En Etkili?:</strong> Lokal anesteziklerin lipid fazına geçiş katsayısı
                (oktanol:su / LogP) arttıkça lipid mekik etkinliği artar: <strong>Bupivakain (LogP 3,4) &gt; Levobupivakain &gt; Ropivakain (LogP 2,9) &gt; Lidokain (LogP 2,4) &gt; Mepivakain (LogP 1,9)</strong>.
                Yine de Lidokain veya Ropivakain kaynaklı ağır LAST krizlerinde de ASRA 2020 tam protokolü uygulanır (direkt
                kardiyotonik etki sayesinde yine belirgin fayda sağlar!).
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
          'AKUT HAYATI TEHDİT EDEN LAST KRİZİNDE %20 İNTRALİPİD’İN MUTLAK KONTRENDİKASYONU YOKTUR! (Yumurta/soya alerjisi, hipertrigliseridemi, pankreatit, ağır siroz veya gebelik, kardiyak arrest/kollaps gelişen LAST hastasında hayat kurtarıcı lipid uygulamasını ASLA durdurmaz!)',
          'KRONİK / RUTİN TPN KULLANIMINDA: Şiddetli yumurta, soya veya yer fıstığı (çapraz reaktivite) anafilaksisi.',
          'KRONİK / RUTİN TPN KULLANIMINDA: Ağır lipid metabolizması bozukluğu ve ciddi hipertrigliseridemi (serum TG > 400–1.000 mg/dL) ile ilişkili akut nekrotizan pankreatit.',
          'KRONİK / RUTİN TPN KULLANIMINDA: Akut şok, ağır kontrolsüz metabolik asidoz, ağır hipoksi ve hemofagositik sendrom.',
        ]}
        relativeItems={[
          'Hafif-orta yumurta/soya alerjisi öyküsü: TPN’de alternatif lipid veya dikkatli izlem gerekir; ancak acil LAST arrestinde fayda/zarar açıkça lipid lehinedir (gerekirse anafilaksi monitörizasyonu altında uygulanır).',
          'Ağır akciğer hasarı / ARDS ve yenidoğan pulmoner hipertansiyonu: Yüksek hızlı LCT lipid infüzyonu vazokonstriktör eikozanoid (TXA₂) artışıyla V/Q uyumsuzluğunu geçici olarak bozabilir — TPN hızı ≤ 0,11 g/kg/sa ile sınırlandırılır.',
          'Ağır hiperbilirübinemili prematüre yenidoğanlar (TPN): Serbest yağ asitleri bilirübini albüminden ayırarak kernikterus riskini artırabilir — LAST acilinde ise yine hayat kurtarıcıdır.',
          'VA-ECMO veya CRRT devresine bağlı hastalar: Masif lipid uygulaması oksijenatör/hemofiltre membranında yağ birikimine yol açabilir — 12 mL/kg tavanına kesin uyulmalı ve devre basınçları yakından izlenmelidir.',
        ]}
        clinicalNote="Altın Ayrım: TPN prospektüs kontrendikasyonlarını (yumurta alerjisi, hipertrigliseridemi, karaciğer/böbrek yetmezliği) AKUT LAST KRİZİNE taşıma! Kardiyotoksik LAST tedavi edilmezse hızla refrakter arreste gider — ilk nöbet veya hipotansiyon/aritmi anında %20 İntralipid’i derhal başlat!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. KLİNİK ENDİKASYONLAR & DOZ REJİMLERİ                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri"
        icon={<BookOpen className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">LAST: 100 mL / 1,5 mL/kg · Tavan: 12 mL/kg</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-rose-500 shrink-0" />
                LAST Acil Kurtarma — ≥ 70 kg Erişkin (ASRA 2020)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                Sınıf 1A · Sabit Şema
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>1. Bolus:</strong> <strong>100 mL</strong> %20 İntralipid IV <strong>2–3 dakikada</strong>.{' '}
              <strong>İnfüzyon:</strong> Ardından <strong>200–250 mL</strong> IV <strong>15–20 dakikada</strong>{' '}
              (~750–1.000 mL/sa). <strong>Persistan İnstabilite:</strong> Bolusu 5–10 dk arayla 1–2 kez tekrarla ve
              infüzyon hızını iki katına çıkar. Hemodinamik stabilite sonrası en az <strong>10–15 dk</strong> daha
              sürdür. <strong>Tavan:</strong> ~<strong>12 mL/kg IBW</strong> (~1.000 mL ilk 30 dk).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-sky-500 shrink-0" />
                LAST Acil Kurtarma — &lt; 70 kg &amp; Pediatri (ASRA 2020)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                1,5 mL/kg + 0,25 mL/kg/dk
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>1. Bolus:</strong> <strong>1,5 mL/kg</strong> (IBW) IV <strong>2–3 dakikada</strong>.{' '}
              <strong>İnfüzyon:</strong> <strong>0,25 mL/kg/dk</strong> (= 15 mL/kg/sa).{' '}
              <strong>Persistan İnstabilite:</strong> 1,5 mL/kg bolusu 1–2 kez tekrarla ve infüzyonu{' '}
              <strong>0,5 mL/kg/dk</strong>’ya (30 mL/kg/sa) çıkar. <strong>Maksimum Tavan:</strong>{' '}
              <strong>12 mL/kg</strong> (yenidoğan ve küçük çocukta volüm aşımına karşı şırınga pompası kullan!).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Non-LA Lipofilik İlaç Zehirlenmesi (ACMT Kurtarma)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                Sadece Refrakter Kriz!
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Verapamil/Diltiazem, Propranolol, TSA (Amitriptilin), Bupropion, Lamotrijin veya Ketiapin aşırı dozunda
              standart resüsitasyona (HIET, NaHCO₃, vazopressör, kalsiyum) yanıtsız kardiyak arrest/şokta:{' '}
              <strong>1,5 mL/kg</strong> (maks 100 mL) 2–3 dk → <strong>0,25 mL/kg/dk</strong> 30–60 dk (tavan{' '}
              <strong>12 mL/kg</strong>). Hidrofilik zehirlenmelerde ETKİSİZDİR!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-500 shrink-0" />
                YBÜ Parenteral Beslenme (TPN Lipid Kaynağı)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
                ASPEN / ESPEN 2023
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Erişkin TPN:</strong> Toplam <strong>0,7–1,5 g/kg/gün</strong> lipid (2 kcal/mL; maksimum hız{' '}
              <strong>≤ 0,11 g/kg/saat</strong> — genellikle 12–24 saatte yavaş infüzyon). <strong>Propofol</strong>{' '}
              infüzyonunun lipid yükü (0,1 g/mL) bu bütçeden düşülür! <strong>Pediatri TPN:</strong> 0,5–1 g/kg/gün ile
              başlayıp maks 2–3 g/kg/gün; serum TG &lt; 400 mg/dL (pediatride &lt; 200–250 mg/dL) izlenir.
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 8. İNTERAKTİF ASRA 2020 LAST KURTARMA & TPN HESAPLAYICISI           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif ASRA 2020 %20 İntralipid Kurtarma, Modifiye ACLS & TPN Hesaplayıcısı"
        subtitle="<70 kg kilo bazlı vs ≥70 kg sabit ASRA 2020 şeması, 12 mL/kg IBW tavanı, Modifiye Adrenalin (≤1 mcg/kg) ve Propofol lipid bütçesi."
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
            ASRA 2020 kümülatif tavanı (12 mL/kg) İdeal Vücut Ağırlığına (IBW) göre hesaplanır:
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('last_asra');
                setWeightKg(70);
                setNonLaToxin('ccb_bb');
                setTpnTargetGKg(1.0);
                setPropofolMlHr(15);
                setTpnHours(18);
                setPostScenario('cvs_tox');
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

        {/* Obezite IBW Skaler Yardımcısı */}
        <ObesityDosingScaler
          isDark={isDark}
          drugName="İntralipid %20"
          recommendedScalar="IBW"
          rationale="ASRA 2020 LAST kılavuzunda ≥70 kg erişkinlerde doz sabit (100 mL bolus + 200–250 mL infüzyon) olarak basitleştirilmiştir; maksimum kümülatif güvenlik tavanı (12 mL/kg) ise aşırı yağ yüklenmesini önlemek için İdeal Vücut Ağırlığı (IBW) üzerinden hesaplanır."
          currentWeightKg={weightKg}
          onApplyWeight={(w) => setWeightKg(Math.max(3, Math.min(150, w)))}
        />

        {/* Klinik Mod Sekmeleri */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(TAB_CONFIGS) as LipidTabId[]).map((tabId) => {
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

        {/* Ağırlık Kontrolü (Tüm Modlarda Ortak) */}
        <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor={weightSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Hasta Ağırlığı (Obezde IBW — ASRA 2020 Eşiği: 70 kg)
            </label>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                  calc.isAdultFixedTier
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                }`}
              >
                {calc.isAdultFixedTier ? '≥70 kg Sabit ASRA Şema' : '<70 kg Kilo Bazlı Şema'}
              </span>
              <span className="font-mono text-base font-extrabold text-rose-600 dark:text-rose-400">
                {weightKg} kg
              </span>
            </div>
          </div>
          <input
            id={weightSliderId}
            type="range"
            min={3}
            max={150}
            step={1}
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="w-full accent-rose-600 cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5">
            {[10, 20, 40, 60, 70, 85, 100].map((w) => (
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
        </div>

        {/* MOD 1: ASRA 2020 LAST ACİL KURTARMA */}
        {activeTab === 'last_asra' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                  1. İlk IV Bolus (2–3 dk)
                </span>
                <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                  {calc.bolusMl} mL
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  %20 İntralipid ({calc.isAdultFixedTier ? 'Sabit 100 mL' : '1,5 mL/kg'})
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Persistan kollapsta q5–10 dk 1–2× tekrarla!
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                  2. Sürekli İnfüzyon
                </span>
                <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                  {calc.isAdultFixedTier ? '200–250 mL' : `${calc.infMlPerHr} mL/sa`}
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  {calc.isAdultFixedTier
                    ? '15–20 dk’da (~750–1.000 mL/sa)'
                    : `${calc.infMlPerMin} mL/dk (0,25 mL/kg/dk)`}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Persistan kollapsta 2× hız ({calc.isAdultFixedTier ? 'hızı 2 katına çıkar' : `${calc.infDoubleMlPerHr} mL/sa`})
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
                <span className="text-[10px] uppercase font-bold text-sky-700 dark:text-sky-400">
                  3. Maks Kümülatif Tavan (12 mL/kg)
                </span>
                <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                  {calc.maxCumulativeMl} mL
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  {calc.bags500Count} × 500 mL veya {calc.bags250Count} × 250 mL torba
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {calc.raw12MlKg > 1000
                    ? `12 mL/kg = ${calc.raw12MlKg} mL (ilk 30 dk ~1.000 mL sınırı!)`
                    : 'Stabilite sonrası 10–15 dk daha sürdür'}
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-purple-950/30 border-purple-800/60' : 'bg-purple-50 border-purple-200'}`}>
                <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                  4. Modifiye ACLS Adrenalin!
                </span>
                <div className="text-2xl font-extrabold font-mono text-purple-700 dark:text-purple-300 mt-1">
                  ≤ {calc.modEpiMaxMcg} mcg
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  ≤ 1 mcg/kg (Erişkin 10–50 mcg IV)
                </div>
                <div className="text-[11px] text-rose-600 dark:text-rose-400 font-bold mt-0.5">
                  1 mg Adrenalin &amp; Lidokain YASAK!
                </div>
              </div>
            </div>

            <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-amber-950/25 border-amber-800/60 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-950'}`}>
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong>KPR &amp; Eskalasyon Kuralı:</strong> LAST arrestinde lokal anestezikler geri dönüşümlü
                toksinlerdir — başarılı resüsitasyon <strong>60+ dakika</strong> sürebilir. Lipid + modifiye KPR ile{' '}
                <strong>15–20 dk içinde ROSC yoksa</strong> derhal <strong>VA-ECMO / KPB</strong> ekibini aktive edin!
              </div>
            </div>
          </div>
        )}

        {/* MOD 2: NON-LA LİPOFİLİK ZEHİRLENME */}
        {activeTab === 'non_la_tox' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(NON_LA_TOXINS) as NonLaToxinId[]).map((tid) => {
                const t = NON_LA_TOXINS[tid];
                const selected = nonLaToxin === tid;
                return (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => setNonLaToxin(tid)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-rose-600 text-white border-rose-600'
                        : isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed ${
                toxinCfg.tone === 'emerald'
                  ? isDark
                    ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : toxinCfg.tone === 'amber'
                  ? isDark
                    ? 'bg-amber-950/30 border-amber-800/60 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                  : isDark
                  ? 'bg-rose-950/30 border-rose-800/60 text-rose-200'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-bold mb-1">
                <span>{toxinCfg.label}</span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-black/10 dark:bg-white/10">
                  {toxinCfg.evidenceGrade}
                </span>
              </div>
              <p>{toxinCfg.guidance}</p>
            </div>

            {nonLaToxin !== 'hydrophilic_no' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                    Kurtarma Bolusu (1,5 mL/kg · maks 100 mL)
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                    {calc.nonLaBolusMl} mL
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">2–3 dakikada IV puşe</div>
                </div>

                <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                    Kısa Süreli İnfüzyon (0,25 mL/kg/dk)
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                    {calc.nonLaInfMlHr} mL/sa
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    30 dk’da ~{calc.nonLaInf30MinMl} mL (maks 30–60 dk)
                  </div>
                </div>

                <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-sky-700 dark:text-sky-400">
                    Üst Güvenlik Sınırı (12 mL/kg)
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                    {calc.maxCumulativeMl} mL
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Oral alımda hemodinamik kollaps olmadan verme!
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MOD 3: YBÜ TPN LİPİD & PROPOFOL KALORİ BÜTÇESİ */}
        {activeTab === 'tpn_nutrition' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={tpnTargetSliderId} className="font-bold text-slate-700 dark:text-slate-200">
                    Günlük Toplam Lipid Hedefi (0,7–1,5 g/kg/gün):
                  </label>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {tpnTargetGKg.toFixed(1)} g/kg/gün
                  </span>
                </div>
                <input
                  id={tpnTargetSliderId}
                  type="range"
                  min={0.7}
                  max={1.5}
                  step={0.1}
                  value={tpnTargetGKg}
                  onChange={(e) => setTpnTargetGKg(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">TPN İnfüzyon Süresi:</span>
                  <div className="flex gap-1.5">
                    {[12, 18, 24].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setTpnHours(h)}
                        className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                          tpnHours === h
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {h} sa
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={propofolSliderId} className="font-bold text-slate-700 dark:text-slate-200">
                    Eşzamanlı Propofol (%1 / %2) Hızı (0–50 mL/sa):
                  </label>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                    {propofolMlHr} mL/sa
                  </span>
                </div>
                <input
                  id={propofolSliderId}
                  type="range"
                  min={0}
                  max={50}
                  step={1}
                  value={propofolMlHr}
                  onChange={(e) => setPropofolMlHr(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Propofol’den gelen gizli lipid: <strong className="font-mono">{calc.propofolLipidG} g/gün</strong> (
                  <strong className="font-mono">{calc.propofolKcal} kcal/gün</strong> — hem %1 hem %2 Propofol %10
                  lipid taşır!)
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/30 border-emerald-800/60' : 'bg-emerald-50 border-emerald-200'}`}>
                <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400">
                  Kalan %20 İntralipid Hacmi
                </span>
                <div className="text-2xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300 mt-1">
                  {calc.intralipid20Ml} mL/gün
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {calc.remainingLipidG} g lipid · {calc.intralipid20Kcal} kcal
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
                <span className="text-[10px] uppercase font-bold text-sky-700 dark:text-sky-400">
                  Önerilen TPN Pompa Hızı ({tpnHours} sa)
                </span>
                <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                  {calc.intralipidRateMlHr} mL/sa
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Maks güvenli TPN hızı (≤0,11 g/kg/sa): <span className="font-mono font-bold">{calc.maxSafeTpnRateMlHr} mL/sa</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${calc.exceedsPropofolBudget ? (isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200') : isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                  Trigliserid &amp; Propofol Kontrolü
                </span>
                <div className="text-sm font-extrabold text-rose-700 dark:text-rose-300 mt-1">
                  {calc.exceedsPropofolBudget
                    ? 'EK %20 LİPİD VERME — Propofol Bütçeyi Doldurdu!'
                    : 'Serum TG < 400 mg/dL İzle'}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  TG &gt; 400 mg/dL ise %20 lipid infüzyonunu durdur ve Propofol’ü alternatif sedatifle değiştir.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOD 4: POST-LAST İZLEM & ECMO KONTROL LİSTESİ */}
        {activeTab === 'post_resus' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'cns_only', label: '1. Yalnızca MSS Belirtisi (≥2 sa)' },
                  { id: 'cvs_tox', label: '2. Kardiyovasküler Toksisite (≥4–6 sa)' },
                  { id: 'arrest_ecmo', label: '3. Kardiyak Arrest / Refrakter (≥24 sa YBÜ)' },
                ] as { id: PostLastScenarioId; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPostScenario(opt.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    postScenario === opt.id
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

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/50 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
              {postScenario === 'cns_only' && (
                <>
                  <p>
                    <strong>Yalnızca MSS Belirtisi (Tinnitus, Ajitasyon, Nöbet — KVS Normal):</strong> En az{' '}
                    <strong>2 saat</strong> sürekli EKG, SpO₂ ve nörolojik izlem gerekir (ASRA 2020). Lipid bolus
                    verildiyse hasta hemodinamik stabilite sağlandıktan sonra en az 10–15 dk infüzyon tamamlanarak
                    izlenir.
                  </p>
                  <p>
                    <strong>Geç Rebound Uyarısı:</strong> Özellikle Bupivakain/Ropivakain periferik blok (TAP,
                    interkostal, pleksus) sonrası enjeksiyon yerinden geç emilim devam edebileceğinden semptom tekrarı
                    izlenmelidir.
                  </p>
                </>
              )}
              {postScenario === 'cvs_tox' && (
                <>
                  <p>
                    <strong>Kardiyovasküler Toksisite (Hipotansiyon, İleti Bloğu, Aritmi):</strong> En az{' '}
                    <strong>4–6 saat</strong> sürekli EKG, invaziv/yakın arter basıncı ve ritim monitörizasyonu
                    zorunludur (ASRA 2020).
                  </p>
                  <p>
                    <strong>Laboratuvar &amp; Pankreatit İzlemi:</strong> Serum amilaz/lipaz ve trigliserid (akut
                    pankreatit riski!) kontrol edilir. Laboratuvarı <strong>“yüksek doz %20 İntralipid verildi — lipemi paraziti”</strong>{' '}
                    konusunda uyarın (Hb, elektrolit, pıhtılaşma ve kan gazı spektrofotometrik/iyon-selektif sapma
                    gösterebilir; yüksek hızlı santrifüj gerekir!).
                  </p>
                </>
              )}
              {postScenario === 'arrest_ecmo' && (
                <>
                  <p>
                    <strong>Kardiyak Arrest / Refrakter Kriz:</strong> Başarılı ROSC sonrası en az{' '}
                    <strong>24 saat 3. Basamak YBÜ</strong> izlemi şarttır. Lipid + modifiye KPR’ye rağmen{' '}
                    <strong>15–20 dakikada ROSC sağlanamıyorsa erken VA-ECMO / CPB</strong> kanülasyonu başlatılır!
                  </p>
                  <p>
                    <strong>ECMO / CRRT Perfüzyon Uyarısı:</strong> Verilen toplam lipid hacmini (maks 12 mL/kg ={' '}
                    <strong>{calc.maxCumulativeMl} mL</strong>) perfüzyon ekibine bildirin; yoğun lipemi oksijenatör
                    veya hemofiltrede yağ birikimi/pıhtılaşma yapabileceğinden devre basıncı ve antikoagülasyon yakından
                    izlenir.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 9. TÜRKİYE %20 LİPİD PREPARATLARI & LAST KUTUSU REHBERİ             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Intralipid® %20 IV İnfüzyonluk Emülsiyon (250 mL & 500 mL Torba — Fresenius Kabi)',
            presentation: '100 mL’de 20 g saflaştırılmış soya yağı (LCT) + 1,2 g yumurta fosfolipidi + 2,2 g gliserol; süt beyazı izotonik emülsiyon',
            concentration: '%20 (200 mg/mL = 0,2 g/mL · 2 kcal/mL)',
            saltOrBaseNote:
              'ASRA 2020 ve AAGBI kılavuzlarında en kapsamlı kanıta sahip referans LCT lipid emülsiyonudur. Her ameliyathane ve rejyonel blok odasında LAST Acil Kutusu’nda en az 1.000 mL (2 × 500 mL veya 4 × 250 mL) hazır bulundurulmalıdır!',
            alertLevel: 'high',
          },
          {
            name: 'Lipofundin® MCT/LCT %20 (250 mL / 500 mL — B. Braun)',
            presentation: '%10 orta zincirli trigliserid (MCT) + %10 uzun zincirli soya yağı (LCT)',
            concentration: '%20 (200 mg/mL · 2 kcal/mL)',
            saltOrBaseNote:
              'Türkiye hastanelerinde çok yaygın bulunur. Deneysel olarak LCT (Intralipid®) ile Bupivakain bağlama kapasitesi tartışılmışsa da klinik LAST krizinde eldeki %20 Lipofundin® ile kurtarma tedavisine DERHAL başlanır (LCT aramak için saniye kaybedilmez!).',
            alertLevel: 'standard',
          },
          {
            name: 'ClinOleic® %20 (Zeytinyağı/Soya · Baxter) & SMOFlipid® %20 (Soya/MCT/Zeytin/Balık Yağı · Fresenius Kabi)',
            presentation: '250 mL / 500 mL steril %20 IV lipid emülsiyonları',
            concentration: '%20 (200 mg/mL · 2 kcal/mL)',
            saltOrBaseNote:
              'YBÜ kronik TPN’de daha düşük ω-6 proinflamatuar yük ve kolestaz koruması nedeniyle sık tercih edilir; acil LAST anında Intralipid® yoksa bu %20 emülsiyonlar da derhal kurtarma için kullanılabilir.',
            alertLevel: 'standard',
          },
        ]}
        standardDilutions={[
          'LAST Acil Kurtarma: SEYRELTİLMEZ! Doğrudan %20 torba/şişeden 50 mL’lik enjektörlerle (≥70 kg: 2 × 50 mL = 100 mL 2–3 dk’da) hızlı IV bolus ve ardından aynı torbadan 200–250 mL (15–20 dk) infüzyon olarak uygulanır.',
          'Pediatrik LAST (<40 kg): Doğrudan %20 emülsiyondan 1,5 mL/kg enjektöre çekilip 2–3 dk’da IV verilir; idame (0,25 mL/kg/dk = 15 mL/kg/sa) hacim aşımını önlemek için enjektör pompasıyla uygulanır.',
          'YBÜ TPN Lipid İnfüzyonu: Ayrı lümen veya uyumlu 3-yollu TPN hattından 12–24 saatte yavaş infüzyon (≤0,11 g/kg/saat; 1,2 µm lipid filtresi ile).',
        ]}
        concentrationTrapWarning="İKİ BÜYÜK TUZAK: (1) Süt beyazı Propofol %1/%2 flakonları ASLA %20 İntralipid yerine LAST tedavisinde kullanılmaz! (2) %10 lipid torbaları %20’nin YARI derişimindedir; blok odası LAST kutusuna yalnızca %20 emülsiyon (≥1.000 mL) ve büyük 50 mL enjektörler konulmalıdır!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 10. DAMAR YOLU, STABİLİTE & UYGULAMA KURALLARI                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="İzotonik (~260–350 mOsm/L) ve nötr/hafif alkali pH’ta olduğundan PERİFERİK DAMAR YOLUNDAN (≥18–20G) veya santral hattan güvenle uygulanır! Acil LAST krizinde SVK açmak için ASLA zaman kaybetme — mevcut periferik venden veya kemik içi (IO) yoldan derhal başla!"
        phRange="6,0 – 8,9 (İzotonik Süt Beyazı Su-İçinde-Yağ Emülsiyonu)"
        osmolalityNote="~260–350 mOsm/L (kanla izoozmolar); periferik venöz irritasyon ve flebit riski düşüktür. Ancak ekstravazasyonda doku içinde steril yağ infiltrasyonu/inflamasyon gelişebileceğinden büyük akan hat seçilir."
        compatibleDiluents={[
          'SEYRELTİLMEZ — Hazır %20 IV Emülsiyon olarak doğrudan uygulanır (TPN’de uyumlu aminoasit/dekstroz karışımlarıyla ayrı Y-portundan verilebilir).',
        ]}
        stabilityNote="Oda sıcaklığında (<25 °C) saklanır — ASLA DONDURULMAZ (donmuş/çözülmüş veya yağ fazı ayrılmış/sarı tabaka oluşmuş torba kesinlikle atılır!). LAST acilinde açılan torba tek kullanımlıktır; TPN’de tek başına lipid infüzyon süresi mikrobiyal üreme riski nedeniyle 12 saati (3-in-1 TPN torbasında 24 saati) aşmamalıdır. DEHP’siz (PVC-free) set tercih edilir!"
        ySiteCompatible={[
          'Acil LAST krizinde ayrı (dedicated) geniş IV/IO hat idealdir; zorunluysa Y-site’tan %0,9 NaCl ile kısa yıkama sonrası',
          'TPN’de standart aminoasit ve dekstroz çözeltileri (üretici stabilite tablosuna uygun)',
        ]}
        ySiteIncompatible={[
          '0,22 µm bakteriyel inline filtreler (lipid damlacıkları 250–500 nm olduğundan filtreyi ANINDA TIKAR ve emülsiyonu kırar!)',
          'Yüksek konsantrasyonlu kalsiyum, magnezyum, demir, heparin (>1 IU/mL) ve asidik/alkali ilaçların doğrudan lipid torbasına karıştırılması (emülsiyon kırılması / yağ embolisi!)',
          'Fenitoin · Amfoterisin B · Asiklovir · Midazolam · Haloperidol · Vankomisin (yüksek derişim) — aynı hatta karıştırılmaz!',
        ]}
        extravasationProtocol="İzotonik olduğundan klasik vezikan nekroz nadirdir; ancak büyük hacim ekstravazasyonunda (özellikle bebek/yenidoğanda) lokal yağ birikimi, şişlik ve nadiren doku iskemisi görülebilir. İnfüzyonu durdur, yeni geniş damar yolundan LAST kurtarmayı kesintisiz sürdür, etkilenen ekstremiteyi eleve et ve yakından izle."
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="LAST acil krizinde böbrek yetmezliği (eGFR <15, HD, PD, CRRT dahil) doz kısıtlaması OLUŞTURMAZ — tam ASRA 2020 şeması uygulanır! Yalnızca anüride sıvı yükü ve CRRT hemofiltre tıkanması (lipemi) izlenir."
        renalDetails={[
          'Lipid emülsiyonu böbrekten atılmaz; endotelyal lipoprotein lipaz (LPL) ve karaciğer/RES aracılığıyla metabolize edilir.',
          'Hemodiyaliz, periton diyalizi veya CRRT lipid damlacıklarını temizlemez; ancak ağır post-LAST lipemi CRRT filtresinde yağ birikimi ve erken pıhtılaşma oluşturabilir.',
          'Kronik TPN kullanımında ağır KBY/üremi LPL aktivitesini düşürdüğünden serum trigliserid (<400 mg/dL) düzenli izlenir.',
        ]}
        hepaticSummary="LAST acil krizinde ağır sirozda (Child-Pugh C) dahi %20 İntralipid HAYAT KURTARICIDIR ve tam doz verilir! Kronik TPN’de ise ağır kolestaz ve hipertrigliseridemide (>400 mg/dL) sınırlandırılır/kesilir."
        hepaticDetails={[
          'Karaciğer yetmezliğinde lokal anesteziklerin (özellikle Bupivakain ve Lidokainin) hepatik klirensi yavaşladığından LAST riski artar ve post-LAST rebound izlem süresi daha uzun tutulmalıdır.',
          'Ağır sirozda lipid temizliği yavaşlayacağından 12 mL/kg tavanına kesin uyulmalı ve post-kriz amilaz/lipaz/TG izlenmelidir.',
          'Kronik TPN’de saf soya yağı (LCT) ilişkili karaciğer hasarını (IFALD) azaltmak için ≤1 g/kg/gün veya balık/zeytinyağı karışımları (SMOFlipid®/ClinOleic®) tercih edilir.',
        ]}
        {...STANDALONE_ORGAN_PART2['intralipid']}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 12. GERİATRİ & OBEZİTE DOZ YÖNETİMİ                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="LAST: Tam ASRA 2020 · Yaşlılar LAST’a En Duyarlı Gruptur!"
        geriatricPoints={[
          'İleri yaş (>65–70 yaş), düşük iskelet kası kütlesi (düşük LA depolama tamponu), azalmış hepatik klirens ve altta yatan kardiyak ileti hastalığı nedeniyle LAST’ın en yüksek risk grubudur! LAST geliştiğinde %20 İntralipid gecikmeden TAM DOZ verilir.',
          'Yaşlılarda düşük kardiyak rezerv nedeniyle masif volüm yüklenmesine karşı 12 mL/kg IBW tavanı aşılmamalı ve post-ROSC akciğer ödemi yakından izlenmelidir.',
        ]}
        obesityWeightScalarBadge="≥70 kg Sabit 100 mL · Tavan: 12 mL/kg IBW!"
        obesityPoints={[
          'ASRA 2020: ≥70 kg hastalarda ilk bolus sabit 100 mL ve infüzyon 200–250 mL (15–20 dk) olarak basitleştirilmiştir — morbid obezitede gerçek ağırlıkla (ör. 150 kg × 1,5 = 225 mL tek bolus!) aşırı lipid yüklemesi YAPILMAZ!',
          'Maksimum kümülatif güvenlik tavanı (12 mL/kg) İdeal Vücut Ağırlığına (IBW) göre hesaplanır (erişkinde ilk 30 dk’da ~1.000 mL sınırı). TPN lipid bütçesinde de obezitede IBW/AdjBW kullanılır.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebede (ör. epidural/sezaryen bloğu sırasında) LAST geliştiğinde %20 İntralipid DERHAL ve TAM DOZ (ASRA 2020) UYGULANIR! Gebelikte artan kalp debisi, genişlemiş epidural venler ve azalmış α₁-asit glikoprotein (serbest Bupivakain ↑) nedeniyle LAST riski belirgin yüksektir!"
        pregnancyDetails={[
          'Anne resüsitasyonu fetüs için en etkin korumadır — %20 İntralipid’in bilinen bir teratojenitesi yoktur ve gebede LAST tedavisinde 1. basamak hayat kurtarıcıdır.',
          'Gebede LAST kardiyak arresti gelişirse standart sol lateral uterin kaydırma (manuel LUD) uygulanır ve ≥20 haftalık gebelikte 4 dakika içinde ROSC sağlanamıyorsa 5. dakikada perimortem sezaryen (resüsitatif histerotomi) eşzamanlı planlanır (AHA Obstetrik ACLS)!',
          'Maternal lipid infüzyonu sonrası anne ve yenidoğan hipoksemi/asidoz ve rebound toksisite açısından yakından izlenir.',
        ]}
        lactationSummary="Doğal soya yağı ve yumurta fosfolipidi içerdiğinden emzirme döneminde güvenlidir; LAST krizinden sonra anne klinik olarak stabil hale geldiğinde emzirmeye devam edilebilir (verilen lokal anestezik ve ek ilaçların stabilizasyon penceresi gözetilir)."
        lactationDetails={[
          'TPN amaçlı %20 lipid emülsiyonları emziren annelerde güvenle kullanılır ve anne sütünün yağ asidi profilini fizyolojik sınırlar içinde etkiler.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Ağır Lipemi & Laboratuvar Ölçüm Paraziti (Çok Sık!)',
            incidenceOrSeverity: 'LAST Sonrası %80–100 (Geçici · 6–24 sa)',
            tone: 'amber',
            detail:
              'Süt kıvamında lipemik plazma hemoglobin, elektrolitler (psödohiponatremi!), pıhtılaşma, karaciğer enzimleri ve kan gazı ölçümlerini bozar — laboratuvar mutlaka bilgilendirilmeli ve örnekler yüksek hızlı santrifüjden geçirilmelidir.',
          },
          {
            title: 'Akut Pankreatit (Hipertrigliseridemi Sekonder)',
            incidenceOrSeverity: 'Nadir–Orta (Yüksek Kümülatif Dozda)',
            tone: 'rose',
            detail:
              'Masif lipid bolusu sonrası serum amilaz ve lipaz yükselmesi ile akut pankreatit gelişebilir. Post-LAST dönemde karın ağrısı, amilaz/lipaz ve trigliserid takibi şarttır.',
          },
          {
            title: 'Yağ Yüklenmesi Sendromu (Fat Overload Syndrome)',
            incidenceOrSeverity: '>12 mL/kg Tavan Aşımında / Hızlı TPN’de',
            tone: 'rose',
            detail:
              'LPL/RES doygunluğuyla ateş, hepatosplenomegali, sarılık, trombositopeni/koagülopati, hemoliz ve ağır hipoksemi gelişir → infüzyonu derhal kes!',
          },
          {
            title: 'ECMO Oksijenatör / CRRT Hemofiltre Yağ Birikimi & Tıkanması',
            incidenceOrSeverity: 'Kritik Teknik Risk (Refrakter LAST)',
            tone: 'rose',
            detail:
              'Özellikle >500–1.000 mL lipid sonrası ekstrakorporeal devre membranlarında yağ tabakası ve pıhtılaşma görülebilir; perfüzyon ekibi önceden uyarılmalıdır.',
          },
          {
            title: 'ARDS / Geçici Hipoksemi (V/Q Uyumsuzluğu) & Volüm Yükü',
            incidenceOrSeverity: '%2 – %5 (Özellikle KBY / Yaşlı / ARDS)',
            tone: 'indigo',
            detail:
              'Hızlı soya yağı (LCT) yükü pulmoner vazokonstriktör prostanoidleri artırabilir ve 500–1.000 mL hacim kalp/böbrek yetmezliğinde akciğer ödemini tetikleyebilir.',
          },
          {
            title: 'Alerjik / Anafilaktoid Reaksiyon (Yumurta / Soya Fosfolipidi)',
            incidenceOrSeverity: '< %1 (Nadir)',
            tone: 'teal',
            detail:
              'Ürtiker, bronkospazm, ateş veya titreme görülebilir; TPN’de infüzyon durdurulur, acil LAST’ta yaşamı tehdit eden kardiyotoksisiteyle denge gözetilerek yönetilir.',
          },
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 15. ÖZEL KLİNİK DURUMLAR & ECMO                                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'LAST Acil Kutusu (Rescue Kit) Standart İçeriği (ASRA 2020)',
            detail:
              'Büyük sinir blokları veya yüksek doz lokal anestezik kullanılan her ameliyathane/blok odasında hazır bulunmalıdır: (1) En az 1.000 mL %20 Lipid Emülsiyonu (2 × 500 mL veya 4 × 250 mL), (2) Çok sayıda 50 mL enjektör + geniş 18G çekim iğneleri, (3) Makro-drip (filtresiz) IV infüzyon setleri, (4) Lamine edilmiş ASRA 2020 LAST Kontrol Listesi, (5) İlk tercih nöbet ilacı (IV Midazolam) ve düşük doz Adrenalin (10 mcg/mL push-dose hazırlık!).',
          },
          {
            title: 'Neden Standart 1 mg Adrenalin ve Vazopressin LAST’ta Felaket Yaratır?',
            detail:
              'Deneysel ve klinik çalışmalar (Hiller et al., Anesthesiology 2009; Di Gregorio et al.) >10 mcg/kg (erişkinde 1 mg) Adrenalin veya Vazopressin’in pulmoner vasküler direnci sıçratıp akciğer ödemi, şiddetli miyokard laktat asidozu ve refrakter VF oluşturduğunu ve %20 İntralipid’in kurtarma başarısını ciddi düşürdüğünü göstermiştir → Adrenalin daima ≤1 mcg/kg (10–50 mcg) küçük boluslarla titre edilir!',
          },
          {
            title: 'Erken VA-ECMO / Kardiyopulmoner Baypas (CPB) Aktivasyonu',
            detail:
              'Bupivakain kardiyotoksisitesi tamamen geri dönüşümlü bir kanalopatidir! Kaliteli KPR + %20 İntralipid’e rağmen 15–20 dk içinde spontan dolaşım (ROSC) dönmüyorsa KVC / ECMO ekibi gecikmeden çağrılmalıdır; 12–24 saatlik VA-ECMO desteğiyle nörolojik sekelsiz tam sağkalım oranları yüksektir.',
          },
          {
            title: 'Oral Lipofilik Zehirlenmelerde “Erken Lipid Tuzağı” (ACMT 2016)',
            detail:
              'Ağızdan alınmış lipofilik ilaç (Verapamil, Amitriptilin, Bupropion) aşırı dozunda hasta henüz stabilken “profilaktik” %20 lipid verilmesi, mide-bağırsak lümenindeki ilacın dolaşıma pasif difüzyonunu artırarak zehirlenmeyi KÖTÜLEŞTİREBİLİR! Non-LA oral aşırı dozlarda yalnızca standart tedaviye refrakter şok/arrestte uygulanır.',
          },
          {
            title: 'Kardiyak Cerrahi & Diğer İlaçlarla Etkileşim (Propofol / Amiodaron / Kalsiyum)',
            detail:
              'LAST kurtarmada yüksek doz lipid verildiğinde eşzamanlı verilen diğer lipofilik ilaçların (Amiodaron, Midazolam, Fentanil, yüksek lipofilik vazopressörler) serbest plazma düzeyleri de geçici olarak azalabilir — klinik yanıta göre titre edilmelidir.',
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
          title: 'Bupivakain Kardiyotoksisitesinin Moleküler Temeli & “Lipid Mekik” Fiziği',
          summary:
            'Bupivakain kardiyak voltaj kapılı sodyum kanallarına (Nav1.5) “hızlı bağlanıp çok yavaş ayrılır” (fast-in, slow-out kinetiği — Lidokainin aksine diyastolde kanaldan ayrılamaz!). Bu nedenle QRS hızla genişler, iletim yavaşlar ve re-entrant VT/VF ya da elektromekanik ayrışma (PEA/asistoli) gelişir. %20 İntralipid bu toksisiteyi tek bir mekanizmayla değil, 4 eşzamanlı sinerjistik yolla tersine çevirir:',
          points: [
            'Lipid Mekik (Lipid Shuttle — Partitioning + Redistribution): Plazmada oluşturulan %1–2’lik yapay lipid fazı, yüksek LogP’li (3,4) Bupivakain’i sulu plazmadan kendine çekerek kalp ve beyin dokusundan plazmaya doğru dik konsantrasyon gradyenti oluşturur; ardından kan akımıyla karaciğere (metabolizma) ve iskelet kasına (depolama) taşır.',
            'Kardiyak Nav1.5 Kanal Kurtarması: Serbest sulu Bupivakain konsantrasyonu hızla düştüğünde Nav1.5 kanallarındaki blok çözülür, QRS daralır ve sinüs iletimi geri döner.',
            'Miyokardiyal Mitokondriyal Kurtarma (Karnitin Açiltransferaz & ATP): Bupivakain miyosit mitokondrisinde karnitin-açilkarnitin translokazı (CACT) inhibe ederek kalbin %70 enerji kaynağı olan uzun zincirli yağ asidi β-oksidasyonunu felç eder. Yüksek miktarda dışsal yağ asidi sağlanması bu metabolik darboğazı aşarak ATP sentezini hızla restore eder.',
          ],
        }}
        intracellularSignaling={{
          title: 'Kardiyotonik Sinyal Kaskadı (ICa,L · Akt / GSK-3β · mPTP Koruma)',
          summary:
            'İntralipid yalnızca lokal anesteziği bağlamakla kalmaz — lokal anestezik yokluğunda dahi izole kalp modellerinde doğrudan pozitif inotropik ve anti-apoptotik hücre içi yolları aktive eder:',
          points: [
            'L-Tipi Kalsiyum Kanalı (ICa,L) & Direkt Pozitif İnotropi: Uzun zincirli serbest yağ asitleri kardiyomiyositlerde ICa,L girişini ve sarkoplazmik Ca²⁺ duyarlılığını artırarak kontraktiliteyi güçlendirir (bu etki Lidokain gibi orta lipofilik LA toksisitesinde de klinik fayda açıklamasının temelidir).',
            'PI3K / Akt → GSK-3β Fosforilasyonu: İskemi-reperfüzyon ve Bupivakain toksisitesi sırasında mitokondriyal geçirgenlik geçiş porunun (mPTP) açılmasını engelleyerek kardiyomiyosit apoptozunu önler.',
            'Nitrik Oksit (NO) İnhibisyonu & Vasküler Tonus: Lipid emülsiyonu endotel kaynaklı NO aracılı vazodilatasyonu hafifçe baskılayarak sistemik vasküler direnci (SVR) ve koroner perfüzyon basıncını destekler.',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Kardiyovasküler Sistem (Nav1.5 · Mitokondri · Koroner Perfüzyon)',
            tissueTarget: 'Miyokard · His-Purkinje Sistemi · Sistemik Arteriyoller',
            accent: 'rose',
            points: [
              'Hızlı Kalp Debisi Toparlanması: Yeterli KPR ve koroner perfüzyon basıncı sağlanmadıkça lipid kalbe ulaşamaz — bu nedenle kesintisiz kaliteli göğüs basısı lipid kurtarmanın ön koşuludur!',
              'Adrenalin Etkileşim Mekanizması: Yüksek doz (1 mg) Adrenalin α₁-aracılı yoğun vazokonstriksiyon + β₁-aracılı aşırı O₂ tüketimi ve laktik asidoz yaratarak Bupivakain’in iyonize/aktif fraksiyonunu artırır (asidozda Bupivakain Nav1.5’e daha sıkı bağlanır!) ve lipid yararını siler.',
            ],
          },
          {
            systemTitle: 'Santral Sinir Sistemi & Pankreas / Akciğer',
            tissueTarget: 'Kortikal İnhibitör Nöronlar · Ekzokrin Pankreas · Pulmoner Kapillerler',
            accent: 'sky',
            points: [
              'SSS Koruması: LAST’ta önce kortikal inhibitör yollar (GABAerjik) bloke olup eksitasyon ve nöbet gelişir; nöbet hiperkapni ve asidoz yaparak kardiyotoksisiteyi katlar! Bu yüzden erken IV Midazolam + %100 O₂ + erken %20 İntralipid birlikte hayat kurtarır.',
              'LPL Doygunluğu & Pankreatit: >12 mL/kg lipid sonrası plazma trigliseridleri >1.000–2.000 mg/dL’ye fırlayabilir; pankreas lipazının serbest bıraktığı toksik serbest yağ asitleri akut pankreatit ve kapiller sızıntı (ARDS) tetikleyebilir.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'Asidoz & Hipoksi Kısır Döngüsü — Neden Havayolu + Oksijenasyon + Lipid Ayrılmaz Üçlüdür?',
          summary:
            'Hiperkapni, hipoksi ve laktik asidoz (pH < 7,20) lokal anesteziğin serebral kan akımını artırır, plazma protein (α₁-AGP) bağlanmasını azaltarak serbest toksik fraksiyonu yükseltir ve Bupivakain’in Nav1.5 kanalından ayrılmasını daha da yavaşlatır!',
          points: [
            'İlk Adım Daima %100 O₂ & Havayolu: Lipid bolusu çekilirken eşzamanlı %100 O₂ ile hiperventilasyon/normokapni sağlamak ve nöbeti BZD ile kesmek, lipid emülsiyonunun etkinliğini dramatik artırır.',
            'Tavan Kuralı (12 mL/kg): 12 mL/kg üzerinde ek lipid vermek toksin temizliğini anlamlı artırmaz; aksine pankreatit, lipemi, ARDS ve ECMO tıkanması riskini katlar — bu noktada çözüm daha fazla lipid değil VA-ECMO’dur!',
          ],
        }}
        clinicalPearls={[
          'Rejyonel Blok Öncesi “Lipid Nerede?” Kontrolü: Yüksek hacimli pleksus/fasyal plan bloğu (TAP, ESP, aksiller, siyatik) yapmadan önce blok odasındaki 1.000 mL %20 İntralipid’in yerini bil!',
          'Propofol ≠ İntralipid: İkisi de beyazdır ama LAST’ta Propofol öldürür, İntralipid %20 kurtarır!',
          'LAST’ta Asla Erken Pes Etme: Lokal anestezikler geri dönüşümlüdür; kaliteli KPR + %20 İntralipid + gerekirse VA-ECMO ile 60–90 dakikalık resüsitasyon sonrası tam nörolojik iyileşme mümkündür.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="İntralipid %20 (Lipid Emülsiyonu)"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Yüksek Doz Epinefrin (Standart 1 mg Bolus) & Vazopressin (LAST Krizinde!)',
            mechanism: 'Pulmoner Vazokonstriksiyon + Miyokardiyal Laktat Asidozu + Lipid Kurtarma Antagonizması',
            clinicalEffect: 'LAST arrestinde sağkalımı dramatik düşürür, refrakter VF ve pulmoner ödem oluşturur.',
            management: 'LAST krizinde Vazopressin KESİNLİKLE VERME; Epinefrin’i ≤1 mcg/kg (erişkinde 10–50 mcg küçük boluslar) ile sınırla!',
          },
          {
            severity: 'X',
            agent: 'Lidokain · Prokainamid · Kalsiyum Kanal Blokerleri · β-Blokerler · Propofol (LAST Krizinde!)',
            mechanism: 'Aditif Nav1.5 Kanal Blokajı ve Derin Miyokard Depresyonu',
            clinicalEffect: 'Kardiyotoksisiteyi ve kardiyak kollapsı ölümcül düzeyde ağırlaştırır.',
            management: 'LAST’ta kesinlikle kullanma; nöbet için IV Midazolam, ventriküler aritmi için IV Amiodaron seç.',
          },
          {
            severity: 'D',
            agent: 'Propofol %1 / %2 (YBÜ TPN ile Eşzamanlı Uzun Süreli İnfüzyonda)',
            mechanism: 'Aditif %10 Soya Yağı Lipid Yükü (0,1 g/mL = 1,1 kcal/mL) & LPL Doygunluğu',
            clinicalEffect: 'Ağır hipertrigliseridemi (>400–1.000 mg/dL), akut pankreatit ve PRIS riski artar.',
            management: 'Propofol’den gelen lipid ve kaloriyi günlük TPN lipid hedefinden (≤1,0–1,5 g/kg/gün) mutlaka düş; TG >400 mg/dL ise lipidi kes.',
          },
          {
            severity: 'C',
            agent: 'Eşzamanlı Yüksek Lipofilik Kurtarma İlaçları (Amiodaron · Midazolam · Fentanil)',
            mechanism: 'İntravasküler Lipid Fazına Kısmi Sekestrasyon (Lipid Shuttle)',
            clinicalEffect: 'Masif LAST lipid bolusu sırasında diğer lipofilik ilaçların serbest etkin düzeyi hafifçe azalabilir.',
            management: 'Kontrendike değildir; klinik etkiye göre titre edilerek uygulanır.',
          },
          {
            severity: 'C',
            agent: 'Varfarin (Yüksek K Vitamini İçerikli Soya Yağı — Kronik TPN Kullanımında)',
            mechanism: 'Soya Yağı İçindeki Doğal K₁ Vitamini (~30–70 mcg / 100 mL) ile Farmakodinamik Antagonizma',
            clinicalEffect: 'Kronik TPN alan Varfarin hastalarında INR düşüşü (antikoagülan etki azalması).',
            management: 'Kronik TPN’de düzenli INR takibi yapıp Varfarin dozunu ayarlayın (akut LAST krizinde klinik engel oluşturmaz).',
          },
        ]}
        references={[
          {
            authors: 'Neal JM, Barrington MJ, Fettiplace MR, et al. (ASRA).',
            title: 'The Third American Society of Regional Anesthesia and Pain Medicine Practice Advisory on Local Anesthetic Systemic Toxicity: Executive Summary 2017 & ASRA LAST Checklist 2020.',
            journal: 'Regional Anesthesia & Pain Medicine',
            year: 2018,
            note: '≥70 kg sabit 100 mL bolus + 200–250 mL (15–20 dk), <70 kg 1,5 mL/kg + 0,25 mL/kg/dk, ~12 mL/kg IBW tavanı, ≤1 mcg/kg Epinefrin ve erken VA-ECMO standardı.',
          },
          {
            authors: 'Weinberg GL.',
            title: 'Lipid emulsion infusion: resuscitation for local anesthetic and other drug overdose.',
            journal: 'Anesthesiology',
            year: 2012,
            note: 'Lipid kurtarma tedavisinin keşfi, Lipid Mekik (Lipid Shuttle), miyokardiyal ATP restorasyonu ve kardiyotonik etki mekanizmalarının temel derlemesi.',
          },
          {
            authors: 'Gosselin S, Hoegberg LCG, Hoffman RS, et al. (Lipid Emulsion Workgroup / ACMT).',
            title: 'Evidence-based recommendations on the use of intravenous lipid emulsion therapy in poisoning.',
            journal: 'Clinical Toxicology',
            year: 2016,
            note: 'Bupivakain dışı lipofilik zehirlenmelerde (KKB, β-bloker, TSA, Bupropion) yalnızca refrakter krizde kurtarma önerisi ve oral aşırı dozda erken lipid uyarısı.',
          },
          {
            authors: 'Association of Anaesthetists of Great Britain & Ireland (AAGBI).',
            title: 'AAGBI Safety Guideline: Management of Severe Local Anaesthetic Toxicity.',
            journal: 'Anaesthesia',
            year: 2010,
            note: 'Ameliyathane ve blok odalarında %20 İntralipid acil kutusu standardı ve pratik resüsitasyon akış şeması.',
          },
          {
            authors: 'Singer P, Blaser AR, Berger MM, et al. (ESPEN) & TİTCK KÜB — Fresenius Kabi.',
            title: 'ESPEN Practical and Partially Revised Guideline: Clinical Nutrition in the Intensive Care Unit (2023) & Intralipid® %20 Kısa Ürün Bilgisi (KÜB).',
            journal: 'Clinical Nutrition / TİTCK',
            year: 2023,
            note: 'YBÜ TPN lipid hedefleri (≤1,0–1,5 g/kg/gün, ≤0,11 g/kg/sa), Propofol kalori düşümü, TG <400 mg/dL sınırı ve Türkiye %20 preparat saklama/filtre kuralları.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/mtm/fat-emulsion.html"
        medscapeUrl="https://reference.medscape.com/drug-interactionchecker"
      />
    </div>
  );
};
