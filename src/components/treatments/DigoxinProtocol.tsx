import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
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
import { STANDALONE_ORGAN_PART1 } from '../../data/organImpairment/standaloneOrganPart1';

interface Props {
  isDark: boolean;
}

type DigoxinTabId = 'iv_loading' | 'renal_maint' | 'digifab_calc' | 'ecg_anesthesia';
type RenalTierId = 'egfr_60' | 'egfr_30_59' | 'egfr_lt_30';
type FabCalcMode = 'by_level' | 'by_ingested';

export const DigoxinProtocol: React.FC<Props> = ({ isDark }) => {
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const [activeTab, setActiveTab] = useState<DigoxinTabId>('iv_loading');
  const [ibwKg, setIbwKg] = useState<number>(70);
  const [renalTier, setRenalTier] = useState<RenalTierId>('egfr_60');
  const [hasPgpInhibitor, setHasPgpInhibitor] = useState<boolean>(false);

  // DigiFab hesaplayıcı state
  const [fabMode, setFabMode] = useState<FabCalcMode>('by_level');
  const [serumLevel, setSerumLevel] = useState<number>(4.5);
  const [ingestedMg, setIngestedMg] = useState<number>(5.0);

  const ibwSliderId = useId();
  const levelSliderId = useId();
  const ingestedSliderId = useId();

  const calc = useMemo(() => {
    // IV Dijitalizasyon: normal 8–12 mcg/kg IBW (pratik 0,75–1,0 mg); eGFR<30 veya yaşlıda 6–8 mcg/kg (0,5–0,75 mg)
    const targetMcgKg = renalTier === 'egfr_lt_30' ? 7 : renalTier === 'egfr_30_59' ? 8.5 : 10;
    const rawTotalMg = (ibwKg * targetMcgKg) / 1000;
    const totalLoadMg =
      renalTier === 'egfr_lt_30'
        ? Math.min(0.75, Math.max(0.5, Math.round(rawTotalMg * 8) / 8))
        : Math.min(1.0, Math.max(0.5, Math.round(rawTotalMg * 4) / 4));

    const firstDoseMg = totalLoadMg >= 0.75 ? 0.5 : 0.25;
    const remainMg = Number(Math.max(0, totalLoadMg - firstDoseMg).toFixed(3));
    const secondDoseMg = remainMg > 0.25 ? 0.25 : remainMg;
    const thirdDoseMg = Number(Math.max(0, remainMg - secondDoseMg).toFixed(3));

    // Digoxin-Assos® 0,5 mg / 2 mL = 0,25 mg/mL (1 mL = 0,25 mg; 2 mL = 0,5 mg!)
    const toAmpMl = (mg: number) => mg / 0.25;

    // İdame önerisi
    let maintOral = '0,125 – 0,25 mg / gün PO (½ – 1 tablet)';
    let maintIv = '0,10 – 0,20 mg / gün IV (0,4 – 0,8 mL)';
    let steadyState = '7 – 10 gün (t½ ~36–48 sa)';

    if (renalTier === 'egfr_30_59' || hasPgpInhibitor) {
      maintOral = '0,125 mg / gün PO (½ tablet · P-gp varsa 0,0625–0,125 mg!)';
      maintIv = '0,10 mg / gün IV (0,4 mL)';
      steadyState = '10 – 14 gün (t½ ~2–3 gün)';
    }
    if (renalTier === 'egfr_lt_30') {
      maintOral = hasPgpInhibitor
        ? '0,0625 mg gün aşırı PO / KAÇININ (Sık TDM!)'
        : '0,0625 mg/gün veya 0,125 mg gün aşırı (q48h) PO';
      maintIv = '0,05 – 0,10 mg q48h IV (0,2 – 0,4 mL)';
      steadyState = '15 – 25 gün (t½ 3,5–5 gün!)';
    }

    // DigiFab® flakon hesabı (1 flakon = 40 mg Fab ≈ 0,5 mg digoksin bağlar; serum formülünde TBW kullanılır; oral tablet faktörü 0,8, IV/sıvı kapsül 1,0)
    const rawVialsLevel = (serumLevel * ibwKg) / 100;
    const rawVialsIngested = (ingestedMg * 0.8) / 0.5;
    const fabVials = Math.max(1, Math.ceil(fabMode === 'by_level' ? rawVialsLevel : rawVialsIngested));

    return {
      totalLoadMg,
      firstDoseMg,
      secondDoseMg,
      thirdDoseMg,
      firstDoseMl: toAmpMl(firstDoseMg),
      secondDoseMl: toAmpMl(secondDoseMg),
      thirdDoseMl: toAmpMl(thirdDoseMg),
      maintOral,
      maintIv,
      steadyState,
      rawVialsLevel,
      rawVialsIngested,
      fabVials,
    };
  }, [ibwKg, renalTier, hasPgpInhibitor, fabMode, serumLevel, ingestedMg]);

  const fmt = (val: number, digits = 2) => val.toFixed(digits).replace('.', ',');

  const copySummaryText = useMemo(() => {
    if (activeTab === 'iv_loading') {
      return [
        `DİGOKSİN (DIGOXIN-ASSOS® 0,5 mg/2 mL = 0,25 mg/mL) IV YÜKLEME ORDER — IBW ${ibwKg} kg`,
        `• 24 Saatlik Toplam Hedef Yükleme: ${fmt(calc.totalLoadMg, calc.totalLoadMg % 0.25 !== 0 ? 3 : 2)} mg IV (Böbrek grubu: ${renalTier === 'egfr_60' ? 'eGFR ≥ 60' : renalTier === 'egfr_30_59' ? 'eGFR 30–59' : 'eGFR < 30 / Yaşlı'})`,
        `• 1. Doz (0. saat): ${fmt(calc.firstDoseMg)} mg IV (${fmt(calc.firstDoseMl, 1)} mL) — ≥ 4× SF/D5W ile sulandırıp 10–15 dk’da YAVAŞ ver!`,
        `• 2. Doz (6. saat): ${fmt(calc.secondDoseMg)} mg IV (${fmt(calc.secondDoseMl, 1)} mL)${calc.thirdDoseMg > 0 ? ` · 3. Doz (12. saat): ${fmt(calc.thirdDoseMg, calc.thirdDoseMg === 0.125 ? 3 : 2)} mg IV (${fmt(calc.thirdDoseMl, 1)} mL)` : ''}`,
        '• Zorunlu Şartlar: K⁺ > 4,0 mEq/L, Mg²⁺ > 2,0 mg/dL, Pre-eksite WPW AF YOK, AV blok/SSS YOK!',
      ].join('\n');
    }
    if (activeTab === 'renal_maint') {
      return [
        `DİGOKSİN İDAME & TDM ORDER — IBW ${ibwKg} kg`,
        `• Önerilen Oral İdame: ${calc.maintOral}`,
        `• Eşdeğer IV İdame (%80): ${calc.maintIv}`,
        `• Kararlı Durum: ${calc.steadyState} · Hedef Çukur Serum Düzeyi: HFrEF 0,5–0,9 ng/mL (AF < 1,2 ng/mL)`,
        '• TDM Kuralı: Kan örneği son dozdan EN AZ 6–8 saat sonra (tercihen bir sonraki dozdan hemen önce) alınmalıdır!',
      ].join('\n');
    }
    if (activeTab === 'digifab_calc') {
      return [
        `DİGİFAB® (DİGOKSİN İMMÜN FAB) ACİL ANTİDOT HESABI (TBW ${ibwKg} kg)`,
        fabMode === 'by_level'
          ? `• Serum Düzeyine Göre (${fmt(serumLevel, 1)} ng/mL × ${ibwKg} kg TBW / 100 = ${fmt(calc.rawVialsLevel, 1)}): ${calc.fabVials} FLAKON IV (100 mL SF içinde 30 dk; arrestte hızlı bolus)`
          : `• Alınan Oral Tablet Dozuna Göre (${fmt(ingestedMg, 1)} mg × 0,8 / 0,5 = ${fmt(calc.rawVialsIngested, 1)}; IV/sıvı kapsülde faktör 1,0!): ${calc.fabVials} FLAKON IV (100 mL SF içinde 30 dk)`,
        '• Ampirik Kritik Doz (FDA / AHA 2023): Akut arrest/bilinmeyen aşırı doz 10 flakon IV hızlı bolus (yanıt yoksa 10 flakon tekrar) · Kronik erişkin 6 flakon · < 20 kg çocuk 1 flakon!',
        '• Uyarı: DigiFab sonrası rutin serum digoksin düzeyi BAKILMAZ (total bağlı+serbest ölçer, yalancı yüksek çıkar!); 12–24 sa rebound izle!',
      ].join('\n');
    }
    return [
      'DİGOKSİN PERİOPERATİF ANESTEZİ & EKG GÜVENLİK ÖZETİ',
      '• Salvador Dalí ST depresyonu = tedavi etkisi; Bidireksiyonel VT, PAT+Blok, Regülarize AF = TOKSİSİTE!',
      '• İntraop hiperventilasyon (hipokalemi) ve Süksinilkolin’den kaçın; K⁺ > 4,0 mEq/L, Mg²⁺ > 2,0 mg/dL koru!',
      '• Toksik hastada elektif kardiyoversiyon YASAK (acilse düşük enerji 25–50 J + Lidokain/DigiFab)!',
    ].join('\n');
  }, [activeTab, ibwKg, calc, renalTier, fabMode, serumLevel, ingestedMg]);

  return (
    <div className="space-y-6">
      {/* 1. HIZLI GEZİNTİ ÇUBUĞU */}
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Etki Mekanizması' },
          { id: 'sec-pkpd', label: 'PK / Renal t½' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'Yükleme & DigiFab®' },
          { id: 'sec-tr-preparat', label: 'TR Formları (0,5 mg!)' },
          { id: 'sec-uyumluluk', label: 'Uygulama & Sulandırma' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Toksisite & Yan Etki' },
          { id: 'sec-ozel-durumlar', label: 'Anestezi · EKG · K⁺' },
          { id: 'sec-derin-pd', label: 'Derin PD & DIG' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      {/* 2. ISMP HIGH-ALERT & TALL-MAN GÜVENLİĞİ */}
      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="digOXIN (DİGOKSİN)"
        confusionRiskWith="0,5 mg / 2 mL ampulü 0,25 mg sanma (2× doz hatası!) · 0,5 mg/mL damla · digitoxin"
        criticalAlerts={[
          'DAR TERAPÖTİK ARALIK & BÖBREK BİRİKİMİ: Modern hedef HFrEF’te 0,5–0,9 ng/mL (AF < 1,2 ng/mL)! DIG post-hoc analizinde ≥ 1,2 ng/mL mortaliteyi ARTIRMIŞTIR! %70–80 böbrekten değişmeden atıldığı için ABH/KBY’de t½ 3,5–5 güne uzar ve HEMODİYALİZLE ATILMAZ!',
          'HİPOKALEMİ · HİPOMAGNEZEMİ · HİPERKALSEMİ = NORMAL DÜZEYDE BİLE ÖLÜMCÜL TOKSİSİTE! K⁺ ve Digoksin Na⁺/K⁺-ATPaz pompasında aynı bağlanma bölgesi için yarışır → diüretik, diyaliz veya intraop hiperventilasyona bağlı hipokalemi anında ölümcül dijital aritmisi (Bidireksiyonel VT, PAT+Blok, tam AV blok) tetikler!',
          'TÜRKİYE AMPUL TUZAĞI (1 AMPUL = 0,5 mg / 2 mL!): Digoxin-Assos® ampulü 0,25 mg DEĞİL 0,5 mg (500 mcg) içerir! 0,25 mg vermek için 1 mL (yarım ampul!), 0,125 mg için 0,5 mL çekilir; 0,5 mg/mL oral damla ise çok konsantredir (1 mL = 500 mcg)!',
          'PRE-EKSİTE WPW AF (SINIF III ZARARLI!) & P-gp İLAÇ ETKİLEŞİMLERİ: Pre-eksite WPW AF’de aksesuar yol refrakterliğini kısaltıp ani VF yapar! Amiodaron, Verapamil, Klaritromisin, İtrakonazol veya Kinidin başlandığında Digoksin dozu DERHAL %50 AZALTILMALIDIR!',
        ]}
        antidoteOrRescue="SPESİFİK ANTİDOT: DİGOKSİN İMMÜN FAB (DIGIFab® — 1 flakon = 40 mg Fab ≈ 0,5 mg digoksini bağlar!). ENDİKASYONLAR: Yaşamı tehdit eden aritmi (VT/VF, semptomatik ağır bradikardi/tam AV blok), akut zehirlenmede K⁺ > 5,0–5,5 mEq/L, erişkin > 10 mg (çocuk > 4 mg) alım veya serum > 10 ng/mL. DOZ (FDA / AHA 2023): Flakon = (Serum ng/mL × TBW kg) / 100 veya (Alınan mg × 0,8 [oral tablet; IV/sıvı kapsülde 1,0]) / 0,5. Ampirik doz: Akut arrest / bilinmeyen aşırı dozda 10 flakon IV hızlı bolus (yanıt yoksa 10 flakon tekrar); kronik erişkin 6 flakon (30 dk infüzyon); < 20 kg çocuk 1 flakon. YANINDA: K⁺/Mg²⁺ düzelt (hipokalemide!), Lidokain/Fenitoin (ventriküler aritmi), Atropin/Pacing. HEMODİYALİZ ETKİSİZDİR; akut hiperkalemide IV Kalsiyumdan kaçınılıp DigiFab + İnsülin/Dekstroz verilir!"
      />

      {/* 3. KİMLİK & KLİNİK ÖZET HEADER */}
      <section
        id="sec-ozet"
        className={`scroll-mt-20 p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-purple-950/25 to-slate-900 border-purple-500/30'
            : 'bg-gradient-to-br from-white via-purple-50/70 to-white border-purple-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/15">
              Antiaritmik (Sınıf V) · Kardiyak Glikozid · Na⁺/K⁺-ATPaz İnhibitörü
            </span>
            <span aria-hidden="true">·</span>
            <span>Digoxin-Assos® 0,5 mg/2 mL IV · 0,25 mg Tablet · 0,5 mg/mL Damla</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C01AA05</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Digoksin (Digoxin-Assos®) Monografisi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> Hem{' '}
            <strong>pozitif inotropik</strong> (miyokard Na⁺/K⁺-ATPaz blokajı → hücre içi Ca²⁺↑) hem de{' '}
            <strong>negatif kronotropik/dromotropik</strong> (güçlü santral vagal uyarı → AV düğüm yavaşlaması) etki
            gösteren tek oral/IV antiaritmik ajandır. <strong>Hipotansiyon yapmadan</strong> hız kontrolü sağladığı için{' '}
            <strong>HFrEF (LVEF &lt; %40) + hızlı AF</strong>, hipotansif/sedanter YBÜ hastaları ve gebelikte AF hız
            kontrolünde benzersiz bir niş doldurur — ancak <strong>dar terapötik penceresi (0,5–0,9 ng/mL)</strong>,{' '}
            <strong>böbrek birikimi</strong> ve <strong>hipokalemi duyarlılığı</strong> nedeniyle sıkı takip gerektirir.
          </p>
        </div>

        {/* Hızlı Özet Metrik Kartları */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-purple-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              IV Yükleme (Digoxin-Assos®)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              0,25–0,5 → 0,25 q6h (0,75–1 mg)
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              1 ampul = 0,5 mg/2 mL (0,25 = 1 mL!)
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-purple-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Hedef Serum (TDM · ≥ 6–8 sa)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              0,5 – 0,9 ng/mL (AF &lt; 1,2)
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              ≥ 1,2 ng/mL mortalite ↑ · &gt; 2 Toksik
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-purple-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Renal &amp; Elektrolit Tuzağı
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              %75 Renal · K⁺/Mg²⁺ ↓ = Toksisite
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Anüride t½ 4–5 gün · HD ile ATILMAZ!
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-purple-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Antidot &amp; Kritik Yasaklar
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              DigiFab® · WPW &amp; HOCM ✕
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Amiodaron/Verapamil: Dozu −%50!
            </div>
          </div>
        </div>
      </section>

      {/* 4. ETKİ MEKANİZMASI */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Kardiyak miyosit zarındaki Na⁺/K⁺-ATPaz pompasının α-alt birimine (K⁺ ile yarışarak!) bağlanıp pompayı inhibe eder. Hücre içi Na⁺ yükselir → Na⁺/Ca²⁺ değiştiricisi (NCX) üzerinden Ca²⁺ çıkışı azalır → sarkoplazmik retikulum Ca²⁺ deposu artar ve pozitif inotropi oluşur. Eşzamanlı olarak santral parasempatik (vagal) tonusu belirgin artırıp sempatik aktiviteyi azaltarak AV düğüm iletimini yavaşlatır ve AV refrakter periyodunu uzatır."
        pillars={[
          {
            title: 'Hipotansiyon Yapmadan Hız Kontrolü (Vagotonik AV Blok + Pozitif İnotropi)',
            detail:
              'β-bloker ve KKB’lerin aksine kan basıncını düşürmez ve miyokardı deprese etmez! Bu özelliği sayesinde HFrEF (LVEF < %40) + hızlı AF ve sınırda tansiyonlu YBÜ hastalarında eşsiz bir tamamlayıcıdır.',
          },
          {
            title: 'İstirahat vs Egzersiz / Yüksek Sempatik Tonus Sınırı!',
            detail:
              'Hız kontrolü esasen vagal tonus üzerinden olduğu için istirahat ve sedatize YBÜ hastalarında etkilidir; ancak yüksek sempatik deşarjda (sepsis, ağrı, cerrahi stres, ateş, egzersiz) vagal etki aşılır ve tek başına yetersiz kalır!',
          },
          {
            title: 'K⁺ Yarışması & Gecikmiş Ard-Depolarizasyon (DAD — Toksisite Mekanizması)',
            detail:
              'Aşırı Na⁺/K⁺-ATPaz inhibisyonu (veya hipokalemi) hücre içinde aşırı Ca²⁺ yüklenmesi yaratarak geç ard-depolarizasyonlara (DAD) ve klasik dijital aritmilerine (Bidireksiyonel VT, PAT+Blok, PVC bigemini) neden olur.',
          },
        ]}
      />

      {/* 5. FARMAKOKİNETİK (ADME) AKORDİYON */}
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
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-purple-500/15 text-purple-600 dark:text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME), P-gp Taşıyıcısı &amp; TDM Zamanlama Kuralı</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-purple-500/15 text-purple-700 dark:text-purple-300">
                  Tepe 1–4 sa · t½ 36–48 sa (Anüri 4–5 g) · Renal %75
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Yavaş doku dağılım fazı (6–8 sa!), iskelet kasına yoğun bağlanma (IBW bazlı!), P-gp bağımlı renal sekresyon ve %80 IV/PO dönüşümü.
              </p>
            </div>
          </div>
          {pkOpen ? <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
        </button>

        {pkOpen && (
          <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mt-4">
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  IV Başlangıç / Tepe Etki
                </span>
                <span className="text-base font-bold font-mono text-purple-600 dark:text-purple-400 mt-1 block">
                  5–30 dk · Tepe 1–4 sa
                </span>
                <span className="text-[10px] text-slate-400">Acil hızlı dönüşte yavaştır!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon t½
                </span>
                <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                  36–48 sa (Anüri 4–5 g)
                </span>
                <span className="text-[10px] text-slate-400">Kararlı durum: 7–14 gün</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Dağılım Hacmi &amp; Biyoyararlanım
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  Vd 5–10 L/kg · PO %70–80
                </span>
                <span className="text-[10px] text-slate-400">IV = PO × 0,8 · IBW bazlı!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Atılım &amp; Diyaliz
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  Renal %70–80 · HD &lt; %3
                </span>
                <span className="text-[10px] text-slate-400">P-gp substratı (CYP değil!)</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>6–8 Saatlik Dağılım Fazı Tuzağı (TDM Zamanlaması):</strong> IV veya oral digoksin verildikten
                sonra ilacın iskelet kası ve miyokarda dengelenmesi <strong>6–8 saat</strong> sürer. Bu süre dolmadan
                alınan serum digoksin düzeyi yalancı biçimde çok yüksek çıkar ve gereksiz/yanlış kararlara yol açar →
                serum düzeyi daima son dozdan <strong>≥ 6–8 saat sonra</strong> (tercihen sonraki dozdan hemen önce
                trough) alınmalıdır!
              </p>
              <p>
                <strong>Neden Obezitede Yağsız Vücut Ağırlığı (IBW) Kullanılır?</strong> Digoksin yağ dokusuna neredeyse
                hiç dağılmaz; esasen <strong>iskelet kasına</strong> bağlanır. Bu nedenle doz hesabında TBW değil{' '}
                <strong>IBW (İdeal Vücut Ağırlığı)</strong> kullanılır; tersine yaşlı/sarkopenik veya KBY’li hastada kas
                kütlesi ve Na⁺/K⁺-ATPaz sayısı azaldığından Vd küçülür ve daha düşük doz gerekir!
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 6. KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Ventriküler Fibrilasyon (VF) veya Dijital Toksisitesi Şüphesi (mevcut toksik aritmide kesinlikle kontrendike!).',
          'Pre-eksite Atriyal Fibrilasyon / Flutter (WPW Sendromu — "FBI"): ESC 2024 & ACC/AHA Sınıf III (ZARARLI)! Digoksin AV düğümü yavaşlatırken aksesuar yolun (Kent demeti) refrakter periyodunu KISALTIR → ani ölümcül Ventriküler Fibrilasyon (VF)!',
          '2. veya 3. Derece AV Blok · Hasta Sinüs Sendromu (SSS — çalışan kalıcı/geçici pacemaker yokluğunda).',
          'Hipertrofik Obstrüktif Kardiyomiyopati (HOCM / İHSS — pozitif inotropi sol ventrikül çıkış yolu obstrüksiyonunu ağırlaştırır!) ve Kardiyak Amiloidoz (amiloid fibrillerine bağlanıp normal serum düzeyinde ağır toksisite yapar!).',
          'Ağır Düzeltilmemiş Hipokalemi (< 3,5 mEq/L), Hipomagnezemi veya Hiperkalsemi (akut yükleme öncesi mutlaka düzeltilmelidir!).',
        ]}
        relativeItems={[
          'Akut Miyokard İnfarktüsü (MVO₂’yi artırıp iskemik miyokardda ventriküler aritmileri tetikleyebilir — akut MI’da yalnızca refrakter HFrEF + hızlı AF’de son çare düşünülür).',
          'Konstrüktif Perikardit, Restriktif Kardiyomiyopati, Kor Pulmonale ve Hipoksemi (miyokard dijital duyarlılığı artmıştır).',
          'Hipotiroidi (klirens düşer, toksisite riski artar — doz azaltılır; Hipertiroidide ise direnç gelişir!).',
          'Ağır KBY / SDBY (eGFR < 30 mL/dk) ve yaşlı/sarkopenik (> 70–75 y) hastalar (mutlak kontrendike değil ama çok düşük doz + sık TDM şart!).',
        ]}
        clinicalNote="DÜZENSİZ RİTİMLİ (AF) BİR HASTANIN NABZI DİGOKSİN ALTINDA ANİDEN DÜZENLİ VE YAVAŞ/NORMAL HIZA (ör. 50–70/dk) DÖNERSE SİNÜSE DÖNDÜ SANMA! P dalgası yoksa bu klasik 'Regülarize AF'dir (Tam AV blok + hızlanmış kavşak ritmi) = ACİL DİJİTAL TOKSİSİTESİ!"
      />

      {/* 7. KLİNİK ENDİKASYONLAR & KILAVUZ DOZLARI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri (ESC 2024 · AHA HF 2022 · DIG)"
        icon={<BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">Yükleme: 0,75–1 mg · İdame: 0,125–0,25 mg</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-purple-500 shrink-0" />
                Hızlı Ventrikül Yanıtlı AF / Flutter (HFrEF · Hipotansiyon · YBÜ)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-purple-500/20 text-purple-700 dark:text-purple-300 shrink-0">
                ESC 2024 Sınıf I
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Akut IV Yükleme (8–12 mcg/kg IBW):</strong> <strong>0,25–0,5 mg IV</strong> (≥ 5–15 dk yavaş) → 6 saatte bir <strong>0,25 mg</strong> × 2 (24 sa toplam 0,75–1,0 mg; maks 1,5 mg). KBY/yaşlıda yüklemeyi <strong>0,5–0,75 mg</strong> ile sınırla! β-blokerle kombine edildiğinde mükemmel sinerji sağlar.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-500 shrink-0" />
                Kronik Semptomatik HFrEF (LVEF ≤ %40 — DIG Çalışması)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
                AHA 2022 Sınıf IIb
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Optimal GDMT’ye (ARNI/ACEi + β-bloker + MRA + SGLT2i) rağmen semptomatik kalan HFrEF’te hastane yatışlarını %28 azaltır (tüm nedenli mortalite nötr). <strong>Yükleme yapmadan</strong> doğrudan <strong>0,125–0,25 mg/gün PO</strong> (yaşlı/KBY’de 0,125 mg/gün veya gün aşırı) başlanır; hedef serum <strong>0,5–0,9 ng/mL</strong>!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-sky-500 shrink-0" />
                Gebelikte Maternal AF / Fetal SVT Tedavisi
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                HRS 2023 · Sınıf IIa
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Gebelikte kalıcı AF hız kontrolünde β-blokerlerle (Metoprolol/Propranolol) birlikte en güvenli 1. basamak ajanlardandır; ayrıca transplasental geçişiyle hidropssuz <strong>fetal SVT’de</strong> de 1. basamak maternal tedavi olarak kullanılır.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Ne Zaman Digoksin Yetersiz Kalır?
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                Klinik Sınır
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Tepe etkisi <strong>1–4 saat</strong> sürdüğünden acil dakikalık hız kontrolü gerektiren anstabil/semptomatik AF’de veya ağır sepsis / tiroid fırtınası / postop ağrı gibi <strong>yüksek sempatik tonuslu</strong> durumlarda tek başına yetersizdir (Esmolol/Metoprolol/Diltiazem/Amiodaron gerekir).
            </p>
          </div>
        </div>

        {/* Pediatrik Dijitalizasyon & İdame Doz Tablosu */}
        <div className={`mt-4 p-4 rounded-xl border text-xs ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-bold text-slate-900 dark:text-white">
              Pediatrik Dijitalizasyon (Toplam Yükleme · TDD) &amp; İdame Doz Tablosu (mcg/kg)
            </span>
            <span className="text-[11px] font-mono text-purple-600 dark:text-purple-400">
              Yükleme: ½ (0. sa) → ¼ (8. sa) → ¼ (16. sa) · İdame: q12h bölünmüş (&lt;10 y)
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`border-b text-[11px] ${isDark ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                  <th className="py-1.5 pr-3">Yaş Grubu</th>
                  <th className="py-1.5 pr-3 font-mono">Toplam Yükleme (PO)</th>
                  <th className="py-1.5 pr-3 font-mono">Toplam Yükleme (IV)</th>
                  <th className="py-1.5 pr-3 font-mono">Günlük İdame (PO)</th>
                  <th className="py-1.5 font-mono">Günlük İdame (IV)</th>
                </tr>
              </thead>
              <tbody className={`divide-y font-mono tabular-nums ${isDark ? 'divide-slate-800 text-slate-200' : 'divide-slate-200 text-slate-700'}`}>
                <tr>
                  <td className="py-1.5 pr-3 font-sans font-semibold">Prematüre Yenidoğan</td>
                  <td className="py-1.5 pr-3">20 mcg/kg</td>
                  <td className="py-1.5 pr-3">15 mcg/kg</td>
                  <td className="py-1.5 pr-3">5 mcg/kg/gün</td>
                  <td className="py-1.5">3–4 mcg/kg/gün</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 font-sans font-semibold">Term Yenidoğan (0–1 ay)</td>
                  <td className="py-1.5 pr-3">30 mcg/kg</td>
                  <td className="py-1.5 pr-3">20–25 mcg/kg</td>
                  <td className="py-1.5 pr-3">8–10 mcg/kg/gün</td>
                  <td className="py-1.5">6–8 mcg/kg/gün</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 font-sans font-semibold">Süt Çocuğu (1 ay – 2 yaş)</td>
                  <td className="py-1.5 pr-3">40–50 mcg/kg</td>
                  <td className="py-1.5 pr-3">30–40 mcg/kg</td>
                  <td className="py-1.5 pr-3">10–12 mcg/kg/gün</td>
                  <td className="py-1.5">7,5–9 mcg/kg/gün</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 font-sans font-semibold">Çocuk (2 – 10 yaş)</td>
                  <td className="py-1.5 pr-3">30–40 mcg/kg</td>
                  <td className="py-1.5 pr-3">20–30 mcg/kg</td>
                  <td className="py-1.5 pr-3">8–10 mcg/kg/gün</td>
                  <td className="py-1.5">6–8 mcg/kg/gün</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-3 font-sans font-semibold">Adolesan (&gt; 10 yaş)</td>
                  <td className="py-1.5 pr-3">10–15 mcg/kg (maks 1 mg)</td>
                  <td className="py-1.5 pr-3">8–12 mcg/kg (maks 1 mg)</td>
                  <td className="py-1.5 pr-3">2,5–5 mcg/kg/gün (q24h)</td>
                  <td className="py-1.5">2–3 mcg/kg/gün (q24h)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            <strong>Pediatrik Konsantrasyon Uyarısı:</strong> TR Digoxin-Assos® oral damlası <strong>500 mcg/mL</strong> (0,5 mg/mL) konsantrasyonundadır; tüberkülin enjektörüyle çift kontrol yapılmadan verilmez ve toplam pediatrik yükleme erişkin tavanını (1 mg) asla aşmaz!
          </p>
        </div>
      </MonographAccordionSection>

      {/* 8. İNTERAKTİF YÜKLEME, RENAL İDAME, DİGİFAB & EKG HESAPLAYICISI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Digoksin Yükleme (mL), Renal İdame & DigiFab® Antidot Hesaplayıcısı"
        subtitle="Digoxin-Assos® 0,5 mg/2 mL hacim hesabı · eGFR & P-gp idame · DigiFab® flakon · Dijital EKG & Anestezi"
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
            Türkiye IV ampulü: <strong className="font-mono">Digoxin-Assos® 0,5 mg / 2 mL (0,25 mg/mL)</strong> — <strong>0,25 mg = 1,0 mL (YARIM AMPUL!)</strong>
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('iv_loading');
                setIbwKg(70);
                setRenalTier('egfr_60');
                setHasPgpInhibitor(false);
                setFabMode('by_level');
                setSerumLevel(4.5);
                setIngestedMg(5.0);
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

        {/* 4 Klinik Mod Sekmesi */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'iv_loading', label: '1. Akut IV Yükleme (mL)' },
              { id: 'renal_maint', label: '2. eGFR & P-gp İdame / TDM' },
              { id: 'digifab_calc', label: '3. DigiFab® Antidot Hesabı' },
              { id: 'ecg_anesthesia', label: '4. EKG (Dalí vs Toksik) & Anestezi' },
            ] as { id: DigoxinTabId; label: string }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-xs'
                      : 'bg-purple-600 text-white border-purple-600 shadow-xs'
                    : isDark
                    ? 'bg-slate-800/70 text-slate-300 border-slate-700 hover:bg-slate-800'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ORTAK IBW & BÖBREK KONTROLÜ (Mod 1, 2, 3 için) */}
        {activeTab !== 'ecg_anesthesia' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={ibwSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {activeTab === 'digifab_calc'
                    ? 'Toplam Vücut Ağırlığı (TBW — DigiFab® formülünde TBW kullanılır!):'
                    : 'İdeal / Yağsız Vücut Ağırlığı (IBW — Obezitede TBW Değil!):'}
                </label>
                <span className="text-lg font-black font-mono text-purple-600 dark:text-purple-400">
                  {ibwKg} kg
                </span>
              </div>
              <input
                id={ibwSliderId}
                type="range"
                min={40}
                max={105}
                step={5}
                value={ibwKg}
                onChange={(e) => setIbwKg(Number(e.target.value))}
                className="w-full mt-2 accent-purple-600 cursor-pointer"
              />
            </div>

            {activeTab !== 'digifab_calc' && (
              <div className={`p-4 rounded-xl border space-y-2.5 ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Böbrek Fonksiyonu (eGFR) &amp; P-gp Durumu:</span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'egfr_60', label: 'eGFR ≥ 60' },
                      { id: 'egfr_30_59', label: 'eGFR 30–59' },
                      { id: 'egfr_lt_30', label: 'eGFR < 30 / HD / ≥ 70 y' },
                    ] as { id: RenalTierId; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRenalTier(r.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        renalTier === r.id
                          ? 'bg-purple-600 text-white border-purple-600'
                          : isDark
                          ? 'bg-slate-900 text-slate-300 border-slate-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setHasPgpInhibitor((v) => !v)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      hasPgpInhibitor
                        ? 'bg-amber-600 text-white border-amber-600'
                        : isDark
                        ? 'bg-slate-900 text-slate-300 border-slate-700'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    + Amiodaron / Verapamil {hasPgpInhibitor ? '✓ (−%50)' : ''}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MOD 1: IV YÜKLEME */}
        {activeTab === 'iv_loading' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-purple-500/40' : 'bg-white border-purple-200'}`}>
              <div className="text-[11px] font-bold uppercase text-purple-600 dark:text-purple-400">
                1. Doz (0. Saat — Yavaş 10–15 dk!)
              </div>
              <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {fmt(calc.firstDoseMg)} mg IV
              </div>
              <div className="text-xs font-mono font-bold text-purple-700 dark:text-purple-300 mt-1">
                Digoxin-Assos® = {fmt(calc.firstDoseMl, 1)} mL ({calc.firstDoseMg === 0.5 ? '1 Tam Ampul' : 'Yarım Ampul!'})
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                En az 4 kat hacim SF veya D5W ile sulandırıp 10–15 dk’da yavaş verin (hızlı puşe sistemik/koroner vazokonstriksiyon yapar!).
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
              <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                2. ve 3. Ek Dozlar (6. ve 12. Saat)
              </div>
              <div className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1">
                6. sa: {fmt(calc.secondDoseMg)} mg ({fmt(calc.secondDoseMl, 1)} mL)
              </div>
              <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 mt-1">
                {calc.thirdDoseMg > 0
                  ? `12. sa: ${fmt(calc.thirdDoseMg, calc.thirdDoseMg === 0.125 ? 3 : 2)} mg (${fmt(calc.thirdDoseMl, 1)} mL)`
                  : '12. sa ek doz GEREKMEZ (KBY/düşük yükleme)!'}
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                Her ek dozdan önce kalp hızı, EKG (yeni AV blok/PVC?) ve serum K⁺/Mg²⁺ yeniden değerlendirilir.
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
              <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                24 Saatlik Toplam Yükleme &amp; Geçiş
              </div>
              <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                {fmt(calc.totalLoadMg, calc.totalLoadMg % 0.25 !== 0 ? 3 : 2)} mg / 24 sa
              </div>
              <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                Ertesi gün idame: {calc.maintOral}
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                Kronik HFrEF’te hızlı yükleme gerekmez; doğrudan düşük doz oral idame ile 7–14 günde kararlı duruma ulaşmak daha güvenlidir.
              </p>
            </div>
          </div>
        )}

        {/* MOD 2: RENAL İDAME & TDM */}
        {activeTab === 'renal_maint' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-purple-500/40' : 'bg-white border-purple-200'}`}>
              <div className="text-[11px] font-bold uppercase text-purple-600 dark:text-purple-400">
                Önerilen Günlük İdame (Oral &amp; %80 IV Eşdeğeri)
              </div>
              <div className="text-lg font-black font-mono text-slate-900 dark:text-white mt-1">
                PO: {calc.maintOral}
              </div>
              <div className="text-xs font-mono font-bold text-purple-700 dark:text-purple-300 mt-1">
                IV (%80): {calc.maintIv} · Kararlı Durum: {calc.steadyState}
              </div>
              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                Oral tablet biyoyararlanımı ~%70–80 olduğundan IV idame dozu oral dozun %80’idir (0,125 mg PO ≈ 0,10 mg IV). AGS Beers (2023): ≥ 65 yaşta &gt; 0,125 mg/gün’den kaçın!
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
              <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                Serum Düzeyi (TDM) Hedefi &amp; Kan Alma Kuralı
              </div>
              <div className="text-lg font-black font-mono text-slate-900 dark:text-white mt-1">
                HFrEF: 0,5–0,9 ng/mL · AF: &lt; 1,2 ng/mL
              </div>
              <ul className="text-xs text-slate-600 dark:text-slate-300 mt-2 space-y-1 list-disc pl-4">
                <li><strong>Kan Alma Zamanı:</strong> Son dozdan <strong>en az 6–8 saat sonra</strong> (dağılım fazında erken alınan kan yalancı yüksek çıkar!).</li>
                <li><strong>≥ 1,2 ng/mL:</strong> DIG post-hoc verisinde mortaliteyi artırır!</li>
                <li><strong>&gt; 2,0 ng/mL:</strong> Yüksek toksisite — ancak hipokalemide 0,9 ng/mL’de bile toksisite gelişebilir!</li>
              </ul>
            </div>
          </div>
        )}

        {/* MOD 3: DİGİFAB HESAPLAYICI */}
        {activeTab === 'digifab_calc' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFabMode('by_level')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  fabMode === 'by_level'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 border-slate-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                Serum Düzeyine Göre [(ng/mL × TBW kg) / 100]
              </button>
              <button
                type="button"
                onClick={() => setFabMode('by_ingested')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  fabMode === 'by_ingested'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : isDark
                    ? 'bg-slate-800 text-slate-300 border-slate-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                Alınan Oral Tablet Dozuna Göre [(mg × 0,8) / 0,5]
              </button>
            </div>

            {fabMode === 'by_level' ? (
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={levelSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Kararlı Durum Serum Digoksin Düzeyi (ng/mL):
                  </label>
                  <span className="text-lg font-black font-mono text-rose-600 dark:text-rose-400">
                    {fmt(serumLevel, 1)} ng/mL
                  </span>
                </div>
                <input
                  id={levelSliderId}
                  type="range"
                  min={2.0}
                  max={15.0}
                  step={0.5}
                  value={serumLevel}
                  onChange={(e) => setSerumLevel(Number(e.target.value))}
                  className="w-full mt-2 accent-rose-600 cursor-pointer"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                  Not: DigiFab® serum formülünde yükleme dozundan farklı olarak <strong>Toplam Vücut Ağırlığı (TBW)</strong> kullanılır.
                </p>
              </div>
            ) : (
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={ingestedSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Alınan Tahmini Oral Digoksin Miktarı (mg — 1 tb = 0,25 mg):
                  </label>
                  <span className="text-lg font-black font-mono text-rose-600 dark:text-rose-400">
                    {fmt(ingestedMg, 1)} mg ({Math.round(ingestedMg / 0.25)} tablet)
                  </span>
                </div>
                <input
                  id={ingestedSliderId}
                  type="range"
                  min={1.0}
                  max={15.0}
                  step={0.5}
                  value={ingestedMg}
                  onChange={(e) => setIngestedMg(Number(e.target.value))}
                  className="w-full mt-2 accent-rose-600 cursor-pointer"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                  Oral tablet biyoyararlanım faktörü <strong>0,8</strong> alınır; <strong>IV uygulama veya sıvı jel kapsül/damla</strong> doz aşımında faktör <strong>1,0</strong> [(mg × 1,0) / 0,5 = mg × 2 flakon] kullanılır.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-500/40' : 'bg-rose-50 border-rose-200'}`}>
                <div className="text-[11px] font-bold uppercase text-rose-700 dark:text-rose-300">
                  Hesaplanan DigiFab® Dozu (1 Flakon = 40 mg Fab)
                </div>
                <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {calc.fabVials} FLAKON IV
                </div>
                <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 mt-1">
                  = {calc.fabVials * 40} mg Fab · 100 mL %0,9 NaCl içinde 30 dk (arrestte hızlı IV bolus!)
                </div>
                <p className="text-[11.5px] text-slate-700 dark:text-slate-300 mt-2">
                  FDA / AHA 2023 Ampirik Dozlar (düzey bilinmeyen): <strong>Akut arrest / bilinmeyen aşırı doz = 10 flakon IV hızlı bolus</strong> (yanıt yoksa 10 flakon tekrar) · <strong>Kronik erişkin = 6 flakon</strong> · <strong>&lt; 20 kg çocuk = 1 flakon</strong>.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                  DigiFab® Sonrası 3 Kritik Tuzak
                </div>
                <ul className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 space-y-1.5 list-disc pl-4">
                  <li><strong>Rutin Düzey Bakma:</strong> Standart test Fab’a bağlı total digoksini ölçtüğü için düzey günlerce yalancı çok yüksek çıkar — klinik ve EKG izle!</li>
                  <li><strong>Hipokalemi Gelişebilir:</strong> Na⁺/K⁺-ATPaz hızla açıldığında K⁺ hücre içine akar → serum K⁺’yı 2–4 saatte bir izle!</li>
                  <li><strong>Rebound Toksisite (12–24 sa):</strong> Özellikle KBY’de Fab-digoksin kompleksi yavaş atılır ve ayrışabilir → en az 24–48 sa monitörize et.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* MOD 4: EKG & ANESTEZİ */}
        {activeTab === 'ecg_anesthesia' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-emerald-50/70 border-emerald-200'}`}>
              <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mb-1.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Dijital Etkisi (Normal Tedavi — Toksisite Değildir!)
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                <li><strong>“Salvador Dalí Bıyığı” / Kepçe (Scooped) ST Depresyonu</strong> (özellikle lateral derivasyonlar V4–V6)</li>
                <li>T dalgasında düzleşme / bifazikleşme + belirgin U dalgaları</li>
                <li><strong>QT İntervalinde KISALMA</strong> (hızlı repolarizasyon!) ve hafif PR uzaması</li>
              </ul>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-500/40' : 'bg-rose-50/80 border-rose-200'}`}>
              <div className="font-extrabold text-rose-700 dark:text-rose-300 mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Dijital TOKSİSİTESİ Aritmileri (Acil Müdahale!)
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                <li><strong>Bidireksiyonel VT:</strong> QRS aksı her atımda 180° döner — neredeyse patognomonik!</li>
                <li><strong>Bloklu Atriyal Taşikardi (PAT with 2:1 Block):</strong> Klasik dijital toksisitesi ritmi.</li>
                <li><strong>Regülarize AF:</strong> Düzensiz AF’nin aniden düzenli 50–70/dk kavşak ritmine dönmesi = tam AV blok + hızlanmış kavşak!</li>
                <li><strong>En Sık:</strong> Multifokal PVC’ler, ventriküler bigemini ve 2./3. derece AV blok.</li>
              </ul>
            </div>

            <div className={`md:col-span-2 p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-indigo-500/30' : 'bg-indigo-50/60 border-indigo-200'}`}>
              <div className="font-extrabold text-indigo-700 dark:text-indigo-300 mb-1.5">
                Anesteziyoloji &amp; Yoğun Bakım 4 Altın Kuralı
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-slate-700 dark:text-slate-300">
                <div><strong>1. Hiperventilasyondan Kaçın:</strong> Respiratuar alkaloz K⁺’yı hücre içine çekerek akut hipokalemi → ani intraop dijital aritmisi tetikler (normokapni <span className="font-mono font-semibold">EtCO₂ 35–40 mmHg</span> koru!).</div>
                <div><strong>2. Süksinilkolinden Kaçın:</strong> Akut K⁺ artışı ve otonom uyarı dijitalize kalpte ventriküler aritmi/bradikardi riskini artırır → Rokuronyum/Sisatrakuryum seç!</div>
                <div><strong>3. Kardiyoversiyon Uyarısı:</strong> Toksik hastada elektif DC şok dirençli VF yapar! Acil anstabil ritimde önce DigiFab®/Lidokain + düşük enerji (25–50 J) kullan.</div>
                <div><strong>4. IV Kalsiyum &amp; Hiperkalemi:</strong> Akut zehirlenmede hiperkalemi (K⁺ &gt; 5,0) doğrudan mortalite göstergesidir → IV Kalsiyum yerine <strong>DigiFab®</strong> + İnsülin/Dekstroz/NaHCO₃ ver!</div>
              </div>
            </div>
          </div>
        )}
      </MonographAccordionSection>

      {/* 9. TÜRKİYE PREPARAT & KONSANTRASYON REHBERİ */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Digoxin-Assos® 0,5 mg / 2 mL IV Enjeksiyonluk Çözelti (Assos İlaç — Eski Digoxin-Sandoz®)',
            presentation: '2 mL steril berrak cam ampul (5 ampullük kutu) — Yardımcı çözücü: Etanol & Propilen glikol',
            concentration: '0,25 mg/mL (250 mcg/mL · 1 Ampul = 0,5 mg!)',
            saltOrBaseNote:
              'KRİTİK HACİM UYARISI: 1 tam ampul 0,25 mg DEĞİL 0,5 mg (500 mcg) içerir! 0,25 mg = 1,0 mL (yarım ampul); 0,125 mg = 0,5 mL! En az 4 kat hacim SF veya D5W ile sulandırılıp 10–15 dk’da yavaş IV verilir (IM ASLA yapılmaz — şiddetli nekroz ve düzensiz emilim!).',
            alertLevel: 'high',
          },
          {
            name: 'Digoxin-Assos® 0,25 mg Oral Tablet (50 Tablet)',
            presentation: 'Çentikli 0,25 mg oral tablet — Türkiye’deki standart tek tablet dozu!',
            concentration: '0,25 mg (250 mcg) / Tablet',
            saltOrBaseNote:
              'Modern hedef 0,5–0,9 ng/mL olduğundan çoğu yaşlı/KBY hastada ½ tablet (0,125 mg/gün) veya gün aşırı ½ tablet kullanılır. Hafta sonu 2 gün ara verme eski bir alışkanlıktır; günümüzde böbrek fonksiyonuna göre düzenli düşük doz + TDM önerilir.',
            alertLevel: 'standard',
          },
          {
            name: 'Digoxin-Assos® 0,5 mg / mL Oral Damla Çözelti (30 mL Şişe — ÇOK KONSANTRE!)',
            presentation: 'Pediatrik ve çok düşük erişkin dozları için damlalıklı oral çözelti',
            concentration: '0,5 mg/mL (500 mcg/mL!)',
            saltOrBaseNote:
              '1 mL’de tam 2 erişkin tableti (500 mcg) bulunur! Pediatride mililitre/damla hatası ölümcül 10× doz aşımına yol açabilir — mutlaka KÜB damlalığı veya tüberkülin enjektörüyle çift kontrolle verilir!',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'IV Yavaş İnfüzyon (Önerilen): Çekilen 0,25 mg (1 mL) veya 0,5 mg (2 mL) ampul içeriği en az 4 kat (ör. 10–50 mL) %0,9 NaCl veya %5 Dekstroz içine eklenerek 10–15 dk’da yavaş infüze edilir.',
          'Seyreltmeden Verim Zorunluysa: En az 5 dakikada çok yavaş IV verilir; hızlı puşe sistemik ve koroner arteriyoler vazokonstriksiyon yaparak KB’yi geçici fırlatıp miyokard iskemisi tetikleyebilir!',
        ]}
        concentrationTrapWarning="İKİ BÜYÜK DOZ HATASI TUZAĞI: (1) Digoxin-Assos® IV ampulü 0,25 mg değil 0,5 mg / 2 mL’dir — acilde '1 ampul digoksin yap' demek 0,5 mg verir! (2) 0,5 mg/mL oral damlada 1 mL = 500 mcg (2 tablet!) olduğundan pediatrik/geriatrik ölçümlerde mutlaka çift kontrol yapın."
      />

      {/* 10. DAMAR YOLU, STABİLİTE & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="Periferik geniş ven veya SVK üzerinden ≥ 4× sulandırılarak 10–15 dakikada yavaş IV infüzyon standarttır. İntramüsküler (IM) uygulama KESİNLİKLE ÖNERİLMEZ (şiddetli ağrı, lokal kas nekrozu ve öngörülemez emilim!)."
        phRange="6,8 – 7,2 (Nötr pH — ancak etanol/propilen glikol çözücü içerir!)"
        osmolalityNote="Propilen glikol ve etanol içeriği nedeniyle sulandırılmadan hızlı verilirse venöz ağrı/irritasyon ve ekstravazasyonda lokal doku hasarı yapabilir; en az 4× hacimde SF/D5W ile sulandırılmalıdır."
        compatibleDiluents={[
          '%0,9 Sodyum Klorür (SF) — ≥ 4× hacimle (4×’ten az sulandırmada çökelme riski!)',
          '%5 Dekstroz (D5W) — ≥ 4× hacimle uyumlu',
          'Enjeksiyonluk Su — ≥ 4× hacimle uyumlu',
        ]}
        stabilityNote="Ampuller 25 °C altında, ışıktan koruyarak saklanır. ÖNEMLİ: KÜB kuralına göre 4 kattan daha az hacimle sulandırıldığında digoksin çökelebilir — daima en az 4 kat (ör. 1 mL ilaca en az 4–10 mL SF/D5W) sulandırın ve hazırlanan çözeltiyi hemen kullanın!"
        ySiteCompatible={[
          'Heparin, Potasyum Klorür, Lidokain, Furosemid, Morfin, Midazolam, Nitrogliserin, %0,9 NaCl / D5W',
        ]}
        ySiteIncompatible={[
          'Amiodaron (Y-site çökelme + ağır farmakokinetik etkileşim!)',
          'Dobutamin (geçimsiz!), Amfoterisin B, Propofol, Kalsiyum içeren çözeltiler (klinik geçimsizlik/aritmi!)',
          'İnsülin, Fluconazol, Foskarnet',
        ]}
        extravasationProtocol="Propilen glikol/etanol çözücü nedeniyle doku irritasyonu yapabilir; ekstravazasyonda infüzyonu durdurun, kateteri çekmeden aspire edip ekstremiteyi eleve edin ve sıcak/lokal takip uygulayın."
      />

      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ MATRİSİ */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="ANA ELİMİNASYON YOLU BÖBREKTİR (%70–80 değişmeden)! eGFR < 60’ta doz %25–50 azaltılır; eGFR < 30 / Anüride t½ 3,5–5 güne uzar, Vd küçülür ve HEMODİYALİZLE ATILMAZ!"
        renalDetails={[
          'eGFR < 30 mL/dk hastada yalnızca idame değil, YÜKLEME DOZU da %30–50 azaltılmalıdır (0,5–0,75 mg — iskelet kası Na⁺/K⁺-ATPaz bağlanma azalmasına bağlı Vd küçülmesi!).',
          'Hemodiyaliz (IHD), PD ve CRRT ile anlamlı temizlenmez (< %3–10) → diyaliz sonrası ek doz VERİLMEZ ve zehirlenmede diyaliz etkisizdir!',
          'Diyaliz sırasında hızla düşen serum K⁺, sınır/normal digoksin düzeyinde bile ani ölümcül aritmi tetikler.',
        ]}
        hepaticSummary="Karaciğer metabolizması minimaldir (< %15–20); ancak Child-Pugh B/C sirozda SARKOPENİ (yalancı düşük kreatinin!) + HRS + diüretik hipokalemisi gizli toksisite tuzağı yaratır."
        hepaticDetails={[
          'Böbrek fonksiyonu normal kompanse sirozda doğrudan hepatik doz azaltımı gerekmez.',
          'Ağır sirozda (Child-Pugh C) düşük kas kütlesi nedeniyle serum kreatinin gerçek GFR’yi maskeler — düşük doz (0,125 mg) ve çukur serum düzeyi izlemi esastır.',
        ]}
        {...STANDALONE_ORGAN_PART1['digoxin']}
      />

      {/* 12. GERİATRİ & OBEZİTE */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="AGS Beers (2023): ≥ 65 Yaşta Maks 0,125 mg/gün!"
        geriatricPoints={[
          '2023 AGS Beers Kriterleri: ≥ 65 yaş hastalarda atriyal fibrilasyon veya kalp yetmezliğinde 1. basamak tedavi olarak kullanılmamalı ve kullanılıyorsa günlük doz > 0,125 mg/gün OLMAMALIDIR (daha yüksek doz ek yarar sağlamadan toksisite ve mortaliteyi artırır!).',
          'Yaşlılarda hem GFR hem de kas kütlesi (Vd) düştüğü için klasik 0,25 mg/gün tablet hızla toksik düzeye ulaşır; nöropsikiyatrik toksisite (deliryum, konfüzyon, iştahsızlık, sarı-yeşil görme / ksantopsi) sık gözden kaçar!',
        ]}
        obesityWeightScalarBadge="ZORUNLU İdeal Vücut Ağırlığı (IBW / Lean BW!)"
        obesityPoints={[
          'Digoksin yağ dokusuna dağılmaz; morbid obezitede toplam ağırlıkla (TBW) yükleme dozu hesaplamak ağır doz aşımına yol açar — her zaman IBW (İdeal Vücut Ağırlığı) kullanın!',
        ]}
      />

      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte kalıcı AF hız kontrolü ve fetal SVT tedavisinde uzun yıllardır güvenle kullanılan 1. basamak ajanlardandır (2023 HRS & ACC/AHA Sınıf IIa · TİTCK Kat. C — teratojenik değildir!)."
        pregnancyDetails={[
          'Plasentayı serbestçe geçer; fetal serum düzeyi maternal düzeye yakındır (bu özellik fetal SVT’nin transplasental tedavisinde terapötik avantaj sağlar!).',
          'Gebelikte artan GFR ve P-gp aktivitesi nedeniyle 3. trimesterde digoksin klirensi ~%30–50 hızlanır → daha yüksek doz gerekebilir; ancak doğum sonrası GFR normale dönünce maternal toksisiteden korunmak için doz hızla azaltılmalıdır!',
          'Not: Gebelerde endojen digoksin-benzeri immünoreaktif maddeler (DLIS) standart laboratuvar testinde düzeyi yalancı yüksek gösterebilir — klinik yanıtla birlikte yorumlayın.',
        ]}
        lactationSummary="EMZİRME İLE TAMAMEN UYUMLUDUR! Anne sütüne çok düşük miktarda geçer (RID < %2–4) ve bebekte sistemik etki beklenmez."
        lactationDetails={[
          'Maternal standart dozlarda emzirmeye ara verilmesi gerekmez; istenirse anne ilacı aldıktan 2 saat sonra emzirerek pik süt geçişini daha da azaltabilir.',
        ]}
      />

      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER & TOKSİSİTE KLİNİĞİ */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Kardiyak Toksisite Aritmileri (Bidireksiyonel VT · PAT+Blok · Regülarize AF · AV Blok)',
            incidenceOrSeverity: 'Ölümcül Risk (En Kritik)',
            tone: 'rose',
            detail:
              'Digoksin hemen HER TİP aritmiyi taklit edebilir (en nadir yaptığı hızlı mobitz II veya hızlı AF’dir!). Acil tedavi: İlacı kes, K⁺/Mg²⁺ düzelt, ciddi aritmide DigiFab® + Lidokain/Atropin/Pacing.',
          },
          {
            title: 'Akut Zehirlenmede Hiperkalemi (K⁺ > 5,0–5,5 mEq/L)',
            incidenceOrSeverity: 'Mortalite Belirteci!',
            tone: 'rose',
            detail:
              'Tüm vücut iskelet kasındaki Na⁺/K⁺-ATPaz pompalarının ani blokajıyla hücre içinden plazmaya K⁺ dökülür → akut zehirlenmede K⁺ > 5,0 mEq/L mutlak DigiFab® endikasyonudur!',
          },
          {
            title: 'Gastrointestinal Erken Belirtiler (İştahsızlık · Bulantı · Kusma · Karın Ağrısı)',
            incidenceOrSeverity: 'En Sık Erken Uyarı (%50+)',
            tone: 'amber',
            detail:
              'Kemoreseptör trigger zon uyarımıyla ortaya çıkar; kronik kullanan yaşlı hastada yeni başlayan iştahsızlık/bulantı aksi kanıtlanana kadar dijital toksisitesidir!',
          },
          {
            title: 'Görsel & Nöropsikiyatrik Bulgular (Ksantopsi · Haleler · Deliryum)',
            incidenceOrSeverity: 'Klasik Kronik Toksisite',
            tone: 'indigo',
            detail:
              'Sarı-yeşil renk görme (ksantopsi — Van Gogh’un "Sarı Dönem" hipotezi!), ışıkların etrafında haleler, bulanık görme, yaşlıda açıklanamayan konfüzyon ve deliryum.',
          },
          {
            title: 'Hızlı IV Enjeksiyonla Geçici Vazokonstriksiyon & Jinekomasti (Kronik)',
            incidenceOrSeverity: 'Nadir (%1–3)',
            tone: 'teal',
            detail:
              'Hızlı IV puşe doğrudan vasküler düz kas Ca²⁺ artışıyla sistemik/koroner vazokonstriksiyon yapabilir → daima 10–15 dk’da yavaş sulandırılmış infüzyon!',
          },
        ]}
      />

      {/* 15. ÖZEL KLİNİK DURUMLAR (ANESTEZİ, ELEKTROLİT & E. LENTA) */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'Perioperatif Devam / Kesme & Elektrolit Disiplini',
            detail:
              'Kronik terapötik Digoksin (toksisite bulgusu yoksa) ameliyat sabahı genelde devam edilir (uzun yarı ömrü nedeniyle 1 gün atlamak zaten düzeyi fazla değiştirmez; ancak toksisite veya K⁺ < 3,5 şüphesi varsa KESİLİR ve düzeltilmeden elektif vakaya alınmaz!). İntraop K⁺ > 4,0 mEq/L, Mg²⁺ > 2,0 mg/dL ve normokapni (hiperventilasyondan kaçın!) esastır.',
          },
          {
            title: 'Kardiyoversiyon & Dijitalize Hasta Güvenliği',
            detail:
              'Terapötik düzeydeki (toksik olmayan!) hastada elektif kardiyoversiyon güvenlidir; ancak DİJİTAL TOKSİSİTESİ varsa elektriksel şok dirençli Ventriküler Fibrilasyon (VF) ve asistol tetikler! Toksik hastada kardiyoversiyon ertelenir; hayati anstabilitede önce DigiFab®/Lidokain verilip en düşük enerji (25–50 J) denenir.',
          },
          {
            title: 'Bağırsak Florası (Eggerthella lenta) & Makrolid / Tetrasiklin Tuzağı!',
            detail:
              'İnsanların ~%10’unda bağırsaktaki Eggerthella lenta bakterisi oral digoksinin %40’ını emilmeden inaktive eder. Hastaya Klaritromisin, Eritromisin veya Tetrasiklin başlandığında hem bu bakteri ölür hem de P-gp inhibe olur → serum digoksin düzeyi günler içinde 2–3 katına fırlayarak akut toksisite yapar!',
          },
          {
            title: 'Spironolakton Çift Etkisi (Renal Klirens ↓ + Test Çapraz Reaksiyonu)',
            detail:
              'Spironolakton renal tübüler digoksin sekresyonunu azaltarak düzeyi ~%25 yükseltir; ayrıca bazı eski immünoassaylerde digoksin düzeyiyle çapraz reaksiyon verebilir. KBY + HFrEF hastasında klinik/EKG ile birlikte değerlendirilmelidir.',
          },
        ]}
      />

      {/* 16. DERİN FARMAKODİNAMİK ANALİZ & DIG ÇALIŞMASI */}
      <DeepPharmacodynamicsBlock
        isDark={isDark}
        sectionId="sec-derin-pd"
        defaultOpen={false}
        receptorMechanism={{
          title: 'Na⁺/K⁺-ATPaz α-Alt Birimi (K⁺ Yarışması) & NCX Kalsiyum Kaskadı',
          summary:
            'Digoksin (Digitalis lanata glikozidi), kardiyak sarkolemmadaki 3Na⁺/2K⁺-ATPaz pompasının hücre dışı K⁺ bağlanma cebine geri dönüşlü bağlanarak iyon gradyanını değiştirir:',
          points: [
            'Pozitif İnotropi Yolu: Na⁺/K⁺-ATPaz ↓ → Hücre içi [Na⁺] ↑ → Na⁺/Ca²⁺ değiştiricisi (NCX1) Ca²⁺’yı dışarı atamaz → Sarkoplazmik retikulumda (SERCA2a) depolanan Ca²⁺ artar → her sistolde daha güçlü aktin-miyozin kasılması!',
            'Hipokalemi Duyarlılığı: Ekstraselüler K⁺ azaldığında (< 3,5 mEq/L) pompadaki bağlanma bölgeleri boşalır → aynı plazma digoksin konsantrasyonunda çok daha fazla pompa kilitlenir ve toksisite patlar!',
          ],
        }}
        intracellularSignaling={{
          title: 'Santral Vagotoni + Baroreseptör Sensitizasyonu & DAD Aritmogenezi',
          summary:
            'Digoksinin hız kontrolü ve nörohormonal modülasyonu, doğrudan miyosit iyon etkisinden çok otonom sinir sistemi üzerinden gerçekleşir:',
          points: [
            'Düşük Düzeyde (0,5–0,9 ng/mL) Nörohormonal Yarar: Karotis/aort baroreseptörlerini duyarlılaştırarak santral sempatik deşarjı ve renin-anjiyotensin aktivasyonunu azaltır; vagal çekirdekleri uyararak AV düğüm ERP’sini uzatır.',
            'Yüksek Düzeyde (> 1,2–2,0 ng/mL) Proaritmi: Aşırı hücre içi Ca²⁺ yükü spontan sarkoplazmik Ca²⁺ salınımlarına ve gecikmiş ard-depolarizasyonlara (DAD) yol açar → tetiklenmiş aktivite (Bidireksiyonel VT, PAT+Blok)!',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Dönüm Noktası Çalışmalar (DIG 1997 · Rathore 2003 · RATE-AF 2020)',
            tissueTarget: 'HFrEF Mortalite · Hedef Düzey · Yaşlı Kalıcı AF',
            accent: 'indigo',
            points: [
              'DIG Çalışması (NEJM 1997 · n = 6800): Sinüs ritmindeki HFrEF hastalarında Digoksin tüm nedenli mortaliteyi değiştirmedi (%34,8 vs %35,1), ancak kalp yetmezliği nedeniyle hastane yatışlarını %28 azalttı (RR 0,72; p < 0,001).',
              'Rathore Post-Hoc Analizi (JAMA 2003): Serum digoksin düzeyi 0,5–0,8 ng/mL olanlarda plaseboya göre mortalite %6,3 DÜŞERKEN, ≥ 1,2 ng/mL olanlarda mortalite %11,8 ARTTI → modern 0,5–0,9 ng/mL hedefi bu veriye dayanır!',
              'RATE-AF (Kotecha, JAMA 2020): Kalıcı AF + KY semptomlu yaşlılarda düşük doz Digoksin (ort. 161 mcg/gün), Bisoprolol ile benzer 6. ay yaşam kalitesi sağlarken 12. ayda daha iyi semptom sınıfı (NYHA) ve daha az yan etki gösterdi.',
            ],
          },
          {
            systemTitle: 'Böbrek P-Glikoprotein (P-gp) Taşıyıcı Sistemi',
            tissueTarget: 'Proksimal Tübül · İnce Bağırsak Enterositleri',
            accent: 'sky',
            points: [
              'CYP450’den Bağımsız ama P-gp Bağımlı: Digoksin CYP450 ile neredeyse hiç metabolize olmaz; tüm majör ilaç etkileşimleri (Amiodaron, Verapamil, Dronedaron, Klaritromisin, İtrakonazol) bağırsak ve böbrekteki P-gp pompasının blokajı üzerinden gerçekleşir!',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'Düşük Doz Sinerjisi & Neden Hızlı Tekil Bolustan Kaçınılır?',
          summary:
            'Digoksinin miyokarda dağılımı 1–4 saat sürdüğü için hızlı yükleme yapıldığında erken plazma piki toksisite ve vazokonstriksiyon yaratır, oysa hız kontrolü ancak saatler sonra oturur.',
          points: [
            'β-Bloker + Düşük Doz Digoksin Kombinasyonu: HFrEF + hızlı AF’de tek başına yüksek doz β-bloker hipotansiyon yaparken, düşük doz β-bloker + düşük doz Digoksin (0,5–0,9 ng/mL) mükemmel hız kontrolü ve hemodinamik stabilite sağlar.',
          ],
        }}
        clinicalPearls={[
          'Her dijital toksisitesi şüphesinde önce K⁺, Mg²⁺, Ca²⁺ ve kreatinin bak — hipokalemi varken serum digoksin 1,0 ng/mL olsa bile hasta ölebilir!',
          'Akut aşırı alımda hiperkalemi (K⁺ > 5,0) doğrudan Na⁺/K⁺-ATPaz blokaj derecesinin termometresidir → vakit kaybetmeden DigiFab®!',
          'Digoxin-Assos® ampulü 0,5 mg / 2 mL’dir; 0,25 mg için 1 mL çek!',
        ]}
      />

      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Digoksin"
        structuredInteractions={[
          {
            severity: 'D',
            agent: 'Amiodaron · Dronedaron · Kinidin · Propafenon',
            mechanism: 'Güçlü P-gp İnhibisyonu + Renal/Non-renal Klirens ↓ (+ Aditif AV Blok)',
            clinicalEffect: 'Serum digoksin düzeyi %70–100 (2 katına!) yükselir → ağır dijital toksisitesi ve tam AV blok.',
            management: 'Bu ajanlar başlandığında Digoksin dozunu DERHAL %50 AZALTIN (veya kesin) ve 1–2 hafta içinde çukur düzey kontrol edin!',
          },
          {
            severity: 'D',
            agent: 'Verapamil · Diltiazem · İtrakonazol · Siklosporin · Ritonavir',
            mechanism: 'P-gp İnhibisyonu (+ Verapamil/Diltiazem ile Aditif AV Düğüm Blokajı)',
            clinicalEffect: 'Verapamil düzeyi %50–75, Diltiazem %20–30 artırır; ağır sinüs bradikardisi ve AV blok gelişebilir.',
            management: 'Verapamil eklenirse Digoksin dozunu %30–50 azaltın; EKG PR/KH ve serum düzeyini izleyin.',
          },
          {
            severity: 'D',
            agent: 'Klaritromisin · Eritromisin · Azitromisin · Tetrasiklin',
            mechanism: 'P-gp İnhibisyonu + Bağırsakta Eggerthella lenta Florasının Eradikasyonu',
            clinicalEffect: 'Oral digoksin biyoyararlanımı ve serum düzeyi 2–3 katına sıçrayarak akut toksisite yapar!',
            management: 'Mümkünse alternatif antibiyotik seçin; zorunluysa Digoksin dozunu azaltıp yakın EKG/düzey takibi yapın.',
          },
          {
            severity: 'D',
            agent: 'Loop & Tiyazid Diüretikler (Furosemid, Hidroklorotiyazid) · Amfoterisin B · Kortikosteroidler',
            mechanism: 'Renal K⁺ ve Mg²⁺ Kaybı (Hipokalemi / Hipomagnezemi!)',
            clinicalEffect: 'Normal serum digoksin düzeyinde bile ölümcül dijital aritmileri tetiklenir!',
            management: 'K⁺ > 4,0 mEq/L ve Mg²⁺ > 2,0 mg/dL hedefleyin; her diüretik artışında elektrolit ve kreatinin izleyin.',
          },
          {
            severity: 'D',
            agent: 'Süksinilkolin & IV Kalsiyum Tuzları (Anestezi / YBÜ)',
            mechanism: 'Akut K⁺/Ca²⁺ Dalgalanması + Artmış Miyokard Eksitabilitesi',
            clinicalEffect: 'Dijitalize hastada şiddetli ventriküler aritmi (PVC/VT/VF) veya ağır bradikardi.',
            management: 'Entübasyonda Süksinilkolin yerine non-depolarizan NMB (Rokuronyum) seçin; dijital toksisitesinde IV Kalsiyumdan kaçının.',
          },
          {
            severity: 'C',
            agent: 'β-Blokerler (Metoprolol, Bisoprolol, Esmolol) · Spironolakton',
            mechanism: 'Aditif AV Düğüm Yavaşlaması (Spironolakton: Tübüler Sekresyon ↓)',
            clinicalEffect: 'Aşırı bradikardi / AV blok (ancak HFrEF+AF’de kontrollü kombinasyon çok etkilidir!).',
            management: 'Düşük dozlarla titre edin, KH ve PR aralığını izleyin.',
          },
        ]}
        references={[
          {
            authors: 'Van Gelder IC, Rienstra M, Bunting KV, et al. / Joglar JA et al.',
            title: '2024 ESC & 2023–2024 ACC/AHA/ACCP/HRS Guidelines for the Management of Atrial Fibrillation.',
            journal: 'European Heart Journal / Circulation',
            year: 2024,
            note: 'AF hız kontrolünde (özellikle HFrEF ve hipotansiyon riskinde) Digoksin konumu, hedef serum < 1,2 ng/mL ve pre-eksite WPW AF’de Sınıf III (Zararlı) yasağı.',
          },
          {
            authors: 'Digitalis Investigation Group (DIG) & Rathore SS, Curtis JP, Wang Y, et al.',
            title: 'The effect of digoxin on mortality and morbidity in patients with heart failure (NEJM 1997) & Association of serum digoxin concentration with outcomes (JAMA 2003).',
            journal: 'NEJM / JAMA',
            year: 2003,
            note: 'HFrEF’te hastane yatışlarında %28 azalma ve 0,5–0,8 ng/mL vs ≥ 1,2 ng/mL mortalite ayrımı.',
          },
          {
            authors: 'Kotecha D, Bunting KV, Gill SK, et al. (RATE-AF Trial).',
            title: 'Effect of Digoxin vs Bisoprolol for Heart Rate Control in Atrial Fibrillation on Patient-Reported Quality of Life.',
            journal: 'JAMA',
            year: 2020,
            note: 'Kalıcı AF + KY semptomlu yaşlılarda düşük doz Digoksin’in güvenlik ve semptom kontrolü verileri.',
          },
          {
            authors: 'Lavonas EJ, Akpunonu PD, Arens AM, et al.',
            title: '2023 AHA Focused Update on Poisoning (Cardiac Glycoside Toxicity & Digoxin Immune Fab).',
            journal: 'Circulation',
            year: 2023,
            note: 'DigiFab® endikasyonları, flakon formülleri, hiperkalemi yaklaşımı ve hemodiyalizin etkisizliği.',
          },
          {
            authors: 'Assos İlaç — TİTCK KÜB.',
            title: 'Digoxin-Assos® 0,5 mg/2 mL IV Enjeksiyonluk Çözelti, 0,25 mg Tablet & 0,5 mg/mL Oral Damla Kısa Ürün Bilgileri (KÜB).',
            journal: 'TİTCK',
            year: 2024,
            note: 'Türkiye piyasasındaki 0,5 mg/2 mL ampul, 0,25 mg tablet ve 0,5 mg/mL damla formları, ≥ 4× sulandırma ve renal doz kuralları.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/digoxin.html"
        medscapeUrl="https://reference.medscape.com/drug/lanoxin-digoxin-342432"
      />
    </div>
  );
};
