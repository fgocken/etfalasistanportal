import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  RotateCcw,
  ShieldAlert,
  Snowflake,
  Syringe,
  Timer,
  Wind,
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

type RocuroniumTabId = 'std_intub' | 'rsi' | 'infusion' | 'special';
type InfusionPrepId = 'conc_10' | 'conc_4' | 'conc_2';
type SpecialProfileId = 'peds' | 'myasthenia' | 'geriatric_hepatic';
type TofDecisionId = 'tof_deep' | 'tof_mod' | 'tof_cico' | 'renmb';

interface TabConfig {
  id: RocuroniumTabId;
  shortLabel: string;
  title: string;
  target: string;
  protocolNote: string;
}

interface InfPrepConfig {
  id: InfusionPrepId;
  label: string;
  concMgMl: number;
  recipe: string;
}

const INF_PREPS: Record<InfusionPrepId, InfPrepConfig> = {
  conc_10: {
    id: 'conc_10',
    label: '10 mg/mL (Saf — Sıvı Kısıtlı YBÜ)',
    concMgMl: 10,
    recipe: '500 mg (10 × 50 mg flakon = 50 mL saf) → seyreltmesiz enjektör pompası',
  },
  conc_4: {
    id: 'conc_4',
    label: '4 mg/mL (Standart Pompa)',
    concMgMl: 4,
    recipe: '200 mg (4 × 50 mg flakon = 20 mL) + 30 mL %0,9 SF = 50 mL',
  },
  conc_2: {
    id: 'conc_2',
    label: '2 mg/mL (Pediatri / Hassas Titrasyon)',
    concMgMl: 2,
    recipe: '100 mg (2 × 50 mg flakon = 10 mL) + 40 mL %0,9 SF = 50 mL',
  },
};

const TAB_CONFIGS: Record<RocuroniumTabId, TabConfig> = {
  std_intub: {
    id: 'std_intub',
    shortLabel: '1. Standart Entübasyon (0,6 mg/kg)',
    title: 'Elektif Trakeal Entübasyon (2 × ED95 = 0,6 mg/kg IV — IBW)',
    target: 'Onset: 60–90 sn · Klinik Süre (T25): 30–40 dk · İdame: 0,1–0,15 mg/kg',
    protocolNote:
      'İdeal Vücut Ağırlığı (IBW) üzerinden 0,6 mg/kg IV (10 mg/mL flakondan doğrudan bolus) ~60–90 saniyede iyi–mükemmel entübasyon koşulları ve 30–40 dk cerrahi gevşeme sağlar. İdame dozu 0,1–0,15 mg/kg (TOF ≥ T1–T2 çıktığında); volatil anestezikler altında %30–40 daha uzun sürer. Enjeksiyon ağrısını önlemek için mutlaka yeterli indüksiyon (Propofol) ve/veya ön IV Lidokain sonrası uygula!',
  },
  rsi: {
    id: 'rsi',
    shortLabel: '2. Hızlı Seri Entübasyon / RSI (1,2 mg/kg)',
    title: 'Hızlı Seri İndüksiyon & Entübasyon — RSI (4 × ED95 = 1,2 mg/kg IV)',
    target: 'Onset: 45–60 sn (Süksinilkolin Eşdeğeri!) · Klinik Süre: 60–90 dk',
    protocolNote:
      'ASA Difficult Airway 2022 & Cochrane (Tran et al. 2015): 1,2 mg/kg Roküronyum (IBW/LBW), 45–60 saniyede Süksinilkolin (1–1,5 mg/kg) ile istatistiksel olarak eşdeğer mükemmel entübasyon koşulları sağlar ve hiperkalemi, yanık, denervasyon, MH duyarlılığı veya yüksek KİB/GİB’de 1. tercihtir! Ancak klinik süresi 60–90 dk olduğundan CICO acil kurtarması için odada Sugammadeks (16 mg/kg TBW) hazır bulundurulmalıdır!',
  },
  infusion: {
    id: 'infusion',
    shortLabel: '3. Sürekli İnfüzyon (OR / YBÜ ARDS)',
    title: 'Sürekli IV İnfüzyon — Uzun Cerrahi (TIVA) & Ağır ARDS Ventilatör Senkronizasyonu',
    target: '5–12 mcg/kg/dk (0,3–0,6 mg/kg/sa) · Hedef: TOF 1–2 / 4 (Önce Derin Sedasyon!)',
    protocolNote:
      'Ameliyathanede TIVA ile 5–12 mcg/kg/dk (volatil anestezik varsa %30–40 azaltarak 3–7 mcg/kg/dk!) kullanılır. Ağır ARDS’de (ROSE 2019 / ESICM 2023) rutin erken NMB yerine derin sedasyona rağmen dirençli ventilatör dissenkronisinde kısa süreli (≤ 48 sa) kurtarma olarak TOF 1–2/4 hedefine titre edilir. ASLA yeterli sedasyon/analjezi doğrulanmadan NMB infüzyonu başlatma!',
  },
  special: {
    id: 'special',
    shortLabel: '4. Pediatri · Myastenia · Geriatri/KC',
    title: 'Özel Popülasyon Dozajı — Pediatri · Myastenia Gravis · Geriatri & Siroz',
    target: 'MG’de %50–75 Doz Azaltımı (0,15–0,2 mg/kg!) · Siroz/Yaşlıda Süre 1,5–2×!',
    protocolNote:
      'Pediatride (1 ay–17 yaş) 0,6 mg/kg (RSI 1,0–1,2 mg/kg) standarttır; çocuklarda etki süresi erişkinden kısa (~20–30 dk), yenidoğanda uzundur (~40–60 dk). Myastenia Gravis’te postsinaptik nAChR azaldığından ED95 %50–75 düşer — 0,15–0,2 mg/kg ile başla + kantitatif TOF + Sugammadeks! Geriatri ve Child-Pugh B–C sirozda başlangıç dozu korunur ancak etki süresi 1,5–2× uzar.',
  },
};

export const RocuroniumProtocol: React.FC<Props> = ({ isDark }) => {
  // --- AKORDİYON STATE ---
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  // --- HESAPLAYICI STATE ---
  const [activeTab, setActiveTab] = useState<RocuroniumTabId>('std_intub');
  const [weightKg, setWeightKg] = useState<number>(70); // IBW / LBW önerilir
  const [rsiMgKg, setRsiMgKg] = useState<number>(1.2);
  const [infMcgKgMin, setInfMcgKgMin] = useState<number>(7);
  const [infPrepId, setInfPrepId] = useState<InfusionPrepId>('conc_4');
  const [withVolatile, setWithVolatile] = useState<boolean>(false);
  const [specialProfile, setSpecialProfile] = useState<SpecialProfileId>('myasthenia');
  const [tofDecision, setTofDecision] = useState<TofDecisionId>('tof_deep');

  const weightSliderId = useId();
  const infSliderId = useId();

  const tabCfg = TAB_CONFIGS[activeTab];
  const infPrep = INF_PREPS[infPrepId];

  const handleSelectTab = (tab: RocuroniumTabId) => {
    setActiveTab(tab);
    if (tab === 'special' && specialProfile === 'peds' && weightKg > 35) {
      setWeightKg(18);
    }
  };

  const calc = useMemo(() => {
    // 1. Standart Entübasyon (0,6 mg/kg)
    const stdMg = Number((weightKg * 0.6).toFixed(1));
    const stdMl = Number((stdMg / 10).toFixed(2)); // 10 mg/mL TR flakon
    const stdVials50 = Math.ceil(stdMg / 50);
    const maintLowMg = Number((weightKg * 0.1).toFixed(1));
    const maintHighMg = Number((weightKg * 0.15).toFixed(1));

    // 2. RSI (0,9 - 1,2 mg/kg)
    const rsiMg = Number((weightKg * rsiMgKg).toFixed(1));
    const rsiMl = Number((rsiMg / 10).toFixed(2));
    const rsiVials50 = Math.ceil(rsiMg / 50);
    // Karşılaştırmalı CICO Sugammadeks uyarısı (TBW ile! Burada referans weightKg gösterilir)
    const cicoSugaMg = Math.round(weightKg * 16);

    // 3. Sürekli İnfüzyon
    const effectiveMcgKgMin = withVolatile ? Number((infMcgKgMin * 0.65).toFixed(1)) : infMcgKgMin;
    const infMgPerHr = Number(((effectiveMcgKgMin * weightKg * 60) / 1000).toFixed(1));
    const infMlPerHr = Number((infMgPerHr / infPrep.concMgMl).toFixed(2));
    const infDailyMg = Math.round(infMgPerHr * 24);
    const infDailyVials50 = Math.ceil(infDailyMg / 50);

    // 4. Özel Popülasyon
    const mgLow = Number((weightKg * 0.15).toFixed(1));
    const mgHigh = Number((weightKg * 0.2).toFixed(1));
    const pedsStdMg = Number((weightKg * 0.6).toFixed(1));
    const pedsRsiMg = Number((weightKg * 1.2).toFixed(1));

    return {
      stdMg,
      stdMl,
      stdVials50,
      maintLowMg,
      maintHighMg,
      rsiMg,
      rsiMl,
      rsiVials50,
      cicoSugaMg,
      effectiveMcgKgMin,
      infMgPerHr,
      infMlPerHr,
      infDailyMg,
      infDailyVials50,
      mgLow,
      mgHigh,
      pedsStdMg,
      pedsRsiMg,
    };
  }, [weightKg, rsiMgKg, infMcgKgMin, withVolatile, infPrep.concMgMl]);

  const copySummaryText = useMemo(() => {
    if (activeTab === 'std_intub') {
      return `ROKÜRONYUM BROMÜR — STANDART ENTÜBASYON (${weightKg} kg IBW | 10 mg/mL Esmeron®/Myocron®): 0,6 mg/kg = ${calc.stdMg} mg (${calc.stdMl} mL) IV bolus (${calc.stdVials50} × 50 mg flakon). Onset 60–90 sn · Süre 30–40 dk. İdame: ${calc.maintLowMg}–${calc.maintHighMg} mg (0,1–0,15 mg/kg) TOF kılavuzluğunda. [KIRMIZI NMB ETİKETİ! Ekstübasyon: Kantitatif TOFR ≥ 0,90!]`;
    }
    if (activeTab === 'rsi') {
      return `ROKÜRONYUM BROMÜR — RSI (${weightKg} kg IBW/LBW | ${rsiMgKg.toFixed(1)} mg/kg | 10 mg/mL): ${calc.rsiMg} mg (${calc.rsiMl} mL) hızlı IV bolus (${calc.rsiVials50} × 50 mg flakon). Onset 45–60 sn · Süre 60–90 dk. [Tiyopental verildiyse araya SF FLUSH! Odada CICO kurtarma için Sugammadeks 16 mg/kg TBW hazır bulundur!]`;
    }
    if (activeTab === 'infusion') {
      return `ROKÜRONYUM BROMÜR — SÜREKLİ İNFÜZYON (${weightKg} kg IBW | ${infPrep.label}): ${calc.effectiveMcgKgMin} mcg/kg/dk${withVolatile ? ' (volatil -%35 indirimli)' : ''} = ${calc.infMgPerHr} mg/sa (${calc.infMlPerHr} mL/sa · 24 sa: ${calc.infDailyMg} mg / ${calc.infDailyVials50} flakon). Hazırlık: ${infPrep.recipe}. [Hedef TOF 1–2/4 · Önce derin sedasyon + analjezi doğrula!]`;
    }
    if (specialProfile === 'myasthenia') {
      return `ROKÜRONYUM BROMÜR — MYASTENİA GRAVİS (${weightKg} kg IBW): Aşırı duyarlılık! Standart 0,6 mg/kg VERME → ${calc.mgLow}–${calc.mgHigh} mg (0,15–0,2 mg/kg = ${(calc.mgLow / 10).toFixed(2)}–${(calc.mgHigh / 10).toFixed(2)} mL) IV + zorunlu kantitatif TOF + Sugammadeks reversal!`;
    }
    if (specialProfile === 'peds') {
      return `ROKÜRONYUM BROMÜR — PEDİATRİ (${weightKg} kg | 10 mg/mL): Standart 0,6 mg/kg = ${calc.pedsStdMg} mg (${(calc.pedsStdMg / 10).toFixed(2)} mL) · RSI 1,2 mg/kg = ${calc.pedsRsiMg} mg (${(calc.pedsRsiMg / 10).toFixed(2)} mL) IV. [1–12 yaşta süre 20–30 dk, yenidoğanda 40–60 dk!]`;
    }
    return `ROKÜRONYUM BROMÜR — GERİATRİ / SİROZ (${weightKg} kg IBW): İndüksiyon 0,6 mg/kg = ${calc.stdMg} mg (${calc.stdMl} mL) IV; ancak hepatik klirens ↓ nedeniyle klinik süre 1,5–2× (45–75 dk) uzar → idameyi azalt/uzat, kantitatif TOFR ≥ 0,90 olmadan ekstübe etme!`;
  }, [activeTab, weightKg, rsiMgKg, infPrep, withVolatile, specialProfile, calc]);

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
          { id: 'sec-hesaplayici', label: 'Doz & TOF Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR Flakon & Soğuk Zincir' },
          { id: 'sec-uyumluluk', label: 'Damar Yolu & Y-Site' },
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
        tallManName="rocuronium (ROKÜRONYUM BROMÜR)"
        confusionRiskWith="Esmeron® · Myocron® · Curon® · Tüm renksiz berrak şırıngalar (Midazolam, Fentanil, Atropin, Ondansetron, SF flush — UYANIK HASTADA PARALİZİ & APNE!)"
        criticalAlerts={[
          'ISMP YÜKSEK RİSKLİ İLAÇ (NMB) — KIRMIZI ŞIRINGA ETİKETİ ZORUNLU: Roküronyum hiçbir sedatif veya analjezik etki taşımaz! Yanlış şırıngayla uyanık hastaya verilmesi tam bilinçli paralizi, boğulma hissi ve hipoksik arreste yol açar — ISO 26825 KIRMIZI/BEYAZ NMB etiketi olmadan enjektörde bırakma ve havayolu/ventilasyon ekipmanı hazır olmadan ASLA uygulama!',
          'OBEZİTEDE IBW / LBW İLE DOZLA (SUGAMMADEKS’İN TERSİNE!): Hidrofilik bir molekül olduğundan obez hastada Gerçek Vücut Ağırlığı (TBW) ile dozlama klinik etki süresini 2 katına çıkarıp uzamış rezidüel bloğa yol açar → Roküronyum IBW (veya LBW) ile, antidotu Sugammadeks ise TBW ile dozlanır!',
          'TİYOPENTAL / SODYUM BİKARBONAT İLE ANINDA ÇÖKELTİ (pH 3,8–4,2 ASİDİK ÇÖZELTİ!): RSI sırasında Tiyopental (pH ~10,5) arkasından aynı damar yolundan yıkamasız Roküronyum verilirse kateter içinde beyaz çökelti oluşup damar yolu tıkanır ve hasta paralize olamaz! İki ilaç arasına mutlaka ≥ 10–20 mL hızlı SF flush yap!',
          'NAP6 ANAFİLAKSİ ALARMİ & ÇAPRAZ REAKTİVİTE: Roküronyum perioperatif IgE aracılı anafilaksinin en sık 2–3 tetikleyicisinden biridir (kuaterner amonyum epitopu — folkodin çapraz duyarlılığı!). İndüksiyonda ani dirençli hipotansiyon + bronkospazm gelişirse anafilaksi protokolünü (IV Adrenalin) derhal başlat!',
          'ASA / ESAIC 2023 (1A): KANTİTATİF TOF ≥ 0,90 OLMADAN EKSTÜBE ETME! Klinik testler (5 sn baş kaldırma, el sıkma) ve görsel/dokunsal TOF sayımı rezidüel kürarizasyonu %40+ oranında kaçırır; Adduktor Pollisis (ulnar sinir) kantitatif monitörizasyonu şarttır!',
        ]}
        antidoteOrRescue="1) SPESİFİK ANTİDOT — SUGAMMADEKS SODYUM (TBW üzerinden!): Orta blokta (TOF ≥ T2) 2 mg/kg IV (~2 dk); derin blokta (TOF 0, PTC ≥ 1–2) 4 mg/kg IV (~3 dk); 1,2 mg/kg RSI sonrası 3. dk acil CICO kurtarmada 16 mg/kg IV (~1,5–2,2 dk)! 2) ALTERNATİF — NEOSTİGMİN + ATROPİN: Yalnızca spontan derlenme başladığında (TOF ≥ T4, en az T2–T3; derin blokta ETKİSİZ!): Neostigmin 0,04–0,05 mg/kg (maks 5 mg) + Atropin 0,015–0,02 mg/kg IV. 3) Anafilaksi gelişirse: IV Adrenalin (50–100 mcg bolus → refrakterse 0,05–0,1 mcg/kg/dk infüzyon) + hızlı kristalloid + %100 O₂!"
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
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-400">
              <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/15">
                Non-Depolarizan Aminosteroid NMB · Orta Etkili · En Hızlı Başlangıç
              </span>
              <span aria-hidden="true">·</span>
              <span>Esmeron® · Myocron® · Curon® · Rocuron® (50 mg/5 mL · 10 mg/mL)</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ATC: M03AC09</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Roküronyum Bromür Monografisi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong>{' '}
              Motor son plaktaki nikotinik asetilkolin reseptörlerinin (nAChR) kompetitif antagonisti olan,{' '}
              <strong>mono-kuaterner aminosteroid yapılı</strong> orta etkili non-depolarizan nöromüsküler bloker.
              Düşük potensli (<strong>ED95 = 0,3 mg/kg</strong>) olması sayesinde yüksek molar konsantrasyon gradyenti
              oluşturarak non-depolarizan NMB’ler içinde <strong>en hızlı etki başlangıcını</strong> sağlar: standart{' '}
              <strong>0,6 mg/kg</strong> ile 60–90 sn’de, <strong>1,2 mg/kg RSI</strong> dozuyla ise{' '}
              <strong>45–60 saniyede</strong> Süksinilkolin eşdeğeri entübasyon koşulları sunar. Histamin salmaz,
              kardiyovasküler stabilitesi yüksektir, <strong>Malign Hipertermi tetiklemez</strong> ve{' '}
              <strong>Sugammadeks</strong> ile her derinlikte (CICO dahil) dakikalar içinde geri döndürülebilir!
            </p>
          </div>
        </div>

        {/* Hızlı Klinik Süper Güç Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div
            className={`p-4 rounded-xl border ${
              isDark
                ? 'bg-purple-950/25 border-purple-900/50 text-purple-200'
                : 'bg-purple-50/70 border-purple-200 text-purple-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-purple-600 dark:text-purple-400">
              <Timer className="w-4 h-4 shrink-0" />
              <span>RSI’da Süksinilkolin Alternatifi: 1,2 mg/kg</span>
            </div>
            <p className="text-xs leading-relaxed">
              <strong>4 × ED95 (1,2 mg/kg)</strong> ile <strong>45–60 sn’de</strong> mükemmel entübasyon! Hiperkalemi,
              yanık/crush, denervasyon, MH duyarlılığı ve KİB artışında güvenle kullanılır (acil CICO kurtarma:{' '}
              <strong>Sugammadeks 16 mg/kg TBW</strong>).
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Altın Kontrast: Roküronyum IBW · Sugammadeks TBW</span>
            </div>
            <p className="text-xs leading-relaxed">
              Obez hastada Roküronyum <strong>IBW (veya LBW)</strong> üzerinden dozlanır (TBW ile süre 2× uzar!),
              antidotu Sugammadeks ise <strong>TBW</strong> üzerinden dozlanır. Ekstübasyon için mutlaka{' '}
              <strong>kantitatif TOFR ≥ 0,90</strong> doğrula!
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
              <Snowflake className="w-4 h-4 shrink-0" />
              <span>%70–85 Biliyer Atılım &amp; 2–8 °C Soğuk Zincir</span>
            </div>
            <p className="text-xs leading-relaxed">
              Aktif metabolit biriktirmez ama sirozda (Child-Pugh B–C) süresi <strong>1,5–2× uzar</strong>! TR
              flakonları (<strong>50 mg/5 mL = 10 mg/mL</strong>) 2–8 °C’de saklanır; oda sıcaklığında maks{' '}
              <strong>12 hafta</strong>!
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
            href={buildHashHref('tedavi', 'sugammadex')}
            onNavigate={() => updateHashRoute('tedavi', 'sugammadex')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Sugammadeks (Spesifik Antidot · 2/4/16 mg/kg)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('infografik', 'rsi-vs-elective')}
            onNavigate={() => updateHashRoute('infografik', 'rsi-vs-elective')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>RSI vs Elektif İndüksiyon</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('infografik', 'difficult-airway-das')}
            onNavigate={() => updateHashRoute('infografik', 'difficult-airway-das')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Zor Havayolu (DAS)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'thiopental')}
            onNavigate={() => updateHashRoute('tedavi', 'thiopental')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"
          >
            <span>Tiyopental (Y-Site Çökelti!)</span>
            <ExternalLink className="w-3 h-3" />
          </PortalLink>
          <PortalLink
            href={buildHashHref('tedavi', 'epinephrine')}
            onNavigate={() => updateHashRoute('tedavi', 'epinephrine')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/25 hover:bg-rose-500/20 transition-colors"
          >
            <span>Adrenalin (Anafilaksi Kurtarma)</span>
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
        summary="Roküronyum, nöromüsküler kavşaktaki postsinaptik motor son plakta bulunan nikotinik asetilkolin reseptörlerinin (nAChR — α₂βδε pentameri) iki α-alt birimindeki asetilkolin (ACh) bağlanma ceplerine geri dönüşümlü ve kompetitif olarak bağlanır. Kanalı açmadan (depolarizasyon/fasikülasyon yapmadan!) ACh bağlanmasını bloke eder; motor son plak depolarizasyonu ve kas aksiyon potansiyeli engellenerek gevşek (flask) iskelet kası paralizisi gelişir."
        pillars={[
          {
            title: '“Düşük Potens = Hızlı Başlangıç” Yasası (ED95 = 0,3 mg/kg)',
            detail:
              'Veküronyumdan (~6×) ve Sisatraküryumdan (~6×) daha düşük potensli olduğu için eşdeğer blok oluşturmak adına plazmaya çok daha fazla molekül (yüksek molar doz) verilir; bu dik difüzyon gradyenti reseptörlerin > %75–90’ını saniyeler içinde işgal ederek non-depolarizanlar arasında en hızlı başlangıcı (45–90 sn) sağlar.',
          },
          {
            title: 'Non-Depolarizan Güvenlik (Fasikülasyon & Hiperkalemi Yok)',
            detail:
              'Süksinilkolinden farklı olarak kanalı açıp depolarize etmediği için kas fasikülasyonu, serum K⁺ artışı, KİB/GİB yükselmesi, postoperatif miyalji veya Malign Hipertermi tetiklemesi YAPMAZ.',
          },
          {
            title: 'Çift Yönlü Geri Döndürülebilirlik (Sugammadeks & Neostigmin)',
            detail:
              'Kompetitif blokaj ya (1) Sugammadeks ile plazmadaki serbest Roküronyum 1:1 enkapsüle edilip ters difüzyonla kavşaktan çekilerek (her blok derinliğinde!), ya da (2) yüzeyel blokta Neostigmin ile sinaptik ACh artırılarak geri döndürülür.',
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
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME) Özellikleri</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-purple-500/15 text-purple-700 dark:text-purple-300">
                  ED95: 0,3 mg/kg · %70–85 Biliyer · Aktif Metabolit YOK
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hidrofilik mono-kuaterner aminosteroid; hızlı redistribüsyon, hepatik OATP alımı + biliyer atılım (%70–85) ve renal atılım (%10–30).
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
                  Etki Başlangıcı (Onset)
                </span>
                <span className="text-base font-bold font-mono text-purple-600 dark:text-purple-400 mt-1 block">
                  60–90 sn · RSI 45–60 sn
                </span>
                <span className="text-[10px] text-slate-400">0,6 mg/kg vs 1,2 mg/kg</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Klinik Etki Süresi (T25)
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  30–40 dk · RSI 60–90 dk
                </span>
                <span className="text-[10px] text-slate-400">T25→T75 derlenme indeksi: 12–15 dk</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Dağılım &amp; Terminal t½β
                </span>
                <span className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 mt-1 block">
                  Vd ~0,25 L/kg · 66–84 dk
                </span>
                <span className="text-[10px] text-slate-400">Hidrofilik (ekstraselüler) · %30 protein</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon Yolu
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  %70–85 Safra · %10–30 İdrar
                </span>
                <span className="text-[10px] text-slate-400">Klinik aktif metabolit YOK</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>Dağılım (Neden IBW / LBW?):</strong> Roküronyum kuaterner amonyum grubu taşıyan pozitif yüklü,
                hidrofilik bir moleküldür; yağ dokusuna neredeyse hiç geçmez (Vdss ~0,20–0,27 L/kg — esas olarak
                ekstraselüler sıvı hacmi!). Kan-beyin bariyerini ve plasentayı minimal geçer. Bu nedenle obezitede TBW
                ile dozlama aşırı doz ve uzamış bloğa yol açar!
              </p>
              <p>
                <strong>Metabolizma &amp; Eliminasyon (Veküronyum ile Farkı):</strong> Büyük oranda karaciğer
                sinüzoidlerinden OATP taşıyıcılarıyla alınıp <strong>değişmeden safra yoluyla (%70–85)</strong>, kalanı
                ise <strong>değişmeden idrarla (%10–30)</strong> atılır. Çok az miktarda oluşan{' '}
                <strong>17-desasetilroküronyum</strong> metaboliti ana ilacın &lt; %5’i kadar zayıf aktiviteye
                sahiptir — bu nedenle Veküronyum ve Panküronyumun aksine böbrek yetmezliğinde aktif metabolit birikimine
                bağlı günler süren paralizi yapmaz!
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
          'Roküronyum veya bromür iyonuna / diğer aminosteroid NMB’lere (Veküronyum, Panküronyum) bilinen IgE aracılı anafilaksi veya ağır aşırı duyarlılık öyküsü!',
          'Güvenli pozitif basınçlı ventilasyon, havayolu yönetimi ekipmanı ve deneyimli uygulayıcının bulunmadığı ortamlar (mutlak apne oluşturur!).',
          'Yeterli anestezi/sedasyon derinliği sağlanmadan tek başına uygulanması (uyanık paralizi = intraoperatif farkındalık felaketi!).',
        ]}
        relativeItems={[
          'Beklenen zor havayolu / zor maske ventilasyonu (“Cannot Intubate, Cannot Oxygenate — CICO” riski): İndüksiyon öncesi uyanık fiberoptik entübasyon tercih edilir; NMB verilecekse mutlaka 16 mg/kg Sugammadeks hazır bulundurulmalıdır.',
          'Myastenia Gravis (MG), Lambert-Eaton Miyastenik Sendromu (LEMS) ve nöromüsküler hastalıklar: Aşırı duyarlılık (ED95 %50–75 düşer) → standart 0,6 mg/kg VERME; zorunluysa 0,15–0,2 mg/kg çok düşük doz + kantitatif TOF + Sugammadeks!',
          'Ağır karaciğer yetmezliği (Child-Pugh B–C), kolestaz ve biliyer obstrüksiyon: Biliyer klirens düşüp süre 1,5–2× uzar — uzun vakalarda Sisatraküryum daha öngörülebilirdir.',
          'Ağır böbrek yetmezliği (eGFR < 30 mL/dk) + elektif derin blok planı: Roküronyum süresi hafif uzar VE Sugammadeks kompleksi böbrekten atılamaz — elektif vakada Sisatraküryum avantajlıdır.',
          'Büyük yanıklar (> %20–30 TBSA, > 7–10 gün) ve kronik üst motor nöron/denervasyon lezyonları: Ekstrajunksiyonel nAChR up-regülasyonu nedeniyle Roküronyuma DİRENÇ (daha yüksek doz gereksinimi ve kısa etki süresi!) gelişir.',
        ]}
        clinicalNote="Süksinilkolin ile Kritik Karşılaştırma: Roküronyum Malign Hipertermi (MH), hiperkalemi (K⁺ > 5,5 mEq/L), yanık/crush (> 24–48 sa), spinal kord yaralanması, kas distrofileri ve yüksek KİB/GİB’de GÜVENLE KULLANILIR — bu durumlarda Süksinilkolin ölümcül iken Roküronyum 1. tercihtir!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. KLİNİK ENDİKASYONLAR & DOZ REJİMLERİ                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri"
        icon={<BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">Entübasyon: 0,6 · RSI: 1,2 · İnfüzyon: 5–12 mcg/kg/dk</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-purple-500 shrink-0" />
                Standart Elektif Entübasyon &amp; Cerrahi İdame
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-purple-500/20 text-purple-700 dark:text-purple-300 shrink-0">
                0,6 mg/kg (2×ED95)
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Entübasyon:</strong> <strong>0,6 mg/kg IV (IBW)</strong> → 60–90 sn içinde entübasyon; klinik
              süre (T25) 30–40 dk. <strong>İdame Bolus:</strong> TOF ≥ T1–T2 döndüğünde <strong>0,1–0,15 mg/kg IV</strong>{' '}
              (ek 15–25 dk gevşeme sağlar). <strong>Kısa Prosedür (15–25 dk):</strong> Seçilmiş vakalarda{' '}
              <strong>0,3–0,45 mg/kg</strong> (1–1,5×ED95) ile daha kısa süre (~15–25 dk), ancak daha geç başlangıç
              (~2–3 dk) elde edilir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-rose-500 shrink-0" />
                Hızlı Seri Entübasyon (RSI — Acil / Tok Mide / Sezaryen)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                1,2 mg/kg (4×ED95)
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>1,2 mg/kg IV (IBW/LBW)</strong> (alternatif 0,9–1,2 mg/kg; ancak 1,2 mg/kg 45–60 sn’de en tutarlı
              mükemmel vokal kord açıklığını verir!). Süre <strong>60–90 dk</strong>’ya uzar; CICO gelişirse 3. dk’da{' '}
              <strong>Sugammadeks 16 mg/kg TBW</strong> ile ~2 dk’da geri çevrilir. Sezaryen RSI’da da Süksinilkolin
              alternatifi olarak yaygın kullanılır. <strong>Priming Dozu Artık Önerilmez:</strong> Uyanık hastada ön
              priming dozu (0,06 mg/kg) diplopi, disfaji, sessiz aspirasyon ve hipoksi riski oluşturduğundan güncel
              kılavuzlarda terk edilmiştir; hızlı başlangıç için doğrudan 1,2 mg/kg tek bolus tercih edilir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-sky-500 shrink-0" />
                Sürekli IV İnfüzyon (Ameliyathane &amp; YBÜ ARDS)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                5–12 mcg/kg/dk
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>TIVA Ameliyathane:</strong> <strong>5–12 mcg/kg/dk</strong> (0,3–0,6 mg/kg/sa); volatil anestezik
              (Sevofluran/Desfluran) altında <strong>%30–40 azalt</strong> (3–7 mcg/kg/dk). <strong>YBÜ ARDS / Terapötik Hipotermi:</strong>{' '}
              Önce derin sedasyon + analjezi → <strong>5–10 mcg/kg/dk</strong> (TOF 1–2/4 hedefine titre et, ≤ 48 sa
              sınırla; kortikosteroidle birlikte kritik hastalık miyopatisi riskini izle!).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Pediatri (Yenidoğan / &lt; 1 Yaş &amp; 1–17 Yaş) &amp; Myastenia Gravis
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                Ped: 0,6 · MG: 0,15–0,2
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Pediatri:</strong> Standart <strong>0,6 mg/kg</strong> (RSI <strong>1,0–1,2 mg/kg</strong>; idame{' '}
              <strong>0,1–0,15 mg/kg</strong>). 1–12 yaş çocuklarda klinik süre erişkinden kısa (~20–30 dk) iken,{' '}
              <strong>yenidoğan ve &lt; 1 yaş infantlarda PK farklıdır</strong> (geniş ekstraselüler Vd, immatür
              hepatobiliyer klirens ve nöromüsküler kavşak duyarlılığı): <strong>0,6 mg/kg ~40–60 dk</strong> sürer →
              idame aralıkları uzatılmalı ve kantitatif TOF ile izlenmelidir. <strong>Myastenia Gravis:</strong> ED95
              %50–75 düşer → <strong>0,15–0,2 mg/kg</strong> çok düşük doz + kantitatif TOF + Sugammadeks!
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 8. İNTERAKTİF ROKÜRONYUM DOZ, POMPA & TOF/REVERSAL HESAPLAYICISI     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Roküronyum Doz, RSI, Pompa & TOF / Reversal Karar Hesaplayıcısı"
        subtitle="IBW/LBW obezite skaler desteği, 10 mg/mL TR flakon çekim hacmi (mL), volatil indirimli pompa hızı ve Sugammadeks / Re-NMB karar okuyucu."
        icon={
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-purple-500/15 text-purple-600 dark:text-purple-400">
            <Syringe className="w-5 h-5" />
          </div>
        }
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Obez hastalarda aşağıdaki IBW/LBW skalerini kullanarak ideal/yağsız ağırlığı tek tıkla aktarabilirsiniz:
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('std_intub');
                setWeightKg(70);
                setRsiMgKg(1.2);
                setInfMcgKgMin(7);
                setInfPrepId('conc_4');
                setWithVolatile(false);
                setSpecialProfile('myasthenia');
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

        {/* Obezite IBW / LBW Skaler Yardımcısı (SOBA 2024) */}
        <ObesityDosingScaler
          isDark={isDark}
          drugName="Roküronyum"
          recommendedScalar="IBW"
          secondaryScalar={{ type: 'LBW', context: 'SOBA 2024 alternatifi (özellikle RSI 1,2 mg/kg)' }}
          rationale="Roküronyum hidrofilik bir moleküldür (Vd ~0,25 L/kg) ve yağ dokusuna dağılmaz. Obez hastada TBW ile dozlamak etki süresini 2 katına çıkarıp rezidüel kürarizasyon oluşturur — Roküronyum IBW/LBW ile, antidotu Sugammadeks ise TBW ile dozlanır!"
          currentWeightKg={weightKg}
          onApplyWeight={(w) => setWeightKg(Math.max(3, Math.min(160, w)))}
        />

        {/* Klinik Mod Sekmeleri */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(TAB_CONFIGS) as RocuroniumTabId[]).map((tabId) => {
            const cfg = TAB_CONFIGS[tabId];
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => handleSelectTab(tabId)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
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
            isDark
              ? 'bg-purple-950/25 border-purple-900/50 text-purple-200'
              : 'bg-purple-50/70 border-purple-200 text-purple-950'
          }`}
        >
          <div className="font-bold text-purple-600 dark:text-purple-400 mb-1 flex flex-wrap items-center justify-between gap-2">
            <span>{tabCfg.title}</span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-purple-500/15">{tabCfg.target}</span>
          </div>
          <p>{tabCfg.protocolNote}</p>
        </div>

        {/* Doz Ağırlığı + Mod-Özel Kontroller */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={weightSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Dozlama Ağırlığı (Obezde IBW / LBW!)
              </label>
              <span className="font-mono text-base font-extrabold text-purple-600 dark:text-purple-400">
                {weightKg} kg
              </span>
            </div>
            <input
              id={weightSliderId}
              type="range"
              min={3}
              max={140}
              step={1}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {[10, 20, 50, 65, 70, 80, 95].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeightKg(w)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                    weightKg === w
                      ? 'bg-purple-600 text-white border-purple-600'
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

          {/* Sağ Kontrol Paneli: Moda Göre Değişir */}
          <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            {activeTab === 'std_intub' && (
              <div className="space-y-2 text-xs">
                <div className="font-bold text-slate-800 dark:text-slate-100">
                  Türkiye Standart Flakon Derişimi: <span className="font-mono text-purple-600 dark:text-purple-400">10 mg/mL</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Esmeron® / Myocron® / Curon® 50 mg / 5 mL</strong> flakon seyreltilmeden doğrudan 10 mg/mL
                  olarak enjektöre çekilir (her <strong>1 mL = 10 mg</strong>). Kırmızı NMB şırınga etiketi yapıştır!
                </p>
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  İpucu: Enjeksiyon ağrısını önlemek için Propofol indüksiyonu tamamlandıktan sonra ve/veya ön IV
                  Lidokain (0,5–1 mg/kg) sonrası verin.
                </div>
              </div>
            )}

            {activeTab === 'rsi' && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span>RSI Doz Seçimi (3× vs 4× ED95):</span>
                  <span className="font-mono text-rose-600 dark:text-rose-400">{rsiMgKg.toFixed(1)} mg/kg</span>
                </div>
                <div className="flex gap-2">
                  {[0.9, 1.0, 1.2].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setRsiMgKg(d)}
                      className={`flex-1 py-2 rounded-xl font-mono font-bold border cursor-pointer transition-colors ${
                        rsiMgKg === d
                          ? 'bg-rose-600 text-white border-rose-600'
                          : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {d.toFixed(1)} mg/kg {d === 1.2 ? '★' : ''}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  ★ <strong>1,2 mg/kg</strong>: 45–60 sn’de Süksinilkolin ile eşdeğer en tutarlı RSI entübasyon
                  koşullarını sağlar (Cochrane 2015 / ASA 2022).
                </p>
              </div>
            )}

            {activeTab === 'infusion' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <label htmlFor={infSliderId} className="font-bold text-slate-700 dark:text-slate-200">
                    Bazal İnfüzyon Hızı (5–12 mcg/kg/dk):
                  </label>
                  <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
                    {infMcgKgMin} mcg/kg/dk
                  </span>
                </div>
                <input
                  id={infSliderId}
                  type="range"
                  min={3}
                  max={12}
                  step={1}
                  value={infMcgKgMin}
                  onChange={(e) => setInfMcgKgMin(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-amber-700 dark:text-amber-300">
                    <input
                      type="checkbox"
                      checked={withVolatile}
                      onChange={(e) => setWithVolatile(e.target.checked)}
                      className="accent-amber-600 w-4 h-4 cursor-pointer"
                    />
                    <span>Volatil Anestezik Eşlik Ediyor (−%35 hız!)</span>
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(INF_PREPS) as InfusionPrepId[]).map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setInfPrepId(pid)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        infPrepId === pid
                          ? 'bg-sky-600 text-white border-sky-600'
                          : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {INF_PREPS[pid].concMgMl} mg/mL
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'special' && (
              <div className="space-y-2 text-xs">
                <div className="font-bold text-slate-700 dark:text-slate-200">Özel Klinik Profil Seçin:</div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'myasthenia', label: 'Myastenia Gravis (−%70)' },
                      { id: 'peds', label: 'Pediatri (1 ay–17 yaş)' },
                      { id: 'geriatric_hepatic', label: 'Geriatri / Child-Pugh B–C' },
                    ] as { id: SpecialProfileId; label: string }[]
                  ).map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => {
                        setSpecialProfile(sp.id);
                        if (sp.id === 'peds' && weightKg > 35) setWeightKg(18);
                        if (sp.id !== 'peds' && weightKg < 35) setWeightKg(70);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        specialProfile === sp.id
                          ? 'bg-amber-600 text-white border-amber-600'
                          : isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-300'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* HESAPLAMA SONUÇ KARTLARI */}
        {activeTab === 'std_intub' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-purple-950/30 border-purple-800/60' : 'bg-purple-50 border-purple-200'}`}>
              <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                1. Entübasyon Bolusu (0,6 mg/kg)
              </span>
              <div className="text-2xl font-extrabold font-mono text-purple-700 dark:text-purple-300 mt-1">
                {calc.stdMg} mg
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                Çekilecek: <span className="font-mono">{calc.stdMl} mL</span> (10 mg/mL)
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {calc.stdVials50} × 50 mg/5 mL flakon
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
              <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
                2. İdame Bolus (0,1–0,15 mg/kg)
              </span>
              <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                {calc.maintLowMg}–{calc.maintHighMg} mg
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                <span className="font-mono">
                  {(calc.maintLowMg / 10).toFixed(2)}–{(calc.maintHighMg / 10).toFixed(2)} mL
                </span>{' '}
                (TOF ≥ T1–T2)
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Her bolus +15–25 dk cerrahi gevşeme
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/30 border-emerald-800/60' : 'bg-emerald-50 border-emerald-200'}`}>
              <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
                3. Beklenen Zaman Profili
              </span>
              <div className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300 mt-1">
                60–90 sn → 30–40 dk
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Volatil (Sevofluran/Desfluran) altında süre %30–40 uzar!
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
              <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                4. Ekstübasyon Güvenlik Eşiği
              </span>
              <div className="text-xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                TOFR ≥ 0,90
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Adduktor Pollisis kantitatif TOF (ASA / ESAIC 2023 1A!)
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rsi' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
              <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                1. RSI Hızlı Bolus ({rsiMgKg.toFixed(1)} mg/kg)
              </span>
              <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                {calc.rsiMg} mg ({calc.rsiMl} mL)
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {calc.rsiVials50} × 50 mg/5 mL flakon · Onset <strong>45–60 sn</strong>
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
              <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                2. Klinik Süre &amp; Tiyopental Uyarısı
              </span>
              <div className="text-xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                60–90 Dakika!
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Tiyopental kullanıldıysa araya <strong>10–20 mL SF flush</strong> şart (çökelti riski!).
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-purple-950/30 border-purple-800/60' : 'bg-purple-50 border-purple-200'}`}>
              <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                3. Acil CICO Kurtarma (Sugammadeks)
              </span>
              <div className="text-xl font-extrabold font-mono text-purple-700 dark:text-purple-300 mt-1">
                16 mg/kg TBW!
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                ({weightKg} kg <em>TBW ise</em> ~{calc.cicoSugaMg} mg →{' '}
                <PortalLink
                  href={buildHashHref('tedavi', 'sugammadex')}
                  onNavigate={() => updateHashRoute('tedavi', 'sugammadex')}
                  className="underline font-bold text-purple-600 dark:text-purple-300"
                >
                  Sugammadeks Hesaplayıcı
                </PortalLink>
                )
              </div>
              <div className={`mt-2 p-2 rounded-lg border text-[11px] font-semibold leading-snug ${isDark ? 'bg-amber-950/40 border-amber-700/60 text-amber-200' : 'bg-amber-50 border-amber-300 text-amber-900'}`}>
                TBW Uyarısı: Yukarıdaki ağırlık Roküronyum için IBW/LBW girildiyse bu değer eksik kalır! Obez hastada Sugammadeks 16 mg/kg KESİNLİKLE <strong>Gerçek Vücut Ağırlığı (TBW)</strong> ile hesaplanır.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'infusion' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
              <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
                Pompa Hızı ({infPrep.concMgMl} mg/mL)
              </span>
              <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                {calc.infMlPerHr} mL/saat
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                {calc.infMgPerHr} mg/sa ({calc.effectiveMcgKgMin} mcg/kg/dk)
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-purple-950/30 border-purple-800/60' : 'bg-purple-50 border-purple-200'}`}>
              <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                Hazırlama Reçetesi (50 mL Enjektör)
              </span>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-1 leading-relaxed">
                {infPrep.recipe}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                24 saat tahmini: {calc.infDailyMg} mg (~{calc.infDailyVials50} × 50 mg flakon)
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
              <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                YBÜ Güvenlik &amp; TOF Hedefi
              </span>
              <div className="text-base font-extrabold text-rose-700 dark:text-rose-300 mt-1">
                TOF 1–2 / 4 · RASS −5!
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Önce derin sedasyon + göz koruma (lubrikan/bant) + günlük ara verme/değerlendirme; ≤ 48 sa!
              </div>
            </div>
          </div>
        )}

        {activeTab === 'special' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {specialProfile === 'myasthenia' && (
              <>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                    Myastenia Gravis Azaltılmış Doz (0,15–0,2 mg/kg)
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                    {calc.mgLow}–{calc.mgHigh} mg ({(calc.mgLow / 10).toFixed(2)}–{(calc.mgHigh / 10).toFixed(2)} mL)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Standart 0,6 mg/kg ({calc.stdMg} mg) VERME! Postsinaptik nAChR azaldığı için aşırı duyarlılık vardır.
                  </div>
                </div>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-purple-950/30 border-purple-800/60' : 'bg-purple-50 border-purple-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                    MG Reversal Stratejisi (Altın Standart)
                  </span>
                  <div className="text-sm font-bold text-purple-700 dark:text-purple-300 mt-1">
                    Sugammadeks (Kolinerjik Kriz Riski Yok!)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Piridostigmin alan MG hastasında Neostigmin kolinerjik krizi tetikleyebilir — Sugammadeks + bazal
                    kalibre edilmiş kantitatif TOF (≥ 0,90) en güvenli yoldur!
                  </div>
                </div>
              </>
            )}

            {specialProfile === 'peds' && (
              <>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
                    Pediatrik Standart (0,6 mg/kg) · {weightKg} kg
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-300 mt-1">
                    {calc.pedsStdMg} mg ({(calc.pedsStdMg / 10).toFixed(2)} mL)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    1–12 yaş: onset ~30–60 sn, süre ~20–30 dk (kısa!) · Yenidoğan/infant: süre ~40–60 dk (uzun!).
                  </div>
                </div>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                    Pediatrik RSI (1,2 mg/kg) · Küçük Hacim Uyarısı
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                    {calc.pedsRsiMg} mg ({(calc.pedsRsiMg / 10).toFixed(2)} mL)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    &lt; 10 kg infantlarda 1 mL (10 mg) + 9 mL SF = <strong>1 mg/mL</strong> seyreltme ile tüberkülin
                    enjektöründen kesin çekim önerilir!
                  </div>
                </div>
              </>
            )}

            {specialProfile === 'geriatric_hepatic' && (
              <>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                    İndüksiyon Dozu (0,6 mg/kg IBW — Azaltılmaz!)
                  </span>
                  <div className="text-2xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
                    {calc.stdMg} mg ({calc.stdMl} mL)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Sirozda Vd genişlediği için başlangıç dozu düşürülmez (düşürülürse entübasyon koşulu bozulur!),
                    ancak başlangıç süresi hafif gecikebilir (90–120 sn).
                  </div>
                </div>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
                  <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
                    Klirens ↓ → Etki Süresi 1,5–2× Uzar!
                  </span>
                  <div className="text-xl font-extrabold font-mono text-rose-700 dark:text-rose-300 mt-1">
                    45 – 75+ Dakika
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    İdame boluslarını seyrelt ve küçült (0,075–0,1 mg/kg); uzun Child-Pugh C cerrahisinde Sisatraküryum
                    düşün!
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* İNTERAKTİF TOF DERİNLİĞİ → REVERSAL & RE-NMB KARAR OKUYUCUSU */}
        <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-500" />
              <span>TOF Derinliğine Göre Reversal (Sugammadeks / Neostigmin) &amp; Re-NMB Karar Rehberi</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'tof_deep', label: 'Derin Blok (TOF 0 · PTC ≥ 1)' },
                  { id: 'tof_mod', label: 'Orta Blok (TOF ≥ T2)' },
                  { id: 'tof_cico', label: 'Acil CICO (3. dk)' },
                  { id: 'renmb', label: 'Sugammadeks Sonrası Re-NMB' },
                ] as { id: TofDecisionId; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTofDecision(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                    tofDecision === opt.id
                      ? 'bg-purple-600 text-white border-purple-600'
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
              tofDecision === 'tof_cico'
                ? isDark
                  ? 'bg-rose-950/30 border-rose-800/60 text-rose-200'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
                : isDark
                ? 'bg-purple-950/25 border-purple-800/50 text-purple-100'
                : 'bg-purple-50/70 border-purple-200 text-purple-950'
            }`}
          >
            {tofDecision === 'tof_deep' && (
              <p>
                <strong>Derin Blok (TOF = 0 · PTC ≥ 1–2):</strong> Neostigmin bu derinlikte <strong>ETKİSİZDİR</strong>{' '}
                (asetilkolinesteraz tavan etkisi — ASA/ESAIC 2023)! <strong>Sugammadeks 4 mg/kg TBW</strong> hızlı IV
                bolus ile ~2,9 dakikada TOFR ≥ 0,90 sağlanır. (Sugammadeks yoksa hasta uyutulup ventile edilerek
                spontan TOF ≥ T4 beklenir!)
              </p>
            )}
            {tofDecision === 'tof_mod' && (
              <p>
                <strong>Orta / Yüzeyel Blok (TOF ≥ T2):</strong> <strong>1. Seçenek:</strong> Sugammadeks{' '}
                <strong>2 mg/kg TBW</strong> (~2,0 dk’da TOFR ≥ 0,90). <strong>2. Seçenek (ASA 2023: TOF = T4 ve TOFR &gt; 0,4 ise!):</strong>{' '}
                Neostigmin <strong>0,04–0,05 mg/kg</strong> (yüzeyel TOFR 0,4–0,9’da <strong>0,015–0,03 mg/kg</strong>;
                maks 5 mg) + Atropin 0,015–0,02 mg/kg IV (TOFR ≥ 0,90 için 10–15+ dk bekle ve doğrula!).
              </p>
            )}
            {tofDecision === 'tof_cico' && (
              <p>
                <strong>Acil CICO Kurtarma (1,2 mg/kg Roküronyum sonrası ~3. dk):</strong>{' '}
                <strong>Sugammadeks 16 mg/kg TBW</strong> tek hızlı IV bolus (~1,5–2,2 dk’da derlenme!). KRİTİK UYARI:
                Sugammadeks yalnızca kas gevşemeyi kaldırır — indüksiyon ajanının (Propofol/Opioid) santral apnesini ve
                havayolu ödemini/obstrüksiyonunu kaldırmaz; DAS CICO (FONA / krikotirotomi) algoritması eşzamanlı
                hazırlanır!
              </p>
            )}
            {tofDecision === 'renmb' && (
              <p>
                <strong>Sugammadeks Sonrası Yeniden Roküronyum Gereksinimi (Re-NMB Bekleme Süreleri):</strong>{' '}
                (1) <strong>2–4 mg/kg Sugammadeks sonrası:</strong> 0,6 mg/kg Roküronyum için <strong>≥ 4 saat</strong>{' '}
                bekle; acil gerekirse <strong>5 dk sonra 1,2 mg/kg Roküronyum</strong> verilebilir ancak başlangıç ~4
                dk’ya uzar ve süre kısalır! (2) <strong>16 mg/kg Sugammadeks sonrası:</strong> Roküronyum için{' '}
                <strong>24 saat</strong> bekle! Beklemeden acil NMB gerekiyorsa doğrudan benzilizokinolin (
                <strong>Sisatraküryum / Atraküryum</strong>) veya <strong>Süksinilkolin</strong> kullan!
              </p>
            )}
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 9. TÜRKİYE PREPARAT & SOĞUK ZİNCİR REHBERİ                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Esmeron® 50 mg / 5 mL & 100 mg / 10 mL IV Flakon (10 mg/mL — Orijinal)',
            presentation: 'Berrak, renksiz–soluk sarı steril izotonik asidik IV çözelti içeren kauçuk tıpalı cam flakon (pH 3,8–4,2)',
            concentration: '10 mg/mL (50 mg/5 mL veya 100 mg/10 mL)',
            saltOrBaseNote:
              'Seyreltilmeden doğrudan bolus çekilir (1 mL = 10 mg; 5 mL = 50 mg). 70 kg erişkinde 0,6 mg/kg = 4,2 mL; RSI 1,2 mg/kg = 8,4 mL (2 adet 50 mg veya 1 adet 100 mg flakon!).',
            alertLevel: 'standard',
          },
          {
            name: 'Myocron® · Curon® · Rocuron® · Romero® 50 mg / 5 mL IV Flakon (TR Jenerikler)',
            presentation: '5 mL flakon içinde 50 mg Roküronyum bromür (10 mg/mL)',
            concentration: '10 mg/mL',
            saltOrBaseNote:
              'Tüm Türkiye ticari formları 10 mg/mL standart derişimdedir; ancak çekildikten sonra renksiz olduğu için MUTLAKA kırmızı ISO 26825 NMB şırınga etiketi yapıştırılmalıdır!',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'Erişkin Bolus (0,6 veya 1,2 mg/kg): SEYRELTİLMEZ! Doğrudan 10 mg/mL flakondan çekilir (0,6 mg/kg = 0,06 mL/kg; 1,2 mg/kg = 0,12 mL/kg).',
          'Yenidoğan / İnfant (< 10 kg): 1 mL (10 mg) + 9 mL %0,9 SF = 1 mg/mL seyreltme ile kesin hacim ölçümü önerilir.',
          'Sürekli İnfüzyon (50 mL Enjektör): Standart 200 mg (20 mL) + 30 mL SF = 4 mg/mL VEYA sıvı kısıtlı YBÜ’de saf 500 mg (50 mL) = 10 mg/mL.',
        ]}
        concentrationTrapWarning="SOĞUK ZİNCİR & 12 HAFTA KURALI (TİTCK KÜB): Roküronyum flakonları 2–8 °C buzdolabında saklanır. Ameliyathane ilaç arabasına (≤ 30 °C oda sıcaklığı) çıkarıldığında ÜZERİNE ÇIKIŞ TARİHİ YAZILIR ve en fazla 12 HAFTA (3 ay) kullanılabilir — oda sıcaklığına çıkarılan flakon TEKRAR BUZDOLABINA KONULMAZ (potens kaybı ve uzamış/yetersiz blok riski!)."
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 10. DAMAR YOLU, STABİLİTE & UYGULAMA KURALLARI                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="Akan bir periferik IV (≥ 20G) veya santral hattan hızlı bolus ya da sürekli infüzyon olarak uygulanır. pH 3,8–4,2 asidik olduğu için uyanık hastada şiddetli yanma/kol çekme yapar — mutlaka indüksiyon (Propofol) sonrası ve/veya ön IV Lidokain ile verilir!"
        phRange="3,8 – 4,2 (Asidik Çözelti — Alkali İlaçlarla Çökelir!)"
        osmolalityNote="İzotoniktir (~290–310 mOsm/kg); ekstravazasyonda klasik doku nekrozu beklenmez ancak asidik pH nedeniyle lokal yanma ve yetersiz/gecikmiş nöromüsküler blok oluşur."
        compatibleDiluents={[
          '%0,9 Sodyum Klorür (SF) — Standart seyreltici & flush',
          '%5 Dekstroz (D5W) — Uyumlu',
          '%5 Dekstroz + %0,9 NaCl — Uyumlu',
          'Ringer Laktat (LR) — Uyumlu',
        ]}
        stabilityNote="Açılmamış flakon 2–8 °C’de raf ömrü sonuna dek, ≤ 30 °C oda sıcaklığında en fazla 12 hafta stabildir (tekrar buzdolabına koyma!). SF veya D5W ile 0,5–4 mg/mL seyreltildiğinde oda sıcaklığında 24 saat kimyasal olarak stabildir (mikrobiyolojik açıdan hemen kullanılmalı veya ≤ 24 sa içinde tüketilmelidir)."
        ySiteCompatible={[
          'Propofol · Fentanil · Remifentanil · Midazolam · Ketamin · Etomidat',
          'Atropin · Efedrin · Noradrenalin · Adrenalin · Lidokain',
          '%0,9 SF · %5 Dekstroz · Ringer Laktat',
        ]}
        ySiteIncompatible={[
          'TİYOPENTAL SODYUM (pH ~10,5) — ANINDA BEYAZ ÇÖKELTİ! (RSI’da araya ≥ 10–20 mL SF FLUSH ZORUNLU!)',
          'Sodyum Bikarbonat (%8,4) — ÇÖKELTİR!',
          'Furosemid · Deksametazon · Metilprednizolon · Hidrokortizon — ÇÖKELTİR!',
          'Vankomisin · Amfoterisin B · Seftazidim · Sefazolin · İnsülin · Diazepam · Fenitoin — ÇÖKELTİR!',
        ]}
        extravasationProtocol="Ekstravazasyonda doku nekrozu nadirdir ancak ilacın emilimi gecikerek entübasyon başarısızlığına ve sonrasında beklenmedik uzamış bloğa yol açar! Damar yolunu değiştir, kolu eleve et, yeni hattan güvenli dozu titre et ve ekstübasyon öncesi kantitatif TOF ≥ 0,90’ı kesin doğrula."
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Böbrek atılımı ikincildir (~%10–30) ve aktif metabolit birikimi YOKTUR; ancak eGFR < 30 mL/dk’da klinik süre %20–40 uzar VE Sugammadeks-Roküronyum kompleksi böbrekten atılamayacağı için elektif vakalarda Sisatraküryum değerlendirilmelidir."
        renalDetails={[
          'Tek entübasyon dozu (0,6 mg/kg; RSI 1,2 mg/kg) her böbrek yetmezliği evresinde güvenle verilebilir.',
          'Veküronyum ve Panküronyumun aksine klinik olarak aktif 3-desasetil metabolit oluşturmaz; ancak SDBY’de tekrarlayan bolus/infüzyonlarda etki süresi uzayıp öngörülemez hale gelir.',
          'KRİTİK REVERSAL NOTU: CrCl < 30 mL/dk’da Sugammadeks kompleksi günlerce dolaşımda kalır (yalnızca high-flux hemodiyaliz temizler) — elektif diyaliz hastasında Sisatraküryum veya TOF ≥ T4 sonrası Neostigmin tercih edilebilir.',
        ]}
        hepaticSummary="KARACİĞER / SAFRA (%70–85) PRİMER ELİMİNASYON YOLUDUR! Child-Pugh B–C siroz ve biliyer obstrüksiyonda Vd artar (başlangıç hafif gecikir), klirens düşer ve etki süresi 1,5–2× uzar!"
        hepaticDetails={[
          'İndüksiyon dozu (0,6–1,2 mg/kg IBW) genişlemiş Vd nedeniyle AZALTILMAZ; ancak tekrar idame bolusları seyreltilir ve küçültülür.',
          'Karaciğer transplantasyonunun anhepatik fazında ve ağır kolestazda sürekli Roküronyum infüzyonundan kaçının — organ-bağımsız Hofmann eliminasyonlu Sisatraküryum seçin.',
          'Roküronyum kullanıldıysa ekstübasyon öncesi mutlaka kantitatif TOF (≥ 0,90) ve gerektiğinde Sugammadeks uygulayın.',
        ]}
        {...STANDALONE_ORGAN_PART2['rocuronium']}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 12. GERİATRİ & OBEZİTE DOZ YÖNETİMİ                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="İndüksiyon: 0,6 mg/kg · Süre 45–60+ dk’ya Uzar!"
        geriatricPoints={[
          'Yaşlılarda (> 65–70 yaş) hepatik kan akımı, karaciğer kütlesi ve GFR azaldığından Roküronyum klirensi ~%25–35 düşer; klinik süre 30–40 dk’dan 45–60+ dk’ya uzar ve başlangıç süresi düşük kardiyak debiye bağlı hafifçe gecikir (~90–120 sn).',
          'Yaşlı hastalarda postoperatif rezidüel kürarizasyon (TOFR < 0,90) sessiz aspirasyon, pnömoni ve re-entübasyonun en önemli önlenebilir nedenidir → mutlaka kantitatif TOF monitörizasyonu ve uygun reversal (Sugammadeks) kullanın!',
        ]}
        obesityWeightScalarBadge="IBW (veya LBW) — TBW İle ASLA Dozlama!"
        obesityPoints={[
          'SOBA 2024 & Miller’s Anesthesia: Roküronyum hidrofilik bir ajandır ve yağ dokusuna dağılmaz. Obez hastada TBW üzerinden 0,6 veya 1,2 mg/kg verilmesi klinik etki süresini 2 katına çıkarır → İdeal Vücut Ağırlığı (IBW) veya Yağsız Vücut Ağırlığı (LBW — özellikle 1,2 mg/kg RSI’da) üzerinden dozlanır!',
          'UNUTMA — ANTİDOT KONTRASTI: Roküronyum IBW/LBW ile dozlanırken, onu geri döndüren Sugammadeks plazma+periferik kompartmandaki tüm molekülleri yakalamak için TBW (Gerçek Vücut Ağırlığı) üzerinden dozlanır!',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte ve sezaryen genel anestezisinde (RSI 1,0–1,2 mg/kg) güvenle kullanılır! Yüksek iyonizasyon ve hidrofilik yapısı nedeniyle plasental geçişi çok düşüktür (umbilikal/maternal oran ~0,16) ve yenidoğanda anlamlı Apgar/kas tonusu baskılanması oluşturmaz."
        pregnancyDetails={[
          'Sezaryen RSI’da 1,0–1,2 mg/kg Roküronyum (Sugammadeks yedeklemesiyle) Süksinilkolin’e güçlü bir alternatiftir; özellikle maternal hiperkalemi, MH şüphesi veya psödokolinesteraz eksikliğinde 1. tercihtir.',
          'KRİTİK OBSTETRİK ETKİLEŞİM (Preeklampsi / Eklampsi — MgSO₄!): İntravenöz Magnezyum Sülfat alan preeklamptik gebede Roküronyumun etki başlangıcı hızlanır ve klinik süresi 1,5–2× UZAR! İdame dozlarını düşür, mutlaka kantitatif TOF izle ve Sugammadeks hazır bulundur!',
          'Gebelikte Sugammadeks kullanımı konusunda 1. trimesterde progesteron bağlanma teorik endişesi nedeniyle gebelik devam edecekse (non-obstetrik cerrahi) düşük doz/spontan derlenme veya Neostigmin tercih edilebilir; acil CICO’da maternal yaşam önceliklidir.',
        ]}
        lactationSummary="Anne sütüne geçişi ihmal edilebilir düzeydedir ve kuaterner amonyum yapısı nedeniyle infant gastrointestinal kanalından neredeyse hiç emilmez — emzirmeye ara verilmesi GEREKMEZ."
        lactationDetails={[
          'Anne uyanıp solunum/bilinç açısından güvenli hale gelir gelmez emzirmeye devam edilebilir (LactMed & ASA/AAGBI 2020).',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Enjeksiyon Yerinde Şiddetli Yanma & Kol Çekme (Withdrawal)',
            incidenceOrSeverity: '%50 – %80 (pH 3,8–4,2 Asidik Çözelti!)',
            tone: 'amber',
            detail:
              'Uyanık veya yüzeyel sedatize hastada şiddetli ağrı ve ani kol çekme (hatta çocuklarda damar yolu çıkması!) yapar. Tam indüksiyon sonrası ve/veya ön IV Lidokain (0,5–1 mg/kg) + Fentanil ile dramatik azalır.',
          },
          {
            title: 'Postoperatif Rezidüel Kürarizasyon (PORC — TOFR < 0,90)',
            incidenceOrSeverity: '%20 – %40 (Monitörizasyonsuz Vakalarda!)',
            tone: 'rose',
            detail:
              'Üst havayolu kollapsı, hipoksemi, yutma disfonksiyonu, sessiz aspirasyon ve postoperatif pulmoner komplikasyonların (PPC) lider nedenidir. Kantitatif TOF ≥ 0,90 + doğru reversal ile tamamen önlenebilir!',
          },
          {
            title: 'IgE Aracılı Perioperatif Anafilaksi (NAP6 Yüksek Risk Grubu)',
            incidenceOrSeverity: '~1:10.000 – 1:25.000 (Hayatı Tehdit Edici!)',
            tone: 'rose',
            detail:
              'Kuaterner amonyum epitopuna karşı gelişir (önceki folkodin öksürük şurubu maruziyeti çapraz duyarlılık yaratabilir!). İndüksiyonda ani şok + bronkospazm + ürtikerde anında IV Adrenalin + sıvı + mast hücre triptazı (1–2 sa içinde)!',
          },
          {
            title: 'Hafif Vagolitik Taşikardi (Yüksek Doz RSI’da)',
            incidenceOrSeverity: '%5 – %10 (Hafif · Histamin Salmaz!)',
            tone: 'teal',
            detail:
              'Kardiyovasküler profili son derece stabildir; yalnızca 1,2 mg/kg gibi yüksek dozlarda hafif M₂ vagolitik etkiyle kalp hızında %5–10 artış yapabilir (Atraküryum/Mivaküryum gibi histamin aracılı hipotansiyon YAPMAZ!).',
          },
          {
            title: 'YBÜ Kritik Hastalık Miyopatisi (Uzun İnfüzyon + Steroid)',
            incidenceOrSeverity: '> 48 Saat İnfüzyonlarda Risk Artar',
            tone: 'indigo',
            detail:
              'Özellikle yüksek doz kortikosteroid (Metilprednizolon/Hidrokortizon) alan ağır ARDS/status astmatikus hastalarında > 48 saat aminosteroid NMB infüzyonu uzamış quadripleji/ventilatör bağımlılığı yapabilir.',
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
            title: 'Kas Grupları Arasındaki Farklı Duyarlılık (Diyafram vs Adduktor Pollisis!)',
            detail:
              'Diyafram ve larinks kasları Roküronyuma daha DİRENÇLİDİR (daha hızlı başlar — yüksek kan akımı — ama daha çabuk derlenir!), buna karşın faringeal kaslar ve Adduktor Pollisis (başparmak) çok daha DUYARLIDIR ve en geç derlenir. Bu nedenle hasta spontan nefes alıp öksürse bile faringeal kaslar hâlâ paralize olabilir (aspirasyon riski!) — kantitatif monitörizasyon her zaman Adduktor Pollisis’ten (ulnar sinir), göz kası (orbicularis oculi) yerine ölçülmelidir!',
          },
          {
            title: 'Büyük Yanıklar (> %20 TBSA) & Kronik Denervasyon = Roküronyum DİRENCİ!',
            detail:
              'Yanık sonrası > 7–10. günden itibaren ve kronik üst/alt motor nöron felçlerinde (SVO hemiplejik taraf, SKY) kas zarında fetal tip (α₂βγδ) ekstrajunksiyonel nAChR up-regülasyonu gelişir. Bu hastalar Süksinilkolinde ölümcül hiperkalemi geliştirirken, Roküronyuma karşı belirgin DİRENÇ gösterir (2–3× daha yüksek doz gerekebilir ve süre kısalır!). Hemiplejik hastada TOF elektrodunu her zaman SAĞLAM (etkilenmemiş) ekstremiteye bağla!',
          },
          {
            title: 'Hipotermi, Respiratuar Asidoz & Hipokalemi / Hipermagnezemi',
            detail:
              'Çekirdek sıcaklığın < 35 °C’ye düşmesi hepatik/biliyer klirensi ve sinaptik ACh salınımını azaltarak Roküronyum süresini ciddi uzatır ve Neostigmin yanıtını bozar! Hipermagnezemi (preeklampsi MgSO₄), hipokalsemi, hipokalemi ve pH < 7,25 respiratuar asidoz bloğu derinleştirir.',
          },
          {
            title: 'İntraoperatif Nöromonitörizasyon (IONM — Tiroid / Parotis / Omurga / Kraniyal)',
            detail:
              'EMG (rekürren laringeal sinir, fasiyal sinir) veya motor uyarılmış potansiyel (MEP) takibi gereken cerrahilerde indüksiyon sonrası rezidüel NMB sinyali tamamen siler! Bu vakalarda ya NMB’siz (Remifentanil/Propofol) entübasyon, ya düşük doz Roküronyum (0,3 mg/kg), ya da entübasyon sonrası cerrahi başlangıcında Sugammadeks ile tam reversal uygulanır.',
          },
          {
            title: 'Roküronyum Anafilaksisinde Sugammadeks Kullanımı (Güncel Kanıt)',
            detail:
              'Bir dönem yüksek doz Sugammadeks’in Roküronyum anafilaksisini tek başına sonlandırabileceği öne sürülmüştür; ancak güncel uluslararası konsensüs (NAP6 / Garvey et al. 2019) Sugammadeks’in standart anafilaksi tedavisinin (IV Adrenalin + hızlı sıvı + %100 O₂) YERİNE GEÇMEDİĞİNİ, yalnızca standart resüsitasyona dirençli olgularda ek (adjuvan) olarak düşünülebileceğini vurgular!',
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
          title: 'Postsinaptik nAChR (α₂βδε) Pentameri & “Emniyet Marjı” (Margin of Safety)',
          summary:
            'Erişkin iskelet kası motor son plağında her sinaptik katlantı tepesinde ~10.000/μm² yoğunlukta erişkin tip nikotinik asetilkolin reseptörü (α₁-α₁-β₁-δ-ε pentameri) bulunur. Kanalın açılması için iki α-alt biriminin İKİSİNE BİRDEN ACh bağlanması şarttır; Roküronyum bu iki α-cebinden yalnızca BİRİNE bağlansa dahi kanalın açılmasını tamamen kilitler!',
          points: [
            'Nöromüsküler İleti Emniyet Marjı (%75–80): Tek seğirme (T1) yanıtında belirgin azalma başlaması için postsinaptik nAChR’lerin en az %75’inin Roküronyum ile işgal edilmesi gerekir; tam blok (TOF = 0) için > %90–95 reseptör işgali şarttır.',
            'Neden Klinik Testler Yanıltır?: Hasta başını 5 sn kaldırıp elini sıkabiliyorken bile reseptörlerin %60–70’i hâlâ bloke olabilir — ancak faringeal koordinasyon ve hipoksik solunum yanıtı (karotis cisimciği nAChR blokajı!) TOFR < 0,90 iken belirgin bozulur!',
            'Presinaptik α₃β₂ nAChR & TOF “Fade” (Sönme) Fenomeni: Roküronyum yalnızca postsinaptik değil, motor sinir ucundaki presinaptik otoreseptörleri de bloke ederek yüksek frekanslı (2 Hz TOF / 50 Hz tetanik) uyarıda ACh mobilizasyonunu azaltır — bu yüzden T4/T1 oranı giderek düşer (TOF fade!).',
          ],
        }}
        intracellularSignaling={{
          title: 'Bowman İlkesi: Düşük Potens (ED95 = 0,3 mg/kg) Neden En Hızlı Başlangıcı Verir?',
          summary:
            'Klinik farmakolojinin klasik Bowman kuralına göre non-depolarizan NMB’lerde potens ile etki başlangıç hızı ters orantılıdır:',
          points: [
            'Yüksek Molar Doz Gradyenti: Roküronyumun ED95’i (0,3 mg/kg) Veküronyumdan (0,05 mg/kg) 6 kat büyüktür → 2×ED95 (0,6 mg/kg) veya 4×ED95 (1,2 mg/kg) verildiğinde plazma-biyofaz (sinaptik aralık) arasında devasa konsantrasyon gradyenti doğar.',
            'Hızlı Biyofaz Eşitlenmesi (ke0 yüksek): Moleküller saniyeler içinde plazmadan sinaptik aralığa akarak %90+ reseptör işgaline ulaşır — bu sayede 1,2 mg/kg Roküronyum 45–60 sn’de Süksinilkolin hızına yetişir.',
            'Tamponlanmış Difüzyon (Buffered Diffusion) & Uzun RSI Süresi: 1,2 mg/kg verildiğinde sinaptik aralıktaki aşırı serbest molekül havuzu plazma düzeyi düşse bile reseptörlere tekrar tekrar bağlanır → bu yüzden RSI dozunun süresi (60–90 dk) standart dozun (30–40 dk) ~2 katıdır.',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Karotis Cisimciği Kemoreseptörleri → Hipoksik Ventilatuar Yanıt (HVR)',
            tissueTarget: 'Glomus Hücreleri (Nöronal nAChR) · Üst Faringeal Kaslar',
            accent: 'rose',
            points: [
              'Sessiz Hipoksemi Mekanizması: TOFR 0,70–0,85 arasındaki minimal rezidüel blokta bile Roküronyum, karotis cisimciğindeki nöronal nAChR’leri kısmen bloke ederek hastanın hipoksiye verdiği solunum artış yanıtını (HVR) ~%30–50 köreltir!',
              'Üst Özofagus Sfinkteri & Aspirasyon: TOFR < 0,90 iken üst özofagus sfinkter tonusu düşer ve faringeal yutma koordinasyonu bozulur — bu nedenle modern eşik eski 0,70’ten kesin olarak ≥ 0,90’a yükseltilmiştir.',
            ],
          },
          {
            systemTitle: 'Karaciğer OATP Taşıyıcıları & Kardiyovasküler Sistem',
            tissueTarget: 'Hepatosit OATP1A2/1B1 · Safra Kanalikülleri · Kardiyak M₂',
            accent: 'indigo',
            points: [
              'Aktif Biliyer Klirens: Roküronyum hepatositlere organik anyon taşıyıcı polipeptitler (OATP) aracılığıyla alınır ve P-gp (ABCB1) ile safraya pompalanır; kolestaz ve sirozda bu transport durduğundan etki süresi katlanır.',
              'Minimal Otonomik Etki: Gangliyonik blokaj ve histamin salınımı yapmaz; yalnızca çok yüksek dozlarda hafif kardiyak M₂ vagolitik etkiyle ılımlı kalp hızı artışı görülebilir.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'Volatil Anestezikler, Magnezyum & Antibiyotiklerle Sinerji Kinetiği',
          summary:
            'İnhalasyon anestezikleri (Desfluran > Sevofluran > İzofluran) postsinaptik nAChR duyarlılığını azaltarak ve kas kan akımını artırarak Roküronyum ED95’ini %30–50 düşürür ve klinik süreyi uzatır.',
          points: [
            'TIVA vs Volatil Farkı: Propofol/Remifentanil TIVA’da Roküronyum infüzyon gereksinimi Sevofluran/Desfluran anestezisine kıyasla ~%30–40 daha yüksektir.',
            'Magnezyum Sülfat (MgSO₄) Çift Vuruşu: Mg²⁺ hem presinaptik Ca²⁺ kanallarını bloke edip ACh salınımını azaltır hem de postsinaptik membran uyarılabilirliğini düşürür → Roküronyum süresi 1,5–2× uzar ve Sugammadeks sonrası nadir rekürarizasyon görülebilir!',
          ],
        }}
        clinicalPearls={[
          'Her Zaman Ulnar Sinir / Adduktor Pollisis’ten Ölç: Göz kası (corrugator supercilii / orbicularis oculi) diyafram gibi dirençlidir ve erken toparlanır — oradan bakıp ekstübe edersen hastanın faringeal kasları hâlâ paralize kalır!',
          'Tiyopental + Roküronyum = Araya SF Flush: İki ilacı ardışık puşelemek damar yolunu saniyeler içinde beyaz çökeltiyle tıkar.',
          'Sugammadeks + Roküronyum Ağırlık Kuralı: Roküronyum = IBW/LBW, Sugammadeks = TBW!',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Roküronyum Bromür"
        structuredInteractions={[
          {
            severity: 'D',
            agent: 'İntravenöz Magnezyum Sülfat (MgSO₄ — Preeklampsi / Aritmi)',
            mechanism: 'Presinaptik Ca²⁺ Kanal Blokajı (ACh Salınımı ↓) + Postsinaptik Duyarlılık ↓',
            clinicalEffect: 'Roküronyum bloğu belirgin derinleşir, klinik süre 1,5–2× uzar ve yetersiz reversal sonrası rekürarizasyon riski doğar!',
            management: 'İdame dozlarını azalt, mutlaka kantitatif TOF izle; ekstübasyonda tam doz Sugammadeks kullan ve MgSO₄ infüzyonu sürerken yakın solunum izlemi yap.',
          },
          {
            severity: 'D',
            agent: 'Volatil Anestezikler (Desfluran > Sevofluran > İzofluran)',
            mechanism: 'Postsinaptik nAChR Desensitizasyonu & Kas Perfüzyonu Artışı',
            clinicalEffect: 'Roküronyum gereksinimi %30–40 azalır, klinik etki süresi ve Neostigmin derlenme süresi uzar.',
            management: 'İnfüzyon hızını %30–40 düşür ve idame boluslarını mutlaka TOF yanıtına göre titre et.',
          },
          {
            severity: 'D',
            agent: 'Aminoglikozidler (Gentamisin · Amikasin), Polimiksinler (Kolistin), Klindamisin, Linkomisin',
            mechanism: 'Presinaptik ACh Salınım İnhibisyonu & Postsinaptik Kanal Blokajı',
            clinicalEffect: 'Uzamış, Neostigmine kısmen dirençli nöromüsküler blok ve postoperatif solunum depresyonu.',
            management: 'Kantitatif TOFR ≥ 0,90 teyit et; aminoglikozid bloğu gelişirse Sugammadeks + gerekirse IV Kalsiyum ve uzatılmış ventilasyon desteği uygula.',
          },
          {
            severity: 'D',
            agent: 'Kronik Antikonvülzanlar (Fenitoin · Karbamazepin · Fenobarbital)',
            mechanism: 'Hepatik Enzim/Taşıyıcı İndüksiyonu + Postsinaptik nAChR Up-Regülasyonu (Kronik Kullanımda)',
            clinicalEffect: 'Roküronyuma karşı belirgin DİRENÇ gelişir — klinik süre %30–50 kısalır ve daha sık idame gerekir! (Akut IV Fenitoin yüklemesi ise tam tersine bloğu geçici uzatabilir!)',
            management: 'Sürekli TOF monitörizasyonuyla ihtiyaca göre daha sık/yüksek idame titre et.',
          },
          {
            severity: 'C',
            agent: 'Kortikosteroidler (YBÜ Uzun Süreli Eşzamanlı Kullanım) · Lityum · Lokal Anestezikler · Dantrolen',
            mechanism: 'Steroidle Miyopati Sinerjisi · Lityum/LA/Dantrolen ile NMB Potansiyalizasyonu',
            clinicalEffect: 'YBÜ’de > 48 sa aminosteroid NMB + yüksek doz steroid kritik hastalık miyopatisi riskini artırır; Lityum/Dantrolen bloğu uzatır.',
            management: 'YBÜ’de NMB süresini ≤ 48 sa ile sınırla, günlük tatil/TOF izlemi yap; post-MH Dantrolen alan hastada solunum gücünü ayrıca doğrula.',
          },
        ]}
        references={[
          {
            authors: 'Thilen SR, Weigel WA, Todd MM, et al. (ASA Task Force on Neuromuscular Blockade).',
            title: '2023 American Society of Anesthesiologists Practice Guidelines for Monitoring and Antagonism of Neuromuscular Blockade.',
            journal: 'Anesthesiology',
            year: 2023,
            note: 'Adduktor Pollisis kantitatif TOF ≥ 0,90 zorunluluğu (Güçlü Öneri / 1A), derin/orta blokta Sugammadeks önceliği ve yüzeyel blokta Neostigmin kuralları.',
          },
          {
            authors: 'Fuchs-Buder T, Romero CS, Lewald H, et al. (ESAIC).',
            title: 'Peri-operative management of neuromuscular blockade: A guideline from the European Society of Anaesthesiology and Intensive Care.',
            journal: 'European Journal of Anaesthesiology',
            year: 2023,
            note: 'Kantitatif monitörizasyon standardı, Sugammadeks vs Neostigmin algoritması ve postoperatif rezidüel kürarizasyon önleme rehberi.',
          },
          {
            authors: 'Tran DTT, Newton EK, Mount VAH, Lee JS, Wells GA, Perry JJ.',
            title: 'Rocuronium versus succinylcholine for rapid sequence induction intubation.',
            journal: 'Cochrane Database of Systematic Reviews',
            year: 2015,
            note: '1,2 mg/kg Roküronyumun RSI’da Süksinilkolin ile istatistiksel olarak eşdeğer mükemmel entübasyon koşulları sağladığını gösteren temel meta-analiz.',
          },
          {
            authors: 'Harper NJN, Cook TM, Garcez T, et al. (NAP6 — Royal College of Anaesthetists).',
            title: 'Anaesthesia, surgery, and life-threatening allergic reactions: epidemiology and clinical features of perioperative anaphylaxis in the 6th National Audit Project (NAP6).',
            journal: 'British Journal of Anaesthesia',
            year: 2018,
            note: 'Roküronyumun perioperatif IgE aracılı anafilaksi epidemiyolojisi, çapraz reaktivite ve Adrenalin odaklı acil yönetim verileri.',
          },
          {
            authors: 'TİTCK KÜB — Organon / MSD & SOBA UK.',
            title: 'Esmeron® 50 mg/5 mL & 100 mg/10 mL (Roküronyum Bromür) Kısa Ürün Bilgisi (KÜB) & SOBA Obesity Anaesthesia Dosing Guidelines.',
            journal: 'TİTCK / SOBA',
            year: 2024,
            note: 'Türkiye 10 mg/mL flakon standardı, 2–8 °C soğuk zincir + oda sıcaklığında maks 12 hafta kuralı, IBW/LBW obezite dozlama ve Tiyopental Y-site uyumsuzluğu.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/rocuronium.html"
        medscapeUrl="https://reference.medscape.com/drug-interactionchecker"
      />
    </div>
  );
};
