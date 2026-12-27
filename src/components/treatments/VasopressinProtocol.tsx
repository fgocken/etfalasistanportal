import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Clock,
  ChevronDown,
  ChevronUp,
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

type IndicationMode = 'septic_shock' | 'rhf_ph_lvad' | 'vasoplegia_arni_cpb' | 'hocm_sam' | 'central_di';
type PrepType = 'syringe_50_20u' | 'syringe_40_40u' | 'bag_100_20u' | 'custom';

const INDICATION_CONFIGS: Record<
  IndicationMode,
  { label: string; defaultRate: number; rangeLabel: string; note: string }
> = {
  septic_shock: {
    label: '1. Septik Şok (SSC 2021 · 2. Basamak)',
    defaultRate: 0.03,
    rangeLabel: 'Sabit 0,03 Ü/dk (Noradrenalin ≥ 0,25–0,5 mcg/kg/dk iken ekle!)',
    note: 'SSC 2021 / VASST / VANISH: Kilo bağımsız sabit 0,03 Ü/dk olarak başlanır (maks 0,04 Ü/dk). Noradrenalin dozunu ve atriyal fibrilasyon yükünü azaltır.',
  },
  rhf_ph_lvad: {
    label: '2. Sağ Kalp Yetmezliği / PH / LVAD',
    defaultRate: 0.02,
    rangeLabel: '0,01 – 0,04 Ü/dk (PVR’yi artırmadan MAP > PAB korur!)',
    note: 'V₁ reseptörleri sistemik SVR’yi artırırken pulmoner yatakta NO salınımıyla PVR’yi artırmaz (PVR/SVR oranını düşürür!). Akut RV krizinde 1–2 Ü dikkatli kurtarma bolusu ardından 0,02–0,04 Ü/dk.',
  },
  vasoplegia_arni_cpb: {
    label: '3. ARNI / ACEi / KPB Vazoplejisi (VANCS)',
    defaultRate: 0.03,
    rangeLabel: '0,01 – 0,04 Ü/dk (Katekolamin dirençli vazoplejide 1. tercih!)',
    note: 'VANCS RKÇ (Anesthesiology 2017): KPB sonrası vazoplejide Noradrenalin’e kıyasla daha az AF ve daha az ABH! ARNI (Sakubitril/Valsartan) veya ACEi vazoplejisinde 0,5–2 Ü bolus + 0,02–0,04 Ü/dk infüzyon.',
  },
  hocm_sam: {
    label: '4. Obstrüktif HCM / LVOT-SAM Krizi',
    defaultRate: 0.02,
    rangeLabel: '0,01 – 0,04 Ü/dk (Fenilefrin yetmezse · Sıfır β₁ inotropi!)',
    note: 'Kalp hızını ve kontraktiliteyi artırmadan saf arteriyel afterload sağlayarak LVOT’u açar; refrakter SAM’de 1–2 Ü bolus + 0,02–0,04 Ü/dk infüzyon.',
  },
  central_di: {
    label: '5. Santral Diabetes İnsipidus / Donör Bakımı',
    defaultRate: 0.01,
    rangeLabel: '0,005 – 0,04 Ü/dk (0,3 – 2,4 Ü/saat · İdrar çıkışına göre titre)',
    note: 'V₂ reseptörleriyle böbrek toplayıcı kanalında su geri emilimini sağlar; hedef saatlik idrar 1–2 mL/kg ve Na⁺ 135–145 mEq/L.',
  },
};

export const VasopressinProtocol: React.FC<Props> = ({ isDark }) => {
  const [indication, setIndication] = useState<IndicationMode>('septic_shock');
  const [prepType, setPrepType] = useState<PrepType>('syringe_50_20u');
  const [customConc, setCustomConc] = useState<number>(0.4);
  const [rateUnitsMin, setRateUnitsMin] = useState<number>(0.03);
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const prepId = useId();
  const rateId = useId();

  const concUnitsMl = useMemo(() => {
    if (prepType === 'syringe_50_20u') return 0.4; // 20 Ü / 50 mL -> 0,03 Ü/dk = 4,5 mL/sa!
    if (prepType === 'syringe_40_40u') return 1.0; // 40 Ü / 40 mL -> 0,03 Ü/dk = 1,8 mL/sa!
    if (prepType === 'bag_100_20u') return 0.2; // 20 Ü / 100 mL -> 0,03 Ü/dk = 9,0 mL/sa!
    return customConc > 0 ? customConc : 0.4;
  }, [prepType, customConc]);

  const indCfg = INDICATION_CONFIGS[indication];
  const highIschemiaZone = rateUnitsMin > 0.04;

  const calc = useMemo(() => {
    const unitsPerHr = rateUnitsMin * 60;
    const mlPerHr = concUnitsMl > 0 ? unitsPerHr / concUnitsMl : 0;
    const dailyUnits = unitsPerHr * 24;
    const dailyVials20u = dailyUnits / 20;
    const dailyVials40u = dailyUnits / 40;
    return { unitsPerHr, mlPerHr, dailyUnits, dailyVials20u, dailyVials40u };
  }, [rateUnitsMin, concUnitsMl]);

  const copySummaryText = useMemo(() => {
    return `VAZOPRESİN (AVP · KİLO BAĞIMSIZ SABİT DOZ · ${indCfg.label} · ${concUnitsMl.toString().replace('.', ',')} Ü/mL): ${rateUnitsMin.toFixed(3).replace('.', ',')} Ü/dk = ${calc.mlPerHr.toFixed(2).replace('.', ',')} mL/sa (${calc.unitsPerHr.toFixed(2).replace('.', ',')} Ü/sa · ${calc.dailyUnits.toFixed(1).replace('.', ',')} Ü/24 sa ≈ ${calc.dailyVials20u.toFixed(1).replace('.', ',')} amp [20 Ü]). [UYARI: MUTLAKA SANTRAL HAT (Ekstravazasyonda FENTOLAMİN ETKİSİZ!) · >0,04 Ü/dk dijital/mezenterik iskemi! · LAST arrestinde YASAK!]`;
  }, [indCfg.label, concUnitsMl, rateUnitsMin, calc]);

  return (
    <div className="space-y-8 font-sans">
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'V₁/V₂ & PVR Avantajı' },
          { id: 'sec-pkpd', label: 'PK / Kesme Kuralı' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-hesaplayici', label: 'Sabit Ü/dk Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR Preparatlar' },
          { id: 'sec-uyumluluk', label: 'Santral Hat & Fentolamin ✕!' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik (Oksitosik!)' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'VASST · VANCS · RV' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="VAZOPRESİN (Arjinin Vazopresin · AVP · Empressin® · Vasostrict®)"
        confusionRiskWith="KİLO BAĞIMSIZ ÜNİTE/DAKİKA (Ü/dk) — mcg/kg/dk ile ASLA KARIŞTIRMA! · Desmopressin (DDAVP, yalnız V₂) ile karıştırma!"
        criticalAlerts={[
          'EKSTRAVAZASYONDA FENTOLAMİN ETKİSİZDİR — MUTLAKA SANTRAL HATTAN VER! Noradrenalin’in aksine Vazopresin α₁ değil V₁a reseptörü üzerinden kasıldığından α-bloker Fentolamin ekstravazasyon nekrozunu GERİ ÇEVİREMEZ!',
          'RUTİN OLARAK > 0,04 Ü/dk ÜZERİNE ÇIKMA! 0,04 Ü/dk üzerinde parmak/dijital nekroz, mezenterik/bağırsak iskemisi, koroner vazospazm ve kardiyak debi düşüşü keskin biçimde artar!',
          'LAST (LOKAL ANESTEZİK TOKSİSİTESİ) ARRESTİNDE KESİNLİKLE YASAKTIR! (ASRA 2020: Vazopresin LAST kurtarmada akciğer ödemi ve refrakter VF yaparak sağkalımı düşürür!)',
          'ANİ KESME — KADEMELİ AZALT! Yarı ömrü 10–20 dk olduğundan ani kesilmesi derin rebound hipotansiyon yapar → 0,01 Ü/dk basamaklarla kademeli kes (septik şokta genellikle Noradrenalin’den önce mi sonra mı azaltılacağı hemodinamiye göre yönetilir).',
        ]}
        antidoteOrRescue="Spesifik V₁ antagonisti klinik acilde yoktur (t½ 10–20 dk). Aşırı vazokonstriksiyon/dijital veya koroner iskemi gelişirse infüzyonu derhal azalt/durdur, yeterli kardiyak debi ve volümü sağla, koroner/periferik spazmda Nitrogliserin (topikal/IV) değerlendir."
      />

      {/* KİMLİK & ÖZET */}
      <section
        id="sec-ozet"
        className={`p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/15">
              Katekolamin Dışı Vazopresör (V₁a / V₂ Agonisti) · Kilo Bağımsız Sabit Ü/dk
            </span>
            <span aria-hidden="true">·</span>
            <span>Empressin® 40 IU/2 mL · Vasostrict® 20 U/1 mL</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: H01BA01</span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Vazopresin (AVP) Monografisi &amp; Sabit Hızlı (Ü/dk) İnfüzyon Protokolü
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong>{' '}
            Endojen antidiüretik hormonun sentetik analoğu; damar düz kasında <strong>V₁a reseptörleri</strong> üzerinden
            katekolaminlerden ve pH/asidozdan bağımsız güçlü sistemik vazokonstriksiyon sağlar, kalp hızını ve β₁ inotropiyi
            artırmaz (<strong>sıfır taşiaritmi!</strong>). En büyük anesteziyoloji üstünlüğü: (1) <strong>Sağ kalp yetmezliği /
            pulmoner hipertansiyonda</strong> pulmoner yatakta PVR’yi artırmadan (PVR/SVR oranını düşürerek!) sistemik MAP &gt; PAB
            sağlaması; (2) <strong>ARNI / ACEi ve KPB sonrası katekolamin dirençli vazoplejide</strong> (VANCS) dramatik yanıt
            vermesi; (3) <strong>Septik şokta</strong> Noradrenalin’e 2. basamak (SSC 2021 · 0,03 Ü/dk) ve{' '}
            <strong>Obstrüktif HCM (SAM) / LVAD</strong>’da saf afterload desteği sunmasıdır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-indigo-950/25 border-indigo-900/50 text-indigo-200' : 'bg-indigo-50/70 border-indigo-200 text-indigo-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-indigo-600 dark:text-indigo-400">
              <HeartPulse className="w-4 h-4 shrink-0" />
              <span>Sağ Kalp &amp; PH Altın Avantajı (PVR Nötr!)</span>
            </div>
            <p className="text-xs leading-relaxed">
              Pulmoner arter endotelinde V₁ reseptörleri NO salınımını uyardığından PVR’yi yükseltmeden sistemik SVR ve
              MAP’ı artırır — <strong>RHF, PH ve LVAD</strong>’da Noradrenalin’in en güçlü ortağıdır!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-emerald-950/25 border-emerald-900/50 text-emerald-200' : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-emerald-600 dark:text-emerald-400">
              <Zap className="w-4 h-4 shrink-0" />
              <span>ARNI / KPB Vazoplejisi &amp; Asidozda Etkin</span>
            </div>
            <p className="text-xs leading-relaxed">
              Ağır laktik asidozda (pH &lt; 7,20) ve ARNI/ACEi blokajında α₁ reseptörleri duyarsızlaşırken Vazopresin
              V₁a üzerinden tam yanıt verir; VANCS’ta daha az AF ve ABH göstermiştir!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-900/50 text-rose-200' : 'bg-rose-50/70 border-rose-200 text-rose-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Santral Hat Zorunlu · Fentolamin ETKİSİZ!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Kilo bağımsız <strong>0,01–0,04 Ü/dk</strong> (≤ 0,04 Ü/dk tavan!). Ekstravazasyonda Fentolamin işe
              yaramaz → daima santral hat! LAST arrestinde KESİNLİKLE YASAK!
            </p>
          </div>
        </div>

        <div className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
          <span className="font-bold text-slate-500 dark:text-slate-400 mr-1">İlişkili Klinik Protokoller:</span>
          {[
            { label: 'Sağ Kalp Yetmezliği (RHF · MAP > PAB)', type: 'arac' as const, id: 'comorbidities', sub: 'right-heart-failure' },
            { label: 'Hipertrofik KMP (HOCM · SAM Krizi)', type: 'arac' as const, id: 'comorbidities', sub: 'hypertrophic-cardiomyopathy' },
            { label: 'LVAD (MAP 70–80 & RV Dostu)', type: 'arac' as const, id: 'comorbidities', sub: 'lvad-noncardiac-surgery' },
            { label: 'HFrEF (ARNI Vazoplejisi)', type: 'arac' as const, id: 'comorbidities', sub: 'heart-failure-hfref' },
            { label: 'Noradrenalin (1. Basamak Ortak)', type: 'tedavi' as const, id: 'norepinephrine' },
            { label: 'İntralipid %20 (LAST’ta AVP YASAK!)', type: 'tedavi' as const, id: 'intralipid' },
          ].map((link) => (
            <PortalLink
              key={link.label}
              href={buildHashHref(link.type, link.id, link.sub)}
              onNavigate={() => updateHashRoute(link.type, link.sub ? `${link.id}&sub=${link.sub}` : link.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/25 hover:bg-rose-500/20 transition-colors"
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
        summary="Vazopresin üç reseptör alt tipi üzerinden çalışır: V₁a (vasküler düz kas vazokonstriksiyonu), V₂ (böbrek toplayıcı kanalında su tutulumu ve endotel vWF salınımı) ve V₁b/V₃ (hipofiz ACTH salınımı). Vazoplejik şokta endojen vazopresin depoları hızla tükendiği için fizyolojik yerine koyma (0,03 Ü/dk) hem doğrudan V₁a kasılması hem de damarların katekolaminlere duyarlılığını geri kazandırarak MAP’ı toparlar."
        pillars={[
          {
            title: '1. V₁a Sistemik Vazokonstriksiyon & K-ATP İnhibisyonu',
            detail:
              'Gq/IP₃ yolağıyla hücre içi Ca²⁺ artırır ve septik/KPB vazoplejisinde açık kalan K-ATP kanallarını kapatarak asidozda bile güçlü sistemik SVR artışı sağlar; sıfır β₁ uyarısıyla taşikardi ve AF yapmaz.',
          },
          {
            title: '2. Pulmoner Endotelyal NO Salınımı (PVR/SVR Avantajı)',
            detail:
              'Pulmoner damar yatağında endotel kaynaklı nitrik oksit (NO) salınımını tetiklediği için Fenilefrin ve yüksek doz Noradrenalin’in aksine pulmoner vasküler direnci artırmaz — sağ kalp yetmezliği ve PH’de benzersiz üstünlük sunar.',
          },
          {
            title: '3. V₂ Böbrek Antidiüretik Etki & Efferent Arteriyol Tercihi',
            detail:
              'Renal efferent arteriyolleri afferentten daha fazla kasarak glomerüler filtrasyon basıncını (GFR) destekleyebilir (VANCS/VANISH); ancak V₂ su tutulumu nedeniyle uzun infüzyonda hiponatremi izlenmelidir.',
          },
        ]}
      />

      {/* PK / PD */}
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
            <Clock className="w-5 h-5 text-rose-500 shrink-0" />
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Farmakokinetik — 10–20 Dakikalık Yarı Ömür &amp; Kademeli Kesme Kuralı
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Başlangıç &lt; 1–5 dk · Pik ~15 dk · t½ 10–20 dk · Hepatik &amp; renal vazopresinaz metabolizması
              </p>
            </div>
          </div>
          {pkOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>
        {pkOpen && (
          <div className={`px-5 sm:px-6 pb-6 pt-2 border-t text-xs sm:text-sm space-y-2.5 ${isDark ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-700'}`}>
            <p>
              <strong>Hızlı Başlangıç, Orta Süreli Etki:</strong> Noradrenalin’in 2 dakikalık yarı ömrüne karşılık Vazopresin’in
              eliminasyon yarı ömrü <strong>10–20 dakikadır</strong>. Bu nedenle infüzyon aniden kapatıldığında 15–30 dk içinde
              rebound hipotansiyon gelişebilir; hasta stabilize olduğunda <strong>0,01 Ü/dk basamaklarla</strong> kademeli
              azaltılır.
            </p>
            <p>
              <strong>Metabolizma:</strong> Karaciğer ve böbrekteki doku peptidazları (vazopresinaz) tarafından hızla inaktive
              edilir (~%5–10 değişmeden idrarla atılır); rutin böbrek/karaciğer doz ayarı gerekmez.
            </p>
          </div>
        )}
      </section>

      {/* KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Lokal Anestezik Sistemik Toksisitesi (LAST) Kardiyak Arresti (ASRA 2020: Pulmoner ödem + refrakter VF yapar, sağkalımı azaltır!).',
          'Vazopresin veya klorobutanol koruyucusuna bilinen anafilaksi.',
        ]}
        relativeItems={[
          'Düşük kardiyak debili, soğuk-ıslak saf kardiyojenik şokta tek başına yüksek doz (afterload’ı artırıp atım hacmini ve koroner akımı düşürebilir — inotrop eşliğinde dikkatli!).',
          'Ağır periferik arter hastalığı, Raynaud, akut mezenterik iskemi veya koroner vazospazm (Prinzmetal anjina).',
          'Ağır hiponatremi (Na⁺ < 125–130 mEq/L — V₂ antidiüretik etkisiyle derinleşebilir!).',
          'Gebelikte (V₁a oksitosik etkiyle uterin kontraksiyon ve uteroplasental vazokonstriksiyon riski — yalnız hayat kurtarıcı şokta!).',
        ]}
        clinicalNote="Altın Kural: Vazopresin’in büyüsü 0,01–0,04 Ü/dk fizyolojik/düşük doz bandındadır! > 0,04 Ü/dk’ya çıkmak MAP’ı biraz artırsa da dijital nekroz, bağırsak iskemisi ve düşük debi pahasına olur."
      />

      {/* SABİT HIZLI (Ü/dk) POMPA HESAPLAYICI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="Vazopresin Sabit Hızlı (Kilo Bağımsız Ü/dk) Pompa Hesaplayıcı"
        icon={<Syringe className="w-5 h-5 text-rose-500" />}
        badge={<span className="font-mono text-xs text-rose-600 dark:text-rose-400">Kilo Bağımsız · 0,01–0,04 Ü/dk</span>}
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-5"
      >
        {/* Endikasyon Seçici */}
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(INDICATION_CONFIGS) as IndicationMode[]).map((mode) => {
            const cfg = INDICATION_CONFIGS[mode];
            return (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setIndication(mode);
                  setRateUnitsMin(cfg.defaultRate);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  indication === mode
                    ? 'bg-rose-600 text-white border-rose-600'
                    : isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>

        <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${isDark ? 'bg-slate-800/50 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
          <div className="font-bold text-rose-600 dark:text-rose-400 mb-0.5">{indCfg.rangeLabel}</div>
          <p>{indCfg.note}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[0.01, 0.02, 0.03, 0.04].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRateUnitsMin(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  Math.abs(rateUnitsMin - preset) < 0.001
                    ? 'bg-rose-600 text-white border-rose-600'
                    : isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.toFixed(2).replace('.', ',')} Ü/dk
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIndication('septic_shock');
                setPrepType('syringe_50_20u');
                setRateUnitsMin(0.03);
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <label htmlFor={prepId} className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Sulandırma (20 Ü/1 mL veya Empressin® 40 Ü/2 mL):
            </label>
            <select
              id={prepId}
              value={prepType}
              onChange={(e) => setPrepType(e.target.value as PrepType)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            >
              <option value="syringe_50_20u">20 Ü + 49 mL SF/%5 Dekstroz = 50 mL (0,4 Ü/mL · 0,03 Ü/dk = 4,5 mL/sa!)</option>
              <option value="syringe_40_40u">40 Ü (Empressin®) + 38 mL = 40 mL (1,0 Ü/mL · 0,03 Ü/dk = 1,8 mL/sa)</option>
              <option value="bag_100_20u">20 Ü + 99 mL = 100 mL (0,2 Ü/mL · 0,03 Ü/dk = 9,0 mL/sa)</option>
              <option value="custom">Özel Konsantrasyon (Ü/mL)</option>
            </select>
            {prepType === 'custom' && (
              <input
                type="number"
                step={0.1}
                min={0.1}
                max={2}
                value={customConc}
                onChange={(e) => setCustomConc(Number(e.target.value))}
                className={`w-full px-3 py-1.5 rounded-lg border font-mono text-xs ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            )}
          </div>

          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor={rateId} className="font-bold text-slate-700 dark:text-slate-200">
                İnfüzyon Hızı (0,005 – 0,06 Ü/dk):
              </label>
              <span className="font-mono font-extrabold text-sm text-rose-600 dark:text-rose-400 tabular-nums">
                {rateUnitsMin.toFixed(3).replace('.', ',')} Ü/dk
              </span>
            </div>
            <input
              id={rateId}
              type="range"
              min={0.005}
              max={0.06}
              step={0.005}
              value={rateUnitsMin}
              onChange={(e) => setRateUnitsMin(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Kilo bağımsız sabit Ünite/dk! Rutin güvenli tavan: <strong>0,04 Ü/dk</strong>.
            </div>
          </div>
        </div>

        {highIschemiaZone && (
          <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${isDark ? 'bg-rose-950/40 border-rose-700 text-rose-200' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <strong>YÜKSEK İSKEMİ BÖLGESİ (&gt; 0,04 Ü/dk)!</strong> 0,04 Ü/dk üzerindeki dozlar dijital/parmak nekrozu,
              mezenterik iskemi ve koroner vazospazm riskini dramatik artırır — yalnızca kurtarma amaçlı çok kısa süre değerlendirilir!
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/30 border-rose-800/60' : 'bg-rose-50 border-rose-200'}`}>
            <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">
              Pompa Hızı ({concUnitsMl.toString().replace('.', ',')} Ü/mL)
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-rose-700 dark:text-rose-300 mt-1">
              {calc.mlPerHr.toFixed(2).replace('.', ',')} mL/sa
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              {calc.unitsPerHr.toFixed(2).replace('.', ',')} Ünite/saat
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
            <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
              24 Saatlik Tüketim
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-sky-700 dark:text-sky-300 mt-1">
              {calc.dailyUnits.toFixed(1).replace('.', ',')} Ü/gün
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              ≈ {calc.dailyVials20u.toFixed(1).replace('.', ',')} amp (20 Ü) · {calc.dailyVials40u.toFixed(1).replace('.', ',')} amp (40 Ü)
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
              Acil Kurtarma Bolusu (RV / SAM / ARNI)
            </span>
            <div className="text-xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
              0,5 – 2 Ü IV
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Seyreltilmiş (1 Ü/mL) yavaş bolus → ardından 0,02–0,04 Ü/dk infüzyon!
            </div>
          </div>
        </div>
      </MonographAccordionSection>

      {/* TR PREPARATLAR */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Empressin® 40 IU / 2 mL IV Konsantre Ampul (Arjinin Vazopresin)',
            presentation: '2 mL ampulde 40 IU (20 IU/mL) sentetik arjinin vazopresin',
            concentration: '20 IU/mL (40 IU / 2 mL)',
            saltOrBaseNote: '40 IU (2 mL) + 38 mL SF = 40 mL (1 IU/mL) veya 20 IU (1 mL) + 49 mL SF = 50 mL (0,4 IU/mL).',
            alertLevel: 'high',
          },
          {
            name: 'Vasostrict® / Pitressin® 20 Ünite / 1 mL Flakon-Ampul',
            presentation: '1 mL flakonda 20 Ünite arjinin vazopresin',
            concentration: '20 Ü/mL',
            saltOrBaseNote: 'Standart 50 mL enjektörde 20 Ü (1 mL) + 49 mL SF = 0,4 Ü/mL → 0,03 Ü/dk tam 4,5 mL/sa!',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'Standart Enjektör (0,4 Ü/mL): 20 Ü (1 mL) + 49 mL %0,9 NaCl veya %5 Dekstroz = 50 mL → 0,03 Ü/dk = 4,5 mL/sa; 0,04 Ü/dk = 6,0 mL/sa.',
          'Yüksek Konsantrasyon (1,0 Ü/mL): 40 Ü (2 mL Empressin®) + 38 mL SF = 40 mL → 0,03 Ü/dk = 1,8 mL/sa.',
          'Acil Push-Dose / Kurtarma Bolus Şırıngası (1 Ü/mL): 20 Ü (1 mL) + 19 mL SF = 20 mL → her 1 mL = 1 Ünite (0,5–2 Ü dikkatli bolus).',
        ]}
        concentrationTrapWarning="DESMOPRESSİN (DDAVP / Minirin®) İLE ASLA KARIŞTIRMA! Desmopressin saf V₂ agonistidir (vazopresör etkisi YOKTUR, yalnızca DI/vWH içindir!). Ayrıca ampul 20 Ü/mL gibi çok yüksek konsantrasyondadır — SEYRELTİLMEDEN ASLA IV PUŞE EDİLMEZ!"
      />

      {/* DAMAR YOLU & EKSTRAVAZASYON */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="central-mandatory"
        accessSummary="MUTLAKA SANTRAL VENÖZ KATETERDEN (ayrı lümen) UYGULANIR! Noradrenalin’in aksine Vazopresin ekstravazasyonu α-bloker Fentolamin ile GERİ ÇEVRİLEMEZ ve ağır cilt/doku nekrozuna yol açar!"
        phRange="2,5 – 4,5"
        osmolalityNote="Seyreltilmiş çözelti izotoniktir ancak ekstrem vazokonstriktör (V₁a) gücü nedeniyle periferik venöz uygulama yalnızca hayat kurtarıcı köprü olarak proksimal geniş venden dakika bazında yapılabilir."
        compatibleDiluents={['%0,9 NaCl (SF)', '%5 Dekstroz']}
        stabilityNote="Açılmamış ampuller üreticiye göre 2–8 °C veya < 25 °C saklanır; seyreltilmiş çözelti oda sıcaklığında 18–24 saat stabildir."
        ySiteCompatible={[
          'Noradrenalin · Epinefrin · Dobutamin · Milrinon · Dopamin · Fenilefrin',
          'Heparin · İnsülin · Fentanil · Midazolam · Lidokain · Amiodaron · Hidrokortizon',
        ]}
        ySiteIncompatible={[
          'Furosemid · Fenitoin · Diazepam · İndometazin — aynı Y-hattında karıştırılmaz!',
        ]}
        extravasationProtocol="KRİTİK FARK: Vazopresin V₁a aracılı olduğu için α-bloker Fentolamin ETKİSİZDİR! Ekstravazasyon gelişirse: (1) İnfüzyonu derhal durdur, kateterden aspirasyon yap; (2) Ekstremiteyi eleve et ve sıcak/kuru kompres uygula; (3) Topikal %2 Nitrogliserin merhemi (2,5 cm şerit) ve erken plastik cerrahi konsültasyonu değerlendir."
      />

      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Böbrek yetmezliğinde (eGFR < 30, HD, CRRT) rutin doz azaltımı GEREKMEZ; aksine VANISH/VANCS çalışmalarında efferent arteriyol vazokonstriksiyonu ile böbrek perfüzyonunu koruyabileceği ve RRT ihtiyacını azaltabileceği gösterilmiştir."
        renalDetails={[
          'V₂ reseptörleri üzerinden serbest su tutulumu yapabileceğinden uzun infüzyonda serum sodyumu (hiponatremi!) izlenmelidir.',
        ]}
        hepaticSummary="Siroz ve karaciğer yetmezliğinde doz ayarı gerekmez; hepatorenal sendrom/varis kanaması ve karaciğer nakli vazoplejisinde sıkça kullanılır."
        hepaticDetails={[
          'Sirozda splanknik vazokonstriksiyon portal basıncı düşürür (faydalı), ancak > 0,04 Ü/dk’da mezenterik ve hepatik arter iskemisi riski izlenir.',
        ]}
      />

      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="0,01–0,03 Ü/dk · Dijital & Koroner İskemi İzle"
        geriatricPoints={[
          'İleri yaşta koroner arter ve periferik arter hastalığı sıktır → parmak ucu rengi, laktat ve ST segmenti yakından izlenir, > 0,03–0,04 Ü/dk’dan kaçınılır.',
        ]}
        obesityWeightScalarBadge="KİLO BAĞIMSIZ SABİT ÜNİTE / DAKİKA!"
        obesityPoints={[
          'Vazopresin tüm erişkinlerde (50 kg veya 140 kg) kilo bazlı DEĞİL, sabit 0,01–0,04 Ü/dk (septik şokta 0,03 Ü/dk) olarak uygulanır.',
        ]}
      />

      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte V₁a reseptörleri üzerinden oksitosik (uterin kasılma) etki ve uteroplasental vazokonstriksiyon yapabilir; yalnızca hayatı tehdit eden refrakter şokta veya ağır PH/RV krizinde anne hayatını kurtarmak için kullanılır."
        pregnancyDetails={[
          'Elektif obstetrik hipotansiyonda 1. seçenek Fenilefrin / Noradrenalin’dir; Vazopresin yalnızca katekolamin dirençli şokta!',
        ]}
        lactationSummary="Oral biyoyararlanımı mide peptidazlarıyla yıkıldığı için neredeyse sıfırdır; emziren annede akut YBÜ kullanımı sonrası klinik stabilizasyonla uyumludur."
        lactationDetails={['Bebek mide-bağırsak kanalında peptit yapısı hızla inaktive olur.']}
      />

      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Dijital (Parmak/Burun/Kulak) & Mezenterik İskemi / Nekroz',
            incidenceOrSeverity: 'Doz Bağımlı (Özellikle > 0,04 Ü/dk!)',
            tone: 'rose',
            detail: 'Kombine yüksek doz Noradrenalin + > 0,04 Ü/dk Vazopresin’de distal parmak siyanozu ve bağırsak iskemisi gelişebilir — günlük ekstremite ve laktat kontrolü şart!',
          },
          {
            title: 'Koroner Vazokonstriksiyon & Kardiyak Debi Düşüşü',
            incidenceOrSeverity: 'Orta (Özellikle Düşük Debili HFrEF’te Yüksek Doz)',
            tone: 'rose',
            detail: 'Aşırı afterload artışı zayıf LV’de atım hacmini düşürebilir → HFrEF’te inotrop (Dobutamin/Milrinon) eşliğinde düşük doz titre et.',
          },
          {
            title: 'Hiponatremi & Sıvı Retansiyonu (V₂ Etkisi)',
            incidenceOrSeverity: 'Sık (Uzamış İnfüzyonlarda)',
            tone: 'amber',
            detail: 'Böbrek toplayıcı kanalında su tutulumu yapar; günlük Na⁺ izlenir.',
          },
          {
            title: 'Ani Kesmeye Bağlı Rebound Hipotansiyon',
            incidenceOrSeverity: 'Sık (t½ 10–20 dk)',
            tone: 'amber',
            detail: 'İnfüzyon mutlaka 0,01 Ü/dk basamaklarla yavaş azaltılarak kesilir.',
          },
        ]}
      />

      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'VANCS Çalışması (Anesthesiology 2017): KPB Sonrası Vazoplejide 1. Seçenek!',
            detail:
              '300 kalp cerrahisi sonrası vazoplejik şok hastasında Vazopresin, Noradrenalin’e kıyasla 30 günlük mortalite/ağır komplikasyon bileşik sonlanımını (%32 vs %49), atriyal fibrilasyon oranını (%64 vs %82) ve akut böbrek yetmezliğini (%10 vs %36) anlamlı olarak azaltmıştır!',
          },
          {
            title: 'VASST (NEJM 2008) & VANISH (JAMA 2016) & SSC 2021',
            detail:
              'Septik şokta Noradrenalin 0,25–0,5 mcg/kg/dk’ya ulaştığında erken sabit 0,03 Ü/dk Vazopresin eklenmesi katekolamin yükünü, taşiaritmiyi ve bazı alt gruplarda RRT ihtiyacını azaltır (SSC 2021 zayıf-güçlü klinik standart).',
          },
          {
            title: 'ARNI (Sakubitril/Valsartan) & ACEi Kaynaklı Refrakter Anestezi Vazoplejisi',
            detail:
              'Genel anestezi indüksiyonu sonrası Noradrenalin ve Fenilefrin’e yanıt vermeyen ARNI/ACEi vazoplejisinde 0,5–2 Ü IV Vazopresin bolusu (± 0,02–0,04 Ü/dk infüzyon) genellikle dakikalar içinde dramatik tansiyon düzelmesi sağlar.',
          },
        ]}
      />

      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Vazopresin (AVP)"
        structuredInteractions={[
          {
            severity: 'X',
            agent: 'Lokal Anestezik Toksisitesi (LAST) Kurtarma Protokolü (İntralipid %20)',
            mechanism: 'Ağır Pulmoner Vazokonstriksiyon + Miyokard Laktat Yükü',
            clinicalEffect: 'LAST arrestinde lipid kurtarmayı bozar ve sağkalımı düşürür.',
            management: 'LAST arrestinde Vazopresin KESİNLİKLE KULLANILMAZ (ASRA 2020).',
          },
          {
            severity: 'D',
            agent: 'Yüksek Doz Noradrenalin / Fenilefrin / Ergot Alkaloidleri',
            mechanism: 'Aditif Periferik, Mezenterik ve Koroner Vazokonstriksiyon',
            clinicalEffect: 'Dijital nekroz, bağırsak iskemisi ve miyokard iskemisi riski artar.',
            management: 'Vazopresin’i ≤ 0,03–0,04 Ü/dk ile sınırla, parmak uçlarını ve laktatı yakından izle.',
          },
          {
            severity: 'C',
            agent: 'Karbamazepin · SSRI · Klorpropamid · Desmopressin',
            mechanism: 'Aditif Antidiüretik (V₂) Etki',
            clinicalEffect: 'Derin hiponatremi ve su intoksikasyonu.',
            management: 'Serum sodyumunu günde 1–2 kez takip et.',
          },
        ]}
        references={[
          {
            authors: 'Evans L, Rhodes A, Alhazzani W, et al. (Surviving Sepsis Campaign).',
            title: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021.',
            journal: 'Intensive Care Med / Crit Care Med',
            year: 2021,
            note: 'Noradrenalin 0,25–0,5 mcg/kg/dk’ya ulaşınca sabit 0,03 Ü/dk Vazopresin eklenmesi önerisi.',
          },
          {
            authors: 'Hajjar LA, Vincent JL, Barbosa Gomes Galas FR, et al. (VANCS Trial).',
            title: 'Vasopressin versus Norepinephrine in Patients with Vasoplegic Shock after Cardiac Surgery.',
            journal: 'Anesthesiology',
            year: 2017,
            note: 'n=300 RKÇ: KPB sonrası vazoplejide Vazopresin ile anlamlı daha düşük AF, ABH ve bileşik morbidite.',
          },
          {
            authors: 'Russell JA, Walley KR, Singer J, et al. (VASST) & Gordon AC, et al. (VANISH).',
            title: 'Vasopressin versus Norepinephrine Infusion in Patients with Septic Shock.',
            journal: 'N Engl J Med (2008) / JAMA (2016)',
            year: 2016,
            note: 'Sabit 0,03 Ü/dk güvenliği, katekolamin tasarrufu ve RRT/AF sinyali.',
          },
          {
            authors: 'Konstam MA, et al. (AHA) & Houston BA, et al.',
            title: 'Right-Sided Heart Failure Scientific Statement & Right Ventricular Failure Review.',
            journal: 'Circulation (2018) / N Engl J Med (2023)',
            year: 2023,
            note: 'Pulmoner yatakta NO aracılı PVR nötr/düşürücü etkiyle RHF ve PH’de MAP > PAB koruma avantajı.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/monograph/vasopressin.html"
        medscapeUrl="https://reference.medscape.com/drug/vasostrict-vasopressin-342295"
      />
    </div>
  );
};
