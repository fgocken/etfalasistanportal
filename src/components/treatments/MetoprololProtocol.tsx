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

type MetoprololTabId = 'af_svt' | 'intraop_poise' | 'acs_commit' | 'peds_salt_rescue';
type PatientProfileId = 'standard_adult' | 'geriatric_frail' | 'child_pugh_c';

export const MetoprololProtocol: React.FC<Props> = ({ isDark }) => {
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const [activeTab, setActiveTab] = useState<MetoprololTabId>('af_svt');
  const [profile, setProfile] = useState<PatientProfileId>('standard_adult');
  const [dosesGiven, setDosesGiven] = useState<number>(1);
  const [pedsWeightKg, setPedsWeightKg] = useState<number>(25);

  // Doz öncesi güvenlik kontrol listesi (AF/SVT & AKS için)
  const [sbpOk, setSbpOk] = useState<boolean>(true);
  const [hrOk, setHrOk] = useState<boolean>(true);
  const [noDecompHf, setNoDecompHf] = useState<boolean>(true);
  const [noWpwOrAvb, setNoWpwOrAvb] = useState<boolean>(true);

  const pedsSliderId = useId();
  const allSafe = sbpOk && hrOk && noDecompHf && noWpwOrAvb;

  const profileCfg = useMemo(() => {
    if (profile === 'geriatric_frail') {
      return {
        label: 'Yaşlı (≥ 75 y) / Kırılgan',
        stepMg: 2.5,
        maxMg: 10,
        interval: '10 dk',
        pushTime: '2–3 dk yavaş IV',
        note: 'Barorefleks körelmesi ve gizli SSS riski nedeniyle 2,5 mg (2,5 mL) ile başla, 2–3 dk’da yavaş uygula ve en az 10 dk bekle.',
      };
    }
    if (profile === 'child_pugh_c') {
      return {
        label: 'Ağır Siroz (Child-Pugh C / Şant)',
        stepMg: 1.25,
        maxMg: 5,
        interval: '10–15 dk',
        pushTime: '2–3 dk yavaş IV',
        note: 'Hepatik CYP2D6 klirensi çöktüğü için yarı ömür 7–9+ saate uzar! 1,25–2,5 mg çok düşük başla veya karaciğerden bağımsız IV Esmolol tercih et!',
      };
    }
    return {
      label: 'Standart Erişkin',
      stepMg: 5,
      maxMg: 15,
      interval: '5 dk',
      pushTime: '1–2 dk yavaş IV (maks 1–2 mg/dk)',
      note: 'Beloc® 5 mg / 5 mL (1 mg/mL) ampulden 2,5–5 mg (2,5–5 mL) 1–2 dk’da yavaş IV puşe; 5 dk arayla en fazla 3 doz (toplam maks 15 mg = 3 ampul).',
    };
  }, [profile]);

  const cumulativeMg = Math.min(profileCfg.maxMg, dosesGiven * profileCfg.stepMg);
  const pedsSingleMg = Math.min(5, pedsWeightKg * 0.1);
  const pedsMaxSingleMg = Math.min(5, pedsWeightKg * 0.2);

  const fmt = (val: number, digits = 1) => val.toFixed(digits).replace('.', ',');

  const copySummaryText = useMemo(() => {
    if (activeTab === 'af_svt') {
      return [
        `METOPROLOL TARTARAT (BELOC® 5 mg/5 mL — 1 mg/mL) IV ORDER — AKUT AF / FLUTTER / SVT`,
        `• Hasta Profili: ${profileCfg.label}`,
        `• Doz Şeması: ${fmt(profileCfg.stepMg, profileCfg.stepMg % 1 === 0 ? 0 : 2)} mg (${fmt(profileCfg.stepMg, profileCfg.stepMg % 1 === 0 ? 0 : 2)} mL) ${profileCfg.pushTime}; yanıt yetersizse ${profileCfg.interval} arayla tekrar (maks ${profileCfg.maxMg} mg).`,
        `• Kümülatif Planlanan (${dosesGiven} doz): ${fmt(cumulativeMg, cumulativeMg % 1 === 0 ? 0 : 2)} mg IV.`,
        '• Zorunlu Kesme Eşikleri: SKB < 100–110 mmHg, KH < 50/dk, yeni PR > 0,24 sn / AV blok, ral/dekompanse KY veya bronkospazm → DURDUR!',
        '• Oral Geçiş (15–20 dk sonra): Metoprolol Tartarat 25–50 mg PO q6–12h veya Metoprolol Süksinat (Beloc® ZOK) 50–100 mg PO 1×1.',
      ].join('\n');
    }
    if (activeTab === 'intraop_poise') {
      return [
        'METOPROLOL PERİOPERATİF & İNTRAOPERATİF ORDER (ESC 2022 / AHA 2024 / POISE)',
        '• Preoperatif Kronik Kullanıcı: Ameliyat sabahı TAM DOZ DEVAM ET (ani kesme → rebound taşikardi & MI!).',
        '• De Novo (İlk Kez Başlama): Ameliyat günü yüksek doz Metoprolol BAŞLAMA (POISE: mortalite + %33, inme + %117!).',
        '• İntraoperatif Stabil Taşikardi/İskemi: Beloc® 1–2,5 mg yavaş IV titre (maks 5–15 mg); hemodinami kırılgan/kanamalı hastada t½ 9 dk Esmolol seç!',
      ].join('\n');
    }
    if (activeTab === 'acs_commit') {
      return [
        'METOPROLOL IV ORDER — SEÇİLMİŞ AKUT MI (COMMIT/CCS-2 GÜVENLİK KRİTERLERİYLE)',
        '• Zorunlu Şartlar: Killip I (ral/KY yok), SKB > 120 mmHg, KH > 60/dk, PR < 0,24 sn, yaş < 70 / kardiyojenik şok riski yok.',
        '• Doz: 5 mg IV (1–2 dk yavaş) × 3 doz (2–5 dk arayla; maks 15 mg) → Tolere ederse 15 dk sonra 25–50 mg PO q6h × 48 sa.',
        '• Kısıtlama: Killip ≥ II veya şok riski varsa IV Metoprolol VERME — hemodinami stabilleşince ilk 24 sa içinde düşük doz ORAL başla!',
      ].join('\n');
    }
    return [
      `METOPROLOL PEDİATRİK (${pedsWeightKg} kg) & TOKSİSİTE KURTARMA ÖZETİ`,
      `• Pediatrik IV (Seçilmiş SVT — 0,1–0,2 mg/kg): ${fmt(pedsSingleMg, 2)}–${fmt(pedsMaxSingleMg, 2)} mg IV (maks 5 mg/doz, 1–2 dk yavaş).`,
      '• Tuz Kuralı: Tartarat (IR, 2×/gün) ↔ Süksinat ZOK (CR, 1×/gün) günlük toplam doz ~1:1; Beloc® ZOK ASLA ezilmez / NG’den kırılıp verilmez!',
      '• β-Bloker Doz Aşımı Kurtarma: Atropin → Glukagon 3–5 mg IV (+ 1–5 mg/sa) → Yüksek Doz İnsülin (HIET 1 Ü/kg + 0,5–1 Ü/kg/sa + Dekstroz) → Noradrenalin → İntralipid / VA-ECMO.',
    ].join('\n');
  }, [activeTab, profileCfg, dosesGiven, cumulativeMg, pedsWeightKg, pedsSingleMg, pedsMaxSingleMg]);

  return (
    <div className="space-y-6">
      {/* 1. HIZLI GEZİNTİ ÇUBUĞU */}
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Etki Mekanizması' },
          { id: 'sec-pkpd', label: 'PK / CYP2D6' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'Titrasyon & POISE' },
          { id: 'sec-tr-preparat', label: 'TR Formları (ZOK!)' },
          { id: 'sec-uyumluluk', label: 'Uygulama & Stabilite' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'POISE · COMMIT · NG' },
          { id: 'sec-derin-pd', label: 'Derin PD & Antidot' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      {/* 2. ISMP HIGH-ALERT & TALL-MAN GÜVENLİĞİ */}
      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="metoPROLOL (METOPROLOL)"
        confusionRiskWith="metoclopramide · metolazone · Tartarat (IR) vs Süksinat (ZOK/CR) tuz hatası · Beloc® ZOK’un ezilmesi!"
        criticalAlerts={[
          'POISE KURALI — AMELİYAT GÜNÜ YÜKSEK DOZ DE NOVO METOPROLOL BAŞLAMA! Kronik β-bloker kullanan hasta ameliyat sabahı DEVAM ETMELİDİR (rebound iskemi/MI önlenir); ancak ilk kez cerrahi günü başlanan yüksek doz Metoprolol POISE çalışmasında tüm nedenli mortaliteyi %33, inmeyi %117 ARTIRMIŞTIR!',
          'COMMIT/CCS-2 KARDİYOJENİK ŞOK TUZAĞI: Akut MI’da Killip ≥ II (ral/akut KY), SKB < 120 mmHg, KH < 60/dk, PR > 0,24 sn veya > 70 yaş şok riski varsa IV Metoprolol VERME! Kardiyojenik şoku %30 artırır — stabilleşince oral düşük doz başla.',
          'IV METOPROLOL (t½ 3–5 sa) vs ESMOLOL (t½ 9 dk) AYRIMI & PRE-EKSİTE WPW AF YASAĞI: Hemodinamisi kırılgan, kanamalı veya septik ameliyathane/YBÜ hastasında IV Beloc® hipotansiyon yaparsa etkisi SAATLERCE sürer → bu hastalarda önce Esmolol seç! Pre-eksite WPW AF’de AV düğüm bloğu VF tetikler (Sınıf III YASAK!).',
          'TARTRAT vs SÜKSİNAT (BELOC® ZOK) EZME YASAĞI & FEOKROMOSİTOMA / KOKAİN: Beloc® ZOK (uzatılmış salımlı süksinat) ASLA ezilip nazogastrik (NG) tüpten verilmez (ani doz boşalması → ağır bradikardi/hipotansiyon! NG’de kısa etkili tartarat veya IV kullan!). Feokromositomada α-blokaj öncesi tek başına β-bloker şiddetli hipertansif kriz yapar!',
        ]}
        antidoteOrRescue="β-BLOKER DOZ AŞIMI / AĞIR BRADİKARDİ-ŞOK KURTARMA BASAMAKLARI (AHA 2023): (1) IV Atropin 0,5–1 mg + sıvı; (2) IV GLUKAGON 3–5 mg yavaş bolus (50–150 mcg/kg; bulantı/kusma yapar!) → 1–5 mg/sa infüzyon (β-reseptörden bağımsız cAMP↑); (3) YÜKSEK DOZ İNSÜLİN ÖGLİSEMİ TEDAVİSİ (HIET): 1 Ü/kg IV bolus + 0,5–1 Ü/kg/sa (dirençlide 10 Ü/kg/sa’ya kadar) + %10–20 Dekstroz & K⁺ takibi (en güçlü pozitif inotrop!); (4) Noradrenalin / Adrenalin + transvenöz pacing + lipofilik metoprololde %20 İntralipid (1,5 mL/kg) + refrakter şokta VA-ECMO! (EXTRIP 2021: Hemodiyaliz metoprololde etkisizdir!)"
      />

      {/* 3. KİMLİK & KLİNİK ÖZET HEADER */}
      <section
        id="sec-ozet"
        className={`scroll-mt-20 p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-sky-950/25 to-slate-900 border-sky-500/30'
            : 'bg-gradient-to-br from-white via-sky-50/70 to-white border-sky-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/15">
              Antiaritmik (Sınıf II) &amp; Antihipertansif · Kardiyoselektif β₁-Bloker
            </span>
            <span aria-hidden="true">·</span>
            <span>Beloc® 5 mg/5 mL IV · Beloc® ZOK · Saneloc® · Lopresor®</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C07AB02</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Metoprolol (Tartarat IV/IR &amp; Süksinat ZOK/CR) Monografisi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> İntrinsik
            sempatomimetik aktivitesi (ISA) olmayan, orta lipofilik, kardiyoselektif{' '}
            <strong>β₁-adrenerjik reseptör antagonisti</strong>. Acil servis, ameliyathane ve yoğun bakımda{' '}
            <strong>hızlı ventrikül yanıtlı AF/flutter hız kontrolünün</strong>, dar QRS SVT’nin ve hemodinamik stabil
            perioperatif taşikardi/iskeminin 1. basamak IV ajanıdır (<strong>Beloc® 5 mg/5 mL = 1 mg/mL</strong>; 2,5–5
            mg yavaş puşe, maks 15 mg). Böbrek yetmezliğinde birikmez; ancak{' '}
            <strong>POISE</strong> (cerrahi günü yüksek doz başlama yasağı), <strong>COMMIT</strong> (Killip ≥ II şok
            riski), <strong>CYP2D6 polimorfizmi</strong> ve <strong>Tartarat vs Süksinat ZOK</strong> ayrımı kritik
            önemdedir.
          </p>
        </div>

        {/* Hızlı Özet Metrik Kartları */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-sky-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              IV Bolus (Beloc® 5 mg/5 mL)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              2,5 – 5 mg IV (1–2 dk)
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              5 dk arayla · Maks 15 mg (3 amp)
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-sky-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Başlangıç · Tepe · Yarı Ömür
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              1–2 dk · Tepe 20 dk · t½ 3–5 sa
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              CYP2D6 zayıf / Siroz: t½ 7–9 sa!
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-sky-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              POISE &amp; COMMIT Kuralı
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              Kronik: DEVAM · De Novo ❌
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Killip ≥ II &amp; WPW AF’de VERME!
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-sky-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Organ &amp; Antidot Kurtarma
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              Renal/HD %100 · KC Child C ↓
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Antidot: Glukagon + HIET İnsülin
            </div>
          </div>
        </div>
      </section>

      {/* 4. ETKİ MEKANİZMASI */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Metoprolol, kardiyak miyokard, SA/AV düğüm ve renal jukstaglomerüler hücrelerdeki Gs-kenetli β₁-adrenerjik reseptörleri yarışmalı (kompetitif) olarak bloke eder. Adenilat siklaz inhibisyonuyla hücre içi cAMP ve PKA aktivitesi düşer → L-tipi Ca²⁺ akımı (ICa,L) ve pacemaker If akımı baskılanır. Sonuç: negatif kronotropi (KH↓), negatif dromotropi (AV ileti yavaşlaması / PR↑), negatif inotropi (MVO₂↓) ve plazma renin salınımında azalma."
        pillars={[
          {
            title: 'Kardiyoselektif β₁ Blokaj (20–50× Afiniteli — Doza Bağımlı!)',
            detail:
              'Terapötik dozlarda bronşiyal ve vasküler β₂ reseptörleri görece korur; ancak yüksek dozlarda (> 100–200 mg/gün veya hızlı/tekrarlayan IV yükleme, CYP2D6 zayıf metabolize ediciler) selektivite kaybolarak bronkospazm tetikleyebilir!',
          },
          {
            title: 'AV Düğüm Hız Kontrolü & MVO₂ Tasarrufu (Diyastolik Dolum ↑)',
            detail:
              'Kalp hızını yavaşlatarak diyastolik koroner perfüzyon süresini uzatır ve miyokard oksijen talebini (MVO₂) belirgin düşürür; ventriküler fibrilasyon eşiğini yükseltir (antifibrilatuar etki).',
          },
          {
            title: 'ISA Yok · Membran Stabilizasyonu Yok (Terapötik Dozda)',
            detail:
              'İntrinsik sempatomimetik aktivitesi yoktur; bu nedenle istirahat kalp hızını net biçimde düşürür ve kronik kalp yetmezliğinde (Süksinat/MERIT-HF) patolojik ventriküler remodelingi önler.',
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
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-sky-500/15 text-sky-600 dark:text-sky-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME) &amp; CYP2D6 Polimorfizmi</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-sky-500/15 text-sky-700 dark:text-sky-300">
                  t½: 3–5 sa · CYP2D6 · Protein Bağlama %10
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Yüksek hepatik ilk geçiş (~%50 oral biyoyararlanım), düşük protein bağlanması (~%5–10), orta lipofilisite ve CYP2D6 genetik varyasyonu.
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
                <span className="text-base font-bold font-mono text-sky-600 dark:text-sky-400 mt-1 block">
                  1–2 dk · Tepe 20 dk
                </span>
                <span className="text-[10px] text-slate-400">Klinik etki süresi: 5–8 saat</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon Yarı Ömrü
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  3 – 5 Saat
                </span>
                <span className="text-[10px] text-slate-400">CYP2D6 PM / Siroz: 7–9 sa!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Oral Biyoyararlanım
                </span>
                <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1 block">
                  ~%50 (IV: %100)
                </span>
                <span className="text-[10px] text-slate-400">IV → PO dönüşüm ~1:2,5!</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Metabolizma &amp; Atılım
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  %95 CYP2D6 · Renal &lt;%5
                </span>
                <span className="text-[10px] text-slate-400">Aktif metabolit YOK</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>CYP2D6 Genetik Polimorfizmi (%7–10 Zayıf Metabolize Edici!):</strong> Metoprolol karaciğerde
                ağırlıklı olarak <strong>CYP2D6</strong> ile inaktif metabolitlere yıkılır. Toplumun ~%7–10’unu oluşturan
                CYP2D6 zayıf metabolize edicilerde (veya Paroksetin, Fluoksetin, Bupropion, Propafenon gibi güçlü CYP2D6
                inhibitörleri alanlarda) plazma düzeyi <strong>4–5 kat artar</strong>, yarı ömür <strong>7–9 saate</strong>{' '}
                uzar ve β₁-selektivite kaybolarak ağır bradikardi / bronkospazm ortaya çıkar!
              </p>
              <p>
                <strong>IV → Oral Doz Oranı (~1 : 2,5):</strong> Oral emilim tamdır ancak %50 hepatik ilk geçiş
                eliminasyonu nedeniyle sistemik maruziyet IV dozun yaklaşık %40–50’sidir (5 mg IV ≈ 12,5–15 mg PO).
                Ayrıca orta lipofilisitesi sayesinde kan-beyin bariyerini geçer (canlı rüyalar/kabuslar görülebilir) ve
                düşük protein bağlanmasına (%5–10) rağmen geniş Vd (~4–5,6 L/kg) nedeniyle hemodiyalizle uzaklaştırılamaz.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 6. KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Kardiyojenik şok veya akut dekompanse kalp yetmezliği (akciğer ödemi, yaygın ral, inotrop/vazopresör gereksinimi — COMMIT/CCS-2 uyarısı!).',
          'Pre-eksite Atriyal Fibrilasyon / Flutter (WPW Sendromu — "FBI"): AV düğüm blokajı aksesuar yoldan 1:1 iletimi hızlandırarak ani Ventriküler Fibrilasyon (VF) yapar!',
          '2. veya 3. Derece AV Blok · Hasta Sinüs Sendromu (SSS) · Belirgin sinüs bradikardisi (KH < 45–50/dk; çalışan pacemaker yokluğunda).',
          'Semptomatik hipotansiyon: TİTCK Beloc® KÜB’üne göre Akut MI’da SKB < 100 mmHg, KH < 45/dk veya PR > 0,24 sn; SVT tedavisinde SKB < 110 mmHg ise IV Metoprolol UYGULANMAZ!',
          'Feokromositoma krizi (α-blokaj öncesinde tek başına β-bloker → karşılanmamış α₁-vazokonstriksiyonla katastrofik hipertansif kriz!) ve gangren tehdidi olan ağır periferik arter hastalığı.',
        ]}
        relativeItems={[
          'Bronşiyal astım veya aktif bronkospastik KOAH alevlenmesi: Kardiyoselektif olsa da yüksek dozlarda β₂ blokajıyla şiddetli bronkospazm yapabilir — aktif wheezing varsa Esmolol (daha yüksek β₁ selektivite + 9 dk yarı ömür) veya KKB (Diltiazem) tercih edilir.',
          'Akut Kokain İntoksikasyonu (güncel kılavuzlarda tartışmalı olsa da karşılanmamış α-uyarı riski nedeniyle önce Benzodiazepin + Nitrat/Fentolamin seçilir).',
          'İnsülin kullanan labil diyabet (hipogliseminin taşikardi/tremor belirtilerini maskeler — terleme korunur!).',
          'Eşzamanlı IV Verapamil veya IV Diltiazem uygulaması (sinerjik derin AV blok, asistol ve kardiyojenik kollaps — ASLA eşzamanlı IV verilmez!).',
        ]}
        clinicalNote="İntraoperatif veya YBÜ’de ani gelişen hızlı AF/taşikardide hastanın volüm durumu/kanaması belirsizse veya KB sınırda (SKB 95–110 mmHg) ise 3–5 saat etkili IV Metoprolol yerine 9 dakika yarı ömürlü IV ESMOLOL seçmek geri dönüşlü güvenlik sağlar!"
      />

      {/* 7. KLİNİK ENDİKASYONLAR & KILAVUZ DOZLARI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri (ESC 2024 · AHA · POISE · COMMIT)"
        icon={<BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">IV: 2,5–5 mg q5dk (maks 15 mg) · ZOK: 25–200 mg</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-sky-500 shrink-0" />
                Hızlı Ventrikül Yanıtlı AF / Flutter &amp; Stabil Dar QRS SVT
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                ESC 2024 Sınıf I
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>2,5–5 mg IV</strong> (1–2 dk’da yavaş puşe); hedef hız (&lt; 110/dk) sağlanmazsa <strong>5 dk arayla 5 mg</strong> tekrar (<strong>maks 15 mg = 3 ampul</strong>). Hız kontrolü sonrası 15–20 dk içinde oral Tartarat (25–50 mg q6–12h) veya Süksinat ZOK (50–100 mg/gün) başlanır. (LVEF &lt; %40 dekompanse değilse bile β-bloker KKB’lere tercih edilir!)
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                Seçilmiş Akut MI / AKS (COMMIT Güvenlik Filtresiyle)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                Yalnızca Killip I!
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Yalnızca devam eden iskemi/HT varsa ve <strong>Killip I, SKB &gt; 120, KH &gt; 60, PR &lt; 0,24 sn, yaş &lt; 70</strong> ise: <strong>5 mg IV × 3</strong> (2–5 dk arayla, maks 15 mg) → 15 dk sonra 25–50 mg PO q6h × 48 sa. Çoğu MI hastasında erken IV yerine ilk 24 sa içinde düşük doz ORAL başlanır!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-emerald-500 shrink-0" />
                İntraoperatif Taşikardi / Hipertansiyon &amp; POAF Profilaksisi
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shrink-0">
                Anestezi / KVC
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Ağrı, hafif anestezi, hipovolemi ve hipoksi dışlandıktan sonra stabil taşikardi/iskemide <strong>1–2,5 mg yavaş IV</strong> titre (maks 5–15 mg). Kardiyak cerrahide POAF’ı önlemek için postop erken oral/IV β-bloker (Sınıf I) standarttır; non-kardiyak cerrahide ameliyat günü yeni başlanmaz (POISE!).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-indigo-500 shrink-0" />
                Kronik HFrEF (MERIT-HF) · HT · Tirotoksikoz · Aort Diseksiyonu
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shrink-0">
                Süksinat ZOK!
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Kronik HFrEF:</strong> Yalnızca <strong>Metoprolol Süksinat (Beloc® ZOK)</strong> mortalite kanıtlıdır (12,5–25 mg/gün başla → hedef 200 mg/gün — MERIT-HF!).{' '}
              <strong>Tiroid Fırtınası:</strong> <strong>50–100 mg PO q6h</strong> veya selektif β₁ blokaj gerektiğinde (ör. reaktif hava yolu) <strong>2,5–5 mg IV</strong> titre edilir; ancak periferik <strong>T4→T3 dönüşüm blokajı</strong> sağladığı için Propranolol (60–80 mg PO q4–6h) 1. tercihtir. Aort diseksiyonunda ilk IV seçenek Esmolol/Labetalol sonrası stabil geçişte etkilidir.
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* 8. İNTERAKTİF DOZ, GÜVENLİK KONTROLÜ & POISE/TUZ HESAPLAYICISI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Metoprolol (Beloc® IV) Doz Titrasyonu, Güvenlik Filtresi & POISE / ZOK Rehberi"
        subtitle="Beloc® 5 mg/5 mL (1 mg/mL) kümülatif doz · Doz öncesi güvenlik kontrolü · POISE / COMMIT · Tartarat↔Süksinat"
        icon={
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-sky-500/15 text-sky-600 dark:text-sky-400">
            <Syringe className="w-5 h-5" />
          </div>
        }
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <span className={`text-[11px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Türkiye IV ampulü: <strong className="font-mono">Beloc® 5 mg / 5 mL = 1 mg/mL</strong> (sulandırmadan yavaş puşe: <strong>maks 1–2 mg/dk</strong>!).
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('af_svt');
                setProfile('standard_adult');
                setDosesGiven(1);
                setPedsWeightKg(25);
                setSbpOk(true);
                setHrOk(true);
                setNoDecompHf(true);
                setNoWpwOrAvb(true);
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
              { id: 'af_svt', label: '1. Akut AF / SVT Hız Kontrolü' },
              { id: 'intraop_poise', label: '2. İntraop & POISE Kararı' },
              { id: 'acs_commit', label: '3. Akut MI (COMMIT Filtresi)' },
              { id: 'peds_salt_rescue', label: '4. Pediatri · ZOK/NG · Antidot' },
            ] as { id: MetoprololTabId; label: string }[]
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
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/50 shadow-xs'
                      : 'bg-sky-600 text-white border-sky-600 shadow-xs'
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

        {/* MOD 1: AKUT AF / SVT */}
        {activeTab === 'af_svt' && (
          <div className="space-y-5">
            {/* Doz Öncesi 4 Güvenlik Şalteri */}
            <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  Her IV Bolus Öncesi Zorunlu 4 Güvenlik Kontrolü:
                </span>
                <span
                  className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                    allSafe
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-500/20 text-red-700 dark:text-red-300'
                  }`}
                >
                  {allSafe ? 'IV METOPROLOL UYGUN' : 'DUR! IV METOPROLOL VERME!'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {[
                  { label: 'SKB ≥ 110 mmHg', checked: sbpOk, toggle: () => setSbpOk((v) => !v) },
                  { label: 'KH ≥ 55 /dk & PR < 0,24 sn', checked: hrOk, toggle: () => setHrOk((v) => !v) },
                  { label: 'Akut Dekompanse KY / Ral Yok', checked: noDecompHf, toggle: () => setNoDecompHf((v) => !v) },
                  { label: 'Pre-Eksite WPW AF / AV Blok Yok', checked: noWpwOrAvb, toggle: () => setNoWpwOrAvb((v) => !v) },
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
                  Güvenlik kriterlerinden en az biri karşılanmıyor! IV Metoprolol UYGULAMAYIN: Hemodinamik anstabilse <strong>senkronize kardiyoversiyon</strong>; pre-eksite WPW AF ise <strong>kardiyoversiyon / Prokainamid</strong>; dekompanse KY + hızlı AF ise <strong>IV Amiodaron veya Digoksin</strong> değerlendirin.
                </div>
              )}
            </div>

            {/* Hasta Profili Seçici */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 mr-1">Hasta Profili:</span>
              {(
                [
                  { id: 'standard_adult', label: 'Standart Erişkin (5 mg × 3)' },
                  { id: 'geriatric_frail', label: 'Yaşlı ≥ 75 y / Kırılgan (2,5 mg)' },
                  { id: 'child_pugh_c', label: 'Ağır Siroz / Child-Pugh C (1,25 mg)' },
                ] as { id: PatientProfileId; label: string }[]
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setProfile(p.id);
                    if (p.id === 'standard_adult' && dosesGiven > 3) {
                      setDosesGiven(3);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                    profile === p.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : isDark
                      ? 'bg-slate-800 text-slate-300 border-slate-700'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Fraksiyone Doz Kartları */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-sky-500/40' : 'bg-white border-sky-200'}`}>
                <div className="text-[11px] font-bold uppercase text-sky-600 dark:text-sky-400">Tekil IV Bolus Hacmi</div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(profileCfg.stepMg, profileCfg.stepMg % 1 === 0 ? 0 : 2)} mg ({fmt(profileCfg.stepMg, profileCfg.stepMg % 1 === 0 ? 0 : 2)} mL)
                </div>
                <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-300 mt-1">
                  {profileCfg.pushTime}
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">{profileCfg.note}</p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                  Uygulanan Doz Sayacı (Aralık: {profileCfg.interval})
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {(profile === 'standard_adult' ? [1, 2, 3] : [1, 2, 3, 4]).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setDosesGiven(n)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold font-mono border cursor-pointer ${
                        dosesGiven === n
                          ? 'bg-amber-600 text-white border-amber-600'
                          : isDark
                          ? 'bg-slate-900 text-slate-300 border-slate-700'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {n}. Doz
                    </button>
                  ))}
                </div>
                <div className="text-lg font-black font-mono text-slate-900 dark:text-white mt-2">
                  Toplam: {fmt(cumulativeMg, cumulativeMg % 1 === 0 ? 0 : 2)} mg / Maks {profileCfg.maxMg} mg
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Her dozdan önce KB, KH ve EKG PR aralığını yeniden kontrol et!
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
                <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                  Oral İdameye Geçiş (15–20 dk Sonra)
                </div>
                <div className="text-sm font-black font-mono text-slate-900 dark:text-white mt-1">
                  Tartarat: 25–50 mg PO q6–12h
                </div>
                <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                  veya Süksinat (Beloc® ZOK): 50–100 mg 1×1
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  IV etki 5–8 sa sürer; hız kontrolü (&lt; 110/dk) ve KB stabilse son IV dozdan 15–20 dk sonra oral doza geçilir (IV:PO ≈ 1:2,5).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MOD 2: İNTRAOPERATİF & POISE KARARI */}
        {activeTab === 'intraop_poise' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/25 border-emerald-500/40' : 'bg-emerald-50/70 border-emerald-200'}`}>
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                1. Kronik β-Bloker Kullanıcısı (Ameliyat Sabahı)
              </div>
              <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
                SABAH DOZUNU DEVAM ET! (ESC 2022 · AHA 2024 Sınıf I)
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                Kronik Metoprolol ameliyat sabahı bir yudum suyla alınmalıdır; ani kesilmesi β-reseptör up-regülasyonu nedeniyle 24–72 saat içinde <strong>rebound taşikardi, hipertansif kriz, AF ve perioperatif MI</strong> tetikler! Oral alamıyorsa postop IV Beloc® (yaklaşık oral dozun %40’ı bölünmüş q6–8h) ile köprülenir.
              </p>
            </div>

            <div className={`p-4 rounded-xl border ${isDark ? 'bg-red-950/25 border-red-500/40' : 'bg-red-50/80 border-red-200'}`}>
              <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 dark:text-red-300">
                2. De Novo (İlk Kez Başlama) — POISE YASAĞI!
              </div>
              <div className="text-lg font-black text-slate-900 dark:text-white mt-1">
                AMELİYAT GÜNÜ BAŞLAMA! (Sınıf III — ZARARLI!)
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                <strong>POISE Çalışması (Lancet 2008, n = 8351):</strong> Cerrahiden 2–4 saat önce yüksek doz uzatılmış salımlı Metoprolol (100–200 mg) başlanması perioperatif MI’ı azaltmasına rağmen şiddetli hipotansiyon/bradikardiye bağlı <strong>tüm nedenli mortaliteyi %33 (HR 1,33) ve inmeyi %117 (HR 2,17) ARTIRMIŞTIR!</strong> Yeni başlanacaksa ameliyattan en az <strong>≥ 7 gün önce</strong> düşük doz titre edilmelidir.
              </p>
            </div>

            <div className={`md:col-span-2 p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                3. İntraoperatif Taşikardide Ne Zaman Metoprolol (Beloc®), Ne Zaman Esmolol?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 text-xs">
                <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/70 border-sky-500/30' : 'bg-white border-sky-200'}`}>
                  <strong className="text-sky-600 dark:text-sky-400">IV Metoprolol (Beloc® 1–2,5–5 mg) Seç:</strong>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    Hemodinamisi stabil, övolemik, aktif kanaması olmayan, belirgin hipertansif/taşikardik hastada veya postop servise/PACU’ya çıkarken uzun süreli (5–8 sa) hız kontrolü istendiğinde.
                  </p>
                </div>
                <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-900/70 border-amber-500/30' : 'bg-white border-amber-200'}`}>
                  <strong className="text-amber-600 dark:text-amber-400">IV Esmolol (t½ = 9 dk) Seç:</strong>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    Volüm durumu belirsiz, kanama/hipotansiyon riski yüksek, entübasyon yanıtı gibi kısa süreli streslerde, ağır KOAH/astımda veya ağır karaciğer yetmezliğinde (Child-Pugh C)!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOD 3: AKUT MI (COMMIT) */}
        {activeTab === 'acs_commit' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-500/30' : 'bg-rose-50/80 border-rose-200'}`}>
              <div className="text-xs font-extrabold uppercase text-rose-700 dark:text-rose-300">
                COMMIT / CCS-2 Dersi (Chen et al., Lancet 2005 · n = 45.852)
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                Akut MI’da rutin erken IV Metoprolol (15 mg) reinfarktüs ve VF’yi her 1000 hastada ~5’er olgu azaltmış, ancak <strong>kardiyojenik şoku her 1000 hastada 11 olgu ARTIRMIŞTIR (özellikle 0–1. günde, Killip ≥ II, SKB &lt; 120, KH &gt; 110 ve yaş &gt; 70 hastalarda!)</strong>. Bu nedenle erken IV Metoprolol artık <strong>yalnızca seçilmiş stabil hipertansif / refrakter iskemili Killip I</strong> hastalara ayrılır.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
                <div className="font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">Zorunlu Uygunluk Kriterleri (Hepsi Şart!)</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                  <li>Killip Sınıf I (pulmoner ral, S3, akut kalp yetmezliği YOK)</li>
                  <li>Sistolik KB &gt; 120 mmHg &amp; Kalp Hızı 60–110/dk</li>
                  <li>EKG PR &lt; 0,24 sn, 2./3. derece AV blok YOK</li>
                  <li>Yaş &lt; 70 ve düşük kardiyojenik şok riski</li>
                </ul>
              </div>
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-sky-500/40' : 'bg-white border-sky-200'}`}>
                <div className="font-bold text-sky-700 dark:text-sky-300 mb-1.5">Fraksiyone IV → Oral Geçiş Şeması</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                  <li><strong>IV Yükleme:</strong> 5 mg IV (1–2 dk yavaş) × 3 doz (2–5 dk arayla; maks 15 mg).</li>
                  <li><strong>Kesme:</strong> SKB &lt; 100 mmHg, KH &lt; 50/dk veya yeni AV blokta DUR!</li>
                  <li><strong>Oral Geçiş:</strong> Son IV’den 15 dk sonra 25–50 mg PO q6h × 48 sa → ardından 100 mg PO 2×1 (veya Süksinat ZOK).</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* MOD 4: PEDİATRİ · TARTRAT/ZOK · ANTİDOT */}
        {activeTab === 'peds_salt_rescue' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={pedsSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Pediatrik Ağırlık (Seçilmiş SVT — Rutin İlk Seçenek Değil · 0,1–0,2 mg/kg):
                </label>
                <span className="text-lg font-black font-mono text-sky-600 dark:text-sky-400">
                  {pedsWeightKg} kg → {fmt(pedsSingleMg, 2)}–{fmt(pedsMaxSingleMg, 2)} mg IV (maks 5 mg)
                </span>
              </div>
              <input
                id={pedsSliderId}
                type="range"
                min={5}
                max={60}
                step={1}
                value={pedsWeightKg}
                onChange={(e) => setPedsWeightKg(Number(e.target.value))}
                className="w-full mt-2 accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/25 border-amber-500/40' : 'bg-amber-50/70 border-amber-200'}`}>
                <div className="font-extrabold text-amber-700 dark:text-amber-300 mb-1.5">
                  Metoprolol Tartarat (IR) ↔ Metoprolol Süksinat (Beloc® ZOK)
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-slate-700 dark:text-slate-300">
                  <li><strong>Günlük Toplam Doz Eşdeğerliği (~1:1):</strong> Örneğin 2×50 mg Tartarat (= 100 mg/gün) ≈ 1×100 mg Beloc® ZOK (95 mg süksinat = 100 mg tartarat eşdeğeri!).</li>
                  <li><strong>NG / OG Tüp Kuralı (KRİTİK!):</strong> <strong>Beloc® ZOK</strong> çok-peletli uzatılmış salım matrisidir — çentikten ikiye bölünebilir ama <strong>ASLA EZİLMEZ / ÇİĞNENMEZ!</strong> Ezilirse 24 saatlik doz anında boşalır (dose-dumping → ağır bradikardi/şok!). NG tüpte hızlı salımlı Tartarat (2–3×/gün) veya IV form kullanılır.</li>
                </ul>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-500/40' : 'bg-rose-50/70 border-rose-200'}`}>
                <div className="font-extrabold text-rose-700 dark:text-rose-300 mb-1.5">
                  β-Bloker Doz Aşımı Kurtarma Basamakları (AHA 2023)
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  <li><strong>Atropin</strong> 0,5–1 mg IV + izotonik sıvı bolusu</li>
                  <li><strong>Glukagon</strong> 3–5 mg IV yavaş bolus → 1–5 mg/sa infüzyon (cAMP↑)</li>
                  <li><strong>HIET (Yüksek Doz İnsülin):</strong> 1 Ü/kg IV bolus + 0,5–1 Ü/kg/sa (maks 10 Ü/kg/sa) + D10W/D20W + K⁺ izlemi</li>
                  <li><strong>Noradrenalin / Adrenalin</strong> + Pacing + <strong>%20 İntralipid</strong> (1,5 mL/kg) → <strong>VA-ECMO</strong></li>
                </ol>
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
            name: 'Beloc® / Altobio Metoprolol® / Lopresor® 5 mg / 5 mL IV Ampul (Metoprolol Tartarat)',
            presentation: '5 mL berrak, renksiz izotonik steril ampul (5 veya 10 ampullük kutu — pH ~6,0)',
            concentration: '1 mg/mL (5 mg / 5 mL)',
            saltOrBaseNote:
              'Acil IV puşede sulandırma GEREKTİRMEZ (doğrudan 2,5–5 mL yavaş 1–2 dk’da verilir; istenirse SF/D5W ile 1:1 dilüe edilebilir). 1000 mL SF, D5W veya RL içine 40 mg’a kadar eklenebilir (12 sa içinde kullan!).',
            alertLevel: 'standard',
          },
          {
            name: 'Beloc® ZOK / Saneloc® 25 · 50 · 100 · 200 mg Kontrollü Salımlı Tablet (Metoprolol Süksinat)',
            presentation: 'Uzatılmış salımlı (CR/XL — 24 saat sabit salım) çentikli film kaplı tablet',
            concentration: '25 / 50 / 100 / 200 mg (1×1)',
            saltOrBaseNote:
              'Kronik HFrEF (MERIT-HF), HT ve angina idamesi içindir. Çentikten ikiye bölünebilir ancak ASLA EZİLMEZ / ÇİĞNENMEZ / NG’DEN EZİLİP VERİLMEZ (ani doz boşalması riski)!',
            alertLevel: 'high',
          },
          {
            name: 'Beloc® / Lopresor® 50 mg · 100 mg Hızlı Salımlı Tablet (Metoprolol Tartarat)',
            presentation: 'Konvansiyonel hızlı salımlı oral tablet (günde 2–3 bölünmüş doz)',
            concentration: '50 / 100 mg (2–3×/gün)',
            saltOrBaseNote:
              'Akut IV sonrası oral geçişte ve YBÜ’de nazogastrik (NG) tüpten ezilerek verilmesi gereken hastalarda tercih edilen formdur.',
            alertLevel: 'standard',
          },
        ]}
        standardDilutions={[
          'Acil IV Yavaş Bolus (AF / SVT / İntraop): 5 mg/5 mL ampulden sulandırmadan 2,5–5 mL (2,5–5 mg) 1–2 dk’da yavaş puşe (maks 1–2 mg/dk).',
          'Hassas İntraop Titrasyon (1 mg/mL veya 0,5 mg/mL): 1 ampul (5 mg / 5 mL) + 5 mL SF = 10 mL (0,5 mg/mL) enjektörde hazırlanarak 1–2 mL (0,5–1 mg) mikro-fraksiyonlarla güvenli titre edilebilir!',
          'Seyreltik İnfüzyon (Beloc® KÜB): 40 mg’a kadar (8 ampul) 1000 mL %0,9 NaCl, %5 Dekstroz veya Ringer Laktat içinde (12 saat stabil; Macodex ile geçimsiz!).',
        ]}
        concentrationTrapWarning="TUZ & NG TÜP TUZAĞI: Kronik Beloc® ZOK (Metoprolol Süksinat) kullanan entübe YBÜ hastasında ZOK tableti ezilip NG tüpten verilirse 24 saatlik doz anında emilir → şiddetli bradikardi ve hipotansiyon! NG tüpten mutlaka hızlı salımlı Metoprolol Tartarat (bölünmüş q8–12h) veya IV Beloc® kullanın."
      />

      {/* 10. DAMAR YOLU, STABİLİTE & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="peripheral-ok"
        accessSummary="Periferik geniş ven (veya SVK / acilde IO) üzerinden 1–2 dakikada yavaş IV puşe (maks 1–2 mg/dk) ile güvenle uygulanır. Hızlı flaş puşe yapılmaz (ani hipotansiyon ve AV blok riski!)."
        phRange="5,5 – 7,5 (Ortalama pH ~6,0 — İzotonik, venöz irritasyon düşük)"
        osmolalityNote="Sodyum klorür ile izotonik tamponludur (~290 mOsm/kg); periferik venlerde flebit veya ekstravazasyon nekrozu riski minimaldir."
        compatibleDiluents={[
          '%0,9 Sodyum Klorür (SF) — Uyumlu (12 sa stabil)',
          '%5 Dekstroz (D5W) ve %10 Dekstroz — Uyumlu',
          'Ringer Laktat (RL) ve Ringer-Asetat — Uyumlu',
        ]}
        stabilityNote="Ampuller 25 °C altında oda sıcaklığında saklanır; açılmamış raf ömrü 36 aydır. TİTCK KÜB’üne göre infüzyon solüsyonu ile seyreltildiğinde 12 saat içinde kullanılmalıdır. Macodex (dekstran) çözeltisine eklenmesi uygun değildir."
        ySiteCompatible={[
          'Heparin, Dobutamin, Morfin, Fentanil, Midazolam, Potasyum Klorür, Nitrogliserin, %0,9 NaCl / D5W',
        ]}
        ySiteIncompatible={[
          'Amfoterisin B, Furosemid (yüksek derişimde), Pantoprazol, Tiyopental, Macodex (KÜB geçimsizliği!)',
          'Klinik Geçimsizlik (Y-site değil ama EŞZAMANLI IV YASAK!): IV Verapamil veya IV Diltiazem ile eşzamanlı uygulama derin AV blok/asistol yapar!',
        ]}
        extravasationProtocol="İzotonik ve nötr pH’a yakın olduğundan doku nekrozu beklenmez; ekstravazasyon durumunda kateteri değiştirin, bölgeyi eleve edip gözlemleyin."
      />

      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ MATRİSİ */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Karaciğerde (%95 · CYP2D6) inaktif metabolitlere yıkıldığından eGFR < 15 mL/dk, IHD, PD ve CRRT’de doz azaltımı GEREKMEZ (diyalizle anlamlı atılmaz!)."
        renalDetails={[
          'İdrarla değişmeden atılan oran < %5’tir ve metabolitleri farmakolojik olarak inaktiftir (Atenolol/Sotalol gibi birikmez!).',
          'Hemodiyaliz sonrası ek doz gerekmez; EXTRIP 2021 kılavuzuna göre metoprolol zehirlenmesinde hemodiyaliz etkin değildir.',
          'İleri KBY’de β-blokaj hücre içine K⁺ geçişini hafif azalttığından serum K⁺ izlemi yararlıdır.',
        ]}
        hepaticSummary="CYP2D6 hepatik metabolizması ve yüksek ilk geçiş (%50) nedeniyle Child-Pugh B/C siroz ve portokaval şantta doz %25–75 AZALTILMALIDIR!"
        hepaticDetails={[
          'Ağır sirozda oral biyoyararlanım ~%50’den %84–100’e sıçrar ve t½ 3–5 saatten 7–9+ saate uzar.',
          'Child-Pugh C hastada IV Metoprolol 1,25–2,5 mg ile çok yavaş başlanmalı veya karaciğerden tamamen bağımsız IV Esmolol (RBC esteraz) seçilmelidir.',
        ]}
        {...STANDALONE_ORGAN_PART1['metoprolol']}
      />

      {/* 12. GERİATRİ & OBEZİTE */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="≥ 75 Yaşta 2,5 mg Başla · 10 dk Aralık!"
        geriatricPoints={[
          'Yaşlılarda barorefleks yanıt körelmiş, vasküler kompliyans düşmüş ve gizli Hasta Sinüs Sendromu (SSS) / AV ileti hastalığı sıktır; ayrıca COMMIT verisinde > 70 yaş akut MI hastalarında erken IV metoprololle kardiyojenik şok riski belirgin artmıştır.',
          'Geriatrik hastada IV başlangıç dozu 2,5 mg (2,5 mL) ile sınırlandırılmalı, 2–3 dk’da yavaş verilip tekrar dozları arasında en az 10 dk beklenmelidir.',
        ]}
        obesityWeightScalarBadge="Sabit Erişkin Titrasyon (2,5–5 mg · Ağırlıkla Artırılmaz)"
        obesityPoints={[
          'Erişkin IV Metoprolol dozları sabit fraksiyonlarla (2,5–5 mg) kalp hızı ve KB yanıtına göre titre edilir; obezitede tekil 5 mg veya toplam 15 mg kümülatif tavan artırılmaz.',
          'Orta lipofilisitesi nedeniyle obezitede dağılım hacmi bir miktar artsa da klinik titrasyon tamamen hemodinamik yanıta göre yapılır.',
        ]}
      />

      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte maternal SVT / AF hız kontrolünde β-bloker gerektiğinde Propranolol ve Labetalol ile birlikte EN GÜVENLİ TERÇİHLERDEN BİRİDİR (2023 HRS & ESC · TİTCK Kat. C — Atenolol ise İUGG nedeniyle YASAKTIR!)."
        pregnancyDetails={[
          'Metoprolol plasentayı geçer; 2023 HRS Gebelikte Aritmi Konsensüsü ve ESC kılavuzlarında gebelikte maternal aritmiler için önerilen ilk sıra β₁-selektif blokerdir (β₂ koruyucu olduğu için uterin kontraksiyonu Propranolol kadar tetiklemez!).',
          'Gebeliğin 3. trimesterinde hepatik CYP2D6 aktivitesi arttığından oral metoprolol klirensi hızlanabilir ve daha yüksek/sık doz gerekebilir.',
          'Doğum sonrası yenidoğan, in utero β-blokaja bağlı geçici neonatal bradikardi, hipoglisemi ve hipotansiyon açısından ilk 48–72 saat izlenmelidir.',
        ]}
        lactationSummary="EMZİRME İLE UYUMLUDUR! Süt/plazma oranı ~3:1 olsa da bebek başına geçen rölatif infant dozu (RID) yalnızca %1–3’tür (< %10 güvenli eşik)."
        lactationDetails={[
          'Sağlıklı term bebeklerde maternal standart dozlarda klinik β-blokaj beklenmez ve emzirmeye ara verilmesi gerekmez.',
          'Prematüre, düşük doğum ağırlıklı veya kardiyak hastalıklı bebeklerde letarji, bradikardi ve hipoglisemi açısından gözlem önerilir.',
        ]}
      />

      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Hipotansiyon & Kardiyojenik Şok (Akut IV En Kritik Risk)',
            incidenceOrSeverity: '%5 – %15 (Killip ≥ II’de Yüksek!)',
            tone: 'rose',
            detail:
              'Hızlı puşe, hipovolemi veya sınırda LVEF varlığında derin hipotansiyon yapar → sıvı + Noradrenalin / Adrenalin; dirençlide Glukagon ve HIET İnsülin.',
          },
          {
            title: 'Sinüs Bradikardisi & 1./2./3. Derece AV Blok',
            incidenceOrSeverity: '%3 – %10',
            tone: 'rose',
            detail:
              'KH < 50/dk veya yeni PR > 0,24 sn gelişirse sonraki dozlar durdurulur; semptomatik bradikardide IV Atropin (0,5–1 mg), Glukagon veya transkütan pacing.',
          },
          {
            title: 'Bronkospazm (Doza Bağımlı β₂ Selektivite Kaybı)',
            incidenceOrSeverity: 'Astım / KOAH’ta Riskli',
            tone: 'amber',
            detail:
              'Yüksek dozda veya CYP2D6 zayıf metabolize edicilerde bronkospazm gelişebilir → inhale Salbutamol + İpratropium ve gerekirse IV Magnezyum/Steroid.',
          },
          {
            title: 'Hipoglisemi Semptomlarının Maskelenmesi (Diyabet)',
            incidenceOrSeverity: 'Önemli Metabolik Uyarı',
            tone: 'amber',
            detail:
              'Taşikardi, çarpıntı ve tremor maskelenir; ancak kolinerjik terleme (diyaforez) korunur! Diyabetik YBÜ/ameliyathane hastasında kapiller glukoz sık izlenmelidir.',
          },
          {
            title: 'Ani Kesilmeye Bağlı Rebound Taşikardi / İskemi / MI',
            incidenceOrSeverity: 'Kronik Kullanıcılarda Kritik',
            tone: 'indigo',
            detail:
              'Kronik β₁ up-regülasyonu nedeniyle ani kesilme 24–72 saatte ciddi taşikardi ve akut koroner sendrom tetikler → ameliyat sabahı devam et veya IV köprüle!',
          },
          {
            title: 'SSS Etkileri (Yorgunluk, Sersemlik, Canlı Rüyalar) & Soğuk Ekstremite',
            incidenceOrSeverity: '%5 – %10 (Oral Kronik)',
            tone: 'teal',
            detail:
              'Orta lipofilisite nedeniyle KBB’yi geçebilir; periferik vazokonstriksiyon Raynaud fenomenini artırabilir.',
          },
        ]}
      />

      {/* 15. ÖZEL KLİNİK DURUMLAR (POISE · COMMIT · NG TÜP · ANAFİLAKSİ) */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'POISE Kuralı (ESC 2022 & AHA 2024 Perioperatif Kılavuzları)',
            detail:
              'Kronik Metoprolol kullanan hasta cerrahi sabahı mutlaka devam etmelidir (Sınıf I). Buna karşın cerrahiden < 24 saat önce ilk kez yüksek doz Metoprolol başlanması (POISE) tüm nedenli mortaliteyi ve inmeyi anlamlı artırdığından KESİNLİKLE ÖNERİLMEZ (Sınıf III — ZARARLI!).',
          },
          {
            title: 'β-Bloker Kullanan Hastada Adrenaline Dirençli Perioperatif Anafilaksi!',
            detail:
              'Kronik Metoprolol (veya diğer β-bloker) alan hastada intraoperatif anafilaksi geliştiğinde standart IV Adrenalin yanıtı körelebilir ve karşılanmamış α-uyarıyla paradoks bradikardi/bronkospazm görülebilir! Çözüm: Adrenalin tekrarlarına yanıt yoksa erken IV GLUKAGON (1–2 mg IV, gerekirse 5–15 mcg/dk infüzyon) + agresif sıvı + Vazopressin ekle!',
          },
          {
            title: 'Beloc® ZOK (Süksinat) vs Tartarat — Yoğun Bakım NG Tüp Tuzağı',
            detail:
              'Beloc® ZOK 24 saat kontrollü salım sağlayan mikropellet teknolojisidir; ezilip NG tüpten verilmesi tüm günlük dozun 15 dakikada emilmesine (dose-dumping) ve ağır hipotansiyon/bradikardiye yol açar. Entübe/NG’li hastada mutlaka hızlı salımlı Metoprolol Tartarat (bölünmüş q8–12h) veya IV Beloc® kullanın.',
          },
          {
            title: 'CYP2D6 İnhibitörleri (Amiodaron, Propafenon, Fluoksetin, Paroksetin)',
            detail:
              'Bu ilaçlarla birlikte kullanıldığında Metoprolol plazma düzeyi 3–5 kat yükselir; standart bir 5 mg IV veya 50 mg oral doz bile derin sinüs arresti ve tam AV blok yapabilir. Düşük dozla başla ve EKG PR/KH izle!',
          },
        ]}
      />

      {/* 16. DERİN FARMAKODİNAMİK ANALİZ & DÖNÜM NOKTASI ÇALIŞMALAR */}
      <DeepPharmacodynamicsBlock
        isDark={isDark}
        sectionId="sec-derin-pd"
        defaultOpen={false}
        receptorMechanism={{
          title: 'β₁-Adrenerjik GPCR Antagonizması & Kardiyoselektivite Sınırı',
          summary:
            'Metoprolol, kardiyak β₁ reseptörlerine β₂ reseptörlerinden yaklaşık 20–50 kat daha yüksek afiniteyle bağlanan yarışmalı (kompetitif) bir antagonisttir:',
          points: [
            'Gs → Adenilat Siklaz → cAMP → PKA İnhibisyonu: SA düğümde HCN4 (If) ve T/L-tipi Ca²⁺ akımlarını baskılayarak Faz 4 diyastolik depolarizasyon eğimini düzleştirir (KH↓).',
            'AV Düğümde ERP Uzaması: Yavaş yanıtlı AV nod hücrelerinde L-tipi Ca²⁺ kanal fosforilasyonunu azaltarak iletim hızını düşürür (hızlı AF/flutter’da ventriküle geçen uyarı sayısı azalır).',
            'Yüksek Dozda Selektivite Kaybı: Plazma konsantrasyonu yükseldiğinde (> 100–200 mg/gün veya CYP2D6 PM/inhibitör varlığında) bronşiyal β₂ reseptörler de bloke olur.',
          ],
        }}
        intracellularSignaling={{
          title: 'Toksisitede Neden Glukagon ve Yüksek Doz İnsülin (HIET) Hayat Kurtarır?',
          summary:
            'Ağır metoprolol doz aşımında kardiyak β₁ reseptörleri tamamen kilitlendiğinden ekzojen katekolaminler (Adrenalin/Dobutamin) tek başına yetersiz kalabilir:',
          points: [
            'Glukagon Bypass Yolu: Miyokarddaki ayrı Gs-kenetli Glukagon reseptörünü uyararak β₁ reseptöründen TAMAMEN BAĞIMSIZ biçimde adenilat siklazı aktive eder ve hücre içi cAMP’yi yükseltir (hızlı ama taşifilaksiye açık!).',
            'HIET (Yüksek Doz İnsülin Öglisemi): Stres altındaki miyokardın enerji substratını yağ asidinden glukoza çevirir, PI3K/Akt yoluyla hücre içi Ca²⁺ kullanımını optimize eder ve mikrovasküler vazodilatasyonla kardiyak debiyi en güçlü şekilde artırır (etki 15–60 dk’da oturur!).',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Dönüm Noktası Klinik Çalışmalar (POISE · COMMIT · MERIT-HF)',
            tissueTarget: 'Perioperatif Tıp · Akut MI · Kronik HFrEF',
            accent: 'indigo',
            points: [
              'POISE (Devereaux, Lancet 2008 · n = 8351): Non-kardiyak cerrahi günü başlanan yüksek doz Metoprolol CR/XL, MI’ı azalttı (HR 0,73) ama tüm nedenli mortaliteyi (%3,1 vs %2,3; HR 1,33) ve inmeyi (%1,0 vs %0,5; HR 2,17) artırdı → modern perioperatif β-bloker stratejisini kökten değiştirdi!',
              'COMMIT / CCS-2 (Chen, Lancet 2005 · n = 45.852): Akut MI’da erken IV Metoprolol reinfarktüs ve VF’yi azalttı ama kardiyojenik şoku %30 artırdı → erken IV kullanım sadece seçilmiş stabil Killip I olgulara daraltıldı.',
              'MERIT-HF (Lancet 1999 · n = 3991): Kronik HFrEF’te kontrollü salımlı Metoprolol Süksinat (ZOK) tüm nedenli mortaliteyi %34 (p < 0,0001) ve ani kardiyak ölümü %41 azalttı.',
            ],
          },
          {
            systemTitle: 'Metabolik, Renal & Santral Sinir Sistemi',
            tissueTarget: 'Jukstaglomerüler Aparat · Karaciğer · KBB',
            accent: 'sky',
            points: [
              'Renin-Anjiyotensin Baskılanması: Böbrek jukstaglomerüler hücrelerindeki β₁ blokajıyla plazma renin aktivitesini düşürür (kronik antihipertansif etkinin ana bileşeni).',
              'Orta Lipofilisite: Propranolol kadar yüksek olmasa da Atenolol’den daha lipofiliktir; KBB’yi geçer ve CYP2D6 ile hepatik temizlenir.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'IV Fraksiyon Tavanı (15 mg) & Esmolol ile Karşılaştırmalı Konum',
          summary:
            '15 mg IV Metoprolol (3 ampul) ile yanıt alınamayan taşiaritmide daha fazla bolus yapmak hipotansiyon ve tam AV blok riskini katlar — altta yatan nedeni (sepsis, ağrı, hipovolemi, tiroid fırtınası, emboli) veya alternatif stratejiyi (kardiyoversiyon / Amiodaron) gözden geçirin!',
          points: [
            'Hızlı Başlangıç ama Uzun Kuyruk: IV Metoprolol 1–2 dakikada başlar, 20 dakikada tepe yapar ama 5–8 saat vücutta kalır; bu yüzden kararsız ameliyathane hastasında Esmolol (t½ 9 dk) çok daha güvenlidir.',
          ],
        }}
        clinicalPearls={[
          'Metoprolol + IV Verapamil/Diltiazem kombinasyonu YBÜ/acil servislerin en klasik iyatrojenik asistoli nedenlerindendir — ASLA eşzamanlı IV verme!',
          'İntraoperatif anafilakside hasta kronik Beloc® kullanıyorsa ve Adrenaline yanıt zayıfsa 1–2 mg IV Glukagon hayat kurtarır.',
          'Beloc® ZOK tabletleri asla ezilmez; entübe/NG’li hastada hızlı salımlı Tartarat veya IV Beloc® seç.',
        ]}
      />

      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Metoprolol"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'IV Verapamil · IV Diltiazem (Non-Dihidropiridin KKB)',
            mechanism: 'Sinerjik SA/AV Düğüm İleti Baskılanması & Negatif İnotropi',
            clinicalEffect: 'Ani ağır bradikardi, tam AV blok, kardiyojenik şok ve kardiyak asistol!',
            management: 'Eşzamanlı IV uygulama KONTRENDİKEDİR! İki ajan arasında yeterli aralık bırakılmalı veya tek strateji seçilmelidir.',
          },
          {
            severity: 'D',
            agent: 'Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin, Bupropion, Propafenon, Kinidin)',
            mechanism: 'Metoprololün Ana Metabolik Yolu Olan CYP2D6’nın Güçlü İnhibisyonu',
            clinicalEffect: 'Metoprolol plazma düzeyi 3–5 kat artar; β₁-selektivite kaybolur → ağır bradikardi, hipotansiyon, bronkospazm.',
            management: 'Metoprolol dozunu %50 azaltın veya CYP2D6’dan bağımsız β-bloker (Bisoprolol/Esmolol) tercih edin.',
          },
          {
            severity: 'D',
            agent: 'Amiodaron · Digoksin · Klonidin · Deksmedetomidin',
            mechanism: 'Aditif Negatif Kronotropi / Dromotropi (Klonidin Kesilmesinde Rebound HT!)',
            clinicalEffect: 'Şiddetli sinüs bradikardisi, yüksek dereceli AV blok; Klonidin + Metoprolol alan hastada Klonidin aniden kesilirse ağır rebound hipertansif kriz!',
            management: 'Sürekli EKG izlemi yapın; Klonidin kesilecekse önce Metoprolol kademeli kesilip birkaç gün sonra Klonidin azaltılmalıdır.',
          },
          {
            severity: 'D',
            agent: 'Adrenalin (Anafilaksi / Lokal Anestezik İçinde) & α-Agonistler',
            mechanism: 'β₂ Vazodilatasyonun Kısmi Blokajı + β₁ Yanıt Körelmesi',
            clinicalEffect: 'Anafilakside Adrenalin direnci; yüksek dozda karşılanmamış α₁-vazokonstriksiyon ile paradoks hipertansiyon ve refleks bradikardi.',
            management: 'Adrenaline dirençli anafilakside erken IV Glukagon (1–2 mg) ekleyin; lokal anestezik + adrenalin enjeksiyonunda dikkatli aspirasyon ve monitörizasyon.',
          },
          {
            severity: 'C',
            agent: 'İnsülin & Sülfonilüreler (Oral Antidiyabetikler)',
            mechanism: 'Hipogliseminin Adrenerjik Uyarı Belirtilerinin (Taşikardi/Tremor) Maskelenmesi',
            clinicalEffect: 'Sessiz ağır hipoglisemi (terleme genellikle korunur!).',
            management: 'Perioperatif ve YBÜ’de sık kan şekeri takibi yapın.',
          },
          {
            severity: 'C',
            agent: 'Volatil Anestezikler (Sevofluran / İzofluran) & Propofol / Fentanil',
            mechanism: 'Aditif Miyokard Depresyonu & Sempatik Tonus Azalması',
            clinicalEffect: 'İndüksiyon ve idamede daha belirgin bradikardi ve hipotansiyon (özellikle hipovolemide).',
            management: 'Kronik metoprololü kesmeyin; övolemi sağlayın, indüksiyonu titre edin ve Atropin/Efedrin/Fenilefrin hazır tutun.',
          },
        ]}
        references={[
          {
            authors: 'POISE Study Group (Devereaux PJ, Yang H, Yusuf S, et al.).',
            title: 'Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial.',
            journal: 'The Lancet',
            year: 2008,
            note: 'Ameliyat günü başlanan yüksek doz Metoprolol CR/XL ile MI azalmasına karşın tüm nedenli mortalitede (+%33) ve inmede (+%117) anlamlı artış.',
          },
          {
            authors: 'COMMIT (CCS-2) Collaborative Group (Chen ZM, Pan HC, Chen YP, et al.).',
            title: 'Early intravenous then oral metoprolol in 45,852 patients with acute myocardial infarction: randomised placebo-controlled trial.',
            journal: 'The Lancet',
            year: 2005,
            note: 'Akut MI’da erken IV metoprololün Killip ≥ II ve şok riski olanlarda kardiyojenik şoku %30 artırdığını gösteren dönüm noktası çalışma.',
          },
          {
            authors: 'Van Gelder IC, Rienstra M, Bunting KV, et al. / Joglar JA et al.',
            title: '2024 ESC & 2023–2024 ACC/AHA/ACCP/HRS Guidelines for the Management of Atrial Fibrillation.',
            journal: 'European Heart Journal / Circulation',
            year: 2024,
            note: 'Hızlı ventrikül yanıtlı AF’de IV Metoprolol 1. basamak hız kontrolü (Sınıf I) ve pre-eksite WPW AF’de Sınıf III (Zararlı) yasağı.',
          },
          {
            authors: 'Halvorsen S, Mehilli J, Cassese S, et al. / Thompson A, et al.',
            title: '2022 ESC & 2024 AHA/ACC Guidelines on Cardiovascular Assessment and Management of Patients Undergoing Non-Cardiac Surgery.',
            journal: 'European Heart Journal / Circulation',
            year: 2024,
            note: 'Kronik β-blokerlerin ameliyat sabahı devamı (Sınıf I) ve ameliyat günü yeni başlanmasının yasaklanması (Sınıf III).',
          },
          {
            authors: 'AstraZeneca Türkiye — TİTCK KÜB.',
            title: 'Beloc® 5 mg/5 mL IV Enjeksiyonluk Çözelti & Beloc® ZOK Kontrollü Salımlı Tablet Kısa Ürün Bilgileri (KÜB).',
            journal: 'TİTCK',
            year: 2022,
            note: '1 mg/mL IV formülasyon, SKB < 100/110 mmHg ve PR > 0,24 sn kesme eşikleri, SF/D5W/RL uyumluluğu, Macodex geçimsizliği ve hepatik/renal KÜB bilgileri.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/metoprolol.html"
        medscapeUrl="https://reference.medscape.com/drug/lopressor-toprol-xl-metoprolol-342360"
      />
    </div>
  );
};
