import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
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

type AmiodaroneTabId = 'arrest_vf_vt' | 'stable_vt_storm' | 'af_poaf' | 'peds_pals';
type VtRegimeId = 'aha_150' | 'erc_300';
type DilutionPresetId = 'periph_150_100' | 'periph_900_500' | 'cvc_300_50' | 'cvc_450_50';
type OralBridgeId = 'lt_1w' | '1_to_3w' | 'gt_3w';

interface DilutionPreset {
  id: DilutionPresetId;
  label: string;
  shortLabel: string;
  totalMg: number;
  totalMl: number;
  ampoules: number;
  concMgMl: number;
  routeBadge: string;
  requiresCvc: boolean;
  note: string;
}

const DILUTION_PRESETS: Record<DilutionPresetId, DilutionPreset> = {
  periph_150_100: {
    id: 'periph_150_100',
    label: '150 mg / 100 mL %5 Dekstroz (1,5 mg/mL — Periferik Yükleme)',
    shortLabel: '1,5 mg/mL (1 amp / 100 mL D5W · Periferik)',
    totalMg: 150,
    totalMl: 100,
    ampoules: 1,
    concMgMl: 1.5,
    routeBadge: 'Periferik Ven Güvenli (≤ 2 mg/mL)',
    requiresCvc: false,
    note: '1 ampul (3 mL = 150 mg) + 97–100 mL D5W. 10 dakikada yükleme için 600 mL/sa (15 mg/dk) ayarlanır. Geniş proksimal periferik venden kısa süreli yükleme için idealdir.',
  },
  periph_900_500: {
    id: 'periph_900_500',
    label: '900 mg / 500 mL %5 Dekstroz (1,8 mg/mL — Standart 24 sa İdame)',
    shortLabel: '1,8 mg/mL (6 amp / 500 mL D5W · Standart)',
    totalMg: 900,
    totalMl: 500,
    ampoules: 6,
    concMgMl: 1.8,
    routeBadge: 'Periferik Sınırda · > 1 sa İse SVK Tercih!',
    requiresCvc: false,
    note: '6 ampul (18 mL = 900 mg) + 500 mL D5W (cam/poliolefin şişe, DEHP-free set, 0,22 µm filtre). 1 mg/dk = 33,3 mL/sa; 0,5 mg/dk = 16,7 mL/sa; ERC 900 mg/24 sa = 20,8 mL/sa.',
  },
  cvc_300_50: {
    id: 'cvc_300_50',
    label: '300 mg / 50 mL %5 Dekstroz (6 mg/mL — SVK Enjektör Pompası)',
    shortLabel: '6 mg/mL (2 amp / 50 mL D5W · SADECE SVK!)',
    totalMg: 300,
    totalMl: 50,
    ampoules: 2,
    concMgMl: 6.0,
    routeBadge: 'ZORUNLU SANTRAL VEN (SVK > 2 mg/mL!)',
    requiresCvc: true,
    note: '2 ampul (6 mL = 300 mg) + 44 mL D5W = 50 mL enjektör pompası. 1 mg/dk = 10 mL/sa; 0,5 mg/dk = 5 mL/sa; ERC 0,625 mg/dk = 6,25 mL/sa. Periferik venden ASLA verilmez (ağır flebit/nekroz)!',
  },
  cvc_450_50: {
    id: 'cvc_450_50',
    label: '450 mg / 50 mL %5 Dekstroz (9 mg/mL — SVK Sıvı Kısıtlı YBÜ)',
    shortLabel: '9 mg/mL (3 amp / 50 mL D5W · SVK Sıvı Kısıtlı)',
    totalMg: 450,
    totalMl: 50,
    ampoules: 3,
    concMgMl: 9.0,
    routeBadge: 'ZORUNLU SANTRAL VEN (SVK · Kalp Yetmezliği / SDBY)',
    requiresCvc: true,
    note: '3 ampul (9 mL = 450 mg) + 41 mL D5W = 50 mL enjektör pompası. 1 mg/dk = 6,7 mL/sa; 0,5 mg/dk = 3,3 mL/sa; ERC 0,625 mg/dk = 4,2 mL/sa. Sıvı kısıtlı KY/anürik YBÜ hastasında 24 sa hacmi minimize eder.',
  },
};

const ORAL_BRIDGE_SCHEMES: Record<
  OralBridgeId,
  { label: string; ivDuration: string; oralDose: string; detail: string }
> = {
  lt_1w: {
    label: 'IV Süre < 1 Hafta',
    ivDuration: '< 7 gün IV Amiodaron sonrası',
    oralDose: '800–1600 mg/gün PO (bölünmüş doz) × 1–3 hafta → 600–800 mg/gün × 1 ay → İdame 200 mg/gün',
    detail:
      'Doku depoları henüz doymamıştır (toplam yükleme hedefi ~10 gram!). Oral yükleme genellikle 3×200 mg veya 2×400 mg başlanır, IV infüzyon ilk 24–48 saatte kademeli azaltılarak kesilir.',
  },
  '1_to_3w': {
    label: 'IV Süre 1–3 Hafta',
    ivDuration: '7–21 gün IV Amiodaron sonrası',
    oralDose: '600–800 mg/gün PO (bölünmüş doz) → Toplam ~10 g yükleme tamamlanınca 200 mg/gün idame',
    detail:
      'Kısmi doku doygunluğu sağlanmıştır. Günde 3×200 mg (veya 2×400 mg) ile başlanıp 1–2 haftada 400 mg/gün, ardından en düşük etkin idame olan 200 mg/gün’e inilir.',
  },
  gt_3w: {
    label: 'IV Süre > 3 Hafta',
    ivDuration: '> 21 gün IV Amiodaron sonrası',
    oralDose: '400 mg/gün PO (2×200 mg) → İdame 200 mg/gün (AF’de 100–200 mg/gün)',
    detail:
      'Lipofilik doku depoları büyük ölçüde dolmuştur; yüksek oral yükleme toksisite riskini artırır. 400 mg/gün ile geçilip kısa sürede 200 mg/gün idameye inilir.',
  },
};

export const AmiodaroneProtocol: React.FC<Props> = ({ isDark }) => {
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const [activeTab, setActiveTab] = useState<AmiodaroneTabId>('arrest_vf_vt');
  const [vtRegime, setVtRegime] = useState<VtRegimeId>('aha_150');
  const [dilutionId, setDilutionId] = useState<DilutionPresetId>('periph_900_500');
  const [oralBridgeId, setOralBridgeId] = useState<OralBridgeId>('lt_1w');
  const [pedsWeightKg, setPedsWeightKg] = useState<number>(20);

  const pedsSliderId = useId();
  const preset = DILUTION_PRESETS[dilutionId];

  const calc = useMemo(() => {
    const rate1MgMinMlHr = 60 / preset.concMgMl;
    const rate05MgMinMlHr = 30 / preset.concMgMl;
    const rateErc900MlHr = 37.5 / preset.concMgMl;

    const pedsRawFirst = pedsWeightKg * 5;
    const pedsFirstMg = Math.min(300, pedsRawFirst);
    const pedsRepeatMg = Math.min(150, pedsRawFirst);
    const pedsMax24hMg = Math.min(2200, pedsWeightKg * 15);
    const pedsFirstAmpMl = pedsFirstMg / 50;
    const pedsRepeatAmpMl = pedsRepeatMg / 50;

    return {
      rate1MgMinMlHr,
      rate05MgMinMlHr,
      rateErc900MlHr,
      pedsFirstMg,
      pedsRepeatMg,
      pedsMax24hMg,
      pedsFirstAmpMl,
      pedsRepeatAmpMl,
    };
  }, [preset.concMgMl, pedsWeightKg]);

  const fmt = (val: number, digits = 1) => val.toFixed(digits).replace('.', ',');

  const copySummaryText = useMemo(() => {
    if (activeTab === 'arrest_vf_vt') {
      return [
        'AMIODARON IV/IO ORDER — ŞOKLANABİLİR ARREST (VF / NABIZSIZ VT — AHA/ERC 2025)',
        '• 1. Doz (3. defibrilasyon şoku sonrası): 300 mg IV/IO hızlı bolus (2 ampul = 6 mL; 20 mL %5 Dekstroz ile seyrelterek)',
        '• 2. Doz (5. şok sonrası dirençli VF/nVT): 150 mg IV/IO bolus (1 ampul = 3 mL)',
        '• Taşıyıcı: SADECE %5 Dekstroz (D5W)! %0,9 NaCl ile GEÇİMSİZ / ÇÖKELİR!',
        '• ROSC sonrası rekürrens profilaksisi: 1 mg/dk × 6 sa → 0,5 mg/dk × 18 sa (veya ERC 900 mg / 24 sa).',
      ].join('\n');
    }
    if (activeTab === 'stable_vt_storm') {
      const regimeLines =
        vtRegime === 'aha_150'
          ? [
              '• Yükleme (AHA): 150 mg IV (1 ampul) / 100 mL %5 Dekstroz içinde 10 dk’da infüzyon (15 mg/dk). Gerekirse 10–15 dk’da bir 150 mg tekrar.',
              `• İdame İlk 6 saat (1 mg/dk = 360 mg): ${fmt(calc.rate1MgMinMlHr)} mL/sa`,
              `• İdame Sonraki 18 saat (0,5 mg/dk = 540 mg): ${fmt(calc.rate05MgMinMlHr)} mL/sa`,
              '• 24 saatlik toplam kümülatif tavan: 2,2 g (2200 mg).',
            ]
          : [
              '• Yükleme (ERC/Avrupa): 300 mg IV (2 ampul) / 100–250 mL %5 Dekstroz içinde 10–20 dk’da infüzyon.',
              `• İdame 24 saat (900 mg / 24 sa = 0,625 mg/dk): ${fmt(calc.rateErc900MlHr)} mL/sa`,
              '• AHA (150 mg) ile ERC (300 mg) protokollerini aynı hastada karıştırmayın!',
            ];
      return [
        `AMIODARON IV ORDER — STABİL NABIZLI VT / ELEKTRİKSEL FIRTINA (${vtRegime === 'aha_150' ? 'AHA' : 'ERC'})`,
        `• Hazırlama: ${preset.label} (${preset.routeBadge})`,
        ...regimeLines,
        '• Güvenlik: SADECE %5 Dekstroz, 0,22 µm in-line filtre, > 2 sa için cam/poliolefin + DEHP-free set; > 2 mg/mL ise ZORUNLU SVK!',
      ].join('\n');
    }
    if (activeTab === 'af_poaf') {
      const bridge = ORAL_BRIDGE_SCHEMES[oralBridgeId];
      return [
        'AMIODARON ORDER — AKUT AF / POAF HIZ & RİTİM KONTROLÜ',
        '• Akut IV Yükleme: 150 mg IV (10 dk) veya 300 mg IV (30–60 dk) %5 Dekstroz içinde (Pre-eksite WPW AF KESİN DIŞLANMALI!).',
        `• İdame (${preset.shortLabel}): 1 mg/dk (${fmt(calc.rate1MgMinMlHr)} mL/sa) × 6 sa → 0,5 mg/dk (${fmt(calc.rate05MgMinMlHr)} mL/sa) × 18 sa veya 900 mg/24 sa (${fmt(calc.rateErc900MlHr)} mL/sa).`,
        `• IV → Oral Geçiş (${bridge.label}): ${bridge.oralDose}`,
      ].join('\n');
    }
    return [
      `AMIODARON PALS ORDER — PEDİATRİK (${pedsWeightKg} kg)`,
      `• VF / Nabızsız VT (3. şok sonrası): ${fmt(calc.pedsFirstMg, 0)} mg IV/IO hızlı bolus (5 mg/kg, maks 300 mg; 50 mg/mL ampulden ${fmt(calc.pedsFirstAmpMl, 2)} mL, D5W ile)`,
      `• Dirençli Arrest Tekrar Dozu (maks 2 tekrar): ${fmt(calc.pedsRepeatMg, 0)} mg IV/IO (maks 150 mg/doz; ${fmt(calc.pedsRepeatAmpMl, 2)} mL)`,
      `• Nabızlı VT / Dirençli SVT: ${fmt(calc.pedsFirstMg, 0)} mg IV (5 mg/kg) 20–60 dk’da YAVAŞ infüzyon!`,
      `• 24 Saat Maks Kümülatif Doz: ${fmt(calc.pedsMax24hMg, 0)} mg (15 mg/kg, maks 2,2 g) · Yenidoğanda benzil alkol (gasping sendromu) uyarısı!`,
    ].join('\n');
  }, [activeTab, vtRegime, preset, calc, oralBridgeId, pedsWeightKg]);

  return (
    <div className="space-y-6">
      {/* 1. HIZLI GEZİNTİ ÇUBUĞU */}
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Etki Mekanizması' },
          { id: 'sec-pkpd', label: 'PK / ADME (50g)' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-dozlar', label: 'Endikasyon & Doz' },
          { id: 'sec-hesaplayici', label: 'Doz & D5W Pompa' },
          { id: 'sec-tr-preparat', label: 'TR Formları' },
          { id: 'sec-uyumluluk', label: 'D5W · SVK · DEHP' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'Perioperatif & FiO₂' },
          { id: 'sec-derin-pd', label: 'Derin PD & Çalışmalar' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      {/* 2. ISMP HIGH-ALERT & TALL-MAN GÜVENLİĞİ */}
      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="amioDARONE (AMİODARON)"
        confusionRiskWith="adenosine · amiloride · amlodipine · %0,9 NaCl ile çökelme hatası"
        criticalAlerts={[
          'SADECE %5 DEKSTROZ (D5W) İLE SEYRELTİLİR — %0,9 NaCl (SF) İLE GEÇİMSİZ / ÇÖKELİR! Ayrıca TİTCK KÜB’üne göre 500 mL D5W içinde < 2 ampul (< 300 mg; < 0,6 mg/mL) çözeltiler kararsızdır ve kullanılmamalıdır!',
          'VEZİKAN FLEBİT & NEKROZ RİSKİ (> 2 mg/mL VEYA > 1 SAAT = ZORUNLU SANTRAL VEN / SVK!): 300–450 mg / 50 mL enjektör pompası (6–9 mg/mL) ASLA periferik venden verilmez! 0,22 µm in-line filtre ve > 2 saatlik infüzyonlarda cam/poliolefin + DEHP-free set zorunludur.',
          'PRE-EKSİTE AF (WPW) & ARREST DIŞI HIZLI PUŞE YASAĞI: Pre-eksite AF/flutter (“FBI”) tablosunda IV amiodaron AV düğümü bloke edip aksesuar yoldan VF tetikleyebilir (AHA/ESC 2024 Sınıf III — ZARARLI!). Nabızlı hastada hızlı puşe, Polisorbat 80 kaynaklı akut vazodilatasyon/kollaps yapar.',
          'PERİOPERATİF ÜÇLÜ TUZAK (YÜKSEK FiO₂ → ARDS · ATROPİNE DİRENÇLİ BRADİKARDİ · İYOT/TİROİD): Kronik kullanıcıda gereksiz yüksek FiO₂ (> %60–80) fulminan ARDS tetikleyebilir (SpO₂ %92–96 için en düşük FiO₂!). İntraoperatif bradikardi atropine zayıf yanıt verir (transkütan pacing hazır olmalı); her 200 mg tablette ~75 mg iyot vardır (preop TSH/sT4 şart!).',
        ]}
        antidoteOrRescue="Spesifik antidotu YOKTUR ve dev dağılım hacmi (Vd ~60 L/kg) + > %96 protein bağlanması nedeniyle HEMODİYALİZ / HEMOPERFÜZYON İLE ATILMAZ! Akut hipotansiyonda infüzyonu durdur/yavaşlat + sıvı + Noradrenalin / Vazopressin başla. Semptomatik bradikardi/AV blokta atropin yanıtı kısıtlıdır → derhal transkütanöz / transvenöz pacing! Torsades de Pointes gelişirse IV MgSO₄ 2 g + K⁺ > 4,5 mEq/L + overdrive pacing uygula. Akut oral aşırı alımda ilk 60 dk içinde aktif kömür (1 g/kg) verilir."
      />

      {/* 3. KİMLİK & KLİNİK ÖZET HEADER */}
      <section
        id="sec-ozet"
        className={`scroll-mt-20 p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-amber-950/20 to-slate-900 border-amber-500/30'
            : 'bg-gradient-to-br from-white via-amber-50/60 to-white border-amber-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/15">
              Antiaritmik · Vaughan Williams Sınıf III (Geniş Spektrumlu I–IV)
            </span>
            <span aria-hidden="true">·</span>
            <span>Cordarone® · Miyocord® · Cordalin® · Amidovin®</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C01BD01</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Amiodaron Hidroklorür Monografisi
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong> Kardiyak
            repolarizasyonu (I<sub>Kr</sub>/I<sub>Ks</sub>) uzatırken aynı anda Sınıf I, II ve IV etkileri birleştiren en
            geniş spektrumlu iyotlu benzofuran antiaritmiktir. Şoklanabilir kardiyak arrestte (VF/nabızsız VT){' '}
            <strong>300 → 150 mg IV/IO</strong>, LVEF &lt; %40 stabil VT/elektriksel fırtına ve kritik bakım AF/POAF
            yönetiminde temel ajandır — ancak <strong>%0,9 NaCl ile çökelmesi</strong>,{' '}
            <strong>&gt; 2 mg/mL SVK zorunluluğu</strong>, <strong>Polisorbat 80 hipotansiyonu</strong>,{' '}
            <strong>40–55 günlük yarı ömrü</strong> ve <strong>yüksek FiO₂ ile pulmoner fibrozis/ARDS riski</strong>{' '}
            nedeniyle yüksek disiplin gerektirir.
          </p>
        </div>

        {/* Hızlı Özet Metrik Kartları */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-amber-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Arrest (VF / Nabızsız VT)
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              300 mg → 150 mg IV/IO
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              3. ve 5. şok sonrası · PALS: 5 mg/kg
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-amber-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Nabızlı VT / AF Yükleme + İdame
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              150 mg (10 dk) → 1 → 0,5 mg/dk
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              ERC: 300 mg (10–20 dk) → 900 mg/24 sa
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-amber-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
              Seyreltici &amp; Damar Yolu
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              SADECE D5W · &gt; 2 mg/mL SVK!
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              %0,9 NaCl ✕ Çökelir · 0,22 µm filtre
            </div>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white/90 border-amber-200/80'}`}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Yarı Ömür &amp; Anestezi Tuzağı
            </div>
            <div className="text-sm font-extrabold font-mono mt-0.5 text-slate-900 dark:text-white">
              t½ 40–55 Gün · İyot %37
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Yüksek FiO₂ → ARDS · Atropine dirençli KH↓
            </div>
          </div>
        </div>
      </section>

      {/* 4. ETKİ MEKANİZMASI */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Vaughan Williams Sınıf III prototip antiaritmiktir: Kardiyak miyositlerde gecikmiş doğrultucu potasyum kanallarını (özellikle hızlı IKr ve yavaş IKs bileşenlerini) bloke ederek Faz 3 repolarizasyonunu uzatır; atriyum, AV düğüm, His-Purkinje, ventrikül ve aksesuar yollarda aksiyon potansiyeli süresini (APD) ve efektif refrakter periyodu (ERP) homojen biçimde artırır. Aynı zamanda Sınıf I (inaktif Na⁺ kanalı), Sınıf II (non-kompetitif α/β-blokaj) ve Sınıf IV (L-tipi Ca²⁺ kanalı) etkilerini de birleştirir."
        pillars={[
          {
            title: 'Baskın Sınıf III Etki (IKr / IKs Blokajı → Homojen APD & ERP ↑)',
            detail:
              'Epikard, M-hücreleri ve endokard genelinde aksiyon potansiyelini dengeli uzattığı için QTc belirgin uzasa da transmural repolarizasyon dispersiyonu azalır ve Torsades de Pointes oranı (< %1) diğer Sınıf III ajanlara göre çok düşüktür.',
          },
          {
            title: 'Akut IV Faz: Sınıf II (α/β-Blokaj) + Sınıf IV (Ca²⁺) + Sınıf I (Na⁺)',
            detail:
              'Akut IV yüklemenin ilk dakikalarındaki hızlı hız kontrolü ve VT baskılanması başlıca non-kompetitif sempatik blokaj, AV düğüm L-tipi Ca²⁺ kanal inhibisyonu ve kullanım-bağımlı inaktif Na⁺ kanal blokajı üzerinden gerçekleşir; tam Sınıf III etki saatler–günler içinde (DEA metabolitiyle) oturur.',
          },
          {
            title: 'Minimal Negatif İnotropi & Koroner/Periferik Vazodilatasyon',
            detail:
              'Sistolik kalp yetmezliği (LVEF < %40) hastalarında diğer antiaritmiklere kıyasla miyokard kontraktilitesini belirgin korur; ancak IV çözücüsü Polisorbat 80 + α-blokaj akut yüklemede vazodilatatör hipotansiyon yapabilir.',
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
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
                <span>Farmakokinetik (ADME) Özellikleri</span>
                <span className="text-xs font-normal px-2 py-0.5 rounded font-mono bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                  Vd ~60 L/kg · t½: 40–55 Gün · DEA: 61 Gün
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Aşırı lipofilik doku birikimi, hepatik CYP3A4/2C8 → aktif N-desetilamiodaron (DEA), %99 biliyer/fekal atılım ve %37 iyot içeriği.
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
                  Etki Başlangıcı (IV)
                </span>
                <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400 mt-1 block">
                  Dakikalar (Tepe 15–30 dk)
                </span>
                <span className="text-[10px] text-slate-400">Oral tam etki: 1–3 hafta</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Dağılım Hacmi (Vd)
                </span>
                <span className="text-base font-bold font-mono text-amber-600 dark:text-amber-400 mt-1 block">
                  ~60 L/kg (18–148)
                </span>
                <span className="text-[10px] text-slate-400">&gt; %96 protein bağlı · Diyaliz %0</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Eliminasyon t½β
                </span>
                <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1 block">
                  40 – 55 Gün
                </span>
                <span className="text-[10px] text-slate-400">Tek IV: 9–36 gün · DEA: ~61 gün</span>
              </div>

              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <span className="block text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
                  Atılım &amp; İyot Yükü
                </span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                  Biliyer %99 · Renal &lt; %1
                </span>
                <span className="text-[10px] text-slate-400">200 mg tb ≈ 75 mg iyot!</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
              <p>
                <strong>Bifazik Redistribüsyon &amp; Neden Sürekli İnfüzyon Şarttır?</strong> Tek bir IV yükleme bolusu
                sonrası amiodaron hızla damar dışı lipofilik dokulara (yağ, akciğer, karaciğer, miyokard) dağılır ve{' '}
                <strong>30–45 dakika içinde plazma düzeyi tepe değerinin %10’una düşer</strong>. Bu nedenle akut yükleme
                mutlaka 24 saatlik sürekli idame infüzyonuyla desteklenmelidir.
              </p>
              <p>
                <strong>Hepatik Metabolizma &amp; Aylar Süren Etkileşim Gölgeleri:</strong> Karaciğerde{' '}
                <strong>CYP3A4 ve CYP2C8</strong> ile aktif <strong>N-desetilamiodaron (DEA)</strong> metabolitine
                dönüşür; hem ana ilaç hem DEA; <strong>CYP2C9 (Varfarin), CYP3A4 (Statinler), CYP2D6 ve P-gp (Digoksin, DOAK)</strong>{' '}
                sistemlerini güçlü biçimde inhibe eder. İlaç kesildikten 1–3 ay sonra bile doku depolarından salındığı için
                etkileşimler ve bradikardi sürebilir!
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 6. KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Pre-eksite Atriyal Fibrilasyon / Flutter (WPW Sendromu — "FBI": Hızlı, Geniş, Düzensiz QRS): AHA/ACC 2024 & ESC 2024 Sınıf III (ZARARLI)! AV düğümü bloke edip aksesuar yoldan VF tetikleyebilir (acil kardiyoversiyon veya Prokainamid/İbutilid!).',
          'Ciddi Sinüs Düğümü Disfonksiyonu (SSS), 2. veya 3. Derece AV Blok ve Senkoplu Bradikardi (çalışan kalıcı veya geçici pacemaker yokluğunda).',
          'Kardiyojenik Şok (nabızsız kardiyak arrest dışı): Polisorbat 80 kaynaklı akut vazodilatasyon ve α/β-blokaj hemodinamik kollapsı derinleştirir.',
          'Amiodarona, iyoda veya formülasyon bileşenlerine bilinen gerçek aşırı duyarlılık (Not: Kabuklu deniz ürünü / IV kontrast alerjisi elementer iyot alerjisi değildir ve tek başına mutlak kontrendikasyon sayılmaz; yine de ağır anafilaksi öyküsünde dikkatli olunur).',
          'Prematüre bebek ve yenidoğanlar (Benzil Alkol içeren standart IV ampullerde fatal "Gasping Sendromu" riski!).',
        ]}
        relativeItems={[
          'Konjenital veya edinsel Uzun QT Sendromu (QTc > 500 ms) ve hipokalemi/hipomagnezemi zemini (önce K⁺ > 4,5 ve Mg²⁺ > 2,0 düzelt!).',
          'Aktif hipertiroidi / tirotoksikoz (yüksek iyot yükü tiroid fırtınasını tetikleyebilir) veya ileri interstisyel akciğer hastalığı / düşük DLCO (< %40).',
          'Şiddetli karaciğer yetmezliği (Child-Pugh C) veya aktif hepatit (akut IV fulminan hepatit riski!).',
          'Kalp nakli adayları (nakil öncesi kronik kullanım post-transplant 24 saat içinde primer greft disfonksiyonu riskini artırır) ve Sofosbuvir bazlı Hepatit C tedavisi (FDA kara kutu bradikardi/arrest uyarısı!).',
        ]}
        clinicalNote="Hemodinamik olarak ANSTABİL (hipotansiyon, şok, bilinç bulanıklığı, akut akciğer ödemi, iskemik göğüs ağrısı) her nabızlı VT veya hızlı AF hastasında IV Amiodaron ile zaman kaybedilmez — İLK VE ACİL TEDAVİ SENKRONİZE ELEKTRİKSEL KARDİYOVERSİYONDUR!"
      />

      {/* 7. KLİNİK ENDİKASYONLAR & KILAVUZ DOZLARI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-dozlar"
        title="Klinik Endikasyonlar & Kanıta Dayalı Doz Rejimleri (AHA 2025 · ESC 2022/2024)"
        icon={<BookOpen className="w-5 h-5 text-rose-600 dark:text-rose-400" />}
        badge={<span className="hidden md:inline text-xs font-mono text-slate-500">Arrest: 300→150 mg · VT: 150→1→0,5 mg/dk</span>}
        defaultOpen={false}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-rose-500 shrink-0" />
                Şoklanabilir Kardiyak Arrest (VF / Nabızsız VT)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                AHA/ERC 2025
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Yüksek kaliteli CPR, defibrilasyon ve Adrenalin’e dirençli VF/nVT’de <strong>3. şok sonrası 300 mg IV/IO bolus</strong>{' '}
              (2 ampul, 20 mL D5W ile), <strong>5. şok sonrası 150 mg IV/IO tekrar</strong>. Alternatif: Lidokain (1–1,5 → 0,5–0,75 mg/kg).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                Stabil Monomorfik VT (LVEF &lt; %40) &amp; Elektriksel Fırtına
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                ESC 2022 · 1. Seçenek
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>AHA:</strong> 150 mg / 10 dk (gerekirse 10–15 dk’da tekrar) → <strong>1 mg/dk × 6 sa</strong> (360 mg) →{' '}
              <strong>0,5 mg/dk × 18 sa</strong> (540 mg; 24 sa maks 2,2 g). <strong>ERC:</strong> 300 mg (10–20 dk) → 900 mg / 24 sa. Elektriksel fırtınada mutlaka β-bloker (Esmolol/Propranolol) + derin sedasyon eklenir!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-indigo-500 shrink-0" />
                Akut AF / POAF (HFrEF · Yapısal Kalp · YBÜ)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 shrink-0">
                ESC 2024 · PAPABEAR
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              HFrEF/yapısal kalp hastalığı veya kritik bakım hızlı AF/POAF’ında minimal negatif inotropi ile güvenilir ritim/hız kontrolü: <strong>150–300 mg IV yükleme</strong> (10–60 dk, D5W) → 900–1050 mg / 24 sa infüzyon. Açık kalp cerrahisi POAF profilaksisinde (PAPABEAR) riski ~%50 azaltır.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-sky-500 shrink-0" />
                Pediatrik PALS (Arrest VF/nVT &amp; Nabızlı VT)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/20 text-sky-700 dark:text-sky-300 shrink-0">
                5 mg/kg IV/IO
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>VF/nVT Arrest:</strong> 3. şok sonrası <strong>5 mg/kg IV/IO hızlı bolus</strong> (ilk doz maks 300 mg; dirençlide 2 ek doz maks 150 mg/doz, 24 sa maks 15 mg/kg).{' '}
              <strong>Nabızlı VT / Dirençli SVT:</strong> 5 mg/kg (maks 300 mg) <strong>20–60 dk’da yavaş infüzyon!</strong>{' '}
              <strong>Sürekli İnfüzyon / Post-op JET (Kavşak Ektopik Taşikardi):</strong> <strong>5–15 mcg/kg/dk</strong> (= <strong>7–21 mg/kg/gün</strong>) sürekli IV infüzyon (SVK üzerinden).
            </p>
          </div>
        </div>
      </MonographAccordionSection>

      {/* 8. İNTERAKTİF DOZ, D5W HAZIRLAMA & POMPA HESAPLAYICISI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="İnteraktif Amiodaron Doz, %5 Dekstroz Hazırlama & Pompa (mL/sa) Hesaplayıcısı"
        subtitle="VF/nVT Arrest · AHA vs ERC Stabil VT · Akut AF/POAF & IV→Oral Geçiş · Pediatrik PALS (5 mg/kg)"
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
            Standart Türkiye ampulü: <strong className="font-mono">150 mg / 3 mL (50 mg/mL)</strong> — SADECE <strong>%5 Dekstroz (D5W)</strong> içinde hazırlayın!
          </span>
          <div className="flex items-center gap-2">
            <MonographCopyButton getText={() => copySummaryText} isDark={isDark} label="Order Kopyala" />
            <button
              type="button"
              onClick={() => {
                setActiveTab('arrest_vf_vt');
                setVtRegime('aha_150');
                setDilutionId('periph_900_500');
                setOralBridgeId('lt_1w');
                setPedsWeightKg(20);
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
              { id: 'arrest_vf_vt', label: '1. VF / Nabızsız VT (Arrest)' },
              { id: 'stable_vt_storm', label: '2. Stabil VT / Elektrik Fırtınası' },
              { id: 'af_poaf', label: '3. Akut AF / POAF & IV→Oral' },
              { id: 'peds_pals', label: '4. Pediatrik PALS (kg)' },
            ] as { id: AmiodaroneTabId; label: string }[]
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
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-xs'
                      : 'bg-rose-600 text-white border-rose-600 shadow-xs'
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

        {/* MOD 1: VF / NABIZSIZ VT ARREST */}
        {activeTab === 'arrest_vf_vt' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-500/30' : 'bg-rose-50/80 border-rose-200'}`}>
              <div className="flex items-center gap-2 text-xs font-extrabold text-rose-700 dark:text-rose-300 uppercase tracking-wider">
                <Zap className="w-4 h-4" /> Şoklanabilir Kardiyak Arrest (VF / Nabızsız VT — AHA &amp; ERC 2025)
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                Göğüs kompresyonlarını KESMEDEN uygulanır. Sadece kardiyak arrestte hızlı IV/IO bolus olarak verilir (nabızlı hastada hızlı puşe YASAKTIR!).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-rose-500/40' : 'bg-white border-rose-200'}`}>
                <div className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400">1. Doz (3. Şok Sonrası)</div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">300 mg IV/IO</div>
                <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 mt-1">
                  = 2 Ampul (6 mL) + 20 mL D5W
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  20 mL %5 Dekstroz enjektörüne 2 ampul (6 mL) çekilerek hızlı bolus puşe + 20 mL D5W flush.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">2. Doz (5. Şok Sonrası)</div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">150 mg IV/IO</div>
                <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 mt-1">
                  = 1 Ampul (3 mL) + 10–20 mL D5W
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  VF/nVT 5. defibrilasyona rağmen dirençliyse tek ek doz 150 mg verilir (maks arrest bolusu 450 mg).
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
                <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">ROSC Sonrası İdame</div>
                <div className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1">1 → 0,5 mg/dk</div>
                <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                  veya ERC: 900 mg / 24 sa D5W
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  ROSC sağlandığında rekürren VF/VT riski yüksekse 24 saatlik sürekli idame infüzyonuna geçilir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MOD 2 & 3 ORTAK D5W POMPA SEÇİCİ */}
        {(activeTab === 'stable_vt_storm' || activeTab === 'af_poaf') && (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                İnfüzyon Hazırlama Derişimini Seçin (Tüm Reçeteler SADECE %5 Dekstroz / D5W):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(DILUTION_PRESETS) as DilutionPresetId[]).map((id) => {
                  const p = DILUTION_PRESETS[id];
                  const selected = dilutionId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDilutionId(id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? p.requiresCvc
                            ? isDark
                              ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                              : 'bg-amber-50 border-amber-500 text-amber-950'
                            : isDark
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                            : 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : isDark
                          ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold font-mono">{p.shortLabel}</span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            p.requiresCvc
                              ? 'bg-red-500/20 text-red-700 dark:text-red-300'
                              : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {p.requiresCvc ? 'ZORUNLU SVK' : 'Periferik / SVK'}
                        </span>
                      </div>
                      <div className="text-[11px] opacity-85 mt-1">{p.routeBadge}</div>
                    </button>
                  );
                })}
              </div>
              <div
                className={`p-3 rounded-xl border text-xs ${
                  preset.requiresCvc
                    ? isDark
                      ? 'bg-red-950/30 border-red-500/40 text-red-200'
                      : 'bg-red-50 border-red-200 text-red-900'
                    : isDark
                    ? 'bg-slate-800/70 border-slate-700 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>Hazırlama Notu ({preset.concMgMl} mg/mL):</strong> {preset.note}
              </div>
            </div>

            {activeTab === 'stable_vt_storm' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 mr-1">Kılavuz Şeması:</span>
                  <button
                    type="button"
                    onClick={() => setVtRegime('aha_150')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                      vtRegime === 'aha_150'
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : isDark
                        ? 'bg-slate-800 text-slate-300 border-slate-700'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    AHA Şeması (150 mg → 1 mg/dk × 6 sa → 0,5 mg/dk × 18 sa)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVtRegime('erc_300')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                      vtRegime === 'erc_300'
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : isDark
                        ? 'bg-slate-800 text-slate-300 border-slate-700'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    ERC / Avrupa Şeması (300 mg → 900 mg / 24 sa)
                  </button>
                </div>

                {vtRegime === 'aha_150' ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-rose-500/40' : 'bg-white border-rose-200'}`}>
                      <div className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400">1. Yükleme (10 dk)</div>
                      <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">150 mg IV</div>
                      <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 mt-1">
                        1 Ampul / 100 mL D5W → 600 mL/sa (10 dk)
                      </div>
                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                        VT devam/tekrar ederse 10–15 dk’da bir 150 mg ek yükleme yapılabilir. Hipotansiyon gelişirse hızı yarıya düşür!
                      </p>
                    </div>

                    <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                      <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">2. Erken İdame (İlk 6 Saat)</div>
                      <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                        {fmt(calc.rate1MgMinMlHr)} mL/sa
                      </div>
                      <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 mt-1">
                        1 mg/dk = 60 mg/sa (360 mg / 6 sa)
                      </div>
                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                        Seçili derişim ({preset.concMgMl} mg/mL) üzerinden hesaplanan pompa hızıdır.
                      </p>
                    </div>

                    <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
                      <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">3. Geç İdame (Sonraki 18 Saat)</div>
                      <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                        {fmt(calc.rate05MgMinMlHr)} mL/sa
                      </div>
                      <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                        0,5 mg/dk = 30 mg/sa (540 mg / 18 sa)
                      </div>
                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                        24 sa standart: 1050 mg. Maksimum 24 saatlik kümülatif tavan: <strong>2,2 g (2200 mg)</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-rose-500/40' : 'bg-white border-rose-200'}`}>
                      <div className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400">1. Yükleme (ERC · 10–20 dk)</div>
                      <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">300 mg IV</div>
                      <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 mt-1">
                        2 Ampul (6 mL) / 100–250 mL D5W · 10–20 dk’da infüzyon
                      </div>
                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                        Anstabil hastada ilaç beklemeden senkronize kardiyoversiyon yapılır. AHA 150 mg şemasıyla harmanlanmamalıdır.
                      </p>
                    </div>

                    <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-emerald-500/40' : 'bg-white border-emerald-200'}`}>
                      <div className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">2. Sürekli İdame (24 Saat)</div>
                      <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                        {fmt(calc.rateErc900MlHr)} mL/sa
                      </div>
                      <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                        900 mg / 24 sa = 37,5 mg/sa (0,625 mg/dk)
                      </div>
                      <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                        Seçili derişime ({preset.concMgMl} mg/mL) göre sabit 24 saatlik pompa hızıdır. Toplam 24 sa doz = 1200 mg.
                      </p>
                    </div>
                  </div>
                )}

                <div className={`p-3.5 rounded-xl border text-xs ${isDark ? 'bg-indigo-950/30 border-indigo-500/30 text-indigo-200' : 'bg-indigo-50 border-indigo-200 text-indigo-950'}`}>
                  <strong>Elektriksel Fırtına (≥ 3 VT/VF / 24 sa) Üçlü Protokolü:</strong> (1) IV Amiodaron yükleme + tam idame + (2) Sempatik blokaj (IV Esmolol veya oral non-selektif Propranolol) + (3) Derin sedasyon / entübasyon + K⁺ &gt; 4,5 mEq/L &amp; Mg²⁺ &gt; 2,0 mg/dL (dirençlide Stellat Gangliyon Bloğu).
                </div>
              </div>
            )}

            {activeTab === 'af_poaf' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-indigo-500/40' : 'bg-white border-indigo-200'}`}>
                  <div className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                    Akut AF / POAF IV Yükleme + İdame
                  </div>
                  <div className="text-xl font-black font-mono text-slate-900 dark:text-white mt-1">
                    150–300 mg IV → 900–1050 mg / 24 sa
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 mt-2 space-y-1.5 list-disc pl-4">
                    <li><strong>Yükleme:</strong> 150 mg (10 dk) veya 300 mg (30–60 dk — ESC 5–7 mg/kg 1–2 saatte) %5 Dekstroz içinde.</li>
                    <li><strong>İdame ({preset.concMgMl} mg/mL):</strong> 1 mg/dk = <strong>{fmt(calc.rate1MgMinMlHr)} mL/sa</strong> (6 sa) → 0,5 mg/dk = <strong>{fmt(calc.rate05MgMinMlHr)} mL/sa</strong> (18 sa) veya 900 mg/24 sa = <strong>{fmt(calc.rateErc900MlHr)} mL/sa</strong>.</li>
                    <li><strong>Antikoagülasyon Kuralı:</strong> AF süresi &gt; 48 sa veya bilinmiyorsa ritim kontrolü öncesi TEE veya 3 hafta antikoagülasyon şarttır!</li>
                  </ul>
                </div>

                <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                  <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                    IV → Oral (200 mg Tablet) Geçiş Rehberi
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(Object.keys(ORAL_BRIDGE_SCHEMES) as OralBridgeId[]).map((bid) => (
                      <button
                        key={bid}
                        type="button"
                        onClick={() => setOralBridgeId(bid)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                          oralBridgeId === bid
                            ? 'bg-amber-600 text-white border-amber-600'
                            : isDark
                            ? 'bg-slate-900 text-slate-300 border-slate-700'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {ORAL_BRIDGE_SCHEMES[bid].label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 text-xs font-extrabold font-mono text-slate-900 dark:text-white">
                    {ORAL_BRIDGE_SCHEMES[oralBridgeId].oralDose}
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {ORAL_BRIDGE_SCHEMES[oralBridgeId].detail}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MOD 4: PEDİATRİK PALS */}
        {activeTab === 'peds_pals' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={pedsSliderId} className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Pediatrik Hasta Ağırlığı (kg):
                </label>
                <span className="text-lg font-black font-mono text-rose-600 dark:text-rose-400">
                  {pedsWeightKg} kg
                </span>
              </div>
              <input
                id={pedsSliderId}
                type="range"
                min={3}
                max={65}
                step={1}
                value={pedsWeightKg}
                onChange={(e) => setPedsWeightKg(Number(e.target.value))}
                className="w-full mt-2 accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>3 kg (Yenidoğan)</span>
                <span>20 kg</span>
                <span>40 kg</span>
                <span>65 kg (Erişkin Tavanı ≥ 60 kg)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-rose-500/40' : 'bg-white border-rose-200'}`}>
                <div className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400">
                  Arrest VF / nVT — 1. Doz (5 mg/kg)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.pedsFirstMg, 0)} mg IV/IO
                </div>
                <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300 mt-1">
                  = {fmt(calc.pedsFirstAmpMl, 2)} mL (50 mg/mL ampulden)
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  3. şok sonrası hızlı IV/IO bolus (ilk doz tavanı 300 mg). D5W ile seyreltilip verilir.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-amber-500/40' : 'bg-white border-amber-200'}`}>
                <div className="text-[11px] font-bold uppercase text-amber-600 dark:text-amber-400">
                  Dirençli Arrest Tekrar (Maks 2×)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.pedsRepeatMg, 0)} mg IV/IO
                </div>
                <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 mt-1">
                  = {fmt(calc.pedsRepeatAmpMl, 2)} mL · 24 sa maks: {fmt(calc.pedsMax24hMg, 0)} mg
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  Sonraki tekrar dozlarının tekil tavanı 150 mg’dır; 24 saatlik toplam kümülatif tavan 15 mg/kg (maks 2,2 g).
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-800/70 border-indigo-500/40' : 'bg-white border-indigo-200'}`}>
                <div className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                  Nabızlı VT / Dirençli SVT (Yavaş!)
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white mt-1">
                  {fmt(calc.pedsFirstMg, 0)} mg / 20–60 dk
                </div>
                <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 mt-1">
                  5 mg/kg (maks 300 mg) YAVAŞ D5W İnfüzyon
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-2">
                  Pediatrik kardiyoloji eşliğinde; hızlı verilirse şiddetli hipotansiyon ve bradikardi gelişir.
                </p>
              </div>
            </div>

            {pedsWeightKg <= 5 && (
              <div className="p-3.5 rounded-xl border bg-red-500/10 border-red-500/40 text-xs text-red-800 dark:text-red-200">
                <strong>YENİDOĞAN / PREMATÜRE UYARISI (≤ 5 kg):</strong> Türkiye’deki standart IV amiodaron ampulleri koruyucu olarak <strong>Benzil Alkol</strong> içerir! Yenidoğanlarda birikerek metabolik asidoz, solunum depresyonu, nöbet ve kollapsla seyreden fatal <strong>"Gasping Sendromu"</strong> yapabilir — yaşamı tehdit eden dirençli aritmi dışında kesinlikle kaçınılmalıdır!
              </div>
            )}
          </div>
        )}
      </MonographAccordionSection>

      {/* 9. TÜRKİYE PREPARAT & KONSANTRASYON REHBERİ */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Cordarone® 150 mg / 3 mL IV Enjeksiyonluk Çözelti (Sanofi — Referans)',
            presentation: '3 mL Tip I renksiz cam ampul (6 ampullük kutu) — Yardımcı maddeler: Polisorbat 80 + Benzil alkol',
            concentration: '50 mg/mL (150 mg / 3 mL)',
            saltOrBaseNote:
              'SADECE %5 Dekstroz ile seyreltilir (%0,9 NaCl ile çökelir!). TİTCK KÜB’üne göre 500 mL D5W içinde < 2 ampul (< 300 mg; < 0,6 mg/mL) stabil değildir! 25 °C altında, ışıktan koruyarak saklanır.',
            alertLevel: 'high',
          },
          {
            name: 'Miyocord® / Cordalin® / Amidovin® 150 mg / 3 mL IV Ampul (Türkiye Eşdeğerleri)',
            presentation: '3 mL steril IV ampul — Cordarone® ile birebir aynı 50 mg/mL derişim ve D5W uyumluluk kuralları',
            concentration: '50 mg/mL (150 mg / 3 mL)',
            saltOrBaseNote:
              'Tüm Türkiye parenteral eşdeğerleri 150 mg/3 mL (50 mg/mL) standart konsantrasyondadır; Polisorbat 80 hipotansiyonu, DEHP sızıntısı ve > 2 mg/mL SVK kuralı aynen geçerlidir.',
            alertLevel: 'standard',
          },
          {
            name: 'Cordarone® 200 mg Tablet (Oral Yükleme & İdame)',
            presentation: 'Çentikli 200 mg oral tablet (30 tabletlik kutu) — Her tablette ~75 mg organik iyot içerir!',
            concentration: '200 mg / Tablet (~75 mg İyot)',
            saltOrBaseNote:
              'Klasik oral yükleme toplam ~10 g (800–1200 mg/gün × 1–2 hf → 400 mg/gün × 2–4 hf → en düşük etkin idame 100–200 mg/gün). Yemeklerle düzenli alınmalıdır.',
            alertLevel: 'standard',
          },
        ]}
        standardDilutions={[
          'Acil Arrest Bolusu (VF/nVT): 300 mg (2 ampul = 6 mL) → 20 mL %5 Dekstroz içinde hızlı IV/IO bolus (tekrar: 150 mg / 10–20 mL D5W).',
          'Periferik Yükleme (1,5 mg/mL): 150 mg (1 ampul = 3 mL) + 100 mL %5 Dekstroz → 10 dk’da (600 mL/sa) veya 300 mg / 250 mL D5W (1,2 mg/mL) → 20–30 dk’da.',
          'Standart 24 sa İdame (1,8 mg/mL): 900 mg (6 ampul = 18 mL) + 500 mL %5 Dekstroz (cam/poliolefin şişe, DEHP-free set, 0,22 µm filtre).',
          'SVK Enjektör Pompası (6–9 mg/mL — SADECE SANTRAL VEN!): 300 mg (6 mL) + 44 mL D5W = 50 mL (6 mg/mL) veya 450 mg (9 mL) + 41 mL D5W = 50 mL (9 mg/mL).',
        ]}
        concentrationTrapWarning="İKİ KRİTİK HAZIRLAMA TUZAĞI: (1) %0,9 NaCl (SF) ile seyreltmek anında çökelme yapar — SADECE %5 Dekstroz! (2) 300–450 mg’ı 50 mL D5W’de hazırlayıp (6–9 mg/mL) periferik venden takmak şiddetli kimyasal tromboflebit ve ekstravazasyon nekrozu yapar — > 2 mg/mL ZORUNLU SANTRAL VEN (SVK)!"
      />

      {/* 10. DAMAR YOLU, STABİLİTE & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="central-preferred"
        accessSummary="> 2 mg/mL derişimde veya > 1 saat sürecek tüm infüzyonlarda ZORUNLU SANTRAL VENÖZ KATETER (SVK · ayrı lümen) + 0,22 µm in-line filtre! Acil kısa yükleme (≤ 2 mg/mL, ör. 150 mg / 100 mL D5W) geniş proksimal periferik venden yapılabilir; ancak vezikan riski nedeniyle saatlik kateter yeri kontrolü şarttır."
        phRange="3,5 – 4,5 (Asidik — Yüksek Venöz İrritasyon & Flebit Riski!)"
        osmolalityNote="Asidik pH ve Polisorbat 80 çözücüsü nedeniyle damar endotelinde şiddetli irritasyon/flebit yapar; 0,22 µm in-line filtre ve ayrı SVK lümeni standarttır."
        compatibleDiluents={[
          'SADECE %5 Dekstroz (D5W) — Tek güvenli ve KÜB onaylı taşıyıcı! (500 mL D5W’de en az 300 mg / 2 ampul olmalıdır)',
        ]}
        stabilityNote="DEHP / PVC & SAKLAMA KURALI: Ampuller 25 °C altında ve ışıktan koruyarak saklanır. Standart PVC torbalarda > 2 saat bekleyen çözelti hem PVC yüzeyine adsorbe olur hem de plastifiyan DEHP’yi çözeltiye sızdırır → > 2 saatlik infüzyonlarda CAM veya POLİOLEFİN (non-PVC) şişe + DEHP-free set kullanın!"
        ySiteCompatible={[
          'Dobutamin, Dopamin, Noradrenalin (D5W içinde; yine de ayrı SVK lümeni 1. tercihtir!)',
          'Esmolol, Fenilefrin, Fentanil, Midazolam, Morfin, Lidokain, Potasyum Klorür (D5W içinde)',
        ]}
        ySiteIncompatible={[
          '%0,9 NaCl (SF) ve Ringer Laktat (Çökelme!)',
          'Heparin (UFH — anında beyaz bulanıklık / çökelme!)',
          'Sodyum Bikarbonat (%8,4 NaHCO₃ — pH yükselmesiyle çökelir!)',
          'Furosemid, Aminofilin, Kalsiyum Glukonat, Propofol, Tiyopental, Pantoprazol, Fenitoin',
          'Piperasilin-Tazobaktam, Sefazolin, Seftazidim, İmipenem, Ampisilin-Sulbaktam, Digoksin',
        ]}
        extravasationProtocol="VEZİKAN İLAÇ! Ekstravazasyon şüphesinde infüzyonu derhal durdurun, kateteri çıkarmadan hafifçe aspire edin, ekstremiteyi eleve edin ve ılık (kuru sıcak) kompres + elevasyon (+ ciddi olguda hiyalüronidaz değerlendirmesi) ile yakın vasküler/plastik cerrahi takibine alın; santral venöz kateterle devam edin."
      />

      {/* 11. BÖBREK & KARACİĞER YETMEZLİĞİ MATRİSİ */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Böbrekten neredeyse hiç atılmaz (< %1); eGFR < 15 mL/dk, IHD, PD ve CRRT’de doz azaltımı veya diyaliz sonrası ek doz GEREKMEZ (diyalizle ATILMAZ!)."
        renalDetails={[
          'Dev dağılım hacmi (Vd ~60 L/kg) ve > %96 protein bağlanması nedeniyle hemodiyaliz veya CRRT ile temizlenmesi %0’a yakındır.',
          'Anürik / sıvı kısıtlı SDBY hastasında 24 saatlik D5W hacmini sınırlamak için SVK üzerinden konsantre (6–9 mg/mL) pompa infüzyonu tercih edilir.',
          'Diyaliz içi K⁺ düşüşüne bağlı QTc uzaması ve hipotansiyon açısından EKG monitörizasyonu önemlidir.',
        ]}
        hepaticSummary="Karaciğer (CYP3A4/2C8 & safra atılımı) ana eliminasyon yoludur — Child-Pugh B/C sirozda ve şok karaciğerinde AKUT FULMİNAN IV HEPATİT riski!"
        hepaticDetails={[
          'Bazal AST/ALT/bilirubin bakılmalı; transaminazlar > 3× ULN veya bazalin > 2× katına çıkarsa doz azaltılmalı/kesilmelidir.',
          'IV yüklemeden sonraki 24–48 saatte AST/ALT’de ani > 10–50× sıçrama “Akut IV Amiodaron Hepatiti” (Polisorbat 80 + hepatik hipoperfüzyon) işaretidir → IV infüzyon derhal kesilir!',
        ]}
        {...STANDALONE_ORGAN_PART1['amiodarone']}
      />

      {/* 12. GERİATRİ & OBEZİTE */}
      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="Beers / STOPP Yüksek Riskli · En Düşük Etkin Doz"
        geriatricPoints={[
          'AGS Beers (2023) ve STOPP kriterlerinde ≥ 65 yaş atriyal fibrilasyonda 1. basamak tedavi olarak UYGUNSUZ kabul edilir (ancak HFrEF veya belirgin LVH eşlik ediyorsa kullanılabilir).',
          'Yaşlılarda sinüs düğümü disfonksiyonu, bradikardi, düşme, tremor/ataksi ve tiroid/pulmoner toksisite sıklığı belirgin yüksektir; oral idamede 100–200 mg/gün hedeflenir ve IV yükleme daha yavaş (15–30 dk) verilebilir.',
        ]}
        obesityWeightScalarBadge="Erişkinde Sabit Doz (TBW ile Artırılmaz!)"
        obesityPoints={[
          'Aşırı lipofilik (Vd ~60 L/kg) olduğundan morbid obezitede yağ dokusu dev rezervuar görevi görür: kararlı duruma ulaşma gecikir ve yarı ömür 60–100+ güne uzayabilir.',
          'Erişkin ACLS (300 → 150 mg) ve stabil VT/AF IV dozları ağırlıktan bağımsız sabit uygulanır; pediatrik obez çocuklarda (5 mg/kg) erişkin tavanları (300 / 150 mg) asla aşılmaz.',
        ]}
      />

      {/* 13. GEBELİK, OBSTETRİK & LAKTASYON */}
      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="FDA Eski Kategori D — YALNIZCA DİĞER TÜM AJANLARA DİRENÇLİ YAŞAMI TEHDİT EDEN ARİTMİLERDE! Plasentayı geçer ve fetal/neonatal hipotiroidi, bradikardi ve IUGR yapabilir."
        pregnancyDetails={[
          'Amiodaron (%37 iyot) ve aktif metaboliti DEA plasentayı geçerek neonatal hipotiroidi (~%10–20, guatrlı/guatrsız), fetal bradikardi, QTc uzaması, IUGR, prematürite ve nörogelişimsel gecikmeye neden olabilir.',
          'Gebelikte PSVT/AF/VT için 1. tercih DEĞİLDİR (Adenozin, β1-selektif bloker, Lidokain veya elektriksel kardiyoversiyon önceliklidir); ancak maternal şoklanabilir kardiyak arrestte (VF/nVT) hayat kurtarıcı olduğu için ACLS dozları (300→150 mg) tereddütsüz uygulanır.',
          'İn utero maruziyet öyküsü varsa doğumda yenidoğan ekibine haber verilerek kord/neonatal TSH, sT4 ve 12-derivasyon EKG takibi planlanır.',
        ]}
        lactationSummary="EMZİRME GENELDE ÖNERİLMEZ / KAÇINILIR — Anne sütüne yüksek oranda geçer ve yüksek iyot içeriğiyle bebekte hipotiroidi ve bradikardi riski taşır."
        lactationDetails={[
          'Anne sütünde hem amiodaron hem aktif metabolit DEA anlamlı düzeylere ulaşır; uzun yarı ömür (40–55 gün) nedeniyle kronik kullanımda emzirme önerilmez. Kısa acil IV maruziyet sonrası emzirme devam edilecekse bebekte TSH/sT4 ve EKG yakından izlenmelidir.',
        ]}
      />

      {/* 14. ÖNEMLİ OLUMSUZ ETKİLER */}
      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Akut IV Hipotansiyon & Vazodilatasyon (Polisorbat 80 + α/β-Blokaj)',
            incidenceOrSeverity: '%15 – %25 (Akut IV En Sık)',
            tone: 'rose',
            detail:
              'Hızlı infüzyonla orantılıdır. Gelişirse infüzyonu yavaşlat/durdur, sıvı bolusu ve Noradrenalin / Fenilefrin / Vazopressin desteği başla.',
          },
          {
            title: 'Pulmoner Toksisite (İnterstisyel Pnömoni · Fibrozis · ARDS)',
            incidenceOrSeverity: '%2 – %17 (Mortalite ~%10 · ARDS %50!)',
            tone: 'rose',
            detail:
              'En ölümcül kronik komplikasyondur; yüksek kümülatif doz (> 400 mg/gün) ve YÜKSEK FiO₂ ile tetiklenir! Derhal Amiodaron kesilir ve uzun süreli (6–12 ay kademeli azaltılan) sistemik kortikosteroid başlanır.',
          },
          {
            title: 'Tiroid Disfonksiyonu (Hipotiroidi [AIH] · Tirotoksikoz [AIT Tip 1 / 2])',
            incidenceOrSeverity: '%15 – %20 (İyot Yükü)',
            tone: 'amber',
            detail:
              'AIH’de amiodaron kesilmeden Levotiroksin eklenebilir. AIT Tip 1’de (iyot kaynaklı aşırı sentez) Metimazol; AIT Tip 2’de (destrüktif tiroidit) Prednizolon ve dirençlide acil tiroidektomi.',
          },
          {
            title: 'Sinüs Bradikardisi · AV Blok · QTc Uzaması (TdP < %1)',
            incidenceOrSeverity: '%5 – %15',
            tone: 'indigo',
            detail:
              'Atropine zayıf yanıt verir → transkütanöz/transvenöz pacing hazırlığı şarttır! QTc > 500 ms izlenmeli, K⁺ > 4,5 ve Mg²⁺ > 2,0 mg/dL tutulmalıdır.',
          },
          {
            title: 'Hepatotoksisite (Kronik Transaminaz ↑ · Akut IV Fulminan Hepatit)',
            incidenceOrSeverity: '%15 – %30 (Akut IV Nadir ama Fatal)',
            tone: 'amber',
            detail:
              'AST/ALT > 3× ULN veya bazalin > 2× artışı durumunda kesilir/azaltılır. İlk 24–48 saatte AST/ALT > 10–50× sıçrama Polisorbat 80 kaynaklı akut IV hepatittir → IV derhal durdurulur.',
          },
          {
            title: 'Kimyasal Tromboflebit · Korneal Mikrodeposit · Fotosensitivite / Mavi-Gri Cilt',
            incidenceOrSeverity: 'Flebit %8–40 · Kornea > %90',
            tone: 'teal',
            detail:
              'Flebiti önlemek için > 2 mg/mL veya > 1 sa infüzyonda SVK + 0,22 µm filtre! Korneal mikrodepositler kesme nedeni değildir; ancak nadir optik nöropati / görme kaybında derhal kesilmelidir.',
          },
        ]}
      />

      {/* 15. PERİOPERATİF ANESTEZİ & YOĞUN BAKIM ÖZEL KLİNİK DURUMLARI */}
      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'İntraoperatif Yüksek FiO₂ & Postoperatif ARDS Tuzağı (Kardiyak / Torasik Cerrahi)',
            detail:
              'Kronik amiodaron kullanan hastalarda (özellikle akciğer rezeksiyonu ve kardiyopulmoner baypas sonrası) gereksiz yüksek FiO₂ (> %60–80) serbest oksijen radikalleriyle sinerji yaparak fulminan akut ARDS tetikleyebilir! Preoksijenasyon sonrası idamede SpO₂ %92–96’yı koruyan EN DÜŞÜK FiO₂ ve akciğer koruyucu ventilasyon (VT 6 mL/kg PBW + PEEP) uygulanmalıdır.',
          },
          {
            title: 'Atropin ve Katekolaminlere Dirençli İntraoperatif Bradikardi / Vazopleji',
            detail:
              'Non-kompetitif α/β-blokaj nedeniyle volatil anestezikler (Sevofluran/Desfluran — aynı zamanda QTc uzatır!) ve yüksek doz Fentanil altında ağır bradikardi ve vazopleji gelişebilir. İndüksiyon öncesi eksternal pacing pedleri hazır bulundurulmalı; vazoplejide Noradrenalin + erken Vazopressin (α-reseptörden bağımsız V₁ agonisti!) veya düşük doz İzoproterenol düşünülmelidir.',
          },
          {
            title: 'Preoperatif Devam / Kesme Kararı & Zorunlu Preop Test Paneli',
            detail:
              'Kronik amiodaron ameliyat sabahı KESİLMEZ (t½ = 40–55 gün olduğundan kesmenin akut faydası yoktur, ritim kontrolü korunmalıdır!). Preoperatif mutlaka: (1) 12-derivasyon EKG (QTc, PR, KH), (2) TSH & sT4, (3) AST/ALT/Bilirubin, (4) Akciğer grafisi (dispne varsa SFT/DLCO) ve (5) eşlik eden Varfarin/Digoksin düzeyi kontrol edilmelidir.',
          },
          {
            title: 'Kalp Nakli Adayları — Primer Greft Disfonksiyonu (PGD) Riski',
            detail:
              'Kalp nakli öncesi kronik amiodaron maruziyeti, post-transplant ilk 24 saat içinde primer greft disfonksiyonu, dirençli bradikardi ve ağır vazopleji insidansını anlamlı artırır; transplant kardiyoloji/cerrahi ekibiyle nakil öncesi kesme veya alternatif strateji planlanır.',
          },
          {
            title: 'Elektriksel Fırtına (≥ 3 VT/VF / 24 sa) Kombine Anestezi/YBÜ Yönetimi',
            detail:
              'Tek başına Amiodaron yetersiz kalabilir: IV Amiodaron + Non-selektif β-bloker (Esmolol infüzyonu / Propranolol) + Derin Sedasyon/Entübasyon (Propofol/Midazolam) + K⁺ > 4,5 & Mg²⁺ > 2,0 + dirençlide USG eşliğinde sol Stellat Gangliyon Bloğu!',
          },
        ]}
      />

      {/* 16. DERİN FARMAKODİNAMİK ANALİZ & DÖNÜM NOKTASI ÇALIŞMALAR */}
      <DeepPharmacodynamicsBlock
        isDark={isDark}
        sectionId="sec-derin-pd"
        defaultOpen={false}
        receptorMechanism={{
          title: 'Multi-Kanal Elektrofizyoloji (Vaughan Williams Sınıf III + I + II + IV)',
          summary:
            'Amiodaron, yapısal olarak tiroksine (T4) benzeyen, ağırlıkça %37 iyot içeren di-iyodlu bir benzofuran türevidir. Tek bir iyon kanalını değil, kardiyak aksiyon potansiyelinin neredeyse tüm fazlarını modüle eder:',
          points: [
            'Sınıf III (IKr / hERG & IKs Blokajı): Faz 3 repolarizasyonu uzatarak tüm kardiyak dokularda (atriyum, AV düğüm, His-Purkinje, ventrikül) APD ve ERP’yi uzatır.',
            'Sınıf I (İnaktif Hızlı Na⁺ Kanalı — Nav1.5): Taşikardide (hızlı atım hızlarında) kullanım-bağımlı blokajla ventriküler ektopiyi ve reentry hızını baskılar.',
            'Sınıf II & IV (Non-Kompetitif α/β-Blokaj + L-Tipi Ca²⁺): Akut IV uygulamanın ilk dakikalarında baskın olan mekanizmadır; AV düğüm iletimini yavaşlatır ve adrenerjik fırtınayı kırar.',
          ],
        }}
        intracellularSignaling={{
          title: 'QTc Uzaması — Düşük Torsades Paradoksu (< %1) & Doku Fosfolipidozu',
          summary:
            'Amiodaron QTc’yi sıkça 480–520 ms düzeyine uzatmasına rağmen Torsades de Pointes (TdP) riski Sotalol veya İbutilid’den çok daha düşüktür (< %1):',
          points: [
            'Homojen Repolarizasyon (Tp-e Dispersiyonu ↓): M-hücreleri ile epikard/endokard arasındaki repolarizasyon farkını artırmaz; aynı zamanda L-tipi Ca²⁺ blokajıyla erken ard-depolarizasyonları (EAD) önler.',
            'Lizozomal Fosfolipidoz (Kronik Organ Toksisitesi Mekanizması): Amfifilik yapısıyla akciğer makrofajları, hepatositler ve kornea epitelinde fosfolipid yıkımını inhibe ederek “köpüksü makrofajlar” ve kronik interstisyel inflamasyon/fibrozis oluşturur.',
            'Tiroid Deiyodinaz (Tip 1 & 2 5′-Deiyodinaz) İnhibisyonu: Periferik T4 → T3 dönüşümünü bloke eder (ötiroid hastada bile sT4 hafif yüksek, T3 hafif düşük, rT3 yüksek ve TSH normal/hafif yüksek saptanabilir!).',
          ],
        }}
        tissueOrganSystems={[
          {
            systemTitle: 'Dönüm Noktası Klinik Çalışmalar (ALPS · PROCAMIO · PAPABEAR)',
            tissueTarget: 'Kardiyak Arrest · Stabil VT · Kardiyak Cerrahi POAF',
            accent: 'indigo',
            points: [
              'ALPS (Kudenchuk, NEJM 2016 · n = 3026): Şoklanabilir OHCA’da tanıklı arrest alt grubunda Amiodaron ve Lidokain plaseboya kıyasla taburculuğa sağkalımı anlamlı artırdı (+%5 mutlak yarar).',
              'PROCAMIO (Ortiz, EHJ 2017): Korunmuş EF’li stabil monomorfik geniş QRS taşikardide Prokainamid Amiodaron’dan daha hızlı dönüş (%67 vs %38) ve daha az hipotansiyon (%9 vs %41) sağladı → ESC 2022’de LVEF < %40 için Amiodaron 1. seçenek, LVEF > %40 için Prokainamid öne çıktı.',
              'PAPABEAR (Mitchell, JAMA 2005 · n = 601): Elektif KABG/kapak cerrahisinde perioperatif oral Amiodaron POAF insidansını %29,5’ten %16,1’e düşürdü (HR 0,52; p < 0,001).',
            ],
          },
          {
            systemTitle: 'Akciğer, Tiroid & Vasküler Sistem Etkileri',
            tissueTarget: 'Alveolar Makrofaj · Tiroid Folikülü · Endotel',
            accent: 'sky',
            points: [
              'Akciğer + Oksijen Sinerjisi: Alveolar epitelde biriken amiodaron/DEA yüksek FiO₂ ortamında oksidatif stresi katlayarak akut diffüz alveolar hasar (ARDS) oluşturur.',
              'Polisorbat 80 (Tween 80) Etkisi: IV çözücü madde histamin salınımı ve doğrudan periferik vazodilatasyon yaparak akut infüzyon hipotansiyonunun ve nadir akut IV hepatitin başlıca sorumlusudur.',
            ],
          },
        ]}
        synergyAndCeiling={{
          title: 'Kümülatif 10 Gram Yükleme Kinetiği & 24 Saatlik Tavan (2,2 g)',
          summary:
            'Dev dağılım hacmi (Vd ~60 L/kg) nedeniyle doku kompartmanları dolana kadar (yaklaşık 10 gram kümülatif yükleme) tam kronik antiaritmik koruma oturmaz:',
          points: [
            '24 Saatlik IV Tavan (2,2 g / 2200 mg): Aşıldığında ciddi hipotansiyon, yüksek dereceli AV blok ve akut hepatit riski keskin biçimde yükselir.',
            'AHA vs ERC Tutarlılığı: AHA’nın 150 mg + 1→0,5 mg/dk şeması ile ERC’nin 300 mg + 900 mg/24 sa şeması aynı hastada rastgele karıştırılmamalı, tek bir protokol baştan sona uygulanmalıdır.',
          ],
        }}
        clinicalPearls={[
          'Amiodaron alan ötiroid hastada sT4’ün hafif yüksek, T3’ün hafif düşük olması fizyolojik 5′-deiyodinaz blokajıdır — tek başına sT4 yüksekliği hipertiroidi demek değildir, TSH ve sT3 birlikte değerlendirilir!',
          'Varfarin kullanan hastaya Amiodaron başladığın gün Varfarin dozunu %30–50 düşür; Digoksin dozunu %50 düşür!',
          'Kronik Amiodaron hastasını ameliyata alırken FiO₂’yi olabildiğince düşük tut (SpO₂ %92–96) ve eksternal pacing pedlerini ulaşılabilir bulundur.',
        ]}
      />

      {/* 17. ŞİDDET DERECELİ İLAÇ ETKİLEŞİMLERİ & KAYNAKÇA */}
      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Amiodaron"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Sofosbuvir + Daklatasvir / Ledipasvir (Hepatit C Antiviralleri)',
            mechanism: 'Sinerjik SA/AV Düğüm Baskılanması + P-gp İnhibisyonu (FDA Kara Kutu!)',
            clinicalEffect: 'Yaşamı tehdit eden şiddetli semptomatik bradikardi, kardiyak arrest ve pacemaker gereksinimi (özellikle β-blokerle birlikte!).',
            management: 'Birlikte kullanımı KONTRENDİKE / KAÇINILIR! Zorunluysa ilk 48 saat yatırılarak sürekli EKG monitörizasyonu ve 2 hafta yakın takip şarttır.',
          },
          {
            severity: 'D',
            agent: 'Varfarin (Coumadin® / Orfarin®)',
            mechanism: 'Güçlü CYP2C9 İnhibisyonu (S-Varfarin Klirensinde %30–50 Düşüş)',
            clinicalEffect: 'INR’de hızlı ve tehlikeli yükselme, majör kanama (etki 1–2 haftada oturur ve amiodaron kesildikten sonra aylarca sürer!).',
            management: 'Amiodaron başlandığında Varfarin dozunu ampirik olarak %30–50 AZALTIN ve ilk 4–6 hafta haftalık INR izleyin!',
          },
          {
            severity: 'D',
            agent: 'Digoksin',
            mechanism: 'P-gp (P-glikoprotein) İnhibisyonu + Klirens Azalması',
            clinicalEffect: 'Serum digoksin düzeyi ~%70–100 (2 katına!) yükselir → ağır dijital toksisitesi, AV blok, ventriküler aritmiler.',
            management: 'Amiodaron başlandığında Digoksin dozunu derhal %50 AZALTIN (veya kesin) ve serum digoksin düzeyini izleyin!',
          },
          {
            severity: 'D',
            agent: 'Simvastatin · Lovastatin · Atorvastatin (CYP3A4 Statinler)',
            mechanism: 'Güçlü CYP3A4 İnhibisyonu',
            clinicalEffect: 'Statin plazma düzeyinde masif artış → ağır miyopati ve rabdomiyoliz!',
            management: 'Simvastatin MAKSİMUM 20 mg/gün (Lovastatin maks 40 mg/gün) ile sınırlanır; mümkünse Pravastatin veya Rosuvastatin’e geçin.',
          },
          {
            severity: 'D',
            agent: 'DOAK’lar (Dabigatran, Rivaroksaban, Apiksaban, Edoksaban)',
            mechanism: 'P-gp ve CYP3A4 İnhibisyonu',
            clinicalEffect: 'DOAK plazma maruziyetinde %20–60 artış → özellikle KBY eşlik ediyorsa majör kanama riski belirgin yükselir.',
            management: 'Böbrek fonksiyonunu (CrCl) ve kanama bulgularını yakın izleyin; Dabigatran + KBY kombinasyonunda alternatif antikoagülan değerlendirin.',
          },
          {
            severity: 'D',
            agent: 'Volatil Anestezikler (Sevofluran/İzofluran) · Fentanil · Lidokain',
            mechanism: 'Aditif α/β-Blokaj, QTc Uzaması & Lidokain CYP3A4/2C9 İnhibisyonu',
            clinicalEffect: 'Atropine dirençli ağır bradikardi, vazoplejik hipotansiyon; uzun süreli IV Lidokain infüzyonunda nörotoksisite/nöbet birikimi.',
            management: 'Eksternal pacing hazır tutun; vazoplejide Noradrenalin/Vazopressin kullanın; eşzamanlı Lidokain infüzyon dozunu azaltın.',
          },
          {
            severity: 'D',
            agent: 'Diğer QT Uzatanlar (Florokinolon, Makrolid, Haloperidol, Ondansetron, Sotalol)',
            mechanism: 'Sinerjik IKr Blokajı & Repolarizasyon Gecikmesi',
            clinicalEffect: 'Aşırı QTc uzaması (> 500 ms) ve Torsades de Pointes riskinde belirgin artış.',
            management: 'Kombinasyondan kaçının; zorunluysa günlük 12-derivasyon EKG (QTc), K⁺ > 4,5 ve Mg²⁺ > 2,0 mg/dL izlemi yapın.',
          },
        ]}
        references={[
          {
            authors: 'Panchal AR, Bartos JA, Cabañas JG, et al. / Wigginton JG et al.',
            title: 'AHA Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (Adult ACLS & Pediatric PALS).',
            journal: 'Circulation',
            year: 2025,
            note: 'Şoklanabilir VF/nVT arrestte 300 → 150 mg IV/IO; PALS 5 mg/kg (maks 300/150 mg, 24 sa maks 15 mg/kg) ve stabil VT 150 mg + 1→0,5 mg/dk şeması.',
          },
          {
            authors: 'Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al.',
            title: '2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death.',
            journal: 'European Heart Journal',
            year: 2022,
            note: 'LVEF < %40 stabil VT’de 1. basamak IV Amiodaron, elektriksel fırtınada Amiodaron + β-bloker + derin sedasyon sacayağı ve PROCAMIO kıyası.',
          },
          {
            authors: 'Van Gelder IC, Rienstra M, Bunting KV, et al. / Joglar JA et al.',
            title: '2024 ESC & 2023–2024 ACC/AHA/ACCP/HRS Guidelines for the Management of Atrial Fibrillation.',
            journal: 'European Heart Journal / Circulation',
            year: 2024,
            note: 'HFrEF/yapısal kalp hastalığı AF’sinde Amiodaron rolü, pre-eksite WPW AF’de Sınıf III (Zararlı) uyarısı ve POAF profilaksisi.',
          },
          {
            authors: 'Kudenchuk PJ, Brown SP, Daya M, et al. (ALPS Investigators).',
            title: 'Amiodarone, Lidocaine, or Placebo in Out-of-Hospital Cardiac Arrest.',
            journal: 'New England Journal of Medicine',
            year: 2016,
            note: 'Tanıklı şoklanabilir kardiyak arrestte Amiodaron ve Lidokain ile plaseboya kıyasla anlamlı sağkalım yararı.',
          },
          {
            authors: 'Sanofi Türkiye — TİTCK KÜB.',
            title: 'Cordarone® 150 mg/3 mL IV Enjeksiyonluk Çözelti & 200 mg Tablet Kısa Ürün Bilgisi (KÜB).',
            journal: 'TİTCK',
            year: 2024,
            note: 'Polisorbat 80 & Benzil alkol içeriği, %0,9 NaCl geçimsizliği, 500 mL D5W içinde < 2 ampul stabilite uyarısı, DEHP-free set ve IV→oral geçiş kuralları.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/drug-interactions/amiodarone.html"
        medscapeUrl="https://reference.medscape.com/drug/cordarone-pacerone-amiodarone-342296"
      />
    </div>
  );
};
