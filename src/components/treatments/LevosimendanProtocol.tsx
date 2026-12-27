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

type PrepType = 'syringe_50_12_5mg' | 'bag_250_12_5mg' | 'bag_500_12_5mg' | 'custom';

export const LevosimendanProtocol: React.FC<Props> = ({ isDark }) => {
  const [weightKg, setWeightKg] = useState<number>(75);
  const [prepType, setPrepType] = useState<PrepType>('bag_250_12_5mg');
  const [customConc, setCustomConc] = useState<number>(50);
  const [doseMcgKgMin, setDoseMcgKgMin] = useState<number>(0.1);
  const [includeLoading, setIncludeLoading] = useState<boolean>(false);
  const [loadDoseMcgKg, setLoadDoseMcgKg] = useState<6 | 12>(6);
  const [pkOpen, setPkOpen] = useMonographAccordion('sec-pkpd', false);

  const weightId = useId();
  const prepId = useId();
  const doseId = useId();

  const concMcgMl = useMemo(() => {
    if (prepType === 'syringe_50_12_5mg') return 250; // 12,5 mg / 50 mL (santral yüksek derişim)
    if (prepType === 'bag_250_12_5mg') return 50; // 12,5 mg / 250 mL (standart KÜB!)
    if (prepType === 'bag_500_12_5mg') return 25; // 12,5 mg / 500 mL (periferik uyumlu)
    return customConc > 0 ? customConc : 50;
  }, [prepType, customConc]);

  const calc = useMemo(() => {
    const w = Math.max(20, Math.min(200, weightKg || 75));
    const mcgPerMin = doseMcgKgMin * w;
    const mcgPerHr = mcgPerMin * 60;
    const mlPerHr = concMcgMl > 0 ? mcgPerHr / concMcgMl : 0;
    const total24hMg = (mcgPerHr * 24) / 1000;
    const vials24h = total24hMg / 12.5;

    const loadMcg = loadDoseMcgKg * w;
    const loadMg = loadMcg / 1000;
    const loadMl = concMcgMl > 0 ? loadMcg / concMcgMl : 0;
    const loadRate10MinMlHr = loadMl * 6;

    return {
      mcgPerMin,
      mlPerHr,
      total24hMg,
      vials24h,
      loadMg,
      loadMl,
      loadRate10MinMlHr,
    };
  }, [weightKg, doseMcgKgMin, concMcgMl, loadDoseMcgKg]);

  const copySummaryText = useMemo(() => {
    const loadStr = includeLoading
      ? `Yükleme (YALNIZCA SKB ≥ 100 mmHg!): ${loadDoseMcgKg} mcg/kg = ${calc.loadMg.toFixed(2).replace('.', ',')} mg (${calc.loadMl.toFixed(1).replace('.', ',')} mL, 10 dk’da = ${calc.loadRate10MinMlHr.toFixed(1).replace('.', ',')} mL/sa). `
      : 'Yükleme ATLANDI (ESC/LEVO-CTS hipotansiyon koruması!). ';
    return `LEVOSİMENDAN (Simdax® · ${weightKg} kg · %5 Dekstroz ${concMcgMl} mcg/mL): ${loadStr}24 Saat İdame: ${doseMcgKgMin.toFixed(2).replace('.', ',')} mcg/kg/dk = ${calc.mlPerHr.toFixed(1).replace('.', ',')} mL/sa (24 sa toplam: ${calc.total24hMg.toFixed(2).replace('.', ',')} mg ≈ ${calc.vials24h.toFixed(2).replace('.', ',')} flakon [12,5 mg/5 mL]). [UYARI: SADECE %5 DEKSTROZ! Aktif metabolit OR-1896 etkisi 7–9 GÜN sürer; K⁺ ≥ 4,0 & MAP ≥ 65 (Noradrenalin) koru!]`;
  }, [weightKg, concMcgMl, includeLoading, loadDoseMcgKg, calc, doseMcgKgMin]);

  return (
    <div className="space-y-8 font-sans">
      <MonographQuickNav
        isDark={isDark}
        items={[
          { id: 'sec-guvenlik', label: 'ISMP Güvenlik' },
          { id: 'sec-ozet', label: 'Kimlik & Özet' },
          { id: 'sec-etki', label: 'Ca²⁺ Duyarlaştırma' },
          { id: 'sec-pkpd', label: 'OR-1896 (7–9 Gün!)' },
          { id: 'sec-kontrendikasyon', label: 'Kontrendikasyon' },
          { id: 'sec-hesaplayici', label: '24 Saat Pompa Hesaplayıcı' },
          { id: 'sec-tr-preparat', label: 'TR Preparatlar' },
          { id: 'sec-uyumluluk', label: 'Sadece %5 Dekstroz!' },
          { id: 'sec-organ', label: 'Böbrek & KC' },
          { id: 'sec-geriatri-obezite', label: 'Geriatri & Obezite' },
          { id: 'sec-gebelik', label: 'Gebelik' },
          { id: 'sec-olumsuz', label: 'Olumsuz Etkiler' },
          { id: 'sec-ozel-durumlar', label: 'Takotsubo & LEVO-CTS' },
          { id: 'sec-kaynaklar', label: 'Etkileşim & Kaynakça' },
        ]}
      />

      <HighAlertSafetyBlock
        isDark={isDark}
        defaultOpen={false}
        tallManName="LEVOSİMENDAN (Simdax® · Levosim® 12,5 mg/5 mL)"
        confusionRiskWith="Sadece %5 Dekstroz ile seyreltilir! (SF / Ringer tercih edilmez) · Aktif metabolit OR-1896 etkisi 7–9 GÜN sürer!"
        criticalAlerts={[
          'HİPOTANSİF / ŞOK / AMELİYATHANE HASTASINDA YÜKLEME DOZUNU (6–12 mcg/kg) ATLA! Yükleme bolusu K-ATP kanallarıyla ağır ve günlerce sürebilen vazodilatasyon/hipotansiyon yapar → doğrudan 0,05–0,1 mcg/kg/dk (24 saat) + gerekirse Noradrenalin!',
          'AKTİF METABOLİT OR-1896 ETKİSİ 7–9 GÜN SÜRER! İnfüzyonu kapatsanız bile inotropik, vazodilatör ve aritmojenik etki günlerce devam eder — bu nedenle hasta seçimi (SKB, LVOT, K⁺, eGFR) başlamadan önce kusursuz yapılmalıdır!',
          'YALNIZCA %5 DEKSTROZ İLE SEYRELTİLİR ve BUZDOLABINDA (2–8 °C) SAKLANIR! Flakonun hafif sarı-turuncu renkte olması normaldir (bozulma değildir).',
          'OBSTRÜKTİF HCM (HOCM / SAM), TAKOTSUBO LVOT OBSTRÜKSİYONU VE TORSADES DE POİNTES ÖYKÜSÜNDE KESİNLİKLE KONTRENDİKEDİR! Başlamadan önce K⁺ ≥ 4,0 mEq/L mutlaka düzeltilir!',
        ]}
        antidoteOrRescue="Spesifik antidotu yoktur ve aktif metabolit OR-1896’nın yarı ömrü 70–80 saattir! Aşırı hipotansiyon gelişirse: (1) İnfüzyonu derhal durdur; (2) Noradrenalin ve/veya Vazopresin ile MAP ≥ 65 mmHg sağla; (3) Hipokalemi/hipomagnezemiyi düzelt ve QTc/AF açısından sürekli telemetri uygula."
      />

      {/* KİMLİK & ÖZET */}
      <section
        id="sec-ozet"
        className={`p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-teal-500/15">
              Kalsiyum Duyarlaştırıcı &amp; K-ATP Açıcı · Katekolamin Dışı İnodilatör
            </span>
            <span aria-hidden="true">·</span>
            <span>Simdax® · Levosim® · 12,5 mg / 5 mL (2,5 mg/mL)</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ATC: C01CX08</span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Levosimendan Monografisi &amp; 24 Saatlik İnfüzyon Protokolü
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            <strong className="text-slate-900 dark:text-white font-semibold">Farmakolojik Kategori:</strong>{' '}
            Kardiyak Troponin C’nin kalsiyuma duyarlılığını artırarak hücre içi Ca²⁺ yükünü ve miyokard O₂ tüketimini
            artırmadan kontraktilite sağlayan, eşzamanlı olarak vasküler düz kasta ATP-duyarlı potasyum (K-ATP) kanallarını
            açarak pulmoner ve sistemik vazodilatasyon yapan uzun etkili katekolamin dışı inodilatör. Özellikle{' '}
            <strong>LVOT obstrüksiyonu olmayan Takotsubo kardiyojenik şokunda</strong> (InterTAK 1. seçenek inotrop!),{' '}
            <strong>kronik Beta-bloker altındaki ADHF/HFrEF</strong>’te, <strong>sağ kalp yetmezliğinde</strong>,{' '}
            <strong>KPB çıkışı düşük debide</strong> ve <strong>ileri KY aralıklı palyatif tedavisinde</strong> (LION-HEART)
            benzersiz klinik yer taşır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-teal-950/25 border-teal-900/50 text-teal-200' : 'bg-teal-50/70 border-teal-200 text-teal-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-teal-600 dark:text-teal-400">
              <HeartPulse className="w-4 h-4 shrink-0" />
              <span>MVO₂ Artırmadan &amp; BB Altında İnotropi</span>
            </div>
            <p className="text-xs leading-relaxed">
              Kalsiyum bağımlı Troponin C bağlanması diyastolik gevşemeyi bozmaz, O₂ tüketimini minimal etkiler ve kronik
              Beta-bloker altında (LIDO çalışması!) Dobutamin’den üstün hemodinami sağlar.
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/25 border-amber-900/50 text-amber-200' : 'bg-amber-50/70 border-amber-200 text-amber-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-amber-600 dark:text-amber-400">
              <Clock className="w-4 h-4 shrink-0" />
              <span>24 Saat İnfüzyon → 7–9 Gün Etki!</span>
            </div>
            <p className="text-xs leading-relaxed">
              Bağırsak florasında oluşan aktif metabolit <strong>OR-1896</strong> (t½ 70–80 sa) etkiyi 1 haftadan uzun
              sürdürür — bu yüzden <strong>yükleme dozu çoğunlukla atlanır</strong> ve 0,05–0,1 mcg/kg/dk ile başlanır!
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-rose-950/25 border-rose-900/50 text-rose-200' : 'bg-rose-50/70 border-rose-200 text-rose-950'}`}>
            <div className="flex items-center gap-2 mb-1.5 font-bold text-sm text-rose-600 dark:text-rose-400">
              <AlertOctagon className="w-4 h-4 shrink-0" />
              <span>Sadece %5 Dekstroz · LVOT &amp; Hipokalemi ✕</span>
            </div>
            <p className="text-xs leading-relaxed">
              Başlamadan önce <strong>EKO ile LVOT obstrüksiyonunu</strong> (özellikle Takotsubo’da!) dışla ve{' '}
              <strong>K⁺ ≥ 4,0 mEq/L</strong> yap (AF ve QTc uzaması/Torsades riski!).
            </p>
          </div>
        </div>

        <div className={`mt-4 pt-3.5 border-t flex flex-wrap items-center gap-2 text-xs ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
          <span className="font-bold text-slate-500 dark:text-slate-400 mr-1">İlişkili Klinik Protokoller:</span>
          {[
            { label: 'Takotsubo KMP (LVOT’suz Şok 1. Seçenek!)', type: 'arac' as const, id: 'comorbidities', sub: 'takotsubo-cardiomyopathy' },
            { label: 'ADHF & Kardiyojenik Şok', type: 'arac' as const, id: 'comorbidities', sub: 'acute-decompensated-heart-failure' },
            { label: 'Sağ Kalp Yetmezliği (RHF)', type: 'arac' as const, id: 'comorbidities', sub: 'right-heart-failure' },
            { label: 'HFrEF (LVEF ≤ %40)', type: 'arac' as const, id: 'comorbidities', sub: 'heart-failure-hfref' },
            { label: 'Noradrenalin (MAP Desteği)', type: 'tedavi' as const, id: 'norepinephrine' },
            { label: 'Milrinon (PDE-3 Alternatif)', type: 'tedavi' as const, id: 'milrinone' },
          ].map((link) => (
            <PortalLink
              key={link.label}
              href={buildHashHref(link.type, link.id, link.sub)}
              onNavigate={() => updateHashRoute(link.type, link.sub ? `${link.id}&sub=${link.sub}` : link.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25 hover:bg-teal-500/20 transition-colors"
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
        summary="Levosimendan üçlü bir etki mekanizmasına sahiptir: (1) Sistolde kardiyak Troponin C’ye kalsiyum bağımlı olarak bağlanıp kontraktiliteyi artırır (diyastolde Ca²⁺ düşünce ayrıldığı için gevşemeyi bozmaz!); (2) Vasküler düz kaslarda K-ATP kanallarını açarak arteriyel, venöz, koroner ve pulmoner vazodilatasyon yapar; (3) Mitokondriyal K-ATP kanallarını açarak iskemik önkoşullama (kardiyoproteksiyon) sağlar."
        pillars={[
          {
            title: '1. Kalsiyum Bağımlı Troponin C Duyarlaştırması',
            detail:
              'Hücre içi Ca²⁺ konsantrasyonunu yükseltmeden aktin-miyozin çapraz köprü oluşumunu stabilize eder; bu nedenle katekolaminlerin aksine miyokard O₂ tüketimini (MVO₂) anlamlı artırmaz ve diyastolik sertlik yaratmaz.',
          },
          {
            title: '2. Vasküler K-ATP Kanal Açılımı (SVR ↓ · PVR ↓ · Koroner Akım ↑)',
            detail:
              'Hem sistemik hem pulmoner vasküler direnci düşürerek sol ve sağ ventrikül afterload’ını azaltır; epikardiyal koroner arterleri genişletir.',
          },
          {
            title: '3. Mitokondriyal K-ATP Kardiyoproteksiyonu',
            detail:
              'İskemi-reperfüzyon hasarına karşı mitokondriyal bütünlüğü koruyarak KPB çıkışı ve akut koroner sendrom sonrası sersemlemiş (stunned) miyokardın toparlanmasını destekler.',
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
            <Clock className="w-5 h-5 text-teal-500 shrink-0" />
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Farmakokinetik — Ana İlaç (1 sa) vs Aktif Metabolit OR-1896 (70–80 sa!)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                24 saatlik tek infüzyon → 7–9 gün süren hemodinamik etki · %97–98 protein bağlanması
              </p>
            </div>
          </div>
          {pkOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>
        {pkOpen && (
          <div className={`px-5 sm:px-6 pb-6 pt-2 border-t text-xs sm:text-sm space-y-2.5 ${isDark ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-700'}`}>
            <p>
              <strong>İki Fazlı Kinetik:</strong> Ana molekül Levosimendan’ın eliminasyon yarı ömrü yalnızca <strong>~1 saat</strong>tir.
              Ancak ilacın ~%5’i bağırsakta bakteriyel redüksiyonla aminofenilpiridazinon (OR-1855) ve ardından karaciğerde
              asetilasyonla farmakolojik olarak tam aktif <strong>OR-1896</strong> metabolitine dönüşür!
            </p>
            <p>
              <strong>OR-1896 (t½ 70–80 Saat!):</strong> 24 saatlik infüzyonun bitiminden ~2 gün sonra pik plazma düzeyine ulaşır
              ve hemodinamik/inotropik/vazodilatör etkiyi <strong>7–9 gün</strong> boyunca sürdürür. Bu nedenle infüzyon süresi
              genellikle 24 saatle sınırlanır ve KBY/ağır sirozda OR-1896 birikimi 2 haftaya kadar uzayabilir!
            </p>
          </div>
        )}
      </section>

      {/* KONTRENDİKASYONLAR */}
      <ContraindicationsGridBlock
        isDark={isDark}
        absoluteItems={[
          'Ağır hipotansiyon (SKB < 90 mmHg, vazopresörsüz) ve kontrolsüz taşikardi (> 120–130/dk).',
          'Ventriküler doluşu veya çıkış yolunu mekanik olarak engelleyen ağır obstrüksiyon: HOCM / dinamik LVOT-SAM (Takotsubo LVOTO dahil!), kritik aort/mitral stenoz.',
          'Torsades de Pointes öyküsü veya ağır düzeltilmemiş uzun QTc (> 500 msn).',
          'Ağır böbrek yetmezliği (CrCl < 30 mL/dk) ve ağır karaciğer yetmezliği (Child-Pugh C) — prospektüs kontrendikasyonu (aktif metabolit OR-1896 ağır birikimi!).',
        ]}
        relativeItems={[
          'Düzeltilmemiş hipokalemi (K⁺ < 3,8 mEq/L) veya hipovolemi — başlamadan önce mutlaka düzelt!',
          'Hızlı atriyal fibrilasyon (Levosimendan AF insidansını hafifçe artırır).',
          'Orta düzey böbrek/karaciğer yetmezliği (eGFR 30–60, Child-Pugh B) — yükleme kesinlikle atlanır, 0,05–0,1 mcg/kg/dk ile dikkatle izlenir.',
        ]}
        clinicalNote="Takotsubo Şoku Altın Kuralı: Levosimendan Takotsubo’da 1. seçenek katekolamin dışı inotroptur — ANCAK yalnızca acil EKO/TEE ile dinamik LVOT obstrüksiyonu (%15–20!) DIŞLANDIKTAN SONRA!"
      />

      {/* 24 SAATLİK POMPA HESAPLAYICI */}
      <MonographAccordionSection
        isDark={isDark}
        sectionId="sec-hesaplayici"
        title="Levosimendan 24 Saatlik İnfüzyon Pompa Hesaplayıcı"
        icon={<Syringe className="w-5 h-5 text-teal-500" />}
        badge={<span className="font-mono text-xs text-teal-600 dark:text-teal-400">0,05–0,20 mcg/kg/dk · 24 Saat</span>}
        defaultOpen={true}
        containerClassName={isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'}
        bodyClassName="p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[0.05, 0.1, 0.15, 0.2].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setDoseMcgKgMin(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                  Math.abs(doseMcgKgMin - preset) < 0.005
                    ? 'bg-teal-600 text-white border-teal-600'
                    : isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.toFixed(2).replace('.', ',')} mcg/kg/dk
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWeightKg(75);
                setPrepType('bag_250_12_5mg');
                setDoseMcgKgMin(0.1);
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <label htmlFor={weightId} className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Hasta Ağırlığı (kg):
            </label>
            <input
              id={weightId}
              type="number"
              min={20}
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
              %5 Dekstroz Sulandırma (1 Flakon = 12,5 mg / 5 mL):
            </label>
            <select
              id={prepId}
              value={prepType}
              onChange={(e) => setPrepType(e.target.value as PrepType)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
              }`}
            >
              <option value="bag_250_12_5mg">12,5 mg + 245 mL %5 Dekstroz = 250 mL (50 mcg/mL · Standart KÜB)</option>
              <option value="bag_500_12_5mg">12,5 mg + 495 mL %5 Dekstroz = 500 mL (25 mcg/mL · Periferik)</option>
              <option value="syringe_50_12_5mg">12,5 mg + 45 mL %5 Dekstroz = 50 mL (250 mcg/mL · Santral Kısıtlı)</option>
              <option value="custom">Özel Konsantrasyon (mcg/mL)</option>
            </select>
            {prepType === 'custom' && (
              <input
                type="number"
                min={10}
                max={500}
                value={customConc}
                onChange={(e) => setCustomConc(Number(e.target.value))}
                className={`w-full px-3 py-1.5 rounded-lg border font-mono text-xs ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            )}
          </div>
        </div>

        <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor={doseId} className="font-bold text-slate-700 dark:text-slate-200">
              24 Saatlik İdame Hızı (0,05 – 0,20 mcg/kg/dk):
            </label>
            <span className="font-mono font-extrabold text-sm text-teal-600 dark:text-teal-400 tabular-nums">
              {doseMcgKgMin.toFixed(2).replace('.', ',')} mcg/kg/dk
            </span>
          </div>
          <input
            id={doseId}
            type="range"
            min={0.05}
            max={0.2}
            step={0.01}
            value={doseMcgKgMin}
            onChange={(e) => setDoseMcgKgMin(Number(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={includeLoading}
                onChange={(e) => setIncludeLoading(e.target.checked)}
                className="rounded accent-rose-600"
              />
              <span>Yükleme dozunu göster (SKB &lt; 100 veya şokta ATLA!)</span>
            </label>
            {includeLoading && (
              <div className="flex gap-1.5">
                {([6, 12] as const).map((ld) => (
                  <button
                    key={ld}
                    type="button"
                    onClick={() => setLoadDoseMcgKg(ld)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                      loadDoseMcgKg === ld
                        ? 'bg-rose-600 text-white border-rose-600'
                        : isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {ld} mcg/kg
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-teal-950/30 border-teal-800/60' : 'bg-teal-50 border-teal-200'}`}>
            <span className="text-[10px] uppercase font-bold text-teal-600 dark:text-teal-400">
              Pompa Hızı ({concMcgMl} mcg/mL)
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-teal-700 dark:text-teal-300 mt-1">
              {calc.mlPerHr.toFixed(1).replace('.', ',')} mL/sa
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              {calc.mcgPerMin.toFixed(1).replace('.', ',')} mcg/dk · 24 saat kesintisiz
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-sky-950/30 border-sky-800/60' : 'bg-sky-50 border-sky-200'}`}>
            <span className="text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">
              24 Saatlik Toplam Doz &amp; Flakon
            </span>
            <div className="text-2xl font-extrabold font-mono tabular-nums text-sky-700 dark:text-sky-300 mt-1">
              {calc.total24hMg.toFixed(2).replace('.', ',')} mg
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              ≈ {calc.vials24h.toFixed(2).replace('.', ',')} flakon (12,5 mg/5 mL)
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${isDark ? 'bg-amber-950/30 border-amber-800/60' : 'bg-amber-50 border-amber-200'}`}>
            <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
              Aktif Metabolit OR-1896 Süresi
            </span>
            <div className="text-xl font-extrabold font-mono text-amber-700 dark:text-amber-300 mt-1">
              7 – 9 Gün Etki
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              t½ 70–80 sa · 24 sa sonunda infüzyonu kapat, 1 hafta izle!
            </div>
          </div>
        </div>

        {includeLoading && (
          <div className={`p-4 rounded-xl border text-xs ${isDark ? 'bg-rose-950/25 border-rose-800/60 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
            <div className="font-bold mb-1">
              Yükleme Dozu ({loadDoseMcgKg} mcg/kg · 10 Dakikada — YALNIZCA SKB ≥ 100 mmHg ve Övolemik Hastada!):
            </div>
            <div className="font-mono font-bold text-sm">
              {calc.loadMg.toFixed(2).replace('.', ',')} mg = {calc.loadMl.toFixed(1).replace('.', ',')} mL (10 dk pompa hızı:{' '}
              {calc.loadRate10MinMlHr.toFixed(1).replace('.', ',')} mL/sa)
            </div>
          </div>
        )}
      </MonographAccordionSection>

      {/* TR PREPARATLAR */}
      <TurkeyFormulationBlock
        isDark={isDark}
        preparations={[
          {
            name: 'Simdax® / Levosim® 2,5 mg/mL IV Konsantre Flakon (12,5 mg / 5 mL)',
            presentation: '5 mL tip I cam flakonda 12,5 mg Levosimendan (etanol içerikli berrak sarı-turuncu çözelti)',
            concentration: '2,5 mg/mL (2.500 mcg/mL)',
            saltOrBaseNote: '2–8 °C buzdolabında saklanır! Flakon renginin hafif turuncuya dönmesi aktivite kaybı DEĞİLDİR (KÜB).',
            alertLevel: 'high',
          },
        ]}
        standardDilutions={[
          'Standart KÜB (50 mcg/mL): 1 flakon (12,5 mg / 5 mL) + 245 mL %5 Dekstroz = 250 mL.',
          'Periferik Seyreltik (25 mcg/mL): 1 flakon (12,5 mg / 5 mL) + 495 mL %5 Dekstroz = 500 mL.',
          'Sıvı Kısıtlı Santral (250 mcg/mL — YBÜ/Ameliyathane): 1 flakon (12,5 mg / 5 mL) + 45 mL %5 Dekstroz = 50 mL.',
        ]}
        concentrationTrapWarning="YALNIZCA %5 DEKSTROZ İLE SEYRELTİN! Yüksek konsantrasyon (250 mcg/mL) mutlaka santral venden verilir; 24 saatlik standart infüzyon sonunda çözelti ve hat yenilenir (genellikle 24 saatten uzun sürdürülmez!)."
      />

      {/* DAMAR YOLU & UYUMLULUK */}
      <CompatibilityAndLineBlock
        isDark={isDark}
        accessRequirement="central-preferred"
        accessSummary="25–50 mcg/mL standart %5 Dekstroz çözeltileri geniş periferik venden verilebilir; ancak sıvı kısıtlı 250 mcg/mL hazırlık ve eşzamanlı vazopresör ihtiyacı nedeniyle santral venöz kateter tercih edilir."
        phRange="Etanol/sitrik asit bazlı konsantre (%5 Dekstroz içinde asidik-nötr)"
        osmolalityNote="Periferik kullanımda flebit riskini azaltmak için 25–50 mcg/mL tercih edilir."
        compatibleDiluents={['%5 Dekstroz (KÜB Tek Onaylı Seyreltici!)']}
        stabilityNote="Açılmamış flakon 2–8 °C buzdolabında saklanır (dondurulmaz!). %5 Dekstroz içinde hazırlandıktan sonra oda sıcaklığında 24 saat stabildir."
        ySiteCompatible={[
          'Furosemid (10 mg/mL) · Digoksin (0,25 mg/mL) · Nitrogliserin (0,1 mg/mL) — KÜB onaylı sınırlı Y-hattı uyumluluğu',
          'Noradrenalin ve diğer vazoaktifler için ayrı santral lümen tercih edilir',
        ]}
        ySiteIncompatible={[
          'Üretici tarafından test edilmemiş diğer IV ilaçlar ve alkali çözeltilerle (NaHCO₃) aynı Y-hattında karıştırılmaz!',
          'Seyreltici olarak %0,9 NaCl / Ringer Laktat yerine daima %5 Dekstroz kullanın!',
        ]}
        extravasationProtocol="İnfüzyonu durdur, yeni damar yoluna geç, etkilenen bölgeyi eleve et ve lokal flebit açısından izle."
      />

      <OrganImpairmentGridBlock
        isDark={isDark}
        renalSummary="Ağır böbrek yetmezliğinde (CrCl < 30 mL/dk) KONTRENDİKEDİR! Aktif metabolit OR-1896’nın yarı ömrü 1,5–2 kat uzayarak günlerce süren hipotansiyon ve aritmi oluşturabilir."
        renalDetails={[
          'Hafif-orta KBY (CrCl 30–60 mL/dk): Yükleme dozu KESİNLİKLE atlanır; 0,05–0,1 mcg/kg/dk ile dikkatle izlenir.',
          'Hemodiyaliz Levosimendan’ı temizlemez; OR-1896 diyalizle yalnızca çok yavaş uzaklaştırılır.',
        ]}
        hepaticSummary="Ağır karaciğer yetmezliğinde (Child-Pugh C) KONTRENDİKEDİR (OR-1896 eliminasyonu belirgin gecikir!)."
        hepaticDetails={[
          'Hafif-orta sirozda (Child-Pugh A–B) ana ilaç kinetiği benzer olsa da metabolit OR-1896 yarı ömrü uzar — düşük doz ve yakın MAP takibi gerekir.',
        ]}
      />

      <GeriatricAndObesityBlock
        isDark={isDark}
        geriatricReductionBadge="Yükleme Atla · 0,05 mcg/kg/dk ile Başla"
        geriatricPoints={[
          'Yaşlılarda K-ATP vazodilatasyonuna bağlı hipotansiyon ve yeni başlangıçlı atriyal fibrilasyon daha sıktır; mutlaka yüklemesiz ve K⁺ ≥ 4,0 ile başlanır.',
        ]}
        obesityWeightScalarBadge="Düzeltilmiş / İdeal Ağırlık (AdjBW / IBW) Önerilir"
        obesityPoints={[
          'Morbid obezitede gerçek vücut ağırlığıyla yüksek doz hesaplamak günlerce sürecek vazoplejiye yol açabilir; klinik pratikte IBW/AdjBW baz alınır.',
        ]}
      />

      <PregnancyLactationBlock
        isDark={isDark}
        pregnancySummary="Gebelikte insan verisi sınırlıdır (hayvan deneylerinde yüksek dozlarda kemikleşme gecikmesi); ancak hayatı tehdit eden PPCM kardiyojenik şokunda anne kurtarma amacıyla seçilmiş olgularda başarıyla kullanılmıştır."
        pregnancyDetails={[
          'Maternal hipotansiyon uteroplasental akımı bozacağından yükleme atlanır ve Noradrenalin hazır tutulur.',
        ]}
        lactationSummary="Levosimendan ve aktif metabolit OR-1896 anne sütüne geçer — infüzyondan sonra en az 14 gün emzirilmemesi önerilir!"
        lactationDetails={['Uzun yarı ömürlü OR-1896 nedeniyle emzirme kesilme süresi diğer inotroplardan çok daha uzundur.']}
      />

      <AdverseEffectsBlock
        isDark={isDark}
        items={[
          {
            title: 'Hipotansiyon & Uzamış Vazopleji',
            incidenceOrSeverity: 'Çok Sık (%15–30 · Özellikle Yükleme Dozunda)',
            tone: 'rose',
            detail: 'K-ATP kanal açılımıyla SVR düşer; OR-1896 nedeniyle infüzyon dursa bile Noradrenalin ihtiyacı 24–72 saat sürebilir.',
          },
          {
            title: 'Atriyal Fibrilasyon, Ventriküler Taşikardi & QTc Uzaması',
            incidenceOrSeverity: 'Sık (%5–10)',
            tone: 'rose',
            detail: 'Özellikle hipokalemi eşlik ettiğinde malign aritmi riski belirgin artar → K⁺ ≥ 4,0–4,2 ve Mg²⁺ > 2,0 zorunlu!',
          },
          {
            title: 'Hipokalemi & Hemoglobin Düşüşü (Hemodilüsyon)',
            incidenceOrSeverity: 'Sık (%5–8)',
            tone: 'amber',
            detail: 'İnfüzyon boyunca 6–12 saatte bir K⁺ kontrol edilip replasman yapılır.',
          },
          {
            title: 'Baş Ağrısı & Taşikardi',
            incidenceOrSeverity: 'Orta (%5–8)',
            tone: 'teal',
            detail: 'Serebral vazodilatasyon ve baroreseptör refleksi kaynaklıdır.',
          },
        ]}
      />

      <SpecialClinicalCautionsBlock
        isDark={isDark}
        items={[
          {
            title: 'Takotsubo Kardiyomiyopatisi Şokunda 1. Seçenek İnotrop (InterTAK)',
            detail:
              'Takotsubo’da katekolamin inotropları (Epinefrin/Dobutamin) toksik olduğundan, EKO/TEE ile LVOT obstrüksiyonu dışlanmış şok hastalarında yüklemesiz 0,05–0,1 mcg/kg/dk Levosimendan katekolamin dışı en güçlü inotrop seçeneğidir.',
          },
          {
            title: 'Kardiyak Cerrahi Kanıtları (LEVO-CTS · CHEETAH · LICORN)',
            detail:
              'Rutin profilaktik Levosimendan tüm KPB hastalarında mortaliteyi azaltmamıştır (LEVO-CTS, NEJM 2017); ancak izole ciddi düşük LVEF (< %25–30) KABG alt grubunda ve KPB sonrası düşük debi/RV yetmezliğinde kurtarma olarak değerini korur.',
          },
          {
            title: 'LION-HEART & İleri HFrEF’te Aralıklı Palyatif / Nakle Köprü İnfüzyon',
            detail:
              'Evre D ileri HFrEF hastalarında 2–4 haftada bir 6–24 saatlik yüklemesiz Levosimendan infüzyonları NT-proBNP’yi ve hastaneye yatışları anlamlı azaltır (OR-1896’nın 7–9 günlük etkisinden faydalanılır!).',
          },
        ]}
      />

      <DrugReferencesAndInteractionsBlock
        isDark={isDark}
        drugName="Levosimendan"
        structuredInteractions={[
          {
            severity: 'D',
            agent: 'İzosorbid Mononitrat / Nitrogliserin / Propofol / ARNI-ACEi',
            mechanism: 'Sinerjik Arteriyovenöz Vazodilatasyon',
            clinicalEffect: 'Şiddetli ortostatik ve intraoperatif hipotansiyon.',
            management: 'Yükleme dozunu atla, vazodilatörleri azalt ve Noradrenalin hazır tut.',
          },
          {
            severity: 'D',
            agent: 'Loop Diüretikler (Furosemid) & QT Uzatan İlaçlar (Amiodaron, Sotalol, Ondansetron)',
            mechanism: 'Aditif Hipokalemi + QTc Uzaması',
            clinicalEffect: 'Torsades de Pointes ve polimorfik VT riski artar.',
            management: 'Başlamadan ve 6–12 saatte bir K⁺ ≥ 4,0 mEq/L, Mg²⁺ > 2,0 mg/dL koru ve EKG QTc izle.',
          },
        ]}
        references={[
          {
            authors: 'Follath F, Cleland JGF, Just H, et al. (LIDO Study).',
            title: 'Efficacy and safety of intravenous levosimendan compared with dobutamine in severe low-output heart failure.',
            journal: 'Lancet',
            year: 2002,
            note: 'Özellikle Beta-bloker alan ağır düşük debili KY’de Levosimendan’ın Dobutamin’e hemodinamik ve 180 gün sağkalım üstünlüğü.',
          },
          {
            authors: 'Mehta RH, Leimberger JD, van Diepen S, et al. (LEVO-CTS Investigators).',
            title: 'Levosimendan in Patients with Left Ventricular Dysfunction Undergoing Cardiac Surgery.',
            journal: 'N Engl J Med',
            year: 2017,
            note: 'Kardiyak cerrahide rutin profilaktik kullanım vs seçilmiş ciddi düşük LVEF kurtarma dengesi.',
          },
          {
            authors: 'Ghadri JR, Wittstein IS, Prasad A, et al. (InterTAK Consensus).',
            title: 'International Expert Consensus Document on Takotsubo Syndrome.',
            journal: 'Eur Heart J',
            year: 2018,
            note: 'LVOT obstrüksiyonu olmayan Takotsubo şokunda katekolamin dışı 1. seçenek inotrop olarak Levosimendan.',
          },
        ]}
        drugsComUrl="https://www.drugs.com/international/levosimendan.html"
        medscapeUrl="https://reference.medscape.com/"
      />
    </div>
  );
};
