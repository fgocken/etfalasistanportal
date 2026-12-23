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

type DiltiazemTabId = 'af_svt_bolus' | 'infusion_oral' | 'kvc_vasospasm' | 'ccb_rescue';
type BolusStrategyId = 'standard_025' | 'low_dose_015';
type InfusionPrepId = 'std_1mg_ml' | 'dilute_05mg_ml';

export const DiltiazemProtocol: React.FC<Props> = ({ isDark }) => {
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const [activeTab, setActiveTab] = useState<DiltiazemTabId>('af_svt_bolus');
  const [weightKg, setWeightKg] = useState<number>(75);
  const [bolusStrategy, setBolusStrategy] = useState<BolusStrategyId>('standard_025');
  const [infusionPrep, setInfusionPrep] = useState<InfusionPrepId>('std_1mg_ml');
  const [infusionMgHr, setInfusionMgHr] = useState<number>(10);

  // HFrEF / WPW / İleti güvenlik şalterleri
  const [lvefOk, setLvefOk] = useState<boolean>(true);
  const [sbpOk, setSbpOk] = useState<boolean>(true);
  const [noWpw, setNoWpw] = useState<boolean>(true);
  const [noIvBetaOrDantrolene, setNoIvBetaOrDantrolene] = useState<boolean>(true);

  const weightSliderId = useId();
  const rateSliderId = useId();

  const allSafe = lvefOk && sbpOk && noWpw && noIvBetaOrDantrolene;

  const calc = useMemo(() => {
    // Diltizem-L® 25 mg + 5 mL çözücü = 5 mg/mL
    const firstMgKg = bolusStrategy === 'standard_025' ? 0.25 : 0.15;
    const secondMgKg = bolusStrategy === 'standard_025' ? 0.35 : 0.25;

    const firstDoseMg = Math.min(25, Math.max(5, weightKg * firstMgKg));
    const secondDoseMg = Math.min(35, Math.max(10, weightKg * secondMgKg));
    const firstDoseMl = firstDoseMg / 5; // 5 mg/mL
    const secondDoseMl = secondDoseMg / 5;

    const concMgMl = infusionPrep === 'std_1mg_ml' ? 1.0 : 0.5;
    const pumpMlHr = infusionMgHr / concMgMl;

    // Klasik IV → Oral geçiş formülü: (mg/sa × 3 + 3) × 10 mg/gün
    const rawDailyOralMg = (infusionMgHr * 3 + 3) * 10;
    const roundedOralDaily = Math.min(360, Math.max(120, Math.round(rawDailyOralMg / 30) * 30));

    // KVC Radyal Arter Grefti (0,5–1 mcg/kg/dk -> mg/sa)
    const radialLowMgHr = (weightKg * 0.5 * 60) / 1000;
    const radialHighMgHr = (weightKg * 1.0 * 60) / 1000;

    return {
      firstMgKg,
      secondMgKg,
      firstDoseMg,
      secondDoseMg,
      firstDoseMl,
      secondDoseMl,
      concMgMl,
      pumpMlHr,
      rawDailyOralMg,
      roundedOralDaily,
      radialLowMgHr,
      radialHighMgHr,
    };
  }, [weightKg, bolusStrategy, infusionPrep, infusionMgHr]);

  const fmt = (val: number, digits = 1) => val.toFixed(digits).replace('.', ',');

  const copySummaryText = useMemo(() => {
    if (activeTab === 'af_svt_bolus') {
      return [
        `DİLTİAZEM (DİLTİZEM-L® 25 mg / 5 mL = 5 mg/mL) IV BOLUS ORDER — ${weightKg} kg`,
        `• Strateji: ${bolusStrategy === 'standard_025' ? 'Standart (0,25 → 0,35 mg/kg)' : 'Düşük Doz / Yaşlı-Kırılgan (0,15 → 0,25 mg/kg)'}`,
        `• 1. Bolus: ${fmt(calc.firstDoseMg)} mg IV (${fmt(calc.firstDoseMl, 2)} mL) — 2 dk’da YAVAŞ puşe`,
        `• 2. Bolus (15 dk sonra yanıt yetersizse): ${fmt(calc.secondDoseMg)} mg IV (${fmt(calc.secondDoseMl, 2)} mL) — 2 dk’da YAVAŞ puşe`,
        '• Zorunlu Şartlar: LVEF ≥ %40 (HFrEF’te YASAK!), SKB ≥ 95–100 mmHg, Pre-eksite WPW AF YOK, eşzamanlı IV β-bloker YOK!',
      ].join('\n');
    }
    if (activeTab === 'infusion_oral') {
      return [
        `DİLTİAZEM SÜREKLİ IV İNFÜZYON & ORAL GEÇİŞ ORDER`,
        `• Hazırlama: ${infusionPrep === 'std_1mg_ml' ? '125 mg (5 amp) / 125 mL veya 50 mg (2 amp) / 50 mL SF/D5W (1 mg/mL)' : '50 mg (2 amp) / 100 mL SF/D5W (0,5 mg/mL)'}`,
        `• Hedef İnfüzyon Hızı: ${infusionMgHr} mg/sa → Pompa: ${fmt(calc.pumpMlHr)} mL/sa (aralık 5–15 mg/sa; maks süre 24 saat)`,
        `• IV → Oral Geçiş Formülü [(${infusionMgHr} × 3 + 3) × 10]: ~${calc.roundedOralDaily} mg/gün PO (ör. Diltizem® 30–60 mg IR 4×1 veya SR 120–240 mg; ilk oral dozdan 3 saat sonra IV infüzyonu kes!).`,
      ].join('\n');
    }
    if (activeTab === 'kvc_vasospasm') {
      return [
        `DİLTİAZEM KVC / KORONER VAZOSPAZM ORDER (${weightKg} kg)`,
        `• Radyal Arter Grefti Vazospazm Profilaksisi: 0,5–1 mcg/kg/dk = ${fmt(calc.radialLowMgHr)}–${fmt(calc.radialHighMgHr)} mg/sa IV infüzyon (genelde 5–10 mg/sa) → postop oral Diltiazem 180–240 mg/gün.`,
        '• KRİTİK ANESTEZİ UYARISI: Malign Hipertermi gelişir ve Dantrolen gerekirse Diltiazem’i DERHAL KES (Dantrolen + KKB = fatal hiperkalemi ve kardiyak kollaps!).',
      ].join('\n');
    }
    return [
      'DİLTİAZEM (NON-DHP KKB) ZEHİRLENMESİ / ŞOK KURTARMA SIRASI (AHA 2023)',
      '1. IV Kalsiyum: %10 CaCl₂ 1–2 g (SVK) veya %10 Ca-Glukonat 3–6 g (periferik) + Atropin 0,5–1 mg (bradikardi)',
      '2. Vazopressör: Noradrenalin (ve/veya Adrenalin) — yüksek doz gerekebilir',
      '3. HIET (Yüksek Doz İnsülin Öglisemi): 1 Ü/kg IV bolus + 0,5–1 Ü/kg/sa (refrakterde 10 Ü/kg/sa’ya kadar) + %10–20 Dekstroz & K⁺ izlemi',
      '4. Refrakter Şok: Metilen Mavisi (1–2 mg/kg vazoplejide) / %20 İntralipid (1,5 mL/kg) / Pacing → VA-ECMO (Hemodiyaliz ETKİSİZ!)',
    ].join('\n');
  }, [activeTab, weightKg, bolusStrategy, calc, infusionPrep, infusionMgHr]);

  return (
    <div className="space-y-6">
      {/* 1. HIZLI GEZİNTİ ÇUBUĞU */}
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Etki Mekanizması' },
          { id: 'sec-pkpd', label: 'PK / CYP3A4' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'Bolus · Pompa · PO' },
          { id: 'sec-tr-preparat', label: 'TR Formları' },
          { id: 'sec-uyumluluk', label: 'Sulandırma & Hat' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'Dantrolen · KOAH · KVC' },
          { id: 'sec-derin-pd', label: 'Derin PD & KKB Şok' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      {/* 2. ISMP HIGH-ALERT & TALL-MAN GÜVENLİĞİ */}
      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="diltiaZEM (DİLTİAZEM)"
        confusionRiskWith="Diltizem-L® 25 mg toz (sulandırma gerektirir!) · Diltizem-SR® / Altizem-SR® (ezilmez!) · diazepam"
        criticalAlerts={[
          'HFrEF (LVEF < %40) VE AKUT DEKOMPANSE KALP YETMEZLİĞİNDE SINIF III ZARARLI / KONTRENDİKE! Negatif inotropisiyle akut akciğer ödemi ve kardiyojenik şoku derinleştirir — HFrEF’te Diltiazem yerine β-bloker (kompanse), Amiodaron veya Digoksin seç!',
          'DANTROLEN (MALİGN HİPERTERMİ!) İLE KESİNLİKLE YASAK: Anestezi sırasında Dantrolen ile eşzamanlı IV Diltiazem/Verapamil uygulanması şiddetli HİPERKALEMİ ve MİYOKARD DEPRESYONU / KARDİYAK ARREST yapar!',
          'EŞZAMANLI IV β-BLOKER (METOPROLOL / ESMOLOL) & PRE-EKSİTE WPW AF YASAĞI: IV β-bloker + IV Diltiazem sinerjik tam AV blok ve asistol tetikler! Pre-eksite WPW AF (“FBI”) tablosunda AV düğüm blokajı aksesuar yoldan Ventriküler Fibrilasyon (VF) başlatır!',
          'GÜÇLÜ CYP3A4 / P-gp İNHİBİTÖRÜ & SR EZME YASAĞI: Simvastatin (maks 10 mg/gün!), Midazolam/Fentanil (anestezide uzamış sedasyon!), Takrolimus/Siklosporin ve DOAK düzeylerini belirgin yükseltir. Diltizem-SR® / Altizem-SR® tabletleri ASLA ezilip NG’den verilmez!',
        ]}
        antidoteOrRescue="NON-DHP KKB (DİLTİAZEM) TOKSİSİTESİ KURTARMA BASAMAKLARI (AHA 2023): (1) IV KALSİYUM: %10 Kalsiyum Klorür 1–2 g (SVK · yavaş) veya %10 Kalsiyum Glukonat 3–6 g (periferik) + Atropin 0,5–1 mg; (2) VAZOPRESSÖR: Noradrenalin (veya Adrenalin); (3) YÜKSEK DOZ İNSÜLİN ÖGLİSEMİ (HIET — KKB ŞOKUNDA ALTIN STANDART!): 1 Ü/kg IV bolus + 0,5–1 Ü/kg/sa (refrakterde 10 Ü/kg/sa’ya kadar) + %10–20 Dekstroz & K⁺ takibi; (4) Refrakter vazoplejide Metilen Mavisi (1–2 mg/kg) / %20 İntralipid (1,5 mL/kg) / Pacing → VA-ECMO! (%70–80 protein bağlı olduğu için hemodiyaliz ETKİSİZDİR!)"
      />

      {/* 3. KİMLİK & KLİNİK ÖZET HEADER */}
      <section
        id="sec-ozet"
        className={`scroll-mt-20 p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-teal-950/25 to-slate-900 border-teal-500/30'
            : 'bg-gradient-to-br from-white via-teal-50/70 to-white border-teal-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/15">
              Antiaritmik (Sınıf IV) · Non-Dihidropiridin Benzotiazepin KKB
            </span>
            <span aria-hidden="true">·</span>
            <span>Diltizem-L® 25 mg IV · Diltizem® 30/60 mg · Diltizem-SR® · Altizem-SR®</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C08DB01</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Diltiazem Hidroklorür (Diltizem-L®) Monografisi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> Kardiyak
            SA/AV düğüm iletimini yavaşlatırken (Verapamil kadar agresif negatif inotropi yapmadan) koroner ve periferik
            arteriyoler vazodilatasyon sağlayan benzotiazepin sınıfı <strong>L-tipi Ca²⁺ kanal blokeridir</strong>.{' '}
            <strong>LVEF ≥ %40 (korunmuş sistolik fonksiyonlu) hızlı AF/flutter</strong>, <strong>KOAH/ağır astımlı</strong>{' '}
            β-bloker kontrendike hastalar, <strong>Multifokal Atriyal Taşikardi (MAT)</strong> ve{' '}
            <strong>KVC radyal arter grefti / koroner vazospazm</strong> yönetiminde seçkin ajandır — ancak{' '}
            <strong>HFrEF (LVEF &lt; %40)</strong>, <strong>pre-eksite WPW AF</strong> ve anestezi pratiğinde{' '}
            <strong>Dantrolen</strong> ile kesinlikle kontrendikedir.
          </p>
        </div>

        {/* Hızlı Özet Metrik Kartları */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-teal-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              IV Bolus (Diltizem-L® 5 mg/mL)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              0,25 → 0,35 mg/kg (2 dk)
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Yaşlı/Kırılgan: 0,15 mg/kg (10 mg)
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-teal-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Sürekli İnfüzyon (1 mg/mL)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              5 – 15 mg/sa (Maks 24 sa)
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Onset 2–5 dk · t½ 3–5 sa
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-teal-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              3 Mutlak Yasak
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              HFrEF &lt;%40 · WPW · Dantrolen
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              IV β-Blokerle Eşzamanlı ❌
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-teal-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Süper Güç &amp; Antidot
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              KOAH/MAT · KVC Radyal Greft
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Antidot: Ca²⁺ + HIET İnsülin
            </div>
          </div>
        </div>
      </section>

      {/* 4. ETKİ MEKANİZMASI */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Vaughan Williams Sınıf IV antiaritmik ve benzotiazepin grubu non-dihidropiridin kalsiyum kanal blokeridir. SA/AV düğüm hücreleri, miyokard ve vasküler düz kas zarındaki voltaj kapılı L-tipi Ca²⁺ kanallarını (Cav1.2) bloke ederek hücre içine Ca²⁺ girişini azaltır. Dihidropiridinler (Nikardipin/Amlodipin — saf vazodilatatör) ile fenilalkilaminler (Verapamil — en güçlü kardiyak depresan) arasında dengeli bir farmakodinamik köprü konumundadır."
        pillars={[
          {
            title: 'SA / AV Düğüm Baskılanması (Negatif Dromotropi & Kronotropi)',
            detail:
              'AV düğüm yavaş-yanıt aksiyon potansiyelinin Faz 0 depolarizasyonu Ca²⁺ bağımlı olduğundan Diltiazem AV ileti hızını yavaşlatır ve AV efektif refrakter periyodunu (ERP) uzatır → hızlı AF/flutter/MAT’ta ventrikül yanıtını dakikalar içinde kırar.',
          },
          {
            title: 'Koroner & Periferik Arteriyoler Vazodilatasyon',
            detail:
              'Epikardiyal koroner arterler ve KVC’de kullanılan radyal arter greftlerinde düz kas spazmını çözer; periferik arteriyoler direnci düşürerek afterload ve miyokard oksijen tüketimini (MVO₂) azaltır.',
          },
          {
            title: 'Bronkodilatasyonla Uyumlu (β₂ Etkisi YOK!) ama Negatif İnotropi Var!',
            detail:
              'Bronşiyal β₂ reseptörlerini bloke etmediği için astım/KOAH hastalarında β-blokerlere ideal alternatiftir; ancak miyokard Ca²⁺ girişini azalttığından LVEF < %40 (HFrEF) hastasında akut dekompansasyon yapar!',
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
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600 dark:text-teal-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME) &amp; CYP3A4 / P-gp İnhibisyonu</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-teal-500/15 text-teal-700 dark:text-teal-300">
                  Onset 2–5 dk · t½: 3–5 sa · CYP3A4 İnhibitörü
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hızlı IV başlangıç, hepatik CYP3A4/deasetilasyon metabolizması (aktif desasetildiltiazem), %70–80 protein bağlama ve ihmal edilebilir renal atılım.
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
                  IV Etki Başlangıcı / Tepe
                </span>
                <span className="text-base font-bold font-mono text-teal-600 dark:text-teal-400 mt-1 block">
                  2–5 dk · Tepe 5–10 dk
                </span>
                <span className="text-[10px] text-slate-400">Tek bolus süresi: 1–3 saat</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon Yarı Ömrü
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  3 – 5 Saat
                </span>
                <span className="text-[10px] text-slate-400">24 sa infüzyon sonrası 5–7 sa!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Oral Biyoyararlanım
                </span>
                <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1 block">
                  ~%40 (İlk Geçiş ↑)
                </span>
                <span className="text-[10px] text-slate-400">Sirozda %70–90’a çıkar!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Protein Bağlama &amp; Atılım
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  %70–80 · Renal %2–4
                </span>
                <span className="text-[10px] text-slate-400">Diyalizle ATILMAZ!</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>Neden 24 Saatten Uzun Sürekli İnfüzyon Önerilmez?</strong> Diltiazem kendi metabolizması olan{' '}
                <strong>CYP3A4 enzimini mekanizma-bazlı (otokatalitik) inhibe eder!</strong> Sürekli infüzyon 24 saati
                aştığında kendi klirensi yavaşlar, yarı ömrü uzar ve aktif metaboliti{' '}
                <strong>desasetildiltiazem</strong> (ana ilacın ~%25–50 koroner vazodilatör gücüne sahip) birikerek
                gecikmiş bradikardi ve hipotansiyona yol açabilir.
              </p>
              <p>
                <strong>Anestezi Açısından CYP3A4 İnhibisyonu:</strong> Kronik veya IV Diltiazem alan hastalarda{' '}
                <strong>Midazolam, Fentanil, Alfentanil ve Lidokain</strong> klirensi yavaşlar — ameliyathanede ve
                YBÜ’de beklenenden uzun sedasyon/solunum depresyonu gözlenebilir!
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 6. KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Sistolik Kalp Yetmezliği (HFrEF — LVEF < %40) veya Akut Dekompanse Kalp Yetmezliği / Akciğer Ödemi: ESC 2024 & ACC/AHA Sınıf III (ZARARLI)! Negatif inotropiyle akut kardiyojenik şok yapar.',
          'Pre-eksite Atriyal Fibrilasyon / Flutter (WPW Sendromu — "FBI"): AV düğüm blokajı aksesuar yoldan 1:1 hızlı iletimi tetikleyerek ani Ventriküler Fibrilasyon (VF) yapar!',
          'Hasta Sinüs Sendromu (SSS) veya 2./3. Derece AV Blok (çalışan kalıcı/geçici pacemaker yokluğunda).',
          'Şiddetli Hipotansiyon (SKB < 90 mmHg) veya Kardiyojenik Şok; Geniş QRS Ventriküler Taşikardi (VT’de KKB verilmesi ağır hemodinamik kollaps ve VF yapar!).',
          'Eşzamanlı IV β-Bloker (Metoprolol / Esmolol) Uygulaması (asistol/tam AV blok!) ve Malign Hipertermide IV Dantrolen (fatal hiperkalemi ve kardiyak kollaps!).',
          'Pediatrik < 1 Yaş İnfantlar (Süt Çocukları): İmmature miyokardın ekstraselüler Ca²⁺ bağımlılığı nedeniyle non-DHP kalsiyum kanal blokerleri (Diltiazem / Verapamil) şiddetli hipotansiyon, bradikardi ve refrakter kardiyovasküler kollaps/arreste yol açar — < 1 yaşta KESİNLİKLE KAÇINILMALIDIR!',
        ]}
        relativeItems={[
          'Ağır Aort Stenozu veya Hipertrofik Obstrüktif Kardiyomiyopati (HOCM — sistemik vazodilatasyon sol ventrikül çıkış yolu obstrüksiyonunu ve koroner hipoperfüzyonu ağırlaştırabilir).',
          'Şiddetli Karaciğer Yetmezliği (Child-Pugh C) ve eşzamanlı güçlü CYP3A4 substratları (Simvastatin, Takrolimus, Karbamazepin).',
          '1. Derece AV Blok (PR > 0,20 sn) veya kronik oral β-bloker / Digoksin / Amiodaron kullanan yaşlı hastalar (yüksek dereceli AV blok riski → düşük başlangıç dozu 0,15 mg/kg!).',
        ]}
        clinicalNote="DÜZENSİZ GENİŞ QRS VEYA TANISI KESİNLEŞMEMİŞ GENİŞ QRS TAŞİKARDİDE ASLA DİLTİAZEM (VE VERAPAMİL) VERME! Ritim VT veya Pre-Eksite WPW AF ise dakikalar içinde kardiyojenik şok ve VF gelişir!"
      />

      {/* 7. KLİNİK ENDİKASYONLAR & KILAVUZ DOZLARI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri (ESC 2024 · ACC/AHA · KVC)"
        icon={<BookOpen className="w-5 h-5 text-teal-600 dark:text-teal-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">0,25 → 0,35 mg/kg · 5–15 mg/sa</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-teal-500 shrink-0" />
                Hızlı Ventrikül Yanıtlı AF / Flutter (LVEF ≥ %40!)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-teal-500/20 text-teal-700 dark:text-teal-300 shrink-0">
                ESC 2024 Sınıf I
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>1. Bolus:</strong> <strong>0,25 mg/kg IV</strong> (2 dk’da yavaş; ort. 15–20 mg, maks 25 mg) → 15 dk’da hedef hız (&lt; 110/dk) sağlanmazsa <strong>2. Bolus: 0,35 mg/kg IV</strong> (2 dk). Sürekli hız kontrolü için <strong>5–10 mg/sa</strong> başla, maks <strong>15 mg/sa</strong> (≤ 24 sa).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-emerald-500 shrink-0" />
                KOAH / Astım + Hızlı AF &amp; Multifokal Atriyal Taşikardi (MAT)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
                1. Tercih (LVEF ≥ %40)
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Aktif bronkospastik KOAH/astım alevlenmesinde β-bloker riskli olduğunda Diltiazem (LVEF ≥ %40 ise) hem AF hem de MAT hız kontrolünde (hipoksi/elektrolit/Mg²⁺ düzeltildikten sonra) 1. basamak güvenli seçenektir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-indigo-500 shrink-0" />
                KVC Radyal Arter Grefti &amp; Prinzmetal Koroner Vazospazm
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shrink-0">
                Kardiyak Anestezi
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              KABG’de radyal arter grefti çıkarılırken/anastomoz sonrası spazmı önlemek için <strong>0,5–1 mcg/kg/dk</strong> (pratikte 5–10 mg/sa) IV infüzyon başlanıp postop oral Diltiazem’e (180–240 mg/gün) geçilir. Vazospastik (Prinzmetal) anjinada nitratlarla birlikte temel tedavidir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Adenozin Sonrası Dirençli / Tekrarlayan Stabil Dar QRS SVT
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                ESC 2019 Sınıf IIa
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Vagal manevra ve IV Adenozin’e yanıtsız veya hızla nükseden stabil düzenli dar QRS SVT’de (LVEF ≥ %40, WPW dışı) 0,25 mg/kg IV (2 dk) yüksek dönüş (%80–90) sağlar.
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* 8. İNTERAKTİF BOLUS, POMPA (mL/sa) & IV→ORAL GEÇİŞ HESAPLAYICISI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Diltiazem (Diltizem-L® 25 mg) Bolus, Pompa (mL/sa) & IV→Oral Hesaplayıcısı"
        subtitle="5 mg/mL bolus mL hesabı · 1 mg/mL pompa hızı · IV→Oral geçiş formülü · KVC Radyal Greft · KKB Zehirlenme"
        icon={
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-teal-500/15 text-teal-600 dark:text-teal-400">
            <Syringe className="w-5 h-5" />
          </div>
        }
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Türkiye IV formu: <strong className="font-mono">Diltizem-L® 25 mg toz + 5 mL çözücü = 5 mg/mL</strong> (sulandırıldıktan sonra 24 saat stabil).
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('af_svt_bolus');
                setWeightKg(75);
                setBolusStrategy('standard_025');
                setInfusionPrep('std_1mg_ml');
                setInfusionMgHr(10);
                setLvefOk(true);
                setSbpOk(true);
                setNoWpw(true);
                setNoIvBetaOrDantrolene(true);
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
              { id: 'af_svt_bolus', label: '1. AF / SVT IV Bolus (kg)' },
              { id: 'infusion_oral', label: '2. Pompa (5–15 mg/sa) & IV→Oral' },
              { id: 'kvc_vasospasm', label: '3. KVC Radyal Greft / Vazospazm' },
              { id: 'ccb_rescue', label: '4. KKB Toksisite Kurtarma' },
            ] as { id: DiltiazemTabId; label: string }[]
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
                      ? 'bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-xs'
                      : 'bg-teal-600 text-white border-teal-600 shadow-xs'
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

        {/* MOD 1: AF / SVT IV BOLUS */}
        {activeTab === 'af_svt_bolus' && (
          <div className="space-y-5">
            {/* 4 Zorunlu Güvenlik Kontrolü */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  IV Diltiazem Öncesi Zorunlu 4 Güvenlik Şalteri:
                </span>
                <span
                  className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    allSafe
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-500/20 text-red-700 dark:text-red-300'
                  }`}
                >
                  {allSafe ? 'IV DİLTİAZEM UYGUN' : 'DUR! DİLTİAZEM VERME!'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {[
                  { label: 'LVEF ≥ %40 (HFrEF / Akut KY Yok)', checked: lvefOk, toggle: () => setLvefOk((v) => !v) },
                  { label: 'SKB ≥ 95–100 mmHg & Şok Yok', checked: sbpOk, toggle: () => setSbpOk((v) => !v) },
                  { label: 'Pre-Eksite WPW AF / Geniş QRS VT Yok', checked: noWpw, toggle: () => setNoWpw((v) => !v) },
                  { label: 'Eşzamanlı IV β-Bloker / Dantrolen Yok', checked: noIvBetaOrDantrolene, toggle: () => setNoIvBetaOrDantrolene((v) => !v) },
                ].map((chk, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={chk.toggle}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs font-semibold text-left cursor-pointer transition-all ${
                      chk.checked
                        ? isDark
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                          : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : isDark
                        ? 'bg-red-950/40 border-red-500/50 text-red-200'
                        : 'bg-red-50 border-red-300 text-red-900'
                    }`}
                  >
                    {chk.checked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                    )}
                    <span>{chk.label}</span>
                  </button>
                ))}
              </div>
              {!allSafe && (
                <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/40 text-xs text-red-800 dark:text-red-200 font-semibold">
                  Kritik kontrendikasyon tespit edildi! HFrEF (LVEF &lt; %40) veya akut KY’de <strong>IV Amiodaron / Digoksin</strong> (kompanse ise β-bloker); pre-eksite WPW AF’de <strong>senkronize kardiyoversiyon / Prokainamid</strong> seçin. Dantrolen uygulanan MH hastasında KKB kesinlikle yasaktır!
                </div>
              )}
            </div>

            {/* Ağırlık & Strateji Seçimi */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={weightSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Hasta Ağırlığı (Obezitede IBW / AdjBW Kullan!):
                  </label>
                  <span className="text-lg font-black font-mono text-teal-600 dark:text-teal-400">
                    {weightKg} kg
                  </span>
                </div>
                <input
                  id={weightSliderId}
                  type="range"
                  min={40}
                  max={130}
                  step={5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full mt-2 accent-teal-600 cursor-pointer"
                />
              </div>

              <div className={`p-4 rounded-xl border flex flex-col justify-center gap-2 ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Bolus Doz Stratejisi:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setBolusStrategy('standard_025')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      bolusStrategy === 'standard_025'
                        ? 'bg-teal-600 text-white border-teal-600'
                        : isDark
                        ? 'bg-slate-900 text-slate-300 border-slate-700'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Standart (0,25 → 0,35 mg/kg)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBolusStrategy('low_dose_015')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      bolusStrategy === 'low_dose_015'
                        ? 'bg-amber-600 text-white border-amber-600'
                        : isDark
                        ? 'bg-slate-900 text-slate-300 border-slate-700'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    Düşük Doz / Yaşlı-Kırılgan (0,15 → 0,25 mg/kg)
                  </button>
                </div>
              </div>
            </div>

            {/* Çıktı Kartları */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-teal-500/40' : 'bg-white border-teal-200'}`}>
                <div className="text-[11px] font-bold uppercase text-teal-600 dark:text-teal-400">
                  1. Bolus ({fmt(calc.firstMgKg, 2)} mg/kg · Maks 25 mg)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.firstDoseMg)} mg IV
                </div>
                <div className="text-xs font-mono font-bold text-teal-700 dark:text-teal-300 mt-1">
                  Diltizem-L® (5 mg/mL) = {fmt(calc.firstDoseMl, 2)} mL → 2 dk’da YAVAŞ puşe!
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  Etki 2–5 dakikada başlar, 5–10 dakikada tepe yapar. Yaşlıda veya sınırda KB’de 0,15 mg/kg (~10 mg = 2 mL) ile başlamak hipotansiyonu belirgin azaltır!
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                  2. Bolus — 15 dk Sonra Yanıt Yetersizse ({fmt(calc.secondMgKg, 2)} mg/kg)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.secondDoseMg)} mg IV
                </div>
                <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 mt-1">
                  Diltizem-L® (5 mg/mL) = {fmt(calc.secondDoseMl, 2)} mL → 2 dk’da YAVAŞ puşe!
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  2. bolus öncesi SKB ≥ 95 mmHg ve yeni PR/AV blok olmadığı teyit edilir. Yanıt alınınca 5–10 mg/sa sürekli infüzyona geçilir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MOD 2: POMPA & IV → ORAL GEÇİŞ */}
        {activeTab === 'infusion_oral' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">İnfüzyon Derişimi Seçin (SF veya D5W):</span>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => setInfusionPrep('std_1mg_ml')}
                    className={`p-2.5 rounded-lg border text-left text-xs font-bold cursor-pointer ${
                      infusionPrep === 'std_1mg_ml'
                        ? 'bg-teal-600 text-white border-teal-600'
                        : isDark
                        ? 'bg-slate-900 text-slate-300 border-slate-700'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    1,0 mg/mL (1:1 Pratik!) — 125 mg (5 amp) / 125 mL veya 50 mg (2 amp) / 50 mL
                  </button>
                  <button
                    type="button"
                    onClick={() => setInfusionPrep('dilute_05mg_ml')}
                    className={`p-2.5 rounded-lg border text-left text-xs font-bold cursor-pointer ${
                      infusionPrep === 'dilute_05mg_ml'
                        ? 'bg-teal-600 text-white border-teal-600'
                        : isDark
                        ? 'bg-slate-900 text-slate-300 border-slate-700'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    0,5 mg/mL (Seyreltik) — 50 mg (2 amp = 10 mL) + 90 mL SF/D5W = 100 mL
                  </button>
                </div>
              </div>

              <div className={`p-4 rounded-xl border flex flex-col justify-center ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor={rateSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Hedef İnfüzyon Hızı (5–15 mg/sa):
                  </label>
                  <span className="text-lg font-black font-mono text-teal-600 dark:text-teal-400">
                    {infusionMgHr} mg/sa
                  </span>
                </div>
                <input
                  id={rateSliderId}
                  type="range"
                  min={5}
                  max={15}
                  step={1}
                  value={infusionMgHr}
                  onChange={(e) => setInfusionMgHr(Number(e.target.value))}
                  className="w-full mt-2 accent-teal-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>5 mg/sa (Başlangıç)</span>
                  <span>10 mg/sa (Standart)</span>
                  <span>15 mg/sa (Maks Tavan!)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-teal-500/40' : 'bg-white border-teal-200'}`}>
                <div className="text-[11px] font-bold uppercase text-teal-600 dark:text-teal-400">
                  Pompa Ayarı ({calc.concMgMl} mg/mL)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.pumpMlHr)} mL/sa
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  15 dk arayla 5 mg/sa artırılabilir (maks 15 mg/sa). CYP3A4 oto-inhibisyonu nedeniyle 24 saatten uzun infüzyon önerilmez — hız stabilleşince orala geçilir!
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-indigo-500/40' : 'bg-white border-indigo-200'}`}>
                <div className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                  IV → Oral Geçiş Formülü: [(mg/sa × 3 + 3) × 10]
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  ~{calc.roundedOralDaily} mg / gün PO
                </div>
                <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 mt-1">
                  Hesaplanan: {calc.rawDailyOralMg} mg/gün → İlk oral dozdan 3 sa sonra IV’yi kes!
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  Ör. 180 mg/gün = Diltizem-SR® 90 mg 2×1 (veya IR 30–60 mg 4×1); 240–360 mg/gün = SR 120 mg 2×1 veya 240 mg 1×1.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MOD 3: KVC RADYAL GREFT & KORONER VAZOSPAZM */}
        {activeTab === 'kvc_vasospasm' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-indigo-950/25 border-indigo-500/40' : 'bg-indigo-50/70 border-indigo-200'}`}>
              <div className="font-extrabold text-indigo-700 dark:text-indigo-300 mb-1.5">
                KABG Radyal Arter Grefti Vazospazm Profilaksisi ({weightKg} kg)
              </div>
              <div className="text-xl font-black font-mono text-slate-900 dark:text-white">
                0,5–1 mcg/kg/dk ({fmt(calc.radialLowMgHr)}–{fmt(calc.radialHighMgHr)} mg/sa)
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                Radyal arter müsküler bir arter olup cerrahi manipülasyonda şiddetli vazospazma yatkındır. İntraoperatif 5–10 mg/sa (0,5–1 mcg/kg/dk) IV Diltiazem infüzyonu başlanıp (LVEF ve ileti uygunsa) ekstübasyon sonrası oral Diltiazem (180–240 mg/gün) ile devam edilir.
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-red-950/25 border-red-500/40' : 'bg-red-50/80 border-red-200'}`}>
              <div className="font-extrabold text-red-700 dark:text-red-300 mb-1.5">
                MALİGN HİPERTERMİ — DANTROLEN + DİLTİAZEM YASAĞI!
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Volatil anestezik/süksinilkolin sonrası Malign Hipertermi gelişen ve <strong>IV Dantrolen</strong> verilen hastada Diltiazem/Verapamil uygulanması <strong>fatal hiperkalemi ve ağır miyokard depresyonu / kardiyak arrest</strong> yapar! Dantrolen verilecekse Diltiazem infüzyonu DERHAL kesilir; taşiaritmi için β-bloker (Esmolol) veya Amiodaron kullanılır.
              </p>
            </div>
          </div>
        )}

        {/* MOD 4: KKB TOKSİSİTE KURTARMA */}
        {activeTab === 'ccb_rescue' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-500/40' : 'bg-rose-50/70 border-rose-200'}`}>
              <div className="font-extrabold text-rose-700 dark:text-rose-300 mb-1.5">
                Basamaklı KKB Şok / Bradikardi Kurtarma (AHA 2023)
              </div>
              <ol className="list-decimal pl-4 space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>IV Kalsiyum:</strong> %10 CaCl₂ 1–2 g (SVK) veya %10 Ca-Glukonat 3–6 g (periferik) q10–20dk (+ infüzyon; iCa²⁺ 1,5–2 mmol/L hedefi).</li>
                <li><strong>Atropin + Vazopressör:</strong> Atropin 0,5–1 mg (bradikardi) + erken <strong>Noradrenalin</strong> (vazopleji) / <strong>Adrenalin</strong>.</li>
                <li><strong>HIET (Yüksek Doz İnsülin Öglisemi — 1. Basamak İnotrop!):</strong> <strong>1 Ü/kg IV bolus</strong> + <strong>0,5–1 Ü/kg/sa</strong> (refrakterde 10 Ü/kg/sa!) + %10–20 Dekstroz &amp; K⁺ takibi.</li>
                <li><strong>Refrakter Şok:</strong> Metilen Mavisi (1–2 mg/kg vazopleji) / %20 İntralipid (1,5 mL/kg) / Transvenöz Pacing → <strong>VA-ECMO!</strong></li>
              </ol>
            </div>
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="font-extrabold text-slate-900 dark:text-white mb-1.5">
                Neden Hemodiyaliz Etkisiz &amp; Neden HIET Çalışır?
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Diltiazem %70–80 protein bağlı ve geniş dağılım hacimli (Vd 3–5 L/kg) olduğundan <strong>hemodiyaliz / hemoperfüzyon ile uzaklaştırılamaz</strong>. KKB toksisitesinde pankreas β-hücrelerinden insülin salınımı da Ca²⁺ kanalı üzerinden bloke olduğu için <strong>hiperglisemi</strong> görülür (β-blokerden ayırt edici ipucu!) — yüksek doz insülin hem miyokardın glukoz kullanımını açar hem güçlü pozitif inotropi sağlar. SR tablet aşırı alımında aktif kömür + tüm bağırsak irrigasyonu (PEG) düşünülür.
              </p>
            </div>
          </div>
        )}
      </MonographAccordionSection>

      {/* 9. TÜRKİYE PREPARAT & KONSANTRASYON REHBERİ */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Diltizem-L® 25 mg IV Liyofilize Enjeksiyonluk Toz + 5 mL Çözücü (Gensenta — Referans)',
            presentation: '1 Tip I amber cam ampul (25 mg liyofilize toz) + 1 renksiz çözücü ampul (5 mL enjeksiyonluk su)',
            concentration: '5 mg/mL (Sulandırıldığında 25 mg / 5 mL)',
            saltOrBaseNote:
              'Sulandırıldıktan sonra iyice çalkalanıp partikül kontrolü yapılır; doğrudan 2 dk’da yavaş bolus verilebilir veya SF/D5W içine eklenerek sürekli infüzyon hazırlanır. Sulandırıldıktan/seyreltildikten sonra < 25 °C veya 2–8 °C’de 24 saat stabildir!',
            alertLevel: 'standard',
          },
          {
            name: 'Diltizem® 30 mg · 60 mg Hızlı Salımlı Tablet (Gensenta)',
            presentation: 'Konvansiyonel hızlı salımlı oral tablet (günde 3–4 bölünmüş doz)',
            concentration: '30 / 60 mg (IR)',
            saltOrBaseNote:
              'IV infüzyondan oral tedaviye geçişte ve YBÜ’de nazogastrik (NG) tüpten ezilerek verilmesi gereken hastalarda tercih edilir.',
            alertLevel: 'standard',
          },
          {
            name: 'Diltizem-SR® 90 · 120 · 240 mg / Altizem-SR® 60 · 120 mg Uzatılmış Salımlı Form',
            presentation: 'Kontrollü / uzatılmış salımlı (SR/CD) oral tablet veya kapsül (1×1 veya 2×1)',
            concentration: '60 / 90 / 120 / 240 mg (SR)',
            saltOrBaseNote:
              'ASLA EZİLMEZ / ÇİĞNENMEZ / NG’DEN KIRILIP VERİLMEZ! Ezilmesi halinde 12–24 saatlik doz anında salınarak ağır hipotansiyon, tam AV blok ve kardiyak arrest yapar!',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'Acil IV Yavaş Bolus (5 mg/mL): 1 ampul Diltizem-L® 25 mg + 5 mL çözücü = 5 mg/mL (ör. 20 mg = 4 mL; 15 mg = 3 mL; 10 mg = 2 mL — 2 dk’da yavaş puşe).',
          'Standart 1 mg/mL İnfüzyon (1:1 Pratik Pompa): 125 mg (5 flakon = 25 mL) + 100 mL SF/D5W = 125 mL (1 mg/mL) veya 50 mg (2 flakon = 10 mL) + 40 mL SF/D5W = 50 mL enjektör pompası (5–15 mg/sa = 5–15 mL/sa!).',
          'Seyreltik 0,5 mg/mL İnfüzyon: 50 mg (2 flakon = 10 mL) + 90 mL SF/D5W = 100 mL (5 mg/sa = 10 mL/sa; 10 mg/sa = 20 mL/sa).',
        ]}
        concentrationTrapWarning="LİYOFİLİZE TOZ & SR TABLET TUZAĞI: Diltizem-L® hazır sıvı değil liyofilize tozdur — kutudaki 5 mL enjeksiyonluk su ile sulandırıldığında 5 mg/mL olur (Beloc® gibi 1 mg/mL değildir; hacim hesabı 5× farklıdır!). Ayrıca Diltizem-SR® / Altizem-SR® asla ezilip NG’den verilmez!"
      />

      {/* 10. DAMAR YOLU, STABİLİTE & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="Periferik geniş ven veya SVK üzerinden 2 dk yavaş bolus ve 0,5–1 mg/mL sürekli infüzyonla güvenle uygulanır. Sık flebit yapmaz ancak 1 mg/mL üzerindeki konsantrasyonlarda venöz irritasyon artabilir."
        phRange="3,7 – 4,1 (Hafif asidik — 1 mg/mL seyreltimde periferik iyi tolere edilir)"
        osmolalityNote="Standart SF/D5W seyreltimlerinde (~0,5–1 mg/mL) izotonik sınırlardadır; ancak yüksek pH’lı ilaçlarla (Furosemid, NaHCO₃, Fenitoin, Heparin) çökelme riski yüksektir."
        compatibleDiluents={[
          '%0,9 Sodyum Klorür (SF) — Uyumlu (24 sa stabil)',
          '%5 Dekstroz (D5W) — Uyumlu (24 sa stabil)',
          '%5 Dekstroz + %0,45 NaCl — Uyumlu',
        ]}
        stabilityNote="TİTCK Diltizem-L® KÜB: Liyofilize ampul 25 °C altında ambalajında (ışıktan koruyarak) saklanır. Sulandırıldıktan veya SF/D5W ile seyreltildikten sonra 25 °C altında ya da buzdolabında (2–8 °C) 24 saat süreyle etkinliğini korur; partikül/renk değişikliği varsa atılır."
        ySiteCompatible={[
          'Dobutamin, Dopamin, Noradrenalin, Adrenalin, Nitrogliserin, Potasyum Klorür, Morfin, Fentanil, Midazolam',
        ]}
        ySiteIncompatible={[
          'Furosemid (anında çökelme!), Sodyum Bikarbonat (%8,4 NaHCO₃), Fenitoin, Tiyopental',
          'Heparin (yüksek derişimde), Ampisilin, Sefoperazon, Rifampin, İnsülin (bazı derişimlerde), Diazepam',
          'Klinik Geçimsizlik (EŞZAMANLI IV YASAK!): IV Metoprolol/Esmolol (asistol) & IV Dantrolen (fatal hiperkalemi!)',
        ]}
        extravasationProtocol="Vezikan değildir; ekstravazasyonda infüzyonu durdurun, damar yolunu değiştirin, ekstremiteyi eleve edip lokal gözlem yapın."
      />

      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ MATRİSİ */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Değişmeden böbrekten atılan oran yalnızca %2–4’tür; eGFR < 15 mL/dk, IHD, PD ve CRRT’de böbrek bazlı doz azaltımı GEREKMEZ (diyalizle ATILMAZ!)."
        renalDetails={[
          'KBY/SDBY hastalarında standart doz uygulanabilir; ancak üremik otonom nöropati ve volüm dalgalanmaları nedeniyle düşük başlangıç bolusu (0,15 mg/kg) güvenlidir.',
          '%70–80 protein bağlanması nedeniyle hemodiyalizle uzaklaştırılmaz (< %1); zehirlenmede diyaliz etkisizdir.',
        ]}
        hepaticSummary="Karaciğer (CYP3A4 + deasetilasyon) ana eliminasyon yoludur — Child-Pugh B/C sirozda doz %25–50 AZALTILMALIDIR!"
        hepaticDetails={[
          'Sirozda ilk geçiş metabolizması düşerek oral biyoyararlanım %40’tan %70–90’a çıkar ve eliminasyon yarı ömrü belirgin uzar.',
          'Child-Pugh C hastada sirotik vazopleji + negatif inotropi derin hipotansiyon/AV blok yapabilir → düşük doz (10 mg bolus, 5 mg/sa) veya karaciğerden bağımsız Esmolol seçilir.',
        ]}
        {...STANDALONE_ORGAN_PART1['diltiazem']}
      />

      {/* 12. GERİATRİ & OBEZİTE */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="≥ 70 Yaşta Düşük Doz (0,15 mg/kg veya 10 mg)!"
        geriatricPoints={[
          'Yaşlılarda hepatik klirens yavaşladığından t½ uzar ve gizli sinüs düğümü disfonksiyonu / ileti bloğu sıktır. Standart 0,25 mg/kg (~20 mg) yerine düşük doz 0,15 mg/kg (~10 mg) yavaş IV bolus, benzer hız kontrolü sağlarken hipotansiyon insidansını belirgin düşürür!',
          'Geriatrik hastada sürekli infüzyon 5 mg/sa ile başlatılıp dikkatle titre edilir.',
        ]}
        obesityWeightScalarBadge="Obezitede IBW / AdjBW Kullan (Maks 1. Bolus 25 mg!)"
        obesityPoints={[
          'Morbid obezitede toplam vücut ağırlığı (TBW) üzerinden 0,25 mg/kg hesaplamak aşırı doz (> 30–35 mg) ve ağır hipotansiyon/AV blok oluşturur; İdeal (IBW) veya Düzeltilmiş Vücut Ağırlığı (AdjBW) kullanılmalı ve 1. bolus 25 mg’ı aşmamalıdır.',
          'Sürekli infüzyon ağırlıktan bağımsız sabit 5–15 mg/sa olarak titre edilir.',
        ]}
      />

      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="TİTCK KÜB Kategori C — Gebelikte SVT/AF hız kontrolünde 1. TERCİH DEĞİLDİR (Adenozin, Metoprolol veya Verapamil daha geniş gebelik güvenlik verisine sahiptir); hayvan çalışmalarında yüksek dozlarda teratojenite bildirilmiştir."
        pregnancyDetails={[
          '2023 HRS & ESC gebelikte aritmi kılavuzlarına göre gebelikte AV nod hız kontrolü gerektiğinde öncelikle β₁-selektif bloker (Metoprolol) veya Digoksin tercih edilir; Diltiazem yalnızca diğer ajanlar kontrendike/etkisizse kar-zarar analiziyle düşünülür.',
          'Plasentayı geçer ve maternal hipotansiyon yoluyla uteroplasental perfüzyonu azaltabilir.',
        ]}
        lactationSummary="Anne sütüne düşük düzeyde geçer (RID < %1–2) — Amerikan Pediatri Akademisi (AAP) emzirme ile genelde uyumlu kabul eder; ancak TİTCK KÜB emzirmede dikkat/alternatif önerir."
        lactationDetails={[
          'Maternal tedavi zorunluysa düşük dozda bebekte bradikardi ve letarji takibi yapılır; alternatif olarak Metoprolol veya Nifedipin sık tercih edilir.',
        ]}
      />

      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Hipotansiyon (Akut IV En Sık Yan Etki)',
            incidenceOrSeverity: '%4 – %12 (Hızlı Puşede Daha Yüksek)',
            tone: 'rose',
            detail:
              'Periferik vazodilatasyon + negatif inotropiye bağlıdır → infüzyonu durdur, sıvı + IV %10 Kalsiyum Glukonat 1–2 g (hızlı vazokonstriksiyon/inotropi!) + gerekirse Noradrenalin.',
          },
          {
            title: 'Akut Kalp Yetmezliği Dekompansasyonu / Akciğer Ödemi',
            incidenceOrSeverity: 'HFrEF (< %40)’te Kritik Risk!',
            tone: 'rose',
            detail:
              'LVEF < %40 hastada negatif inotropiyle hızlı akciğer ödemi ve kardiyojenik şok tetikler → IV Kalsiyum + inotrop (Dobutamin/Milrinon) + diüretik/NIV.',
          },
          {
            title: 'Sinüs Bradikardisi · Kavşak Ritmi · 1./2./3. Derece AV Blok',
            incidenceOrSeverity: '%2 – %6',
            tone: 'amber',
            detail:
              'PR > 0,24 sn veya semptomatik bradikardide kesilir; IV Atropin, IV Kalsiyum ve gerekirse transkütan pacing uygulanır.',
          },
          {
            title: 'Periferik Ayak Bileği Ödemi & Kabızlık (Oral Kronik)',
            incidenceOrSeverity: '%5 – %15',
            tone: 'teal',
            detail:
              'Prekapiller arteriyoler vazodilatasyona bağlı ödem (diüretiğe zayıf yanıt verir; ACEi/ARB azaltır) ve GİS düz kas gevşemesine bağlı kabızlık.',
          },
          {
            title: 'Diş Eti Hiperplazisi · Flushing · Baş Ağrısı · Hafif AST/ALT Artışı',
            incidenceOrSeverity: '%1 – %5',
            tone: 'indigo',
            detail:
              'Kronik kullanımda gingival hiperplazi, nadiren kolestatik hepatit veya cilt döküntüsü görülebilir.',
          },
        ]}
      />

      {/* 15. ÖZEL KLİNİK DURUMLAR (ANESTEZİ, KVC, KOAH) */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'Malign Hipertermi & Dantrolen ile Kesin Geçimsizlik (Anestezi Board Kuralı!)',
            detail:
              'Dantrolen (sarkoplazmik retikulum RyR1 blokeri) + Diltiazem/Verapamil kombinasyonu hücre dışı K⁺ yükselmesine (ağır hiperkalemi!) ve geri dönüşü zor kardiyovasküler kollapsa yol açar. Malign hipertermi şüphesinde Diltiazem derhal kesilmelidir!',
          },
          {
            title: 'Volatil Anestezikler & Nöromüsküler Bloker (NMB) Etkileşimi',
            detail:
              'Volatil anestezikler (Sevofluran/İzofluran) de L-tipi Ca²⁺ akımını inhibe ettiğinden Diltiazem ile aditif negatif inotropi, AV blok ve vazodilatasyon yapar. Ayrıca presinaptik Ca²⁺ girişini azaltarak non-depolarizan NMB’lerin (Rokuronyum, Vekuronyum) etkisini hafifçe uzatabilir (TOF monitörizasyonu!).',
          },
          {
            title: 'İntraoperatif IV Kalsiyum İle “Ön-Yükleme” (Pre-Treatment) Tartışması',
            detail:
              'Sınırda tansiyonlu (SKB 95–105 mmHg) hızlı AF hastasında Diltiazem öncesi veya hipotansiyon geliştiğinde verilen 1 g IV Kalsiyum Glukonat, Diltiazem’in AV düğüm hız kontrol etkisini bozmadan periferik vazodilatatör hipotansiyonu anlamlı ölçüde önleyebilir/düzeltebilir.',
          },
          {
            title: 'KOAH / Astım + Hızlı AF veya MAT’ta Altın Seçenek',
            detail:
              'Şiddetli bronkospazm veya KOAH alevlenmesi olan LVEF ≥ %40 hastada β-blokerler bronkokonstriksiyon riski taşırken Diltiazem hava yolu düz kasını gevşetir ve güvenli hız kontrolü sağlar.',
          },
        ]}
      />

      {/* 16. DERİN FARMAKODİNAMİK ANALİZ */}
      <DeepPharmacodynamicsBlock
        isDark={isDark}
        sectionId="sec-derin-pd"
        defaultOpen={false}
        receptorMechanism={{
          title: 'Voltaj Kapılı L-Tipi Ca²⁺ Kanalı (Cav1.2) — Benzotiazepin Bağlanma Bölgesi',
          summary:
            'Kalsiyum kanal blokerleri Cav1.2 α₁ alt biriminde 3 ayrı allosterik bağlanma bölgesine tutunur: Dihidropiridin (Nikardipin/Amlodipin — vasküler seçici), Fenilalkilamin (Verapamil — en güçlü kardiyak/AV blok + en güçlü negatif inotrop) ve Benzotiazepin (Diltiazem — dengeli AV düğüm + koroner/periferik vazodilatör):',
          points: [
            'Kullanım-Bağımlı (Use-Dependent) Blokaj: Hızlı ateşleyen SA/AV düğüm hücrelerinde (hızlı AF/SVT!) açık ve inaktif L-tipi Ca²⁺ kanallarına bağlanma afinitesi artar → taşikardik düğümü seçici biçimde frenler.',
            'Verapamil vs Diltiazem: Diltiazem, Verapamil’e kıyasla daha az negatif inotropi ve daha az kabızlık yaparken, hızlı AF hız kontrolünde eşit etkinlik ve daha iyi hemodinamik tolerans sunar.',
          ],
        }}
        intracellularSignaling={{
          title: 'Damar Düz Kası vs Kardiyak İleti & KKB Toksisitesinde HIET Mekanizması',
          summary:
            'Hücre içi serbest Ca²⁺ azalması damar düz kasında miyozin hafif zincir kinazı (MLCK) baskılayarak vazodilatasyon yaparken, kardiyak miyositlerde eksitasyon-kontraksiyon eşleşmesini zayıflatır:',
          points: [
            'Hiperglisemi İpucu (KKB vs β-Bloker Ayrımı): Pankreas β-hücrelerinde insülin ekzositozu L-tipi Ca²⁺ kanallarına bağımlıdır! Ağır Diltiazem/Verapamil aşırı alımında karakteristik HİPERGLİSEMİ görülür (β-bloker zehirlenmesinde ise hipoglisemi/öglisemi beklenir!).',
            'HIET + Kalsiyum Sinerjisi: IV Kalsiyum transmembran Ca²⁺ gradyanını zorlayarak kanallardan akışı artırır; Yüksek Doz İnsülin (HIET) ise miyokardın glukoz metabolizmasını ve kontraktilitesini geri kazandırır.',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Kardiyak İleti Sistemi & Koroner Yatak',
            tissueTarget: 'SA Düğüm · AV Düğüm · Epikardiyal Koronerler · Radyal Arter',
            accent: 'indigo',
            points: [
              'AV Düğüm PR Uzaması: P-R aralığını ve A-H iletim süresini uzatır; normal His-Purkinje (H-V) iletimini belirgin etkilemez.',
              'Koroner Vazodilatasyon: Prinzmetal anjinada ve KVC radyal arter greftinde endojen vazokonstriktörlere (serotonin, tromboksan, endotelin) karşı güçlü spazmolitik etki gösterir.',
            ],
          },
          {
            systemTitle: 'Hepatik CYP3A4 / P-gp Sistemi (Mekanizma-Bazlı İnhibisyon)',
            tissueTarget: 'Karaciğer Hepatositleri · Enterositler',
            accent: 'sky',
            points: [
              'Oto-İnhibisyon: Diltiazem metabolitleri CYP3A4 enzimine kovalent/yarı-geri dönüşümsüz bağlanarak hem kendi klirensini (> 24 sa infüzyonda!) hem de Midazolam, Fentanil, Simvastatin, Takrolimus ve DOAK klirensini belirgin düşürür.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'İnfüzyon Tavanı (15 mg/sa · 24 sa) & Düşük Doz Bolus Avantajı',
          summary:
            '15 mg/sa üzerinde hız kontrolü kazancı platosuna ulaşırken hipotansiyon ve tam AV blok riski dikey artar; 24 saatten uzun infüzyonda oto-inhibisyon nedeniyle birikim başlar.',
          points: [
            'Düşük Doz (0,15 mg/kg veya 10 mg) vs Standart (0,25 mg/kg): Güncel acil tıp meta-analizlerinde düşük doz bolus (≤ 0,2 mg/kg) benzer hız kontrolü sağlarken hipotansiyon riskini anlamlı azaltmıştır.',
          ],
        }}
        clinicalPearls={[
          'LVEF’yi bilmeden hızlı AF’de Diltiazem basma: Yatak başı hızlı POCUS (FOCUS) ile sol ventrikül kontraktilitesini gözle kontrol etmek 30 saniye sürer ve HFrEF felaketini önler!',
          'Dantrolen + Diltiazem = Hiperkalemik Kardiyak Arrest!',
          'IV Diltiazem’den orala geçerken [(mg/sa × 3 + 3) × 10] formülünü kullan ve ilk oral dozdan 3 saat sonra IV infüzyonu kapat.',
        ]}
      />

      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Diltiazem"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Dantrolen (Malign Hipertermi Tedavisi)',
            mechanism: 'Sinerjik Hücre İçi Ca²⁺ & K⁺ Dengesizliği + Miyokard Depresyonu',
            clinicalEffect: 'Şiddetli hiperkalemi, ağır ventriküler aritmi ve fatal kardiyovasküler kollaps!',
            management: 'KESİNLİKLE KONTRENDİKE! Dantrolen gereken her durumda Diltiazem derhal kesilir.',
          },
          {
            severity: 'X',
            agent: 'IV β-Blokerler (Metoprolol, Esmolol) & İvabradin',
            mechanism: 'Sinerjik SA/AV Düğüm Blokajı & Negatif İnotropi (İvabradin: CYP3A4 ↑ + If/Ca²⁺)',
            clinicalEffect: 'Derin sinüs bradikardisi, tam AV blok, kardiyojenik şok ve kardiyak asistol!',
            management: 'Eşzamanlı IV uygulama YASAKTIR; İvabradin ile kombinasyon kontrendikedir.',
          },
          {
            severity: 'D',
            agent: 'Simvastatin · Lovastatin · Atorvastatin (CYP3A4 Statinler)',
            mechanism: 'Orta-Güçlü CYP3A4 İnhibisyonu',
            clinicalEffect: 'Statin plazma düzeyi 3–5 kat yükselir → ağır miyopati ve rabdomiyoliz!',
            management: 'Simvastatin MAKSİMUM 10 mg/gün (Lovastatin maks 20 mg/gün) ile sınırlanır; mümkünse Pravastatin veya Rosuvastatin seçin.',
          },
          {
            severity: 'D',
            agent: 'Midazolam · Fentanil · Alfentanil · Buspiron · Karbamazepin',
            mechanism: 'CYP3A4 İnhibisyonu (Anestezide Klirens Azalması!)',
            clinicalEffect: 'Uzamış sedasyon, solunum depresyonu ve gecikmiş uyanma; Karbamazepin toksisitesi (ataksi/diplopi).',
            management: 'Anestezide ve YBÜ’de Midazolam/opioid dozlarını dikkatle titre edin; Karbamazepin düzeyini izleyin.',
          },
          {
            severity: 'D',
            agent: 'Takrolimus · Siklosporin · Sirolimus (Transplant İmmünosüpresanları)',
            mechanism: 'CYP3A4 ve P-gp İnhibisyonu',
            clinicalEffect: 'Kalsinörin inhibitör düzeyi %50–100+ artar → akut nefrotoksisite ve nörotoksisite!',
            management: 'Transplant ekibiyle doz azaltımı ve sık ilaç düzeyi (C0) takibi yapın (bazen bilinçli olarak doz-tasarrufu için kombine edilir).',
          },
          {
            severity: 'D',
            agent: 'Apiksaban · Rivaroksaban · Edoksaban · Digoksin',
            mechanism: 'CYP3A4 ve P-gp İnhibisyonu (+ Digoksin ile Aditif AV Blok)',
            clinicalEffect: 'DOAK kanama riskinde artış (özellikle KBY’de) ve Digoksin düzeyinde ~%20–30 artış + bradikardi.',
            management: 'Kanama ve böbrek fonksiyonlarını izleyin; Digoksin + Diltiazem kombinasyonunda EKG PR/KH takibi yapın.',
          },
        ]}
        references={[
          {
            authors: 'Van Gelder IC, Rienstra M, Bunting KV, et al. / Joglar JA et al.',
            title: '2024 ESC & 2023–2024 ACC/AHA/ACCP/HRS Guidelines for the Management of Atrial Fibrillation.',
            journal: 'European Heart Journal / Circulation',
            year: 2024,
            note: 'LVEF ≥ %40 hızlı AF’de IV Diltiazem Sınıf I hız kontrolü; HFrEF (< %40) ve pre-eksite WPW AF’de Sınıf III (Zararlı) kontrendikasyon.',
          },
          {
            authors: 'Brugada J, Katritsis DG, Arbelo E, et al.',
            title: '2019 ESC Guidelines for the management of patients with supraventricular tachycardia.',
            journal: 'European Heart Journal',
            year: 2020,
            note: 'Adenozine dirençli stabil dar QRS SVT ve MAT yönetiminde IV Diltiazem kullanımı.',
          },
          {
            authors: 'Lavonas EJ, Akpunonu PD, Arens AM, et al.',
            title: '2023 AHA Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning (CCB Toxicity).',
            journal: 'Circulation',
            year: 2023,
            note: 'KKB zehirlenmesinde IV Kalsiyum, Vazopressör, Yüksek Doz İnsülin Öglisemi (HIET) ve VA-ECMO algoritması.',
          },
          {
            authors: 'Gensenta İlaç San. ve Tic. A.Ş. — TİTCK KÜB.',
            title: 'Diltizem-L® 25 mg IV Liyofilize Enjeksiyonluk Toz Kısa Ürün Bilgisi (KÜB).',
            journal: 'TİTCK',
            year: 2026,
            note: '25 mg liyofilize ampul + 5 mL enjeksiyonluk su (5 mg/mL), sulandırıldıktan/seyreltildikten sonra 24 saat stabilite ve saklama koşulları.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/diltiazem.html"
        medscapeUrl="https://reference.medscape.com/drug/cardizem-cd-tiazac-diltiazem-342374"
      />
    </div>
  );
};
