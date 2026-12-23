import React, { useState } from 'react';
import {
  Brain,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Copy,
  Check,
  Info,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Activity,
  ShieldAlert,
  Pill,
  ArrowRight,
  ClipboardCheck,
  UserCheck,
  Clock,
} from 'lucide-react';
import { PortalLink } from '../common/PortalLink';
import { buildHashHref, copyToClipboard, updateHashRoute } from '../../utils/deepLink';

interface FrailtyGeriatricEvaluationProps {
  isDark: boolean;
}

type MainTab = 'frailty-scores' | 'cognition-pod' | 'geriatric-pharm';
type FrailtySubTool = 'cfs' | 'frail';

interface CfsLevel {
  score: number;
  title: string;
  enTitle: string;
  description: string;
  tier: 'non-frail' | 'vulnerable' | 'mild-mod' | 'severe';
}

const CFS_LEVELS: CfsLevel[] = [
  {
    score: 1,
    title: 'Çok Dinç (Very Fit)',
    enTitle: 'Very Fit',
    description: 'Sağlam, aktif, enerjik ve motive; düzenli egzersiz yapar, yaşıtları içinde en dinç gruptadır.',
    tier: 'non-frail',
  },
  {
    score: 2,
    title: 'Dinç (Fit)',
    enTitle: 'Fit',
    description: 'Aktif hastalık semptomu yoktur ancak Evre 1 kadar dinç değildir; zaman zaman egzersiz veya mevsimlik yoğun aktivite yapar.',
    tier: 'non-frail',
  },
  {
    score: 3,
    title: 'İyi Yönetilen (Managing Well)',
    enTitle: 'Managing Well',
    description: 'Tıbbi sorunları iyi kontrol altındadır; rutin yürüyüş dışında düzenli aktif egzersiz yapmaz.',
    tier: 'non-frail',
  },
  {
    score: 4,
    title: 'Çok Hafif Kırılgan / Sınırda (Very Mild Frailty)',
    enTitle: 'Living with Very Mild Frailty (eski: Vulnerable)',
    description: 'Günlük yaşamda başkasına bağımlı değildir; ancak semptomlar aktiviteleri kısıtlar, gün içinde “yavaşladığını” veya yorulduğunu ifade eder.',
    tier: 'vulnerable',
  },
  {
    score: 5,
    title: 'Hafif Kırılgan (Mild Frailty)',
    enTitle: 'Living with Mild Frailty',
    description: 'Belirgin yavaşlama vardır; üst düzey enstrümantal günlük aktivitelerde (alışveriş, ulaşım, finans, ağır ev işi, ilaç yönetimi) yardım gerekir.',
    tier: 'mild-mod',
  },
  {
    score: 6,
    title: 'Orta Kırılgan (Moderate Frailty)',
    enTitle: 'Living with Moderate Frailty',
    description: 'Tüm dış mekan aktivitelerinde ve ev idaresinde yardım gerekir; merdiven çıkmada zorlanır, banyo ve giyinmede kısmi destek/gözetim gerekir.',
    tier: 'mild-mod',
  },
  {
    score: 7,
    title: 'Ağır Kırılgan (Severe Frailty)',
    enTitle: 'Living with Severe Frailty',
    description: 'Kişisel bakımda (fiziksel veya bilişsel nedenlerle) tamamen bağımlıdır; ancak stabil görünür ve 6 ay içinde ölüm riski yüksek değildir.',
    tier: 'severe',
  },
  {
    score: 8,
    title: 'Çok Ağır Kırılgan (Very Severe Frailty)',
    enTitle: 'Living with Very Severe Frailty',
    description: 'Kişisel bakımda tamamen bağımlı ve yaşam sonuna yakındır; hafif bir enfeksiyon/cerrahiden dahi toparlanamayabilir.',
    tier: 'severe',
  },
  {
    score: 9,
    title: 'Terminal Hasta (Terminally Ill)',
    enTitle: 'Terminally Ill',
    description: 'Yaşam beklentisi < 6 aydır (diğer yönlerden belirgin kırılgan olmasa bile son dönem hastalık mevcuttur).',
    tier: 'severe',
  },
];

export const FrailtyGeriatricEvaluation: React.FC<FrailtyGeriatricEvaluationProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<MainTab>('frailty-scores');
  const [subTool, setSubTool] = useState<FrailtySubTool>('cfs');
  const [copied, setCopied] = useState<boolean>(false);
  const [showLiterature, setShowLiterature] = useState<boolean>(false);

  // ==================== TAB 1: CFS v2.0 & FRAIL STATE ====================
  const [cfsScore, setCfsScore] = useState<number>(3);
  const [frailItems, setFrailItems] = useState({
    fatigue: false, // Son 4 haftada çoğu/her zaman yorgunluk
    resistance: false, // Yardımsız/durmadan 10 basamak (1 kat) çıkamama
    ambulation: false, // Yardımsız birkaç yüz metre (1 blok) yürüyememe
    illnesses: false, // ≥ 5 kronik hastalık (HT, DM, kanser, KOAH, MI, KKY, anjina, astım, artrit, inme, KBH)
    lossOfWeight: false, // Son 1 yılda > %5 istemsiz kilo kaybı
  });

  // ==================== TAB 2: MINI-COG & POD RISK STATE ====================
  const [miniCogRecall, setMiniCogRecall] = useState<number>(3); // 0, 1, 2, 3
  const [miniCogClockNormal, setMiniCogClockNormal] = useState<boolean>(true); // true: +2, false: 0
  const [podRisks, setPodRisks] = useState({
    ageOver65: false,
    priorDeliriumDementia: false,
    sensoryImpairment: false, // Görme / işitme kaybı
    polypharmacyCns: false, // Polifarmasi / BZD / antikolinerjik
    emergencyMajorSurgery: false, // Acil / kalça kırığı / majör vasküler-kardiyak
    alcoholOrDepression: false,
  });

  // ==================== CALCULATIONS ====================
  const selectedCfs = CFS_LEVELS.find((c) => c.score === cfsScore) || CFS_LEVELS[2];
  const frailScore = Object.values(frailItems).filter(Boolean).length;

  const isFrailtyPositive = subTool === 'cfs' ? cfsScore >= 5 : frailScore >= 3;
  const isPreFrail = subTool === 'cfs' ? cfsScore === 4 : frailScore >= 1 && frailScore <= 2;

  const frailtyTier = isFrailtyPositive
    ? {
        tone: 'rose' as const,
        badge: subTool === 'cfs' ? `CFS ${cfsScore} — KIRILGAN (FRAIL)` : `FRAIL ${frailScore}/5 — KIRILGAN (FRAIL)`,
        title:
          subTool === 'cfs' && cfsScore >= 7
            ? 'Ağır Kırılganlık — Ortak Karar Alma (Hedef Uyumu) & Multidisipliner Konsey Şart!'
            : 'Klinik Kırılganlık Pozitif — Kapsamlı Geriatrik Optimizasyon & Deliryum Koruması!',
        summary:
          subTool === 'cfs' && cfsScore >= 7
            ? 'CFS ≥ 7 hastalarda majör cerrahi sonrası 30–90 günlük mortalite, kalıcı bağımsızlık kaybı ve uzamış YBÜ riski çok yüksektir. Ameliyat öncesi hasta/yakınıyla cerrahinin hedefini (“eve bağımsız dönüş mü, palyasyon mu?”) netleştiren Ortak Karar Alma (Shared Decision-Making) zorunludur.'
            : 'Kırılganlık (CFS ≥ 5 veya FRAIL ≥ 3), kronolojik yaştan bağımsız olarak postoperatif deliryum (POD), pulmoner/kardiyak komplikasyon, hastanede kalış ve mortaliteyi 2–4 kat artırır. CPOC/BGS & ASA 2025 gereği geriatrik eş-yönetim, prehabilitasyon ve POD önleme paketi uygulanmalıdır.',
        actions: [
          'Bilişsel tarama (Sekme 2: Mini-Cog) yap ve aile/bakımvereni POD riski konusunda pre-op bilgilendir.',
          'Anemi (Hb/ferritin → IV demir), malnütrisyon (albümin < 3,0 → protein desteği) ve polifarmasiyi (Beers / antikolinerjik ayıklama) optimize et.',
          'İntra-op: Propofol/opioid dozunu %30–50 azalt, işlenmiş EEG (BIS/DSA — burst supresyondan kaçın!), normotermi, MAP ≥ 65 mmHg ve kantitatif TOF (TOFR ≥ 0,95) uygula.',
          'Post-op: Gözlük/işitme cihazını derhal tak, erken mobilizasyon, HDU/YBÜ veya geriatrik ortak izlem planla.',
        ],
      }
    : isPreFrail
      ? {
          tone: 'amber' as const,
          badge: subTool === 'cfs' ? 'CFS 4 — ÇOK HAFİF KIRILGAN / SINIRDA' : `FRAIL ${frailScore}/5 — PRE-FRAİL`,
          title: 'Pre-Frail / Sınırda Fizyolojik Rezerv — Hedefli Optimizasyon Önerilir',
          summary:
            'Hasta günlük yaşamda bağımsızdır ancak cerrahi stres altında dekompanse olma ve postoperatif deliryum geliştirme riski sağlıklı yaşıtlarına göre artmıştır.',
          actions: [
            'Elektif majör cerrahi öncesi 2–4 haftalık beslenme + egzersiz prehabilitasyonu ve anemi taraması yap.',
            'Benzodiazepin ve santral antikolinerjik premedikasyondan kaçın; Mini-Cog ile bazal bilişi kaydet.',
            'Hızlı derlenme (kısa etkili ajanlar, multimodal opioid-koruyucu analjezi) hedefle.',
          ],
        }
      : {
          tone: 'emerald' as const,
          badge: subTool === 'cfs' ? `CFS ${cfsScore} — KIRILGAN DEĞİL` : 'FRAIL 0/5 — SAĞLAM (ROBUST)',
          title: 'Fizyolojik Rezerv Korunmuş — Standart Yaşa Uygun Perioperatif Plan',
          summary:
            'Hasta belirgin kırılganlık göstermemektedir; yaşa bağlı farmakokinetik değişiklikler (MAC ve indüksiyon dozu titrasyonu) gözetilerek standart protokole devam edilebilir.',
          actions: [
            '65 yaş üstü majör yatarak cerrahide ASA 2025 gereği yine de kısa bilişsel tarama (Mini-Cog) ve Beers ilaç gözden geçirmesi önerilir.',
            'Rutin benzodiazepin premedikasyonundan kaçın ve normotermi/övolemiyi koru.',
          ],
        };

  // Mini-Cog (0-5): Recall (0-3) + Clock (0 or 2)
  const miniCogScore = miniCogRecall + (miniCogClockNormal ? 2 : 0);
  // Klasik Borson 2000 kuralı: ≤ 2 pozitif (demans taraması); Culley et al. Anesth Analg 2017: perioperatif yüksek duyarlılık için ≤ 3 eşiği de kullanılır
  const isMiniCogPositive = miniCogScore <= 2;
  const isMiniCogBorderline = miniCogScore === 3;
  const podRiskCount = Object.values(podRisks).filter(Boolean).length + (isMiniCogPositive ? 1 : 0) + (isFrailtyPositive ? 1 : 0);

  const handleReset = () => {
    if (activeTab === 'frailty-scores') {
      setCfsScore(3);
      setFrailItems({
        fatigue: false,
        resistance: false,
        ambulation: false,
        illnesses: false,
        lossOfWeight: false,
      });
    } else if (activeTab === 'cognition-pod') {
      setMiniCogRecall(3);
      setMiniCogClockNormal(true);
      setPodRisks({
        ageOver65: false,
        priorDeliriumDementia: false,
        sensoryImpairment: false,
        polypharmacyCns: false,
        emergencyMajorSurgery: false,
        alcoholOrDepression: false,
      });
    }
  };

  const handleCopy = () => {
    let report = '';
    if (activeTab === 'frailty-scores') {
      const frailPosList: string[] = [];
      if (frailItems.fatigue) frailPosList.push('Yorgunluk (F)');
      if (frailItems.resistance) frailPosList.push('Merdiven çıkamama (R)');
      if (frailItems.ambulation) frailPosList.push('1 blok yürüyememe (A)');
      if (frailItems.illnesses) frailPosList.push('≥ 5 kronik hastalık (I)');
      if (frailItems.lossOfWeight) frailPosList.push('> %5 kilo kaybı (L)');

      report = `[PREOPERATİF KIRILGANLIK (FRAILTY) & GERİATRİK DEĞERLENDİRME]
Kılavuzlar: 2025 ASA Older Adults Practice Advisory · 2024 ESAIC POD · CPOC/BGS Frailty
${
  subTool === 'cfs'
    ? `Yöntem: Rockwood Clinical Frailty Scale (CFS v2.0 — Akut olaydan 2 hafta önceki bazal durum)
Skor: CFS ${cfsScore}/9 — ${selectedCfs.title}`
    : `Yöntem: FRAIL Skalası (Morley 2012)
Skor: ${frailScore}/5 — ${frailPosList.length > 0 ? frailPosList.join(', ') : 'Pozitif madde yok'}`
}
Risk Sınıfı: ${frailtyTier.badge}
Klinik Plan: ${frailtyTier.title}
Öneriler: ${frailtyTier.actions.join(' | ')}`;
    } else {
      report = `[PREOPERATİF BİLİŞSEL TARAMA (MİNİ-COG) & POSTOPERATİF DELİRYUM (POD) RİSKİ]
Kılavuzlar: 2025 ASA Older Adults Advisory · 2024 ESAIC Postoperative Delirium Guideline
Mini-Cog Skoru: ${miniCogScore}/5 (Kelime Hatırlama: ${miniCogRecall}/3 · Saat Çizme: ${miniCogClockNormal ? 'Normal [+2]' : 'Anormal [0]'})
Bilişsel Tarama Sonucu: ${
        isMiniCogPositive
          ? 'POZİTİF (≤ 2 — Bilişsel Bozukluk / Yüksek POD Riski!)'
          : isMiniCogBorderline
            ? 'SINIRDA (3/5 — Klasik Borson negatif, ancak Culley 2017 perioperatif ≤ 3 yüksek duyarlılık eşiğinde dikkat!)'
            : 'NEGATİF (4–5 — Normal Tarama)'
      }
Toplam POD Risk Faktörü Sayısı: ${podRiskCount}
Anestezi & Önleme Planı: Benzodiazepin ve antikolinerjiklerden kaçın; işlenmiş EEG (BIS/DSA) ile burst supresyonu önle; non-farmakolojik POD paketi (gözlük/işitme cihazı, erken mobilizasyon, uyku düzeni, aile katılımı) uygula; yüksek riskte Deksmedetomidin risk-fayda değerlendirmesi yap.`;
    }

    copyToClipboard(report).then((ok) => {
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    });
  };

  const toneStyles = {
    emerald: {
      box: isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badge: isDark ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-emerald-100 text-emerald-800 border-emerald-300',
      bigText: isDark ? 'text-emerald-400' : 'text-emerald-700',
    },
    amber: {
      box: isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900',
      badge: isDark ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-amber-100 text-amber-800 border-amber-300',
      bigText: isDark ? 'text-amber-400' : 'text-amber-700',
    },
    rose: {
      box: isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900',
      badge: isDark ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-rose-100 text-rose-800 border-rose-300',
      bigText: isDark ? 'text-rose-400' : 'text-rose-700',
    },
  };

  const quickLinks: { label: string; badge: string; toolId: string; subId?: string }[] = [
    { label: 'Kardiyak Değerlendirme (AHA 2024 / EACTS)', badge: 'Preop', toolId: 'preop', subId: 'mace' },
    { label: 'Pulmoner Risk (ARISCAT / ERS 2025)', badge: 'Preop', toolId: 'preop', subId: 'pulmonary-risk' },
    { label: 'DASI (METs / VO₂peak)', badge: 'Preop', toolId: 'preop', subId: 'dasi' },
    { label: 'STOP-BANG & OHS', badge: 'Preop', toolId: 'preop', subId: 'stop-bang' },
    { label: 'Ameliyat Erteleme Matrisi', badge: 'Preop', toolId: 'preop', subId: 'cancellation-matrix' },
    { label: 'Deksmedetomidin Monografisi', badge: 'İlaç', toolId: 'treatments', subId: 'dexmedetomidine' },
    { label: 'Sugammadeks (TOFR ≥ 0,95)', badge: 'İlaç', toolId: 'treatments', subId: 'sugammadex' },
  ];

  return (
    <div
      className={`rounded-2xl border transition-all ${
        isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}
    >
      {/* Üst Başlık */}
      <div
        className={`p-5 sm:p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isDark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-100 bg-slate-50/70'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              isDark ? 'bg-violet-500/15 text-violet-400 border border-violet-500/20' : 'bg-violet-50 text-violet-600 border border-violet-200'
            }`}
          >
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Preoperatif Kırılganlık (Frailty) &amp; Geriatrik Değerlendirme
              </h2>
              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  isDark ? 'bg-violet-500/15 text-violet-300 border-violet-500/30' : 'bg-violet-50 text-violet-700 border-violet-200'
                }`}
              >
                ASA 2025 · ESAIC 2024 · CFS v2.0
              </span>
            </div>
            <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Rockwood CFS v2.0 &amp; FRAIL skalası, Mini-Cog bilişsel tarama, Postoperatif Deliryum (POD) koruması, AGS Beers ilaçları ve geriatrik doz ayarlaması
            </p>
          </div>
        </div>

        {activeTab !== 'geriatric-pharm' && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleReset}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isDark
                    ? 'bg-violet-600 hover:bg-violet-500 text-white border-violet-500'
                    : 'bg-violet-600 hover:bg-violet-700 text-white border-violet-600'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Rapor Kopyalandı' : 'Notu Kopyala'}</span>
            </button>
          </div>
        )}
      </div>

      {/* 3 Ana Sekme */}
      <div className={`px-5 sm:px-6 pt-4 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
        <div className="flex flex-wrap gap-2 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('frailty-scores')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'frailty-scores'
                ? isDark
                  ? 'bg-violet-500/20 text-violet-300 border-violet-500/40 shadow-sm'
                  : 'bg-violet-50 text-violet-800 border-violet-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>1. Kırılganlık Skorları · CFS v2.0 &amp; FRAIL</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cognition-pod')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'cognition-pod'
                ? isDark
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm'
                  : 'bg-sky-50 text-sky-800 border-sky-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>2. Mini-Cog &amp; Deliryum (POD) Koruması</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('geriatric-pharm')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'geriatric-pharm'
                ? isDark
                  ? 'bg-teal-500/20 text-teal-300 border-teal-500/40 shadow-sm'
                  : 'bg-teal-50 text-teal-800 border-teal-300 shadow-xs'
                : isDark
                  ? 'bg-slate-800/60 text-slate-400 border-slate-700/80 hover:text-slate-200'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Pill className="w-4 h-4" />
            <span>3. Beers İlaçları · Doz Ayarı &amp; Prehabilitasyon</span>
          </button>
        </div>
      </div>

      {/* ==================== SEKME 1: CFS v2.0 & FRAIL SKALASI ==================== */}
      {activeTab === 'frailty-scores' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sol: Araç Seçici + Puanlama */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-bold">Kırılganlık Tarama Aracını Seçin:</span>
                <div className="inline-flex rounded-lg border overflow-hidden text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSubTool('cfs')}
                    className={`px-3 py-1.5 cursor-pointer transition-colors ${
                      subTool === 'cfs'
                        ? 'bg-violet-600 text-white'
                        : isDark
                          ? 'bg-slate-900 text-slate-400'
                          : 'bg-white text-slate-600'
                    }`}
                  >
                    Rockwood CFS v2.0 (1–9)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTool('frail')}
                    className={`px-3 py-1.5 cursor-pointer transition-colors ${
                      subTool === 'frail'
                        ? 'bg-violet-600 text-white'
                        : isDark
                          ? 'bg-slate-900 text-slate-400'
                          : 'bg-white text-slate-600'
                    }`}
                  >
                    FRAIL Skalası (5 Soru)
                  </button>
                </div>
              </div>

              {subTool === 'cfs' ? (
                <>
                  <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                    <div>
                      <strong>2 Altın CFS Puanlama Kuralı (Rockwood 2020):</strong> (1) Hastayı bugünkü akut hastalığıyla (kalça kırığı/sepsis) değil, <strong>akut olaydan 2 hafta önceki bazal haliyle</strong> puanlayın! (2) <strong>&lt; 65 yaş</strong> veya stabil konjenital/izole engelliliği olan (örn. sağlıklı paraplejik) hastalarda tek başına geçerli değildir!
                    </div>
                  </div>

                  <div className="space-y-2">
                    {CFS_LEVELS.map((lvl) => {
                      const isSelected = cfsScore === lvl.score;
                      const badgeTone =
                        lvl.tier === 'non-frail'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : lvl.tier === 'vulnerable'
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-300';

                      return (
                        <button
                          key={lvl.score}
                          type="button"
                          onClick={() => setCfsScore(lvl.score)}
                          className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                            isSelected
                              ? isDark
                                ? 'bg-violet-500/20 border-violet-400 shadow-sm'
                                : 'bg-violet-50 border-violet-500 shadow-xs'
                              : isDark
                                ? 'bg-slate-800/40 border-slate-700/80 hover:border-slate-500'
                                : 'bg-white border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg font-mono font-black text-sm flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-violet-600 text-white' : badgeTone
                            }`}
                          >
                            {lvl.score}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-xs font-bold">{lvl.title}</span>
                              {lvl.score >= 5 && (
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300">
                                  Kırılgan (≥ 5)
                                </span>
                              )}
                            </div>
                            <p className={`text-[11px] mt-0.5 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                              {lvl.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${isDark ? 'bg-violet-500/10 border-violet-500/25 text-violet-200' : 'bg-violet-50 border-violet-200 text-violet-900'}`}>
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-violet-500" />
                    <div>
                      <strong>FRAIL Skalası (Morley 2012):</strong> Hiçbir cihaz/fiziksel test gerektirmeden poliklinikte 30 saniyede uygulanan 5 soruluk kırılganlık taramasıdır. <strong>0: Sağlam</strong> · <strong>1–2: Pre-frail</strong> · <strong>3–5: Kırılgan (Frail)</strong>.
                    </div>
                  </div>

                  {[
                    {
                      key: 'fatigue' as const,
                      letter: 'F',
                      title: 'Fatigue (Yorgunluk)',
                      question: 'Son 4 haftada zamanın çoğunda veya tamamında kendinizi yorgun hissettiniz mi?',
                    },
                    {
                      key: 'resistance' as const,
                      letter: 'R',
                      title: 'Resistance (Direnç / Merdiven)',
                      question: 'Yardım almadan ve dinlenmeden 10 basamak (1 kat) merdiven çıkmakta zorlanıyor musunuz?',
                    },
                    {
                      key: 'ambulation' as const,
                      letter: 'A',
                      title: 'Ambulation (Yürüme Mesafesi)',
                      question: 'Yardım almadan birkaç yüz metre (yaklaşık 1 blok) yürümekte zorlanıyor musunuz?',
                    },
                    {
                      key: 'illnesses' as const,
                      letter: 'I',
                      title: 'Illnesses (≥ 5 Kronik Hastalık)',
                      question: '≥ 5 kronik tanı var mı? (HT, DM, kanser, kronik akciğer, MI, KKY, anjina, astım, artrit, inme, KBH)',
                    },
                    {
                      key: 'lossOfWeight' as const,
                      letter: 'L',
                      title: 'Loss of Weight (> %5 Kilo Kaybı)',
                      question: 'Son 1 yılda istemsiz olarak vücut ağırlığınızın > %5’ini kaybettiniz mi?',
                    },
                  ].map((item) => {
                    const checked = frailItems[item.key];
                    return (
                      <label
                        key={item.key}
                        className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                          checked
                            ? isDark
                              ? 'bg-rose-500/15 border-rose-400 text-rose-100'
                              : 'bg-rose-50 border-rose-400 text-rose-950'
                            : isDark
                              ? 'bg-slate-800/50 border-slate-700 text-slate-200 hover:border-slate-500'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => setFrailItems((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                          className="accent-rose-600 mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              <span className="font-mono text-violet-500 mr-1.5">[{item.letter}]</span>
                              {item.title}
                            </span>
                            <span className="font-mono text-[11px] font-bold">{checked ? '+1' : '0'}</span>
                          </div>
                          <p className="text-[11px] opacity-80 mt-0.5">{item.question}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sağ: Dinamik Kırılganlık Sonuç Kartı & CPOC/BGS + ASA 2025 Aksiyon Planı */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`p-5 rounded-2xl border space-y-3 ${toneStyles[frailtyTier.tone].box}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">Kırılganlık Sonucu</span>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneStyles[frailtyTier.tone].badge}`}>
                    {frailtyTier.badge}
                  </span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className={`text-4xl font-black font-mono ${toneStyles[frailtyTier.tone].bigText}`}>
                    {subTool === 'cfs' ? `CFS ${cfsScore}` : `${frailScore} / 5`}
                  </span>
                  <span className="text-xs opacity-80">
                    {subTool === 'cfs' ? selectedCfs.title : isFrailtyPositive ? 'Kırılgan (≥ 3)' : isPreFrail ? 'Pre-Frail (1–2)' : 'Sağlam (0)'}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold leading-snug">{frailtyTier.title}</h3>
                <p className="text-xs leading-relaxed">{frailtyTier.summary}</p>

                <div className={`pt-2.5 border-t space-y-1.5 ${isDark ? 'border-slate-700/60' : 'border-black/10'}`}>
                  <div className="text-[11px] font-bold uppercase tracking-wide opacity-80">Perioperatif Aksiyon Planı:</div>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] leading-relaxed">
                    {frailtyTier.actions.map((act, idx) => (
                      <li key={idx}>{act}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Kırılganlık Neden Önemli? Klinik Etki Özeti */}
              <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-bold flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-violet-500" />
                  <span>Kırılganlığın Perioperatif Etkisi (Neden Kronolojik Yaştan Önemli?)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-mono font-extrabold text-rose-500 text-sm">2 – 4× ↑</div>
                    <div className="opacity-80 mt-0.5">30–90 günlük mortalite ve majör komplikasyon</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-mono font-extrabold text-amber-500 text-sm">2 – 3× ↑</div>
                    <div className="opacity-80 mt-0.5">Postoperatif deliryum (POD) ve bilişsel gerileme</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-mono font-extrabold text-indigo-500 text-sm">Bakımevi ↑</div>
                    <div className="opacity-80 mt-0.5">Eve bağımsız dönememe ve fonksiyonel kayıp</div>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="font-mono font-extrabold text-emerald-500 text-sm">Hedef Uyumu</div>
                    <div className="opacity-80 mt-0.5">Kırılganlık = ameliyat yasağı değil, ortak karar tetikleyicisidir!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 2: MİNİ-COG & POSTOPERATİF DELİRYUM (POD) ==================== */}
      {activeTab === 'cognition-pod' && (
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sol: İnteraktif Mini-Cog + POD Risk Kontrolü */}
            <div className="lg:col-span-7 space-y-4">
              {/* Mini-Cog Hesaplayıcı */}
              <div className={`p-4 rounded-xl border space-y-3.5 ${isDark ? 'bg-slate-800/50 border-slate-700/80' : 'bg-slate-50/70 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-sky-500" />
                    <span className="text-xs font-bold">Mini-Cog Bilişsel Tarama Testi (Borson 2000 · ~3 Dakika)</span>
                  </div>
                  <span
                    className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      isMiniCogPositive
                        ? toneStyles.rose.badge
                        : isMiniCogBorderline
                          ? toneStyles.amber.badge
                          : toneStyles.emerald.badge
                    }`}
                  >
                    Skor: {miniCogScore} / 5 {isMiniCogPositive ? '(POZİTİF ≤ 2!)' : isMiniCogBorderline ? '(Sınırda · 3/5)' : '(Normal 4–5)'}
                  </span>
                </div>

                <p className="text-[11px] opacity-80 leading-relaxed">
                  <strong>Uygulama:</strong> (1) Hastaya 3 alakasız kelime söyleyip tekrar ettirin (örn. <em>Elma · Masa · Para</em>). (2) Boş bir daireye <strong>“11’i 10 geçe”</strong> saat çizmesini isteyin. (3) Ardından 3 kelimeyi hatırlamasını isteyin. <span className="opacity-90">(Klasik Borson eşiği <strong>≤ 2</strong> kesin pozitif; <strong>Culley 2017</strong> perioperatif yüksek duyarlılık taramasında <strong>≤ 3</strong> de dikkat eşiği olarak kullanılır.)</span>
                </p>

                {/* 3 Kelime Hatırlama */}
                <div>
                  <div className="text-[11px] font-bold mb-1.5">A. 3 Kelime Hatırlama (Her doğru kelime +1 puan):</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setMiniCogRecall(val)}
                        className={`p-2 rounded-lg border text-xs font-bold cursor-pointer text-center ${
                          miniCogRecall === val
                            ? isDark
                              ? 'bg-sky-500/25 border-sky-400 text-sky-200'
                              : 'bg-sky-600 border-sky-600 text-white'
                            : isDark
                              ? 'bg-slate-900 border-slate-700 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {val} Kelime (+{val})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Saat Çizme Testi */}
                <div>
                  <div className="text-[11px] font-bold mb-1.5">B. Saat Çizme Testi (Tüm 1–12 sayılar doğru sırada + akrep/yelkovan 11:10’da):</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMiniCogClockNormal(true)}
                      className={`p-2.5 rounded-lg border text-xs font-bold cursor-pointer text-center ${
                        miniCogClockNormal
                          ? isDark
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : 'bg-emerald-600 border-emerald-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      Normal Saat Çizimi (+2 puan)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMiniCogClockNormal(false)}
                      className={`p-2.5 rounded-lg border text-xs font-bold cursor-pointer text-center ${
                        !miniCogClockNormal
                          ? isDark
                            ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                            : 'bg-rose-600 border-rose-600 text-white'
                          : isDark
                            ? 'bg-slate-900 border-slate-700 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      Anormal / Çizemedi (0 puan)
                    </button>
                  </div>
                </div>
              </div>

              {/* POD Risk Faktörleri Kontrolü */}
              <div className={`p-4 rounded-xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">Ek Postoperatif Deliryum (POD) Risk Faktörleri (ESAIC 2024)</span>
                  <span className="text-[11px] font-mono font-bold text-amber-500">Toplam {podRiskCount} risk</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { key: 'ageOver65' as const, label: 'Yaş ≥ 65 (özellikle > 75)' },
                    { key: 'priorDeliriumDementia' as const, label: 'Bilinen Demans veya Önceki POD' },
                    { key: 'sensoryImpairment' as const, label: 'Görme veya İşitme Kaybı' },
                    { key: 'polypharmacyCns' as const, label: 'Polifarmasi / BZD / Antikolinerjik' },
                    { key: 'emergencyMajorSurgery' as const, label: 'Acil Cerrahi / Kalça Kırığı / KVC-Vasküler' },
                    { key: 'alcoholOrDepression' as const, label: 'Alkol Kullanımı / Depresyon / Uyku Bozukluğu' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer ${
                        podRisks[item.key]
                          ? isDark
                            ? 'bg-amber-500/15 border-amber-400 text-amber-200'
                            : 'bg-amber-50 border-amber-300 text-amber-900'
                          : isDark
                            ? 'bg-slate-900/70 border-slate-800 text-slate-300'
                            : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={podRisks[item.key]}
                        onChange={() => setPodRisks((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                        className="accent-amber-500"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Sağ: 2025 ASA & 2024 ESAIC Kanıta Dayalı POD Önleme Paketi */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`p-5 rounded-2xl border space-y-2.5 ${toneStyles[isMiniCogPositive || podRiskCount >= 2 ? 'rose' : podRiskCount === 1 ? 'amber' : 'emerald'].box}`}>
                <span className={`inline-block text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${toneStyles[isMiniCogPositive || podRiskCount >= 2 ? 'rose' : podRiskCount === 1 ? 'amber' : 'emerald'].badge}`}>
                  {isMiniCogPositive ? 'YÜKSEK POD RİSKİ — MİNİ-COG POZİTİF' : podRiskCount >= 2 ? 'ARTMIŞ POD RİSKİ' : 'DÜŞÜK / STANDART POD RİSKİ'}
                </span>
                <h3 className="text-sm font-extrabold">
                  {isMiniCogPositive
                    ? 'Bilişsel Bozukluk Şüphesi (Mini-Cog ≤ 2) — Çok Bileşenli POD Paketi Şart!'
                    : podRiskCount >= 2
                      ? 'Çoklu POD Risk Faktörü — Proaktif Beyin Sağlığı Protokolü Uygula'
                      : 'Bazal Bilişsel Tarama Normal — Standart Deliryum Koruması'}
                </h3>
                <p className="text-xs leading-relaxed">
                  <strong>ESAIC 2024 &amp; ASA 2025:</strong> Postoperatif deliryum vakalarının <strong>%30–40’ı önlenebilir!</strong> En güçlü kanıt (<em>Güçlü Öneri</em>) çok bileşenli <strong>non-farmakolojik önleme</strong> ve gereksiz derin anestezi / benzodiazepinden kaçınmaktır.
                </p>
              </div>

              {/* ASA 2025 & ESAIC 2024 Anestezi Tekniği Mit Kırıcıları */}
              <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
                <div className="text-xs font-bold flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-sky-500" />
                  <span>ASA 2025 &amp; ESAIC 2024 — Anestezi Seçimi &amp; Beyin Koruması</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-sky-500">Nöraksiyel vs Genel Anestezi (ASA 2025 Güçlü Öneri):</strong> İkisi de uygundur! Nöraksiyel anestezinin POD’u genel anesteziye göre tek başına azalttığı <strong>kanıtlanmamıştır</strong> (ortak karar ile seçilir).
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-indigo-500">TIVA vs Volatil + İşlenmiş EEG (ESAIC 2024):</strong> TIVA ile inhalasyon arasında POD açısından kesin üstünlük yoktur; ancak <strong>işlenmiş EEG (BIS/SedLine/DSA) ile burst supresyondan kaçınmak</strong> önerilir!
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-amber-500">Deksmedetomidin (ASA 2025 &amp; ESAIC 2024):</strong> POD riskini azaltabilir (özellikle KVC/yüksek riskte), ancak yaşlı hastada <strong>bradikardi ve hipotansiyon</strong> riskiyle dengelenmelidir.
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
                    <strong>Non-Farmakolojik Çok Bileşenli Paket (Güçlü Öneri):</strong> Gözlük &amp; işitme cihazını derlenme odasında hemen tak · Aile/refakatçi katılımı · Gece ışığı/gürültüyü azalt · Ağrıyı iyi kontrol et · İdrar sondasını erken çek · İlk gün mobilize et!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SEKME 3: BEERS İLAÇLARI · DOZ AYARI & PREHABİLİTASYON ==================== */}
      {activeTab === 'geriatric-pharm' && (
        <div className="p-5 sm:p-6 space-y-6">
          {/* Beers Kaçınılacak İlaçlar */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              <h3 className="text-sm font-bold">
                Kırılgan &amp; Yaşlı Hastada Kaçınılması Gereken Perioperatif İlaçlar (AGS Beers 2023 · ASA 2025 · ESAIC 2024)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                {
                  drug: 'Benzodiazepinler (Midazolam, Diazepam, Lorazepam)',
                  risk: 'Güçlü POD tetikleyicisi, uzamış sedasyon, düşme ve solunum depresyonu!',
                  alt: 'Rutin premedikasyon YAPMA! Anksiyetede sözel güvence; gerekirse çok düşük titre doz.',
                },
                {
                  drug: 'Santral Antikolinerjikler (Skopolamin, Atropin, Difenhidramin, Prometazin)',
                  risk: 'Santral kolinerjik blokajla ani hiperaktif/hipoaktif deliryum ve üriner retansiyon!',
                  alt: 'PONV’de Ondansetron + Deksametazon; bradikardide gerekirse Glikopirolat (KBB’yi geçmez!).',
                },
                {
                  drug: 'Meperidin (Petidin)',
                  risk: 'Normeperidin metaboliti yaşlı böbrekte birikir → nörotoksisite, deliryum ve nöbet!',
                  alt: 'Multimodal Parasetamol + rejyonal blok + düşük titre Fentanil / Oksikodon.',
                },
                {
                  drug: 'Yüksek Doz Gabapentinoidler (Gabapentin / Pregabalin)',
                  risk: 'Yaşlıda sedasyon, baş dönmesi, düşme ve opioid ile sinerjik solunum depresyonu!',
                  alt: 'Rutin başlama; kronik kullanıyorsa ani kesme (yoksunluk!) ama dozu azalt.',
                },
                {
                  drug: 'Sistemik NSAİİ’ler (Ketorolak, Diklofenak, İbuprofen)',
                  risk: 'Yaşlı/kırılgan böbrekte AKI, GİS kanaması, sıvı retansiyonu ve KKY alevlenmesi!',
                  alt: 'IV/PO Parasetamol + yara infiltrasyonu / periferik sinir bloğu.',
                },
                {
                  drug: 'Metoklopramid & 1. Kuşak Antihistaminikler / Tramadol',
                  risk: 'Ekstrapiramidal semptomlar, hipoglisemi/serotonerjik etki ve deliryum eşiğinde düşüş!',
                  alt: '5-HT3 antagonistleri (Ondansetron) ve düşük doz non-delirojenik analjezi.',
                },
              ].map((item) => (
                <div
                  key={item.drug}
                  className={`p-3.5 rounded-xl border space-y-1.5 ${
                    isDark ? 'bg-rose-500/10 border-rose-500/30 text-rose-100' : 'bg-rose-50/70 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="font-bold text-xs text-rose-600 dark:text-rose-300">{item.drug}</div>
                  <p className="text-[11px] leading-relaxed">{item.risk}</p>
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 pt-1 border-t border-rose-500/20">
                    Alternatif: {item.alt}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Geriatrik Doz Azaltma Tablosu + Prehabilitasyon */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-500" />
                <h4 className="text-xs font-bold uppercase tracking-wide">Geriatrik / Kırılgan Anestezik Doz Ayarı</h4>
              </div>
              <div className="space-y-2 text-[11px]">
                {[
                  { agent: 'Propofol İndüksiyon', rule: 'Dozu %30–50 azalt (1,0–1,5 mg/kg veya TCI düşük hedef) ve YAVAŞ ver — kol–beyin dolaşım süresi uzadığından bolus üstüne bolus yapma!' },
                  { agent: 'İnhalasyon (Sevofluran / Desfluran)', rule: '40 yaşından sonra her dekatta MAC ~%6 azalır (80 yaşında ~%25–30 daha düşük MAC; yaş-uyarlı MAC + BIS/DSA kullan!).' },
                  { agent: 'Opioidler (Fentanil / Remifentanil)', rule: 'Başlangıç dozlarını %30–50 azalt; kısa etkili ajanlar ve rejyonal blokla opioid yükünü minimumda tut.' },
                  { agent: 'Nöromusküler Blokerler (NMB)', rule: 'Hepatik/renal klirens azalır (Sisatraküryum veya Roküronyum + Sugammadeks avantajlı); kantitatif TOF (TOFR ≥ 0,95) zorunlu!' },
                  { agent: 'Lokal Anestezikler & Nöraksiyel', rule: 'Spinal/epidural yayılım artar, doz gereksinimi ~%20–30 azalır; hipotansiyon için proaktif vazopresör hazır tut.' },
                ].map((row) => (
                  <div key={row.agent} className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <strong className="text-teal-600 dark:text-teal-400">{row.agent}: </strong>
                    <span>{row.rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-4 rounded-2xl border space-y-2.5 ${isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <h4 className="text-xs font-bold uppercase tracking-wide">Prehabilitasyon &amp; Bütüncül Geriatrik Optimizasyon (CPOC/BGS)</h4>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-emerald-500">1. Nütrisyon &amp; Sarkopeni:</strong> Serum albümin &lt; 3,0 g/dL veya son 6 ayda &gt; %10 kilo kaybında yüksek proteinli oral destek (1,2–1,5 g/kg/gün) ve diyetisyen desteği.
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-sky-500">2. Egzersiz Prehabilitasyonu:</strong> Elektif majör cerrahi öncesi 2–4 haftalık aerobik + direnç + inspiratuar kas eğitimi (IMT) fonksiyonel toparlanmayı hızlandırır.
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <strong className="text-amber-500">3. Anemi &amp; Polifarmasi Ayıklama (Deprescribing):</strong> Pre-op demir eksikliği anemisinde IV demir; gereksiz antikolinerjik/sedatif ilaçların azaltılması.
                </div>
                <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-violet-500/10 border-violet-500/30 text-violet-200' : 'bg-violet-50 border-violet-200 text-violet-900'}`}>
                  <strong>4. Hasta Odaklı Hedefler (Shared Decision-Making):</strong> Yaşlı hastalar için en önemli sonuç genellikle sadece “hayatta kalmak” değil, <strong>bağımsızlığını ve bilişini koruyarak eve dönebilmektir</strong> — cerrahi karar bu beklentiyle hizalanmalıdır!
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portal İçi Çapraz Bağlantılar */}
      <div className={`px-5 sm:px-6 py-4 border-t ${isDark ? 'border-slate-800 bg-slate-900/40' : 'border-slate-100 bg-slate-50/60'}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`text-[11px] font-bold mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            İlgili Portal Araçları:
          </span>
          {quickLinks.map((lnk) => {
            const isDrug = lnk.toolId === 'treatments' && lnk.subId;
            const href = isDrug
              ? buildHashHref('tedavi', lnk.subId!)
              : buildHashHref('arac', lnk.toolId, lnk.subId);
            return (
              <PortalLink
                key={`${lnk.toolId}-${lnk.subId || ''}`}
                href={href}
                onNavigate={() =>
                  isDrug
                    ? updateHashRoute('tedavi', lnk.subId!)
                    : updateHashRoute('arac', lnk.subId ? `${lnk.toolId}&sub=${lnk.subId}` : lnk.toolId)
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                  isDark
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-violet-500/50 hover:text-violet-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-violet-400 hover:text-violet-700'
                }`}
              >
                <span className="opacity-60 font-mono text-[10px]">{lnk.badge}</span>
                <span>{lnk.label}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </PortalLink>
            );
          })}
        </div>
      </div>

      {/* Literatür & Kaynaklar Akordeonu */}
      <div className={`px-5 sm:px-6 py-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
        <button
          type="button"
          onClick={() => setShowLiterature((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer py-1"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-violet-500" />
            <span>Kılavuzlar &amp; Doğrulanmış Literatür Kaynakları (7)</span>
          </span>
          {showLiterature ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showLiterature && (
          <ul className={`mt-3 space-y-1.5 text-[11px] leading-relaxed list-disc pl-5 pb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <li>
              <strong>Sieber F, McIsaac DI, Deiner S, et al.</strong> 2025 American Society of Anesthesiologists Practice Advisory for Perioperative Care of Older Adults Scheduled for Inpatient Surgery. <em>Anesthesiology.</em> 2025;142(1):22–51.
            </li>
            <li>
              <strong>Aldecoa C, Bettelli G, Bilotta F, et al.</strong> Update of the European Society of Anaesthesiology and Intensive Care Medicine guideline on postoperative delirium in adult patients. <em>Eur J Anaesthesiol.</em> 2024;41(2):81–108.
            </li>
            <li>
              <strong>Rockwood K, Theou O.</strong> Using the Clinical Frailty Scale in Allocating Scarce Health Care Resources (CFS Version 2.0). <em>Can Geriatr J.</em> 2020;23(3):210–215.
            </li>
            <li>
              <strong>Morley JE, Malmstrom TK, Miller DK.</strong> A simple frailty questionnaire (FRAIL) predicts outcomes in middle aged African Americans. <em>J Nutr Health Aging.</em> 2012;16(7):601–608.
            </li>
            <li>
              <strong>Borson S, Scanlan J, Brush M, Vitaliano P, Dokmak A.</strong> The mini-cog: a cognitive “vital signs” measure for dementia screening in multi-lingual elderly. <em>Int J Geriatr Psychiatry.</em> 2000;15(11):1021–1027.
            </li>
            <li>
              <strong>American Geriatrics Society 2023 Beers Criteria® Update Expert Panel.</strong> American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. <em>J Am Geriatr Soc.</em> 2023;71(7):2052–2081.
            </li>
            <li>
              <strong>Centre for Perioperative Care (CPOC) &amp; British Geriatrics Society (BGS).</strong> Guideline for Perioperative Care for People Living with Frailty Undergoing Elective and Emergency Surgery. 2021.
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default FrailtyGeriatricEvaluation;
