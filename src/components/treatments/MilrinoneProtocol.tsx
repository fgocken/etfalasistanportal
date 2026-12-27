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
  Wind,
  Zap,
} from 'lucide-react';
import {
  AdverseEffectsBlock,
  CompatibilityAndLineBlock,
  ContraindicationsGridBlock,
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
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, updateHashRoute } from '../../utils/deepLink';

interface Props {
  isDark: boolean;
}

type PrepType = 'syringe_50_10mg' | 'syringe_50_20mg' | 'bag_100_20mg' | 'custom';
type RenalTier = 'gt50' | '40' | '30' | '20' | '10' | '5';

const RENAL_CAPS: Record<RenalTier, { label: string; maxDose: number; note: string }> = {
  gt50: { label: 'CrCl > 50 mL/dk (Normal)', maxDose: 0.75, note: 'Standart aralık: 0,25–0,75 mcg/kg/dk (tipik başlangıç 0,375–0,5).' },
  '40': { label: 'CrCl 40–50 mL/dk', maxDose: 0.43, note: 'Maksimum güvenli idame ≤ 0,43 mcg/kg/dk (%80–85 renal atılım!).' },
  '30': { label: 'CrCl 30–39 mL/dk', maxDose: 0.38, note: 'Maksimum güvenli idame ≤ 0,38 mcg/kg/dk — birikim & hipotansiyon izle.' },
  '20': { label: 'CrCl 20–29 mL/dk', maxDose: 0.33, note: 'Maksimum güvenli idame ≤ 0,33 mcg/kg/dk (yarı ömür 2–3 kat uzar!).' },
  '10': { label: 'CrCl 10–19 mL/dk', maxDose: 0.28, note: 'Maksimum güvenli idame ≤ 0,28 mcg/kg/dk — yükleme KESİNLİKLE atlanır!' },
  '5': { label: 'CrCl < 10 mL/dk / Oligürik ABY', maxDose: 0.20, note: 'Maksimum güvenli idame ≤ 0,20 mcg/kg/dk; diyalizde/CRRT’de klinik titrasyon.' },
};

export const MilrinoneProtocol: React.FC<Props> = ({ isDark }) => {
  const [weightKg, setWeightKg] = useState<number>(75);
  const [prepType, setPrepType] = useState<PrepType>('syringe_50_10mg');
  const [customConc, setCustomConc] = useState<number>(200);
  const [doseMcgKgMin, setDoseMcgKgMin] = useState<number>(0.375);
  const [renalTier, setRenalTier] = useState<RenalTier>('gt50');
  const [includeLoading, setIncludeLoading] = useState<boolean>(false);
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const weightId = useId();
  const prepId = useId();
  const doseId = useId();

  const concMcgMl = useMemo(() => {
    if (prepType === 'syringe_50_10mg') return 200; // 10 mg / 50 mL
    if (prepType === 'syringe_50_20mg') return 400; // 20 mg / 50 mL
    if (prepType === 'bag_100_20mg') return 200; // 20 mg / 100 mL
    return customConc > 0 ? customConc : 200;
  }, [prepType, customConc]);

  const renalInfo = RENAL_CAPS[renalTier];
  const exceedsRenalCap = doseMcgKgMin > renalInfo.maxDose + 0.001;

  const calc = useMemo(() => {
    const w = Math.max(10, Math.min(200, weightKg || 70));
    const mcgPerMin = doseMcgKgMin * w;
    const mcgPerHr = mcgPerMin * 60;
    const mgPerHr = mcgPerHr / 1000;
    const mlPerHr = concMcgMl > 0 ? mcgPerHr / concMcgMl : 0;
    const dailyMg = mgPerHr * 24;
    const dailyVials10mg = dailyMg / 10;

    // Klasik yükleme (50 mcg/kg 10 dk'da — hipotansifte ATLA!)
    const loadMcg = 50 * w;
    const loadMg = loadMcg / 1000;
    const loadMl = concMcgMl > 0 ? loadMcg / concMcgMl : 0;
    const loadRate10MinMlHr = loadMl * 6;

    return {
      mcgPerMin,
      mgPerHr,
      mlPerHr,
      dailyMg,
      dailyVials10mg,
      loadMg,
      loadMl,
      loadRate10MinMlHr,
    };
  }, [weightKg, doseMcgKgMin, concMcgMl]);

  const copySummaryText = useMemo(() => {
    const loadStr = includeLoading
      ? `Yükleme (sadece normotansif!): 50 mcg/kg = ${calc.loadMg.toFixed(2)} mg (${calc.loadMl.toFixed(1)} mL, 10 dk’da = ${calc.loadRate10MinMlHr.toFixed(1)} mL/sa). `
      : 'Yükleme ATLANDI (şok/hipotansiyon koruması!). ';
    return `MİLRİNON (${weightKg} kg · ${concMcgMl} mcg/mL · ${renalInfo.label}): ${loadStr}İdame: ${doseMcgKgMin.toFixed(3).replace('.', ',')} mcg/kg/dk = ${calc.mlPerHr.toFixed(2).replace('.', ',')} mL/sa (${calc.dailyMg.toFixed(1).replace('.', ',')} mg/24 sa ≈ ${calc.dailyVials10mg.toFixed(1).replace('.', ',')} ampul [10 mg/10 mL]). [UYARI: FUROSEMİD İLE AYNI HATTAN VERME — ANİ ÇÖKELTİ! MAP < 65 ise Noradrenalin/Vazopresin ekle!]`;
  }, [weightKg, concMcgMl, renalInfo.label, includeLoading, calc, doseMcgKgMin]);

  return (
    <div className="space-y-8 font-sans">
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'PDE-3 Mekanizma' },
          { id: 'sec-pkpd', label: 'PK / Renal Atılım' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-hesaplayici', label: 'İnfüzyon & Renal Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR Preparatlar' },
          { id: 'sec-uyumluluk', label: 'Furosemid Y-Hattı!' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'DOREMI & İnhale' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="MİLRİNON Laktat (Corotrope® · Primacor®)"
        confusionRiskWith="Furosemid Y-hattı geçimsizliği (ANİ BEYAZ ÇÖKELTİ!) · Dopamin / Dobutamin (farklı doz birimi: 0,25–0,75 vs 2–20 mcg/kg/dk!)"
        criticalAlerts={[
          'FUROSEMİD İLE AYNI IV HATTAN KESİNLİKLE VERİLMEZ! Milrinon ile Furosemid (veya Bumetanid) aynı Y-portunda temas ettiği saniye yoğun beyaz çökelti oluşturur — mutlaka ayrı lümen veya SF yıkaması!',
          'HİPOTANSİF / ŞOK / AMELİYATHANE HASTASINDA 50 mcg/kg YÜKLEME DOZUNU ATLA! Yükleme bolusu güçlü sistemik vazodilatasyonla ağır ve uzun süreli (yarı ömür ~2,3 saat!) hipotansiyon yaratır → doğrudan 0,25–0,5 mcg/kg/dk idame + eşzamanlı Noradrenalin / Vazopresin!',
          'BÖBREK YETMEZLİĞİNDE (CrCl < 50 mL/dk) ZORUNLU DOZ AZALTIMI! İlacın %80–85’i değişmeden böbrekten atılır — ABY/KBY’de doz düşürülmezse saatler içinde refrakter vazopleji ve ventriküler aritmi gelişir!',
          'OBSTRÜKTİF HİPERTROFİK KARDİYOMİYOPATİ (HOCM / LVOT-SAM) VE TAKOTSUBO LVOTO’DA KESİNLİKLE KONTRENDİKEDİR! İnotropi + vazodilatasyon çıkış yolunu tamamen tıkar!',
        ]}
        antidoteOrRescue="Spesifik antidotu yoktur (etki yarı ömrü ~2,3 saat, KBY’de 4–6+ saat!). Ağır vazodilatasyon/hipotansiyon gelişirse: (1) Milrinon infüzyonunu durdur veya yarıya indir; (2) Noradrenalin ve/veya Vazopresin (0,01–0,04 Ü/dk) ile MAP ≥ 65 mmHg kur; (3) Eşlik eden hipokalemi/hipomagnezemiyi düzelt (VT/AF riski!)."
      />

      {/* KİMLİK & ÖZET */}
      <section
        id="sec-ozet"
        className={`p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/15">
              Selektif PDE-3 İnhibitörü · Katekolamin Dışı İnodilatör
            </span>
            <span aria-hidden="true">·</span>
            <span>Corotrope® · Primacor® · Milriven® · 10 mg / 10 mL</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C01CE02</span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Milrinon Laktat Monografisi &amp; Renal Ayarlı İnfüzyon Protokolü
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong>{' '}
            Kardiyomiyositlerde ve vasküler düz kasta selektif <strong>fosfodiesteraz-3 (PDE-3)</strong> inhibisyonuyla
            hücre içi <strong>cAMP</strong> düzeyini artıran katekolamin dışı <strong>inodilatör</strong>. Beta-adrenerjik
            reseptörlerden <strong>tamamen bağımsız</strong> çalıştığı için kronik <strong>Beta-bloker</strong> (Karvedilol,
            Bisoprolol, Metoprolol) kullanan HFrEF/ADHF hastalarında, <strong>sağ kalp yetmezliği / pulmoner hipertansiyonda</strong>{' '}
            (güçlü PVR düşüşü!) ve kardiyopulmoner baypas (KPB) çıkışı düşük debide (LCOS) Dobutamin’e en güçlü alternatiftir
            (DOREMI NEJM 2021).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-indigo-950/25 border-indigo-900/50 text-indigo-200' : 'bg-indigo-50/70 border-indigo-200 text-indigo-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-indigo-600 dark:text-indigo-400">
              <HeartPulse className="w-4 h-4 shrink-0" />
              <span>Beta-Bloker Altında &amp; RV/PH’de Altın Ajan</span>
            </div>
            <p className="text-xs leading-relaxed">
              β₁ reseptörünü baypas ettiği için Karvedilol/Bisoprolol altında dahi tam inotropi sağlar; pulmoner vasküler
              direnci (PVR) belirgin düşürerek sağ ventrikül boşalmasını (RV-PA uyumu) iyileştirir.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-900/50 text-rose-200' : 'bg-rose-50/70 border-rose-200 text-rose-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-rose-600 dark:text-rose-400">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>Yükleme Atla &amp; Furosemid Çökeltisi!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Hipotansif/şok hastasında <strong>50 mcg/kg yüklemeyi ATLA</strong> → doğrudan <strong>0,25–0,5 mcg/kg/dk</strong>{' '}
              + Noradrenalin/Vazopresin. <strong>Furosemid ile aynı IV hattan asla verme</strong> (anında beyaz çökelti!).
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <Wind className="w-4 h-4 shrink-0" />
              <span>%80–85 Renal Atılım &amp; İnhale Seçenek</span>
            </div>
            <p className="text-xs leading-relaxed">
              CrCl &lt; 50 mL/dk’da doz azaltımı zorunludur (t½ 2,3 sa → 6 sa!). Ağır RV/PH krizinde{' '}
              <strong>nebulize 2–5 mg Milrinon</strong> sistemik hipotansiyon yapmadan PVR’yi düşürür.
            </p>
          </div>
        </div>

        {/* Çapraz Portal Bağlantıları */}
        <div className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
          <span className="font-bold text-slate-500 dark:text-slate-400 mr-1">İlişkili Klinik Protokoller:</span>
          {[
            { label: 'Sağ Kalp Yetmezliği (RHF)', type: 'arac' as const, id: 'comorbidities', sub: 'right-heart-failure' },
            { label: 'ADHF & Kardiyojenik Şok', type: 'arac' as const, id: 'comorbidities', sub: 'acute-decompensated-heart-failure' },
            { label: 'HFrEF (LVEF ≤ %40)', type: 'arac' as const, id: 'comorbidities', sub: 'heart-failure-hfref' },
            { label: 'Noradrenalin (Eşzamanlı MAP)', type: 'tedavi' as const, id: 'norepinephrine' },
            { label: 'Vazopresin (PVR-Nötr MAP)', type: 'tedavi' as const, id: 'vasopressin' },
            { label: 'Levosimendan (Alternatif)', type: 'tedavi' as const, id: 'levosimendan' },
          ].map((link) => (
            <PortalLink
              key={link.label}
              href={buildHashHref(link.type, link.id, link.sub)}
              onNavigate={() => updateHashRoute(link.type, link.sub ? `${link.id}&sub=${link.sub}` : link.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25 hover:bg-indigo-500/20 transition-colors"
            >
              <span>{link.label}</span>
              <ExternalLink className="w-3 h-3" />
            </PortalLink>
          ))}
        </div>
      </section>

      {/* ETKİ MEKANİZMASI */}
      <MechanismOfActionBlock
        isDark={isDark}
        sectionId="sec-etki"
        summary="Milrinon, kardiyomiyositlerde ve damar düz kasında siklik AMP’yi (cAMP) parçalayan selektif fosfodiesteraz-3 (PDE-3) enzimini inhibe eder. β₁-adrenerjik reseptörlerden tamamen bağımsız olarak hücre içi cAMP’yi yükselterek aynı anda pozitif inotropi, pozitif lusitropi (diyastolik gevşeme) ve güçlü pulmoner + sistemik arteriyovenöz vazodilatasyon ('inodilatör') oluşturur."
        pillars={[
          {
            title: '1. Beta-Reseptörden Bağımsız İnotropi (PKA → Ca²⁺)',
            detail:
              'Artan cAMP, Protein Kinaz A’yı (PKA) aktive ederek L-tipi Ca²⁺ kanallarından kalsiyum girişini artırır; kronik HFrEF’te down-regüle olmuş β₁ reseptörlerinden ve kronik Beta-bloker tedavisinden etkilenmeden kontraktiliteyi güçlendirir.',
          },
          {
            title: '2. Pozitif Lusitropi (Diyastolik Gevşeme)',
            detail:
              'Fosfolamban fosforilasyonu yoluyla SERCA2a pompasını hızlandırır; diyastolde kalsiyumun sarkoplazmik retikuluma hızla geri alınmasını sağlayarak ventrikül gevşemesini iyileştirir ve LVEDP’yi düşürür.',
          },
          {
            title: '3. Güçlü Pulmoner & Sistemik Vazodilatasyon (PVR ↓↓ · SVR ↓)',
            detail:
              'Damar düz kasında artan cAMP, miyozin hafif zincir kinazını (MLCK) inhibe ederek pulmoner vasküler direnci (PVR) ve sistemik afterload’ı belirgin azaltır — özellikle RV yetmezliği ve Grup 2/3 PH’de kalp debisini MVO₂’yi fazla artırmadan yükseltir.',
          },
        ]}
      />

      {/* PK / PD AKORDİYON */}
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
            <Clock className="w-5 h-5 text-indigo-500 shrink-0" />
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Farmakokinetik (ADME) — Neden Yavaş Başlar &amp; Böbrekte Birikir?
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                t½ ~2,3 saat (KBY’de 4–6+ sa) · %80–85 değişmeden renal atılım · Yüklemesiz kararlı durum 4–8 saat
              </p>
            </div>
          </div>
          {pkOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>
        {pkOpen && (
          <div className={`px-5 sm:px-6 pb-6 pt-2 border-t text-xs sm:text-sm space-y-2.5 ${isDark ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-700'}`}>
            <p>
              <strong>Etki Başlangıcı:</strong> Yükleme yapıldığında 5–15 dk’da pik yapar; ancak yükleme atlandığında klinik etki
              30–60 dk içinde belirginleşir ve tam kararlı plazma düzeyine (steady-state) 4–8 saatte ulaşır (Dobutamin’in 2 dakikalık
              yarı ömrüne kıyasla çok daha yavaş titre edilir!).
            </p>
            <p>
              <strong>Eliminasyon (%80–85 Değişmeden İdrarla!):</strong> Glomerüler filtrasyon ve aktif tübüler sekresyonla atılır;
              yalnızca ~%12’si karaciğerde glukuronidasyonla metabolize olur. Kreatinin klirensi &lt; 50 mL/dk olan hastalarda
              eliminasyon yarı ömrü 2,3 saatten 4–6+ saate uzar ve standart doz hızla refrakter hipotansiyon/aritmi yapar.
            </p>
            <p>
              <strong>Protein Bağlanması &amp; Dağılım:</strong> ~%70 plazma proteinlerine bağlanır; dağılım hacmi (Vd) 0,38–0,45 L/kg.
            </p>
          </div>
        )}
      </section>

      {/* KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Obstrüktif Hipertrofik Kardiyomiyopati (HOCM / IHSS) ve Dinamik LVOT / SAM Obstrüksiyonu (Takotsubo LVOTO dahil!): İnotropi + SVR düşüşü çıkış yolunu tamamen tıkar!',
          'Düzeltilmemiş ağır aort stenozu veya kritik pulmoner stenozda agresif vazodilatasyon (koroner perfüzyon çöküşü).',
          'Vazopresör desteği olmadan derin hipotansiyon / ağır hipovolemik veya septik vazoplejik şok.',
          'Milrinon veya bipiridin türevlerine bilinen aşırı duyarlılık.',
        ]}
        relativeItems={[
          'Akut miyokard enfarktüsünün ilk 24–48 saati (OPTIME-CHF’de iskemik grupta aritmi ve hipotansiyon artışı — yalnızca seçilmiş düşük debide!).',
          'Ağır böbrek yetmezliği (CrCl < 30 mL/dk) — kontrendike değildir ancak zorunlu doz azaltımı ve yakın MAP/aritmi takibi gerekir.',
          'Kontrolsüz hızlı atriyal fibrilasyon / flutter (AV düğüm iletimini hafifçe hızlandırabilir!) veya sık malign VT/VF.',
          'Trombositopeni (< 100.000/mm³ — uzun süreli infüzyonda hafif trombositopeni yapabilir).',
        ]}
        clinicalNote="Altın Kural: Milrinon bir VAZOPRESÖR DEĞİLDİR! Hipotansif hastada tek başına başlanırsa MAP’ı düşürür — daima Noradrenalin veya Vazopresin ile birlikte ve yükleme dozu ATLANARAK başlanır."
      />

      {/* İNTERAKTİF İNFÜZYON & RENAL DOZ HESAPLAYICI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="Milrinon İnteraktif Pompa & Renal Doz (CrCl) Hesaplayıcı"
        icon={<Syringe className="w-5 h-5 text-indigo-500" />}
        badge={<span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">0,25–0,75 mcg/kg/dk · CrCl Korumalı</span>}
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[0.25, 0.375, 0.5, 0.75].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setDoseMcgKgMin(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  Math.abs(doseMcgKgMin - preset) < 0.005
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.toString().replace('.', ',')} mcg/kg/dk
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWeightKg(75);
                setPrepType('syringe_50_10mg');
                setDoseMcgKgMin(0.375);
                setRenalTier('gt50');
                setIncludeLoading(false);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                isDark ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
            <MonographCopyButton isDark={isDark} getText={() => copySummaryText} label="Order Kopyala" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <label htmlFor={weightId} className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Hasta Ağırlığı (kg — Obezde IBW/AdjBW):
            </label>
            <input
              id={weightId}
              type="number"
              min={10}
              max={200}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className={`w-full px-3 py-2 rounded-lg border font-mono text-sm font-bold ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            />
          </div>

          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <label htmlFor={prepId} className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Sulandırma (1 Ampul = 10 mg / 10 mL):
            </label>
            <select
              id={prepId}
              value={prepType}
              onChange={(e) => setPrepType(e.target.value as PrepType)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            >
              <option value="syringe_50_10mg">10 mg (1 amp) + 40 mL = 50 mL (200 mcg/mL · Standart)</option>
              <option value="syringe_50_20mg">20 mg (2 amp) + 30 mL = 50 mL (400 mcg/mL · Sıvı Kısıtlı)</option>
              <option value="bag_100_20mg">20 mg (2 amp) + 80 mL = 100 mL (200 mcg/mL)</option>
              <option value="custom">Özel Konsantrasyon (mcg/mL)</option>
            </select>
            {prepType === 'custom' && (
              <input
                type="number"
                min={50}
                max={1000}
                value={customConc}
                onChange={(e) => setCustomConc(Number(e.target.value))}
                className={`w-full px-3 py-1.5 rounded-lg border font-mono text-xs ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
                placeholder="mcg/mL"
              />
            )}
          </div>

          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Böbrek Fonksiyonu (CrCl — Zorunlu Tavan):
            </label>
            <select
              value={renalTier}
              onChange={(e) => setRenalTier(e.target.value as RenalTier)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            >
              {(Object.keys(RENAL_CAPS) as RenalTier[]).map((tier) => (
                <option key={tier} value={tier}>
                  {RENAL_CAPS[tier].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Doz Kaydırıcı + Yükleme Seçeneği */}
        <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <label htmlFor={doseId} className="font-bold text-slate-700 dark:text-slate-200">
              İdame Dozu (0,125 – 0,75 mcg/kg/dk):
            </label>
            <span className="font-mono font-extrabold text-sm text-indigo-600 dark:text-indigo-400 tabular-nums">
              {doseMcgKgMin.toFixed(3).replace('.', ',')} mcg/kg/dk
            </span>
          </div>
          <input
            id={doseId}
            type="range"
            min={0.125}
            max={0.75}
            step={0.025}
            value={doseMcgKgMin}
            onChange={(e) => setDoseMcgKgMin(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeLoading}
                onChange={(e) => setIncludeLoading(e.target.checked)}
                className="rounded accent-rose-600"
              />
              <span>Klasik 50 mcg/kg yükleme dozunu göster (Hipotansif/Şokta ATLA!)</span>
            </label>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{renalInfo.note}</span>
          </div>
        </div>

        {exceedsRenalCap && (
          <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${isDark ? 'bg-rose-950/40 border-rose-700 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <strong>RENAL DOZ TAVANI AŞILDI!</strong> Seçilen böbrek fonksiyonu ({renalInfo.label}) için önerilen maksimum
              idame <strong>{renalInfo.maxDose.toString().replace('.', ',')} mcg/kg/dk</strong>’dır. Aşılması ilaç birikimi,
              uzamış refrakter hipotansiyon ve ventriküler aritmi riskini ciddi artırır.
            </div>
          </div>
        )}

        {/* Sonuç Kartları */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-indigo-950/30 border-indigo-800/60' : 'bg-indigo-50 border-indigo-200'}`}>
            <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
              Pompa Hızı ({concMcgMl} mcg/mL)
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-indigo-700 dark:text-indigo-300 mt-1">
              {calc.mlPerHr.toFixed(2).replace('.', ',')} mL/sa
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              {calc.mcgPerMin.toFixed(1).replace('.', ',')} mcg/dk · {calc.mgPerHr.toFixed(2).replace('.', ',')} mg/sa
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
            <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
              24 Saatlik Tüketim
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-sky-700 dark:text-sky-300 mt-1">
              {calc.dailyMg.toFixed(1).replace('.', ',')} mg/gün
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              ≈ {calc.dailyVials10mg.toFixed(1).replace('.', ',')} ampul (10 mg/10 mL)
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
              İnhale / Nebulize Kurtarma (Off-Label PH/RV)
            </span>
            <div className="text-xl font-extrabold font-mono tabular-nums text-amber-700 dark:text-amber-300 mt-1">
              2 – 5 mg (2–5 mL)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Sulandırılmamış (1 mg/mL) 15–20 dk nebulizasyon — SVR’yi düşürmeden PVR ↓!
            </div>
          </div>
        </div>

        {includeLoading && (
          <div className={`p-4 rounded-xl border text-xs ${isDark ? 'bg-rose-950/25 border-rose-800/60 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
            <div className="font-bold mb-1">
              Klasik Yükleme Dozu (50 mcg/kg · 10 Dakikada — YALNIZCA Normotansif / SKB &gt; 100–110 mmHg!):
            </div>
            <div className="font-mono font-bold text-sm">
              {calc.loadMg.toFixed(2).replace('.', ',')} mg = {calc.loadMl.toFixed(1).replace('.', ',')} mL (10 dk pompa hızı:{' '}
              {calc.loadRate10MinMlHr.toFixed(1).replace('.', ',')} mL/sa)
            </div>
            <p className="mt-1 opacity-90">
              Kardiyojenik şokta, KPB çıkışında veya MAP &lt; 70 mmHg’de yükleme dozunu ATLA veya yarı doz (25 mcg/kg) +
              Noradrenalin eşliğinde ver!
            </p>
          </div>
        )}
      </MonographAccordionSection>

      {/* TR PREPARATLAR */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Corotrope® / Primacor® / Milriven® 10 mg / 10 mL IV Ampul-Flakon',
            presentation: '10 mL berrak steril çözeltide 10 mg Milrinon (laktat tuzu)',
            concentration: '1 mg/mL (1.000 mcg/mL)',
            saltOrBaseNote: 'Standart 50 mL enjektörde 1 ampul (10 mL) + 40 mL SF/%5 Dekstroz = 200 mcg/mL.',
            alertLevel: 'high',
          },
          {
            name: 'Sıvı Kısıtlı Yüksek Konsantrasyon Hazırlığı (İleri KY / RV Yetmezliği)',
            presentation: '2 ampul (20 mg / 20 mL) + 30 mL SF veya %5 Dekstroz = 50 mL',
            concentration: '400 mcg/mL (0,4 mg/mL)',
            saltOrBaseNote: 'Santral hattan verilir; 24 saatte sıvı yükünü yarıya indirir.',
            alertLevel: 'standard',
          },
        ]}
        standardDilutions={[
          'Standart Enjektör (200 mcg/mL): 1 ampul (10 mg / 10 mL) + 40 mL %0,9 NaCl veya %5 Dekstroz = 50 mL.',
          'Sıvı Kısıtlı Enjektör (400 mcg/mL): 2 ampul (20 mg / 20 mL) + 30 mL %0,9 NaCl veya %5 Dekstroz = 50 mL.',
          'İnhale / Nebulize (Off-label PH/RV): 2–5 mL sulandırılmamış (1 mg/mL) ampul doğrudan jet/mesh nebulizatör haznesine konur.',
        ]}
        concentrationTrapWarning="DOBUTAMİN İLE KARIŞTIRMA: Dobutamin 2–20 mcg/kg/dk, Milrinon ise 0,25–0,75 mcg/kg/dk aralığındadır — 10 katlık doz hatası ağır şok ve ventriküler aritmi yapar!"
      />

      {/* DAMAR YOLU & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="central-preferred"
        accessSummary="Ayrı santral venöz lümen idealdir (özellikle 400 mcg/mL ve eşzamanlı Noradrenalin/Vazopresin gereksinimi nedeniyle); acilde standart 200 mcg/mL kısa süre güvenilir geniş periferik venden başlanabilir."
        phRange="3,2 – 4,0 (Asidik Çözelti)"
        osmolalityNote="Seyreltilmiş 200 mcg/mL çözelti izoozmolara yakındır; pH asidik olduğundan kimyasal geçimsizlik (özellikle alkali Furosemid!) çok keskindir."
        compatibleDiluents={['%0,9 NaCl (SF)', '%5 Dekstroz', '%0,45 NaCl']}
        stabilityNote="Oda sıcaklığında (15–25 °C) saklanır; seyreltilmiş çözeltiler oda sıcaklığında 24–72 saat stabildir (klinik pratikte 24 saatte bir yenilenir)."
        ySiteCompatible={[
          'Noradrenalin · Epinefrin · Vazopresin · Dobutamin · Dopamin (ayrı lümen tercih edilse de Y-port uyumlu)',
          'Nitrogliserin · Heparin · İnsülin · Fentanil · Midazolam · Propofol · KCl · Magnezyum sülfat',
        ]}
        ySiteIncompatible={[
          'FUROSEMİD ve BUMETANİD — ANINDA YOĞUN BEYAZ ÇÖKELTİ! (KESİNLİKLE AYNI HATTAN VERİLMEZ!)',
          'Sodyum Bikarbonat (%8,4) — alkali pH’da çökelme ve inaktivasyon!',
          'İmipenem-silastatin · Prokainamid',
        ]}
        extravasationProtocol="Klasik vazokonstriktör nekroz yapmaz; ancak asidik pH nedeniyle lokal flebit/irritasyon yapabilir. İnfüzyonu durdurup yeni hatta al, ekstremiteyi yükselt."
      />

      {/* ORGAN YETMEZLİĞİ */}
      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="ZORUNLU RENAL DOZ AZALTIMI! Milrinon’un %80–85’i değişmeden böbrekten atılır. CrCl < 50 mL/dk’da eliminasyon yarı ömrü 2,3 saatten 4–6+ saate çıkar ve tavan doz kademeli düşürülür."
        renalDetails={[
          'CrCl 50 mL/dk: maks 0,43 mcg/kg/dk · CrCl 40: maks 0,38 · CrCl 30: maks 0,33 · CrCl 20: maks 0,28 · CrCl 10: maks 0,23 · CrCl 5: maks 0,20 mcg/kg/dk.',
          'Akut böbrek hasarında (ABY) yükleme dozu KESİNLİKLE atlanır ve 0,125–0,25 mcg/kg/dk ile başlanır.',
          'CRRT/hemodiyaliz klirensi kısmi ve değişkendir → 0,20–0,375 mcg/kg/dk aralığında hemodinamik yanıta göre titre edilir.',
        ]}
        hepaticSummary="Karaciğer yetmezliğinde (Child-Pugh A–C) tek başına doz azaltımı gerekmez (~%12 hepatik metabolizma); ancak sirozda eşlik eden hepatorenal böbrek disfonksiyonu ve düşük bazal SVR nedeniyle hipotansiyon yakından izlenir."
        hepaticDetails={[
          'Konjestif hepatopatili sağ kalp yetmezliğinde böbrek fonksiyonu (eGFR) doz belirleyicisidir.',
          'Sirotik vazodilatasyon zemininde Milrinon hipotansiyonu derinleştirebilir → eşzamanlı Noradrenalin/Vazopresin hazır tutulur.',
        ]}
      />

      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="CrCl’ye Göre Düşük Başla (0,25 mcg/kg/dk · Yükleme ✕)"
        geriatricPoints={[
          'Yaşlılarda gizli düşük CrCl (normal serum kreatinine rağmen!) çok sıktır → daima Cockcroft-Gault/eGFR hesaplayıp tavanı sınırla.',
          'Atriyal fibrilasyon ve ventriküler aritmi duyarlılığı yüksektir.',
        ]}
        obesityWeightScalarBadge="IBW veya Düzeltilmiş Ağırlık (AdjBW) Kullan!"
        obesityPoints={[
          'Milrinon hidrofiliktir ve yağ dokusuna dağılmaz (Vd ~0,4 L/kg) → morbid obezitede gerçek ağırlık (TBW) ile hesaplamak belirgin aşırı doz ve hipotansiyon yaratır; IBW veya AdjBW kullan!',
        ]}
      />

      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte (ör. dekompanse PPCM / pulmoner hipertansiyon krizi) anne hayatını tehdit eden düşük debide yarar/zarar dengesiyle kullanılabilir; sınırlı insan verisi vardır, fetüste maternal hipotansiyon önlenmelidir."
        pregnancyDetails={[
          'PPCM kardiyojenik şokunda Dobutamin veya Levosimendan ile birlikte seçenekler arasındadır; maternal MAP ≥ 65–70 mmHg (uteroplasental perfüzyon!) korunur.',
        ]}
        lactationSummary="Anne sütüne geçişi konusunda yeterli veri yoktur; akut YBÜ infüzyonu sırasında emzirme genellikle geçici durdurulur."
        lactationDetails={['Kısa süreli anne kurtarma tedavisi sonrası klinik stabilizasyonla kardiyoloji/pediatri değerlendirmesi yapılır.']}
      />

      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Sistemik Hipotansiyon & Vazopleji',
            incidenceOrSeverity: 'Çok Sık (%10–30 · Özellikle Yükleme & KBY’de)',
            tone: 'rose',
            detail: 'Güçlü PDE-3 vazodilatasyonu + uzun yarı ömür (2,3 sa) nedeniyle hızla düşen MAP’ı düzeltmek için eşzamanlı Noradrenalin/Vazopresin gerekir.',
          },
          {
            title: 'Ventriküler Aritmiler (PVC, NSVT, VT) & Supraventriküler Taşikardi / AF',
            incidenceOrSeverity: 'Sık (%8–12)',
            tone: 'rose',
            detail: 'Hücre içi cAMP artışı aritmi eşiğini düşürür; K⁺ ≥ 4,0 mEq/L ve Mg²⁺ > 2,0 mg/dL mutlaka korunmalıdır.',
          },
          {
            title: 'Trombositopeni (Uzamış İnfüzyonda)',
            incidenceOrSeverity: '%2–4 (> 48–72 sa infüzyonlarda)',
            tone: 'amber',
            detail: 'Günlük tam kan sayımı izlenir; trombosit < 50.000/mm³ ise alternatif inotropa geçiş değerlendirilir.',
          },
          {
            title: 'Baş Ağrısı & Hipokalemi',
            incidenceOrSeverity: 'Orta (%3–5)',
            tone: 'teal',
            detail: 'Serebral vazodilatasyon kaynaklı baş ağrısı ve sekonder K⁺ düşüşü izlenir.',
          },
        ]}
      />

      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'DOREMI Çalışması (NEJM 2021): Milrinon vs Dobutamin',
            detail:
              '192 kardiyojenik şok hastasında Milrinon ile Dobutamin arasında birincil bileşik sonlanım ve hastane içi mortalitede fark saptanmadı (%49 vs %54). Klinik seçim fenotipe göre yapılır: Kronik Beta-bloker kullananlarda ve yüksek PVR / sağ kalp yetmezliğinde Milrinon; böbrek yetmezliğinde veya hızlı kesilebilme gerektiğinde Dobutamin öne çıkar.',
          },
          {
            title: 'İnhale / Nebulize Milrinon (KPB Çıkışı & Akut RV / PH Krizi)',
            detail:
              '2–5 mg sulandırılmamış Milrinon’un (1 mg/mL) 15–20 dk nebulizasyonu, iNO erişimi olmadığında sistemik hipotansiyon yapmadan PVR’yi seçici olarak düşüren kanıtlanmış bir kurtarma köprüsüdür (özellikle iNO veya IV Noradrenalin/Vazopresin ile sinerjik!).',
          },
          {
            title: 'KPB Çıkışında & LVAD Sonrası RV Yetmezliğinde Rolü',
            detail:
              'Pulmoner direnci azaltıp RV kontraktilitesini artırarak LVAD giriş doluşunu iyileştirir ve suction event’leri azaltır; ancak sistemik MAP’ı mutlaka Noradrenalin + Vazopresin ile desteklemek gerekir.',
          },
        ]}
      />

      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Milrinon Laktat"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Furosemid & Bumetanid (Aynı IV / Y-Hattında Fiziksel Temas)',
            mechanism: 'Asit-Baz Fizikokimyasal Çökelme',
            clinicalEffect: 'Anında yoğun beyaz çökelti ve kateter tıkanması / partikül embolisi.',
            management: 'KESİNLİKLE ayrı IV lümen kullan; zorunlu tek hatta önce bol SF ile yıka.',
          },
          {
            severity: 'D',
            agent: 'Sistemik Vazodilatörler (Nitrogliserin, Propofol, ARNI/ACEi, Spinal Blok)',
            mechanism: 'Aditif SVR ve Venöz Tonus Düşüşü',
            clinicalEffect: 'Uzamış, sıvıya dirençli derin hipotansiyon ve koroner iskemi.',
            management: 'Yükleme dozunu atla, eşzamanlı Noradrenalin veya Vazopresin ile titre et.',
          },
          {
            severity: 'C',
            agent: 'Anagrelid (Diğer PDE-3 İnhibitörü)',
            mechanism: 'Aditif PDE-3 İnhibisyonu & Antiplatelet Etki',
            clinicalEffect: 'Artmış hipotansiyon, taşikardi ve kanama/trombosit disfonksiyonu.',
            management: 'Birlikte kullanımdan kaçın veya yakın hemodinamik izlem yap.',
          },
        ]}
        references={[
          {
            authors: 'Mathew R, Di Santo P, Jung RG, et al. (DOREMI Investigators).',
            title: 'Milrinone as Compared with Dobutamine in the Treatment of Cardiogenic Shock.',
            journal: 'N Engl J Med',
            year: 2021,
            note: 'n=192 RKÇ: Milrinon vs Dobutamin mortalite/aritmi eşdeğerliği — seçim beta-bloker, CrCl ve PVR profiline göre.',
          },
          {
            authors: 'McDonagh TA, Metra M, Adamo M, et al. (ESC).',
            title: '2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure.',
            journal: 'Eur Heart J',
            year: 2021,
            note: 'Kronik beta-bloker altında PDE-3 inhibitörü avantajı ve hipotansifte yükleme atlama kuralı.',
          },
          {
            authors: 'Konstam MA, Kiernan MS, Bernstein D, et al. (AHA).',
            title: 'Evaluation and Management of Right-Sided Heart Failure: Scientific Statement.',
            journal: 'Circulation',
            year: 2018,
            note: 'RV yetmezliği ve PH’de IV ve inhale Milrinon kullanımı, PVR düşüşü ve Noradrenalin/Vazopresin kombinasyonu.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/monograph/milrinone.html"
        medscapeUrl="https://reference.medscape.com/drug/milrinone-342437"
      />
    </div>
  );
};
