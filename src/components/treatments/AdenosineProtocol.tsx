import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HeartPulse,
  Layers,
  RotateCcw,
  ShieldAlert,
  Syringe,
  Timer,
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

interface Props {
  isDark: boolean;
}

type AdenosineTabId = 'adult_svt' | 'reduced_3mg' | 'peds_svt' | 'neuro_flow';
type AdenosinePrepId = 'amp_3mg_ml' | 'amp_5mg_ml';
type ResponseDecoderId = 'sinus' | 'flutter_at' | 'no_effect';

interface TabConfig {
  id: AdenosineTabId;
  shortLabel: string;
  title: string;
  target: string;
  protocolNote: string;
}

const TAB_CONFIGS: Record<AdenosineTabId, TabConfig> = {
  adult_svt: {
    id: 'adult_svt',
    shortLabel: 'Erişkin PSVT (6→12 mg)',
    title: 'Erişkin Stabil Düzenli Dar QRS SVT (AVNRT / Ortodromik AVRT)',
    target: 'AV düğümde 5–10 sn geçici tam blok → Sinüs ritmine dönüş (> %90)',
    protocolNote:
      'AHA ACLS & ESC SVT 2019 (Sınıf I): Geniş proksimal venden (antekübital) 3 yollu muslukla 1–2 sn’de 6 mg hızlı puşe + anında 20 mL SF hızlı flush + kol elevasyonu. 1–2 dk içinde dönmezse 12 mg IV (gerekirse 2. kez 12 mg; ESC 2019’da 3. doz 12–18 mg). Her zaman sürekli EKG kaydı ve defibrilatör hazır olmalıdır!',
  },
  reduced_3mg: {
    id: 'reduced_3mg',
    shortLabel: 'Özel 3 mg (SVK / İlaç / Nakil)',
    title: 'Azaltılmış Başlangıç Dozu (3 mg) — SVK · Dipiridamol · Karbamazepin · Kalp Nakli',
    target: 'Uzamış asistol ve yüksek dereceli AV bloktan korunma',
    protocolNote:
      'Santral venöz kateterden (SVK) doğrudan sağ atriyuma verildiğinde, Dipiridamol / Karbamazepin / Tikagrelor kullanımında veya kalp nakli (denerve kalp!) hastasında başlangıç dozu YARIYA (3 mg IV; kalp naklinde 1–3 mg veya alternatif!) düşürülür. Dipiridamol adenozin etkisini ~4 kat, kalp nakli ise 3–5 kat potansiyalize eder!',
  },
  peds_svt: {
    id: 'peds_svt',
    shortLabel: 'Pediatrik PSVT (0,1→0,2 mg/kg)',
    title: 'Pediatrik Stabil Dar QRS SVT (AHA PALS)',
    target: '1. Doz: 0,1 mg/kg (maks 6 mg) · 2. Doz: 0,2 mg/kg (maks 12 mg)',
    protocolNote:
      'AHA PALS: 1. doz 0,1 mg/kg (maks 6 mg) hızlı IV/IO bolus + anında 5–10 mL SF flush (3 yollu musluk!). 1–2 dk’da sinüse dönmezse 2. doz 0,2 mg/kg (maks 12 mg). İnfant ve küçük çocuklarda milimetrik hacim hatasını önlemek için 3 mg/mL (6 mg/2 mL) ampulden tüberkülin enjektörüyle çekim önerilir.',
  },
  neuro_flow: {
    id: 'neuro_flow',
    shortLabel: 'Nöro-Anestezi Geçici Akım Duraklatma',
    title: 'İntrakraniyal Anevrizma Klipleme / TEVAR — Geçici Kardiyak Duraklatma (Transient Flow Arrest)',
    target: '30–45 sn geçici derin hipotansiyon / asistol (SKB < 60 mmHg)',
    protocolNote:
      'Seçilmiş kompleks intrakraniyal anevrizma kliplemesinde (geçici klip konulamayan dev/paraklinoid anevrizmalar) veya TEVAR stent açılımında: 0,3–0,4 mg/kg IV hızlı bolus (genellikle ideal vücut ağırlığına göre; bazıları önce 6→12→18 mg test dozuyla titre eder!) ~30–45 sn geçici asistol sağlar. İndüksiyon öncesi EKSTERNAL PACİNG PEDLERİ yapışık olmalı; ciddi KAH/astım/ağır AS dışlanmalıdır!',
  },
};

export const AdenosineProtocol: React.FC<Props> = ({ isDark }) => {
  // --- AKORDİYON STATE ---
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  // --- HESAPLAYICI STATE ---
  const [activeTab, setActiveTab] = useState<AdenosineTabId>('adult_svt');
  const [prepId, setPrepId] = useState<AdenosinePrepId>('amp_3mg_ml');
  const [weightKg, setWeightKg] = useState<number>(70);
  const [neuroMgKg, setNeuroMgKg] = useState<number>(0.3);
  const [decoderId, setDecoderId] = useState<ResponseDecoderId>('sinus');

  const weightSliderId = useId();
  const neuroSliderId = useId();

  const tabCfg = TAB_CONFIGS[activeTab];
  const concMgMl = prepId === 'amp_3mg_ml' ? 3 : 5;
  const prepLabel =
    prepId === 'amp_3mg_ml'
      ? '3 mg/mL (6 mg / 2 mL Ampul — Adozin® / Adenotek®)'
      : '5 mg/mL (10 mg / 2 mL Ampul — Adenosin-L.M.® / Adozin® / Adesan®)';

  const handleSelectTab = (tab: AdenosineTabId) => {
    setActiveTab(tab);
    if (tab === 'peds_svt' && weightKg > 40) {
      setWeightKg(15);
    } else if (tab !== 'peds_svt' && weightKg < 35) {
      setWeightKg(70);
    }
  };

  const calc = useMemo(() => {
    if (activeTab === 'adult_svt') {
      const d1 = 6;
      const d2 = 12;
      const d3 = 12;
      return {
        primaryLabel: '1. Doz (Erişkin Standart)',
        d1Mg: d1,
        d1Ml: d1 / concMgMl,
        d2Label: '2. Doz (1–2 dk Yanıtsızsa)',
        d2Mg: d2,
        d2Ml: d2 / concMgMl,
        d3Label: '3. Doz (Gerekirse / ESC 12–18 mg)',
        d3Mg: d3,
        d3Ml: d3 / concMgMl,
        flushMl: 20,
      };
    }
    if (activeTab === 'reduced_3mg') {
      const d1 = 3;
      const d2 = 6;
      const d3 = 6;
      return {
        primaryLabel: '1. Doz (Yarı Doz — SVK / Dipiridamol / Nakil)',
        d1Mg: d1,
        d1Ml: d1 / concMgMl,
        d2Label: '2. Doz (Yalnızca Yakın İzlemle)',
        d2Mg: d2,
        d2Ml: d2 / concMgMl,
        d3Label: 'Kalp Nakli Özel Başlangıç',
        d3Mg: 1.5,
        d3Ml: 1.5 / concMgMl,
        flushMl: 20,
      };
    }
    if (activeTab === 'peds_svt') {
      const d1 = Math.min(6, Number((weightKg * 0.1).toFixed(2)));
      const d2 = Math.min(12, Number((weightKg * 0.2).toFixed(2)));
      const d3 = Math.min(12, Number((weightKg * 0.2).toFixed(2)));
      return {
        primaryLabel: `1. Doz (0,1 mg/kg · ${weightKg} kg · Maks 6 mg)`,
        d1Mg: d1,
        d1Ml: d1 / concMgMl,
        d2Label: `2. Doz (0,2 mg/kg · ${weightKg} kg · Maks 12 mg)`,
        d2Mg: d2,
        d2Ml: d2 / concMgMl,
        d3Label: '3. Doz (Yalnızca uzman konsültasyonuyla — AHA PALS 2020 standart 2 dozdur: 0,1 → 0,2 mg/kg)',
        d3Mg: d3,
        d3Ml: d3 / concMgMl,
        flushMl: weightKg < 20 ? 5 : 10,
      };
    }
    // neuro_flow
    const bolusMg = Number((weightKg * neuroMgKg).toFixed(1));
    const estAsystoleSec = Math.round(25 + (neuroMgKg - 0.2) * 100);
    return {
      primaryLabel: `Hedef Bolus (${neuroMgKg.toFixed(2)} mg/kg · ${weightKg} kg IBW)`,
      d1Mg: bolusMg,
      d1Ml: bolusMg / concMgMl,
      d2Label: 'Beklenen Geçici Akım Duraklatması (SKB < 60)',
      d2Mg: estAsystoleSec,
      d2Ml: 0,
      d3Label: 'Test Dozu Seçeneği (6 → 12 → 18 mg)',
      d3Mg: 12,
      d3Ml: 12 / concMgMl,
      flushMl: 20,
    };
  }, [activeTab, concMgMl, weightKg, neuroMgKg]);

  const copySummaryText = useMemo(() => {
    if (activeTab === 'neuro_flow') {
      return `ADENOZİN — Nöro-Anestezi Geçici Akım Duraklatma (${weightKg} kg IBW | ${concMgMl} mg/mL): Bolus ${calc.d1Mg} mg (${calc.d1Ml.toFixed(2)} mL) hızlı IV + ${calc.flushMl} mL SF flush (Beklenen geçici duraklama ~${calc.d2Mg} sn · Eksternal pacing pedleri yapışık!).`;
    }
    if (activeTab === 'reduced_3mg') {
      return `ADENOZİN (${tabCfg.shortLabel} | ${concMgMl} mg/mL): 1. Doz ${calc.d1Mg} mg (${calc.d1Ml.toFixed(2)} mL) hızlı IV (1–2 sn) + ${calc.flushMl} mL SF flush → 1–2 dk’da dönmezse 2. Doz ${calc.d2Mg} mg (${calc.d2Ml.toFixed(2)} mL) IV. KALP NAKLİ (DENERVE KALP) ÖZEL UYARISI: Başlangıç 1–1,5 mg (${calc.d3Ml.toFixed(2)} mL) veya alternatif ajan — denervasyon hipersensitivitesiyle uzun asistol riski! [Defibrilatör açık + sürekli EKG kaydı!]`;
    }
    if (activeTab === 'peds_svt') {
      return `ADENOZİN (${tabCfg.shortLabel} · ${weightKg} kg | ${concMgMl} mg/mL): 1. Doz ${calc.d1Mg} mg (${calc.d1Ml.toFixed(2)} mL) hızlı IV + ${calc.flushMl} mL SF flush → 1–2 dk’da dönmezse 2. Doz ${calc.d2Mg} mg (${calc.d2Ml.toFixed(2)} mL) IV (AHA PALS 2020 standart 2 dozdur; 3. doz yalnızca uzman konsültasyonuyla). [Defibrilatör açık + sürekli EKG kaydı!]`;
    }
    return `ADENOZİN (${tabCfg.shortLabel} | ${concMgMl} mg/mL): 1. Doz ${calc.d1Mg} mg (${calc.d1Ml.toFixed(2)} mL) hızlı IV (1–2 sn) + ${calc.flushMl} mL SF flush → 1–2 dk’da dönmezse 2. Doz ${calc.d2Mg} mg (${calc.d2Ml.toFixed(2)} mL) IV. [Defibrilatör açık + sürekli EKG kaydı! Pre-eksite WPW AF & aktif bronkospazmda YASAK!]`;
  }, [activeTab, weightKg, concMgMl, calc, tabCfg.shortLabel]);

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
          { id: 'sec-hesaplayici', label: 'Hesaplayıcı & Yanıt' },
          { id: 'sec-tr-preparat', label: 'TR Preparat Tuzağı' },
          { id: 'sec-uyumluluk', label: 'Uygulama & Stabilite' },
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
        tallManName="adenosine (ADENOZİN)"
        confusionRiskWith="3 mg/mL (6 mg/2 mL) vs 5 mg/mL (10 mg/2 mL) ampul · 50 mg/10 mL stres flakonu · amiodarone"
        criticalAlerts={[
          'TÜRKİYE ÇİFT KONSANTRASYON AMPUL TUZAĞI (3 mg/mL vs 5 mg/mL!): Türkiye acil arabalarında HEM 6 mg/2 mL (3 mg/mL — Adozin® / Adenotek®) HEM DE 10 mg/2 mL (5 mg/mL — Adenosin-L.M.® / Adozin® / Adesan®) ampuller aynı 2 mL hacimde bulunur! 5 mg/mL ampulü 6 mg sanıp tam 2 mL çekersen 10 mg verirsin; 50 mg/10 mL stres flakonunu bolus çekmek ise 50 mg masif doz aşımı yapar!',
          'PRE-EKSİTE ATRİYAL FİBRİLASYONDA (“FBI”: HIZLI · GENİŞ · DÜZENSİZ QRS) KESİNLİKLE YASAK: AV düğüm blokajı tüm atriyal fibrilasyon dalgalarını aksesuar yoldan (WPW) 1:1 ventriküle yönlendirerek ANİNDA VENTRİKÜLER FİBRİLASYON (VF) tetikler! Ayrıca ortodromik WPW’de bile %1–15 AF indükleyebileceğinden defibrilatör pedleri daima hazır olmalıdır.',
          'KALP NAKLİ (DENERVE KALP) · DİPİRİDAMOL · KARBAMAZEPİN · SVK = DOZU YARIYA (≤ 3 mg) İNDİR: Kalp nakli hastasında denervasyon hipersensitivitesi nedeniyle standart 6 mg uzun refrakter asistol/tam AV blok yapar (zorunluysa 1–3 mg veya alternatif!). SVK’dan veya Dipiridamol/Karbamazepin/Tikagrelor kullananlarda daima 3 mg ile başla!',
          'AKTİF BRONKOSPAZM / AĞIR ASTIMDA KAÇIN & ASLA BUZDOLABINDA SAKLAMA: A₂B/A₁ mast hücre degranülasyonuyla şiddetli dirençli bronkospazm tetikler. Soğutulursa (2–8 °C) kristalleşir — oda sıcaklığında sakla, kristalli ampulü asla verme!',
        ]}
        antidoteOrRescue="1) Yarı ömrü < 10 saniye olduğundan neredeyse tüm yan etkiler (geçici asistol, göğüs sıkışması, flushing, hipotansiyon) 30–60 saniye içinde kendiliğinden tamamen düzelir. 2) Uzamış şiddetli bronkospazm, refrakter göğüs ağrısı veya nadir uzamış AV blok/asistolde SPESİFİK KOMPETİTİF ANTİDOT: IV AMİNOFİLİN (100–250 mg, 1–3 dk’da yavaş IV infüzyon; pediatride 2–3 mg/kg — metilksantin A₁/A₂ reseptör blokeri!) + inhale Salbutamol (bronkospazmda). 3) Adenozin sonrası hızlı Pre-Eksite AF / VF gelişirse ANINDA SENKRONİZE KARDİYOVERSİYON / 200 J DEFİBRİLASYON!"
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
                Antiaritmik · Endojen Pürin Nükleozidi (Sınıf V)
              </span>
              <span aria-hidden="true">·</span>
              <span>Adozin® · Adenosin-L.M.® · Adenotek® · Adesan®</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ATC: C01EB10</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Adenozin Monografisi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> Tüm insan
              hücrelerinde doğal olarak bulunan, <strong>ultra-kısa etkili (t½ &lt; 10 saniye!)</strong> endojen pürin
              nükleozidi. Kardiyak A₁ reseptörleri üzerinden AV düğümde geçici tam ileti bloğu oluşturarak AV düğümü
              devrenin zorunlu parçası olan <strong>stabil düzenli dar QRS SVT’lerin (AVNRT ve ortodromik AVRT) &gt; %90’ını</strong>{' '}
              saniyeler içinde sonlandıran 1. basamak antiaritmiktir (AHA ACLS &amp; ESC SVT 2019 Sınıf I). Aynı zamanda
              geçici AV blokla alttaki <strong>2:1 Atriyal Flutter</strong> veya fokal atriyal taşikardiyi açığa çıkaran
              tanısal araçtır; organ yetmezliğinden bağımsız olarak eritrosit/endotel alımıyla saniyeler içinde yıkılır.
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
              <Timer className="w-4 h-4 shrink-0" />
              <span>Yarı Ömür &lt; 10 Saniye — Teknik Her Şeydir!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Eritrosit ve vasküler endotel tarafından saniyeler içinde temizlenir. El sırtından yavaş verilirse kalbe
              ulaşmadan yıkılır → <strong>proksimal geniş venden (antekübital), 3 yollu muslukla 1–2 sn puşe + anında 20 mL SF flush!</strong>
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>TR Ampul Farkı: 3 mg/mL vs 5 mg/mL!</span>
            </div>
            <p className="text-xs leading-relaxed">
              <strong>6 mg / 2 mL (3 mg/mL)</strong> ampulde 6 mg = <strong>2,0 mL</strong> iken;{' '}
              <strong>10 mg / 2 mL (5 mg/mL)</strong> ampulde 6 mg = <strong>1,2 mL</strong>’dir! Her enjeksiyon öncesi
              ampul etiketini yüksek sesle doğrula.
            </p>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              isDark
                ? 'bg-emerald-950/25 border-emerald-900/50 text-emerald-200'
                : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-emerald-600 dark:text-emerald-400">
              <HeartPulse className="w-4 h-4 shrink-0" />
              <span>Gebelikte 1. Tercih &amp; Organ-Bağımsız</span>
            </div>
            <p className="text-xs leading-relaxed">
              Plasentaya ulaşmadan kanda parçalandığı için <strong>gebelikte PSVT’nin 1. basamak ilacıdır</strong>. Böbrek
              (CRRT/HD dahil) ve karaciğer (Child-Pugh C) yetmezliğinde doz değişikliği gerekmez!
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. ETKİ MEKANİZMASI                                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Adenozin, SA ve AV düğüm hücre zarındaki Gi/o-kenetli A₁ pürinerjik reseptörlerini uyararak (1) doğrudan Gβγ alt birimi üzerinden potasyum kanallarını (Kir3.1/3.4 — IK,ACh/IK,Ado) açar ve membranı hiperpolarize eder, (2) adenilat siklazı baskılayıp cAMP düzeyini düşürerek L-tipi kalsiyum akımını (ICa,L) ve pacemaker If akımını inhibe eder. Sonuç olarak AV düğümde saniyeler süren geçici tam ileti bloğu oluşur; AV düğümü kullanan re-entry halkaları (AVNRT, ortodromik AVRT) anında kesilir ve sinüs düğümü kontrolü geri alır."
        pillars={[
          {
            title: 'AV Düğümde Hiperpolarizasyon & Geçici Tam Blok (A₁)',
            detail:
              'Potasyum dışa akımı (IK,Ado↑) zar potansiyelini daha negatif hale getirirken ICa,L↓ ile AV düğüm Faz 0 depolarizasyonu durur; re-entrant SVT devresi tek döngüde kırılır.',
          },
          {
            title: 'Tanısal “Pencere” Etkisi (2:1 Flutter & Fokal AT)',
            detail:
              'Atriyal flutter, AF veya fokal atriyal taşikardi AV düğüme bağımlı olmadığından genellikle sonlanmaz; ancak 5–10 sn’lik geçici AV bloğu sırasında alttaki testere dişi F veya ektopik P’ dalgaları net biçimde açığa çıkar!',
          },
          {
            title: 'Vasküler A₂A Vazodilatasyonu & Bronşiyal A₂B/A₁ Etkisi',
            detail:
              'A₂A reseptörleri (Gs → cAMP↑) güçlü koroner ve periferik arteriyoler vazodilatasyon yapar (stres sintigrafisi & flushing/hipotansiyon mekanizması); mast hücre ve hava yolundaki A₂B/A₁ uyarısı ise astımda bronkospazmı tetikler.',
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
                  t½: &lt; 10 sn · ENT1 Hücresel Alım
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Eritrosit ve endotel nükleozid taşıyıcıları (ENT1) + adenozin deaminaz/kinaz ile organ-bağımsız saniyeler içinde klirens.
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
                <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                  10 – 25 Saniye
                </span>
                <span className="text-[10px] text-slate-400">Kol-kalp dolaşım süresi kadar</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Plazma Yarı Ömrü (t½)
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  &lt; 10 Saniye
                </span>
                <span className="text-[10px] text-slate-400">Tam kan in vitro: ~0,6–10 sn</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Etki Süresi
                </span>
                <span className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 mt-1 block">
                  20 – 60 Saniye
                </span>
                <span className="text-[10px] text-slate-400">Tüm yan etkiler &lt;1 dk’da geçer</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon Yolu
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  Eritrosit / Endotel
                </span>
                <span className="text-[10px] text-slate-400">Böbrek &amp; KC’den BAĞIMSIZ</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>Hücresel Alım &amp; İki Enzimatik Yol:</strong> İntravenöz verilen adenozin, plazma proteinlerine
                bağlanmaz ve hepatik CYP450 veya renal atılımla uzaklaştırılmaz. Eritrositler ve damar endotel
                hücrelerinin zarındaki <strong>ENT1 (equilibrative nucleoside transporter-1)</strong> taşıyıcısıyla
                saniyeler içinde hücre içine alınır; hücre içinde ya <strong>adenozin kinaz</strong> ile AMP’ye
                fosforile edilerek endojen ATP havuzuna katılır ya da <strong>adenozin deaminaz (ADA)</strong> ile
                inaktif <strong>inozine</strong> (ardından hipoksantin → ürik asit) çevrilir.
              </p>
              <p>
                <strong>Kritik İlaç Etkileşimi Bağlantısı:</strong> <strong>Dipiridamol</strong> ve{' '}
                <strong>Tikagrelor</strong> ENT1 taşıyıcısını bloke ederek adenozinin hücre içine alınmasını durdurur →
                plazma yarı ömrü ve etkisi ~4 kat artar! Tersine <strong>Teofilin / Aminofilin</strong> ve yüksek doz{' '}
                <strong>Kafein</strong> adenozin reseptörlerini kompetitif bloke ederek standart 6–12 mg dozu etkisiz
                bırakabilir.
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
          'Pre-eksite Atriyal Fibrilasyon / Atriyal Flutter (“FBI”: hızlı, geniş, düzensiz QRS — WPW sendromu!): AV düğüm blokajı aksesuar yoldan 1:1 iletimi hızlandırarak ani Ventriküler Fibrilasyon (VF) yapar!',
          '2. derece (Mobitz Tip I/II) veya 3. derece (tam) AV blok (çalışan kalıcı/geçici pacemaker yokluğunda).',
          'Hasta Sinüs Sendromu (SSS — sinüs arresti / semptomatik ağır bradikardi; çalışan pacemaker yokluğunda).',
          'Aktif bronkospazm veya ağır kontrolsüz bronşiyal astım / ciddi bronkospastik KOAH alevlenmesi (şiddetli dirençli bronkospazm riski!).',
          'Hemodinamik instabil taşikardi (şok, KB < 90 mmHg, akut akciğer ödemi, bilinç bulanıklığı — ilaçla zaman kaybetme, ANINDA SENKRONİZE KARDİYOVERSİYON uygula!).',
          'Adenozine veya formülasyon bileşenlerine (5 mg/mL ampullerde mannitol!) bilinen aşırı duyarlılık; belirgin uzun QTc sendromunda yüksek torsades riski (KÜB kontrendikasyonu).',
        ]}
        relativeItems={[
          'Kalp nakli (denerve kalp) hastaları: Denervasyon hipersensitivitesi nedeniyle 3–5 kat aşırı yanıt ve uzamış asistol/tam AV blok yapar — mümkünse alternatif seç, zorunluysa 1–3 mg çok küçük dozla ve pacing hazır başla!',
          'Hafif-orta stabil KOAH / astım öyküsü: Aktif wheezing yoksa göreceli; ancak yerine IV Esmolol/Diltiazem/Verapamil veya kardiyoversiyon düşünülmeli, verilecekse Salbutamol + IV Aminofilin hazır bulundurulmalıdır.',
          'Düzenli monomorfik geniş QRS taşikardi: Aksi kesin kanıtlanana kadar VT’dir; yalnızca yapısal kalbi normal, stabil ve düzenli monomorfik geniş QRS’te (aberan SVT şüphesi!) tanısal amaçlı dikkatle düşünülebilir — düzensiz geniş QRS’te KESİNLİKLE VERİLMEZ!',
          'Eşzamanlı Dipiridamol, Karbamazepin veya Tikagrelor kullanımı (mutlaka 3 mg yarı dozla başla!).',
        ]}
        clinicalNote="Bilinen WPW hastasında düzenli DAR QRS (ortodromik AVRT) geliştiğinde Adenozin etkilidir ancak %1–15 oranında hızlı Pre-Eksite AF indükleyebilir — bu nedenle her Adenozin uygulamasında defibrilatör odada açık ve şarj edilebilir konumda olmalıdır!"
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 7. KLİNİK ENDİKASYONLAR & DOZ REJİMLERİ                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri"
        icon={<BookOpen className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">PSVT: 6 → 12 → 12/18 mg · SVK: 3 mg</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-rose-500 shrink-0" />
                Erişkin Stabil Düzenli Dar QRS SVT (PSVT)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                ESC 2019 / AHA Sınıf I
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Vagal manevra (Modifiye Valsalva) başarısızsa: <strong>1. Doz: 6 mg</strong> hızlı IV bolus (1–2 sn) +{' '}
              <strong>20 mL SF flush</strong> → 1–2 dk’da sinüse dönmezse <strong>2. Doz: 12 mg IV</strong> → gerekirse
              1–2 dk sonra <strong>3. Doz: 12 mg</strong> (ESC SVT 2019: seçilmiş olguda <strong>18 mg</strong>).{' '}
              <em>(Türkiye 5 mg/mL KÜB şeması 5 → 10 → 15 mg olarak da geçer; uluslararası standart 6 → 12 mg’dır.)</em>
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Azaltılmış Doz (SVK · Dipiridamol · Karbamazepin · Nakil)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                3 mg Başlangıç!
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Santral venöz kateterden (SVK) doğrudan uygulandığında veya hasta <strong>Dipiridamol, Karbamazepin ya da Tikagrelor</strong>{' '}
              alıyorsa başlangıç dozu <strong>3 mg IV</strong>’ye indirilir. <strong>Kalp nakli</strong> hastasında
              mümkünse alternatif seç; zorunluysa <strong>1–3 mg</strong> ve transkütan pacing hazır!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-sky-500 shrink-0" />
                Pediatrik PSVT (AHA PALS)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                0,1 → 0,2 mg/kg
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>1. Doz: 0,1 mg/kg</strong> hızlı IV/IO bolus (<strong>maks 6 mg</strong>) + 5–10 mL SF flush →
              1–2 dk’da dönmezse <strong>2. Doz: 0,2 mg/kg</strong> (<strong>maks 12 mg</strong>; gerekirse 1 kez daha
              tekrar). İntraosseöz (IO) yoldan da etkilidir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-indigo-500 shrink-0" />
                Nöro-Anestezi Geçici Akım Duraklatma &amp; Stres Testi
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shrink-0">
                İleri Anestezi / Kardiyoloji
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>İntrakraniyal Anevrizma Klipleme / TEVAR:</strong> <strong>0,3–0,4 mg/kg IBW</strong> hızlı IV
              bolus → ~30–45 sn geçici asistol/derin hipotansiyon (SKB &lt; 60 mmHg; eksternal pacing pedleri zorunlu!).{' '}
              <strong>Farmakolojik Miyokard Stres Testi:</strong> <strong>140 mcg/kg/dk</strong> 6 dk IV infüzyon
              (ayrı damar yolundan — 50 mg/10 mL flakon!).
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 8. İNTERAKTİF HESAPLAYICI & ADENOZİN YANIT OKUYUCU                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Adenozin Doz, Türkiye Ampul Hacmi (mL) & Ritim Yanıt Okuyucu"
        subtitle="3 mg/mL (6 mg/2 mL) vs 5 mg/mL (10 mg/2 mL) ampul seçimiyle tam çekilecek mL, 3 yollu musluk protokolü ve yanıt yorumlama."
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
            Mod ve Türkiye ticari ampul derişimini seçerek çekilecek kesin mL hacmini anında hesaplayın:
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('adult_svt');
                setPrepId('amp_3mg_ml');
                setWeightKg(70);
                setNeuroMgKg(0.3);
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
          {(Object.keys(TAB_CONFIGS) as AdenosineTabId[]).map((tabId) => {
            const cfg = TAB_CONFIGS[tabId];
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => handleSelectTab(tabId)}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Sol Kolon (7): Ampul Seçimi, Kilo & 3-Yollu Musluk Tekniği */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${isDark ? 'bg-slate-800/50 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <div className="font-bold text-slate-900 dark:text-white mb-1">{tabCfg.title}</div>
              <div>{tabCfg.protocolNote}</div>
            </div>

            {/* KRİTİK: Türkiye Ampul Konsantrasyon Seçici */}
            <div>
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                1. Elindeki Türkiye Ampul Konsantrasyonunu Seç (KRİTİK!):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPrepId('amp_3mg_ml')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    prepId === 'amp_3mg_ml'
                      ? isDark
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200'
                        : 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : isDark
                        ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-black text-sm">3 mg/mL</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                      6 mg / 2 mL
                    </span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-1">Adozin® 6 mg/2 mL · Adenotek® · Adenocor®</div>
                  <div className="text-[10.5px] font-semibold mt-0.5">6 mg = Tam 2,0 mL (1 Ampul)</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPrepId('amp_5mg_ml')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    prepId === 'amp_5mg_ml'
                      ? isDark
                        ? 'bg-amber-500/15 border-amber-500 text-amber-200'
                        : 'bg-amber-50 border-amber-500 text-amber-950'
                      : isDark
                        ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-black text-sm">5 mg/mL</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                      10 mg / 2 mL
                    </span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-1">Adenosin-L.M.® · Adozin® 10 mg · Adesan®</div>
                  <div className="text-[10.5px] font-semibold mt-0.5 text-amber-700 dark:text-amber-300">
                    ⚠️ 6 mg = 1,2 mL (2 mL = 10 mg!)
                  </div>
                </button>
              </div>
            </div>

            {/* Kilo Slider (Pediatri & Nöro Akım Duraklatma için) */}
            {(activeTab === 'peds_svt' || activeTab === 'neuro_flow') && (
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor={weightSliderId} className="font-bold text-slate-700 dark:text-slate-300">
                    {activeTab === 'peds_svt' ? 'Pediatrik Hasta Kilosu (kg):' : 'İdeal Vücut Ağırlığı — IBW (kg):'}
                  </label>
                  <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">{weightKg} kg</span>
                </div>
                <input
                  id={weightSliderId}
                  type="range"
                  min={activeTab === 'peds_svt' ? 3 : 45}
                  max={activeTab === 'peds_svt' ? 60 : 100}
                  step={1}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-rose-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>
            )}

            {/* Nöroşirürji mg/kg Slider */}
            {activeTab === 'neuro_flow' && (
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor={neuroSliderId} className="font-bold text-slate-700 dark:text-slate-300">
                    Geçici Akım Duraklatma Dozu (0,2 – 0,4 mg/kg IBW):
                  </label>
                  <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {neuroMgKg.toFixed(2)} mg/kg
                  </span>
                </div>
                <input
                  id={neuroSliderId}
                  type="range"
                  min={0.2}
                  max={0.4}
                  step={0.05}
                  value={neuroMgKg}
                  onChange={(e) => setNeuroMgKg(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>
            )}

            {/* 4 Adımlı 3-Yollu Musluk Uygulama Kontrol Listesi */}
            <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-sky-950/20 border-sky-500/30' : 'bg-sky-50/70 border-sky-200'}`}>
              <div className="text-xs font-bold text-sky-700 dark:text-sky-300 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Kusursuz Uygulama Tekniği (Başarısızlığın #1 Nedeni Yavaş Puşedir!)</span>
              </div>
              <ol className="text-[11.5px] space-y-1 text-slate-700 dark:text-slate-300 list-decimal list-inside">
                <li><strong>Defibrilatör hazır + Sürekli EKG kaydı AÇIK</strong> (geçici blokta 2:1 Flutter yakalanır!).</li>
                <li>Uyanık hastayı uyar: <em>“10–15 sn göğsünde sıkışma, nefes darlığı ve ateş basması hissedeceksin, hemen geçecek.”</em></li>
                <li><strong>Proksimal geniş ven (antekübital)</strong> + <strong>3-yollu musluk</strong>: bir porta Adenozin, diğer porta <strong>{calc.flushMl} mL SF</strong> bağla.</li>
                <li><strong>1–2 sn’de sert puşe</strong> → musluğu çevirip anında <strong>{calc.flushMl} mL SF hızlı flush</strong> + kolu yukarı kaldır!</li>
              </ol>
            </div>
          </div>

          {/* Sağ Kolon (5): Canlı Çekilecek Hacim (mL) Çıktısı */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            <div
              className={`p-5 rounded-2xl border ${
                isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                  {calc.primaryLabel}
                </span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500/15 text-rose-600 dark:text-rose-400">
                  {concMgMl} mg/mL
                </span>
              </div>

              <div className="py-4 text-center">
                <div className="text-4xl sm:text-5xl font-extrabold font-mono tabular-nums text-rose-600 dark:text-rose-400 tracking-tight">
                  {calc.d1Ml.toFixed(2)}{' '}
                  <span className="text-lg sm:text-xl font-sans font-bold text-slate-600 dark:text-slate-400">mL</span>
                </div>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-1">
                  = {calc.d1Mg} mg Hızlı IV Puşe (1–2 sn) + {calc.flushMl} mL SF Flush
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{prepLabel}</div>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs">
                <div className={`p-3 rounded-xl border flex items-center justify-between ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">{calc.d2Label}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">
                      {activeTab === 'neuro_flow' ? `~${calc.d2Mg} saniye (SKB < 60 mmHg)` : `${calc.d2Mg} mg IV`}
                    </span>
                  </div>
                  {activeTab !== 'neuro_flow' && (
                    <span className="font-mono font-black text-base text-amber-600 dark:text-amber-400">
                      {calc.d2Ml.toFixed(2)} mL
                    </span>
                  )}
                </div>

                <div className={`p-3 rounded-xl border flex items-center justify-between ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">{calc.d3Label}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">{calc.d3Mg} mg IV</span>
                  </div>
                  <span className="font-mono font-black text-base text-indigo-600 dark:text-indigo-400">
                    {calc.d3Ml.toFixed(2)} mL
                  </span>
                </div>
              </div>
            </div>

            {prepId === 'amp_5mg_ml' && (
              <div className="p-3 rounded-xl border bg-amber-500/15 border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">5 mg/mL (10 mg/2 mL) Ampul Seçili — Tam 2 mL = 10 mg!</span>
                  Erişkin 6 mg standart doz için <strong>yalnızca 1,2 mL</strong> çekin (2 mL çekerseniz 10 mg vermiş
                  olursunuz!).
                </div>
              </div>
            )}

            {activeTab === 'reduced_3mg' && (
              <div className="p-3 rounded-xl border bg-rose-500/15 border-rose-500/40 text-rose-900 dark:text-rose-200 text-xs flex items-start gap-2">
                <AlertOctagon className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Yüksek Duyarlılık Modu (SVK / Dipiridamol / Kalp Nakli):</span>
                  Kalp nakli (denerve kalp) hastasında 3 mg dahi uzamış asistol yapabilir — mümkünse alternatif seçin,
                  zorunluysa 1–1,5 mg ile ve transkütan pacing pedleri yapışıkken uygulayın!
                </div>
              </div>
            )}
          </div>
        </div>

        {/* İnteraktif Adenozin Ritim Yanıtı Okuyucu */}
        <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-xs font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>Adenozin Sonrası EKG Yanıtını Nasıl Okursun? (3 Senaryo)</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {[
              { id: 'sinus' as ResponseDecoderId, label: '1) Ani Duraklama → Sinüs Ritmine Dönüş' },
              { id: 'flutter_at' as ResponseDecoderId, label: '2) Geçici Yavaşlama → Testere Dişi / P’ Açığa Çıktı' },
              { id: 'no_effect' as ResponseDecoderId, label: '3) Hiç Yanıt Yok (Hız Değişmedi)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setDecoderId(item.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  decoderId === item.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : isDark
                      ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {decoderId === 'sinus' && (
              <p>
                <strong>Tanı: AVNRT veya Ortodromik AVRT!</strong> AV düğüm re-entry halkasının zorunlu parçası olduğu
                için geçici blok devreyi tamamen kırdı. Sinüse dönünce mutlaka <strong>12-derivasyon EKG</strong> çekip
                bazal <strong>WPW (kısa PR + delta dalgası)</strong> varlığını tara!
              </p>
            )}
            {decoderId === 'flutter_at' && (
              <p>
                <strong>Tanı: 2:1 Atriyal Flutter veya Fokal Atriyal Taşikardi (ya da Sinüs Taşikardisi)!</strong> AV
                düğüm geçici kapandığında alttaki 300/dk testere dişi F-dalgaları veya ektopik P’ dalgaları ayna gibi
                görünür ve 20–30 sn sonra taşikardi geri döner → tekrar tekrar Adenozin verme; artık{' '}
                <strong>IV Esmolol / Diltiazem</strong> veya <strong>Senkronize Kardiyoversiyon (50–100 J)</strong>{' '}
                uygula!
              </p>
            )}
            {decoderId === 'no_effect' && (
              <p>
                <strong>4 Olasılık:</strong> (1) <strong>Yetersiz uygulama tekniği</strong> (el sırtından yavaş puşe /
                yetersiz SF flush — en sık neden!), (2) <strong>Doz yetersiz</strong> (12 mg’a çık), (3){' '}
                <strong>Teofilin / yüksek kafein</strong> antagonizması, veya (4) Ritim aslında <strong>Ventriküler Taşikardi (VT)</strong>!
              </p>
            )}
          </div>
        </div>
      </MonographAccordionSection>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 9. TÜRKİYE PREPARAT & KONSANTRASYON REHBERİ                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Adozin® / Adenotek® 6 mg / 2 mL IV Enjeksiyonluk Ampul (3 mg/mL)',
            presentation: '2 mL berrak, renksiz steril izotonik IV çözelti içeren ampul (uluslararası Adenocor® eşdeğeri)',
            concentration: '3 mg/mL',
            saltOrBaseNote:
              'Uluslararası AHA/ESC 6→12 mg bolus şemasıyla birebir uyumludur: 1 ampul (2 mL) = tam 6 mg; 2 ampul (4 mL) = tam 12 mg; yarım ampul (1 mL) = 3 mg. Seyreltme GEREKTİRMEZ!',
            alertLevel: 'standard',
          },
          {
            name: 'Adenosin-L.M.® / Adozin® / Adesan® 10 mg / 2 mL IV Ampul (5 mg/mL)',
            presentation: '2 mL berrak steril çözelti (100 mg mannitol yardımcı maddeli) — Türkiye acillerinde çok yaygın!',
            concentration: '5 mg/mL (1,67× DAHA KONSANTRE!)',
            saltOrBaseNote:
              '6 mg/2 mL ampulle AYNI 2 mL hacimdedir ama 10 mg içerir! AHA/ESC 6 mg için 1,2 mL, 12 mg için 2,4 mL, 3 mg için 0,6 mL çekilir (Türkiye KÜB’ünde 5→10→15 mg = 1→2→3 mL olarak da kullanılır).',
            alertLevel: 'high',
          },
          {
            name: 'Adenosin-L.M.® / Adozin® 50 mg / 10 mL IV İnfüzyon Flakonu (5 mg/mL — STRES TESTİ!)',
            presentation: '10 mL flakon — Miyokard perfüzyon sintigrafisi / stres EKO infüzyonu (140 mcg/kg/dk) içindir!',
            concentration: '5 mg/mL (Toplam 50 mg / Flakon!)',
            saltOrBaseNote:
              'ACİL BOLUS AMPULÜ SANILIP TÜM FLAKON PUŞELENİRSE 50 mg MASİF DOZ AŞIMI YAPAR! Ameliyathane/acil SVT çekmecesinde değil, nükleer tıp/kardiyoloji stres biriminde saklanmalıdır.',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'PSVT Hızlı Bolus: SEYRELTİLMEZ! Doğrudan 3 mg/mL (6 mg = 2 mL) veya 5 mg/mL (6 mg = 1,2 mL) ampulden enjektöre çekilip 1–2 sn’de puşe + 20 mL %0,9 NaCl hızlı flush ile uygulanır.',
          'Pediatrik Küçük Doz (< 3 mg): 3 mg/mL ampulden tüberkülin (1 mL) enjektörüyle veya 1 mL (3 mg) + 2 mL SF = 1 mg/mL hazırlanarak kesin hacim çekilebilir.',
          'Kardiyak Stres İnfüzyonu (140 mcg/kg/dk × 6 dk): 50 mg/10 mL (5 mg/mL) veya 30 mg/10 mL (3 mg/mL) flakon ayrı periferik hattan enjektör pompasıyla verilir.',
        ]}
        concentrationTrapWarning="Türkiye hastanelerinde 6 mg/2 mL (3 mg/mL) ile 10 mg/2 mL (5 mg/mL) ampuller dış görünüş ve hacim olarak neredeyse özdeştir! Acil SVT sırasında eline aldığın ampulün üzerindeki mg/mL değerini okumadan 2 mL puşelemek, 6 mg yerine 10 mg (veya SVK’da 3 mg yerine 5 mg!) verilmesine yol açar."
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 10. DAMAR YOLU, STABİLİTE & UYGULAMA KURALLARI                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="Proksimal geniş periferik ven (tercihen antekübital fossa, ≥ 18–20G) + 3-yollu musluk ile 1–2 sn’de hızlı bolus ve anında 20 mL SF flush standarttır. El sırtı/ayak veni gibi uzak damarlardan verilirse kalbe ulaşmadan yıkılır! Santral venden (SVK) veriliyorsa başlangıç dozu mutlaka 3 mg’a düşürülür."
        phRange="4,5 – 7,5 (İzotonik berrak çözelti)"
        osmolalityNote="İzotoniktir (~290–310 mOsm/kg); venöz irritasyon ve ekstravazasyon nekrozu riski minimaldir. Ancak uygulama hattında başka ilaçlarla karıştırılmaz."
        compatibleDiluents={[
          '%0,9 Sodyum Klorür (SF) — Standart 20 mL hızlı flush taşıyıcısı',
          '%5 Dekstroz (D5W) — Uyumlu',
          'Ringer Laktat (LR) — Uyumlu',
        ]}
        stabilityNote="KRİTİK SAKLAMA KURALI: Oda sıcaklığında (15–25 °C) saklayın — ASLA BUZDOLABINA (2–8 °C) KOYMAYIN! Soğutulursa çözelti içinde kristalleşme gelişir. Kristal oluştuysa oda sıcaklığına getirip tamamen çözünmesini bekleyin; berrak olmayan çözeltiyi ASLA kullanmayın!"
        ySiteCompatible={[
          '%0,9 NaCl (SF Flush)',
          '%5 Dekstroz',
          'Ringer Laktat',
        ]}
        ySiteIncompatible={[
          'Aynı hattan eşzamanlı diğer vazoaktif / antiaritmik infüzyonlar (bolus flush diğer ilacı da ani bolus yaptırır!)',
          'Yavaş infüzyon hatlarına ekleme (kalbe ulaşmadan yıkılır!)',
        ]}
        extravasationProtocol="İzotonik ve fizyolojik pH’ta olduğu için doku nekrozu yapmaz; ekstravazasyonda damar yolunu değiştirin, ekstremiteyi eleve edin ve proksimal yeni hattan dozu tekrarlayın."
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Klirens böbrekten TAMAMEN BAĞIMSIZDIR (eritrosit/endotel alımı); eGFR < 15 mL/dk, IHD, PD veya CRRT’de doz azaltımı GEREKMEZ."
        renalDetails={[
          'Adenozin saniyeler içinde hücre içi ENT1 alımı ve adenozin kinaz/deaminaz ile metabolize olduğundan ağır böbrek yetmezliğinde t½ (< 10 sn) değişmez.',
          'Hemodiyaliz, periton diyalizi veya CRRT hastalarında standart 6 → 12 mg PSVT protokolü aynen uygulanır.',
          'Son dönem böbrek yetmezliğinde eşlik eden hiperkalemi veya AV ileti bozukluğu varsa bazal EKG mutlaka kontrol edilir.',
        ]}
        hepaticSummary="Child-Pugh A / B / C sirozda ve akut karaciğer yetmezliğinde doz ayarlaması GEREKMEZ."
        hepaticDetails={[
          'Hepatik CYP450 veya karaciğer kan akımı adenozin klirensini etkilemez; karaciğer transplantasyonunun anhepatik fazında dahi yarı ömür < 10 sn kalır.',
          'İleri sirozda eşlik eden bazal hipotansiyon nedeniyle kısa süreli A₂A vazodilatasyonu geçici hafif KB düşüşü yapabilir.',
        ]}
        {...STANDALONE_ORGAN_PART1['adenosine']}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 12. GERİATRİ & OBEZİTE DOZ YÖNETİMİ                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="Standart 6 → 12 mg (SSS / AV Blok Dışla!)"
        geriatricPoints={[
          'İleri yaşta eritrosit/endotel klirensi korunur; standart 6 → 12 mg şeması uygulanır.',
          'Ancak > 70 yaş hastalarda gizli Hasta Sinüs Sendromu (SSS) veya altta yatan AV ileti hastalığı sık olduğundan sinüs dönüşü anında daha uzun post-konversiyon duraklaması görülebilir — transkütan pacing pedleri erişilebilir tutulmalıdır.',
        ]}
        obesityWeightScalarBadge="Sabit Erişkin Doz (6 → 12 mg · Ağırlık Artışı Yok)"
        obesityPoints={[
          'Erişkinlerde PSVT bolusu vücut ağırlığına göre artırılmaz; morbid obezitede de standart 6 → 12 mg şeması geçerlidir (yeterli proksimal damar yolu + 20 mL hızlı SF flush özellikle önemlidir!).',
          'Nöroşirürji geçici akım duraklatma (0,3–0,4 mg/kg) protokolünde obez hastalarda aşırı uzamış asistolü önlemek için İdeal Vücut Ağırlığı (IBW) kullanılması önerilir.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte PSVT’nin 1. BASAMAK FARMAKOLOJİK TEDAVİSİDİR (ESC SVT 2019 & ACC/AHA Sınıf I)! < 10 sn yarı ömrü sayesinde plasental geçişi ihmal edilebilir."
        pregnancyDetails={[
          'Gebelikte artan kan hacmi ve hormonal değişiklikler nedeniyle PSVT sık görülür; vagal manevra başarısız olduğunda Adenozin (6 → 12 mg IV) maternal ve fetal açıdan en güvenli 1. basamak ilaçtır.',
          'Maternal dolaşımda < 10 sn’de parçalandığından fetüse anlamlı miktarda ulaşmaz; literatürde gebelerde > %90 başarı ve yüksek fetal güvenlik bildirilmiştir (yine de uygulama sırasında fetal kalp hızı — FKH — izlemi önerilir).',
          'Gebeliğin 3. trimesterinde intravasküler hacim arttığı için ilk 6 mg doza yanıt oranı hafifçe düşebilir ve 12 mg gerekebilir; uygulama sırasında sol lateral uterin kaydırma (aortokaval dekompresyon) sağlanmalıdır.',
        ]}
        lactationSummary="Anne sütüne geçişi ve infant üzerinde sistemik etkisi beklenmez — emzirmeye ara verilmesi GEREKMEZ."
        lactationDetails={[
          'Yarı ömrü < 10 saniye olduğundan uygulamadan 1–2 dakika sonra maternal dolaşımda ekzojen adenozin kalmaz; ayrıca oral biyoyararlanımı sıfıra yakındır.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Yüzde / Boyunda Ani Kızarıklık (Flushing) & Sıcak Basması',
            incidenceOrSeverity: '%17 – %44 (Çok Yaygın)',
            tone: 'amber',
            detail: 'A₂A aracılı periferik vazodilatasyona bağlıdır; 20–40 saniye içinde kendiliğinden tamamen geçer.',
          },
          {
            title: 'Dispne & Göğüste Sıkışma / “Ölüm Hissi” (Impending Doom)',
            incidenceOrSeverity: '%14 – %28 (Çok Yaygın)',
            tone: 'amber',
            detail:
              'Karotis cisimciği kemoreseptör uyarımı ve geçici kardiyak duraklamaya bağlıdır. Uyanık hastayı enjeksiyondan önce uyarmak panik atak gelişimini önler; < 1 dk’da geçer.',
          },
          {
            title: 'Geçici Asistol / Tam AV Blok / Sinüs Duraklaması (3–10 sn)',
            incidenceOrSeverity: 'Beklenen Etki (%55)',
            tone: 'indigo',
            detail:
              'Kısa duraklama ilacın istenen fizyolojik etkisidir! Ancak > 10–15 sn uzarsa (kalp nakli, Dipiridamol, gizli SSS) öksürtme/pre-kordiyal uyarı, KPR/TCP ve IV Aminofilin gerekebilir.',
          },
          {
            title: 'Atriyal Fibrilasyon (AF) İndüksiyonu (Özellikle WPW!)',
            incidenceOrSeverity: '%1 – %15',
            tone: 'rose',
            detail:
              'Adenozin atriyal refrakter periyodu kısaltarak geçici AF başlatabilir; gizli/açık WPW hastasında hızlı pre-eksite AF/VF’ye dönebileceğinden defibrilatör mutlaka hazır tutulur!',
          },
          {
            title: 'Şiddetli Bronkospazm (Astım / Reaktif Hava Yolu)',
            incidenceOrSeverity: 'Yüksek Riskli Grup',
            tone: 'rose',
            detail:
              'Mast hücrelerinden histamin/lökotrien salınımı ve hava yolu düz kas kasılmasıyla dirençli bronkospazm yapabilir → inhale Salbutamol + IV Aminofilin (kompetitif antagonist!).',
          },
          {
            title: 'Geçici Hipotansiyon, Baş Ağrısı, Ağızda Metalik Tat, Bulantı',
            incidenceOrSeverity: '%2 – %10',
            tone: 'teal',
            detail: 'Kısa süreli olup infüzyon/bolus sonrası saniyeler içinde destek gerekmeden geriler.',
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
            title: 'Kalp Nakli (Denerve Kalp) — Denervasyon Hipersensitivitesi!',
            detail:
              'Transplante kalpte A₁ reseptör up-regülasyonu ve sempatik-vagal denervasyon nedeniyle standart 6 mg Adenozin uzamış asistol ve tam AV blok yapabilir! ESC/AHA rehberleri kalp naklinde mümkünse alternatif ajan, zorunluysa 1–3 mg çok düşük doz ve pacing hazırlığı önerir.',
          },
          {
            title: 'Tikagrelor (Brilinta®) & Dipiridamol Kullanan Hastalar',
            detail:
              'Yalnızca Dipiridamol değil, modern AKS/stent hastalarında çok sık kullanılan Tikagrelor da ENT1 adenozin geri alımını inhibe eder — adenozin kaynaklı bradikardi/duraklama ve dispneyi belirgin artırır; başlangıç dozu 3 mg’a düşürülür!',
          },
          {
            title: 'Teofilin / Aminofilin & Yüksek Kafein Antagonizması',
            detail:
              'Metilksantinler (Teofilin, Aminofilin, kahve/enerji içeceği kafeini) adenozin reseptörlerini kompetitif bloke eder. Bu hastalarda 6 mg (hatta 12 mg) etkisiz kalabilir → daha yüksek doz (18 mg) veya doğrudan IV Esmolol/Diltiazem/Verapamil gerekebilir. Tersine ağır adenozin toksisitesinde IV Aminofilin (100–250 mg) spesifik antidottur!',
          },
          {
            title: 'Tek Şırınga Tekniği (Single-Syringe Adenosine — Acil Pratiği)',
            detail:
              'Bazı güncel acil tıp çalışmalarında 6 veya 12 mg Adenozin’in tek bir 20 mL SF enjektörü içine çekilip tek hamlede hızlı puşelenmesi, 3-yollu musluklu çift enjektör tekniğine benzer (hatta daha pratik) başarı göstermiştir; ancak her iki yöntemde de temel şart proksimal geniş ven ve 1–2 sn hızlı enjeksiyondur.',
          },
          {
            title: 'Nöroşirürji Anevrizma Kliplemede Geçici Akım Duraklatma (Flow Arrest)',
            detail:
              'Geçici vasküler klip yerleştirilemeyen derin/dev intrakraniyal anevrizmalarda 0,3–0,4 mg/kg IBW hızlı IV Adenozin ile ~30–45 sn geçici asistol sağlanır; cerrah anevrizma boynunu yumuşatıp klipler. Ciddi KAH, ciddi AS, astım, 2./3. derece AV blok kontrendikedir ve indüksiyon öncesi eksternal pacing pedleri mutlaka yapıştırılır!',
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
          title: 'Hücre Zarı & Moleküler Hedef (P1 Pürinerjik GPCR Ailesi: A₁ · A₂A · A₂B · A₃)',
          summary:
            'Adenozin (6-amino-9-β-D-ribofuranozil-9H-pürin), adenin bazının riboz şekerine β-N9-glikozidik bağla bağlandığı endojen bir nükleoziddir. Hücre zarında dört farklı 7-transmembran G-proteini kenetli pürinerjik P1 reseptörüne (A₁, A₂A, A₂B, A₃) bağlanır; kardiyak antiaritmik etki neredeyse tamamen A₁ reseptörü üzerinden, vasküler vazodilatasyon A₂A üzerinden, bronkospazm ise A₂B/A₁ üzerinden gelişir.',
          points: [
            'A₁ Reseptörü (Gi/o — SA Düğüm, AV Düğüm, Atriyum Miyokardı): En yüksek afiniteli reseptördür; antiaritmik etkinin birincil moleküler hedefidir.',
            'A₂A Reseptörü (Gs — Koroner & Periferik Arteriyoler Düz Kas, Trombosit): Adenilat siklazı uyararak güçlü koroner hiperemi (normal koronerde akımı 4–5× artırır!) ve periferik vazodilatasyon (flushing) yapar.',
            'A₂B & A₃ Reseptörleri (Gq/Gs — Bronşiyal Mast Hücreleri & Düz Kas): Astım/KOAH hastalarında mast hücrelerinden histamin, triptaz ve sisteinil lökotrien salınımını tetikleyerek bronkokonstriksiyon oluşturur.',
          ],
        }}
        intracellularSignaling={{
          title: 'Hücre İçi Sinyal Kaskadı & AV Düğüm İyon Kanalı Kilidi',
          summary:
            'AV düğüm nodüler hücrelerinde A₁ reseptör aktivasyonu iki paralel Gi/o yolunu saniyeler içinde devreye sokarak iletiyi durdurur:',
          points: [
            'Direkt Gβγ → Kir3.1 / Kir3.4 (IK,ACh / IK,Ado) Aktivasyonu: Asetilkolin (M₂) ile aynı içe doğrultucu K⁺ kanalını doğrudan açar; hücre dışına K⁺ çıkışıyla zar potansiyeli hiperpolarize olur ve aksiyon potansiyeli eşiğinden uzaklaşır.',
            'Gαi → Adenilat Siklaz İnhibisyonu (cAMP↓ → PKA↓ → ICa,L↓ & If↓): AV düğümde Faz 0 depolarizasyonunu taşıyan L-tipi Ca²⁺ akımını (Cav1.2) ve SA düğümde Faz 4 pacemaker akımını (HCN4 If) baskılar; AV düğüm efektif refrakter periyodunu (ERP) keskin biçimde uzatır.',
            'Atriyal Miyokardda Kısalan Refrakter Periyod (AF İndüksiyon Mekanizması!): Atriyum hücrelerinde IK,Ado aktivasyonu aksiyon potansiyeli süresini (APD) ve atriyal ERP’yi KISALTIR — bu yüzden Adenozin %1–15 olguda paroksismal AF tetikleyebilir (ve WPW’de tehlikeli pre-eksite AF başlatabilir!).',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'AV / SA Düğüm & Koroner Dolaşım → Kardiyovasküler Sistem',
            tissueTarget: 'AV Düğüm (A₁) · SA Düğüm (A₁) · Koroner Arteriyol (A₂A)',
            accent: 'indigo',
            points: [
              'AV Düğüm Seçiciliği: His-Purkinje sistemi ve ventrikül miyokardında (Na⁺ bağımlı hızlı yanıt dokuları!) doğrudan iletim bloğu yapmaz — bu nedenle monomorfik VT’yi sonlandırmaz (yalnızca nadir cAMP-aracılı idiyopatik RVOT VT’yi baskılayabilir!).',
              'Koroner Çalma (Coronary Steal) Mekanizması: Stres testinde sağlıklı koroner arteriyolleri A₂A ile maksimal dilate ederken, sabit darlıklı koroner yatağı zaten maksimal dilate olduğundan akım darlık distalinden sağlıklı bölgeye kayar (sintigrafik perfüzyon defekti!).',
            ],
          },
          {
            systemTitle: 'Bronşiyal Düz Kas & Kemoreseptörler → Solunum Sistemi',
            tissueTarget: 'Mast Hücreleri (A₂B) · Karotis Cisimciği (A₂A) · Vagal C-Lifleri',
            accent: 'sky',
            points: [
              'Dispne Mekanizması (Bronkospazmsız Hastada Bile %17!): Adenozin, karotis cisimciğindeki kemoreseptörleri ve pulmoner vagal C-liflerini doğrudan uyararak bronkospazm olmadan da geçici hava açlığı ve hiperventilasyon hissi yaratır.',
              'Astımda Gerçek Bronkospazm: Hiperreaktif hava yollarında mast hücre mediyatör salınımıyla ağır ekspiratuar obstrüksiyon gelişebilir ve metilksantin (IV Aminofilin) ile hızla geri döner.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: '“Ya Hep Ya Hiç” Eşik Kinetiği & ENT1 Taşıyıcı Doygunluğu',
          summary:
            'Adenozin kademeli hız azaltan bir ilaç değildir — kalbe ulaşan pik bolus konsantrasyonu AV düğüm blok eşiğini aşarsa re-entry devresi tamamen kesilir, eşiğin altında kalırsa hiçbir etki görülmez!',
          points: [
            'Pik Konsantrasyon (Cmax) = Başarı Belirleyicisi: 6 mg’ın 10 saniyede yavaş verilmesi etkisizken, aynı 6 mg’ın 1–2 sn’de proksimal venden + 20 mL SF flush ile verilmesi > %60–75 ilk doz dönüşü sağlar (12 mg ile kümülatif başarı > %90!).',
            'ENT1 İnhibisyonu (Dipiridamol / Tikagrelor): Eritrositlere giriş kapısı kapandığında plazma yarı ömrü saniyelerden dakikalara uzayarak derin sinüs arresti oluşturur.',
          ],
        }}
        clinicalPearls={[
          'Sürekli 12-Derivasyon / Ritim Şeridi Kaydı Olmadan Adenozin Verme: İlaç taşikardiyi sonlandırmasa bile 5 saniyelik AV blok penceresi 2:1 Atriyal Flutter’ın kesin tanısını koydurur — o 5 saniyeyi kaçırırsan tanısal fırsat uçar!',
          'Düzensiz Geniş QRS = Adenozin YASAK: Pre-eksite WPW AF’de AV düğümü kapatıp aksesuar yolu serbest bırakarak anında VF tetikler.',
          'Buzdolabı Kristalizasyonu: Adenozin soğukta kristalleşir; acil arabası oda sıcaklığında saklanmalıdır.',
        ]}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Adenozin"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Dipiridamol (ENT1 Adenozin Geri Alım İnhibitörü)',
            mechanism: 'Eritrosit ve Endotel Hücrelerine Adenozin Alımının (ENT1) Güçlü Blokajı',
            clinicalEffect: 'Adenozin etkisi ~4 kat potansiyalize olur; uzamış refrakter asistol, tam AV blok ve şiddetli hipotansiyon gelişebilir.',
            management: 'Mümkünse Adenozin yerine alternatif (Esmolol/Diltiazem/Kardiyoversiyon) seçin; zorunluysa başlangıç dozunu ≤ 3 mg (hatta 1–1,5 mg) düzeyine indirin ve pacing hazır bulundurun.',
          },
          {
            severity: 'D',
            agent: 'Karbamazepin',
            mechanism: 'Aditif AV/SA Düğüm İleti Baskılanması & Sodyum Kanal Etkileşimi',
            clinicalEffect: 'Yüksek dereceli AV blok ve uzamış sinüs duraklaması riski belirgin artar.',
            management: 'Başlangıç dozunu 3 mg IV’ye düşürün (AHA ACLS önerisi!) ve sürekli EKG / pacing hazırlığı ile uygulayın.',
          },
          {
            severity: 'D',
            agent: 'Tikagrelor (Brilinta®)',
            mechanism: 'ENT1 Adenozin Geri Alım İnhibisyonu (Endojen & Ekzojen Adenozin ↑)',
            clinicalEffect: 'Uzamış bradikardi/ventriküler duraklama ve belirgin dispne potansiyalizasyonu.',
            management: '3 mg azaltılmış başlangıç dozu ile dikkatle uygulayın; uzamış duraklama açısından monitörize edin.',
          },
          {
            severity: 'D',
            agent: 'Teofilin · Aminofilin · Yüksek Doz Kafein (Metilksantinler)',
            mechanism: 'P1 (A₁ / A₂A / A₂B) Reseptörlerinde Kompetitif Antagonizma',
            clinicalEffect: 'Standart 6 mg ve 12 mg Adenozin dozları tamamen etkisiz kalabilir (stres testinde yalancı negatif sonuç!).',
            management: 'Daha yüksek doz (18 mg) veya alternatif hız/ritim kontrolü (Esmolol/Diltiazem/Kardiyoversiyon) gerekir; tersine ağır adenozin yan etkilerinde IV Aminofilin antidottur.',
          },
          {
            severity: 'C',
            agent: 'Digoksin · Verapamil · Diltiazem · β-Blokerler · Amiodaron',
            mechanism: 'Aditif AV Düğüm Depresyonu (Digoksin/Verapamil ile Nadir VF Bildirimi)',
            clinicalEffect: 'Geçici AV bloğun ve post-konversiyon bradikardinin hafifçe uzaması.',
            management: 'Kontrendike değildir; standart sürekli EKG ve defibrilatör hazırlığı ile güvenle uygulanabilir.',
          },
        ]}
        references={[
          {
            authors: 'Brugada J, Katritsis DG, Arbelo E, et al.',
            title: '2019 ESC Guidelines for the management of patients with supraventricular tachycardia.',
            journal: 'European Heart Journal',
            year: 2020,
            note: 'Stabil düzenli dar QRS SVT’de 1. basamak IV Adenozin (6 → 12 → 18 mg, Sınıf I), pre-eksite AF’de kontrendikasyon (Sınıf III) ve gebelikte 1. tercih.',
          },
          {
            authors: 'Page RL, Joglar JA, Caldwell MA, et al.',
            title: '2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia.',
            journal: 'Circulation',
            year: 2016,
            note: 'SVK, Dipiridamol, Karbamazepin ve kalp nakli hastalarında 3 mg başlangıç dozu; tanısal 2:1 flutter açığa çıkarma protokolü.',
          },
          {
            authors: 'Panchal AR, Bartos JA, Cabañas JG, et al.',
            title: '2020 AHA Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (Adult & Pediatric SVT).',
            journal: 'Circulation',
            year: 2020,
            note: 'Erişkin 6 → 12 mg ve pediatrik PALS 0,1 → 0,2 mg/kg (maks 6 / 12 mg) hızlı IV/IO bolus + SF flush standartları.',
          },
          {
            authors: 'Bebawy JF, Gupta DK, Bendok BR, et al.',
            title: 'Adenosine-induced flow arrest to facilitate intracranial aneurysm clip ligation: dose-response data and safety profile.',
            journal: 'Anesthesia & Analgesia',
            year: 2010,
            note: 'İntrakraniyal anevrizma kliplemede 0,3–0,4 mg/kg IBW IV Adenozin ile ~45 sn geçici akım duraklatması güvenlik verileri.',
          },
          {
            authors: 'TİTCK KÜB — Vem İlaç / Abfen Farma.',
            title: 'Adozin® 6 mg/2 mL & 10 mg/2 mL · Adenosin-L.M.® 5 mg/mL · Adenotek® 6 mg/2 mL Kısa Ürün Bilgileri (KÜB).',
            journal: 'TİTCK',
            year: 2024,
            note: 'Türkiye piyasasındaki 3 mg/mL ve 5 mg/mL ampul konsantrasyonları, 50 mg/10 mL stres flakonu, oda sıcaklığında saklama ve IV Aminofilin kurtarma notu.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/adenosine.html"
        medscapeUrl="https://reference.medscape.com/drug-interactionchecker"
      />
    </div>
  );
};
