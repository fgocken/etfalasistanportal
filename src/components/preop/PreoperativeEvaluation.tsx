import React from 'react';
import { 
  ClipboardCheck, 
  Heart, 
  ShieldAlert, 
  ArrowLeft, 
  ChevronRight, 
  Sparkles,
  Info,
  Layers,
  BookOpen,
  CheckCircle2,
  Clock,
  Footprints,
  Coffee,
  Baby,
  Moon,
  Calculator,
  CalendarX2,
  Droplets,
  Wind,
  Brain
} from 'lucide-react';
import { CardiacRiskEvaluation } from './CardiacRiskEvaluation';
import { AsaClassification } from '../asa/AsaClassification';
import { DasiCalculator } from './DasiCalculator';
import { StopBangCalculator } from './StopBangCalculator';
import { PulmonaryRiskCalculator } from './PulmonaryRiskCalculator';
import { FrailtyGeriatricEvaluation } from './FrailtyGeriatricEvaluation';
import { AdultFastingInfographic } from '../infographics/AdultFastingInfographic';
import { PediatricFastingInfographic } from '../infographics/PediatricFastingInfographic';
import { SurgicalCancellationMatrixInfographic } from '../infographics/SurgicalCancellationMatrixInfographic';
import { PerioperativeAntithromboticMatrixInfographic } from '../infographics/PerioperativeAntithromboticMatrixInfographic';
import { WeightFluidCalculator } from '../calculator/WeightFluidCalculator';
import { PortalLink } from '../common/PortalLink';
import { useHashSubRoute } from '../../hooks/useHashSubRoute';

interface PreoperativeEvaluationProps {
  isDark: boolean;
  initialTool?: PreopToolId | null;
  onOpenGastricUsg?: () => void;
}

export type PreopToolId = 'cancellation-matrix' | 'antithrombotic-matrix' | 'pulmonary-risk' | 'mace' | 'frailty-geriatric' | 'stop-bang' | 'dasi' | 'asa' | 'adult-fasting' | 'pediatric-fasting' | 'weight-fluid';
const VALID_PREOP_TOOL_IDS: readonly PreopToolId[] = ['cancellation-matrix', 'antithrombotic-matrix', 'pulmonary-risk', 'mace', 'frailty-geriatric', 'stop-bang', 'dasi', 'asa', 'adult-fasting', 'pediatric-fasting', 'weight-fluid'];

interface PreopCardItem {
  id: PreopToolId;
  title: string;
  badge: string;
  category: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBgDark: string;
  iconBgLight: string;
  iconColorDark: string;
  iconColorLight: string;
  borderHoverDark: string;
  borderHoverLight: string;
  highlightsHeader: string;
  highlights: { label: string; value: string; colorClass: string; bgClass: string; borderClass: string }[];
}

const PREOP_CARDS: PreopCardItem[] = [
  {
    id: 'cancellation-matrix',
    title: 'Ameliyat Erteleme & İptal Kriterleri Karar Matrisi',
    badge: '30 Kriter · 4 Aciliyet',
    category: 'Karar Destek & Erteleme Eşikleri',
    shortDesc: '6 organ sistemi ve 30 klinik kriter için kılavuz eşikleri, fizyopatolojik gerekçeler, salon incileri, 4 kademeli AHA/ACC 2024 aciliyet eylem planı ve çoklu bulgu vaka özeti.',
    icon: CalendarX2,
    iconBgDark: 'bg-rose-500/15',
    iconBgLight: 'bg-rose-50',
    iconColorDark: 'text-rose-400',
    iconColorLight: 'text-rose-600',
    borderHoverDark: 'hover:border-rose-500/40',
    borderHoverLight: 'hover:border-rose-400',
    highlightsHeader: 'Karar Kademeleri & Modüller:',
    highlights: [
      { label: 'Kesin Erteleme', value: '19 Kriter', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'Optimizasyon', value: '7 Kriter', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'İptal Değil', value: '4 Kriter', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' },
      { label: 'Çoklu Vaka', value: 'Not Kopyala', colorClass: 'text-teal-700 dark:text-teal-300', bgClass: 'bg-teal-500/10', borderClass: 'border-teal-500/30' }
    ]
  },
  {
    id: 'antithrombotic-matrix',
    title: 'Perioperatif Antitrombotik & Rejyonel Anestezi Matrisi',
    badge: 'ASRA 2025 · ESAIC 2022',
    category: 'Antikoagülan, Antiagregan & Blok Güvenliği',
    shortDesc: '18 ajan için Nöraksiyel, Derin ve Yüzeyel Sinir Blokları 3-sütunlu matrisi (Pre-Hold · Indwelling Catheter · Post-Restart), CrCl uyarlaması ve PAUSE/ACCP cerrahi kesme süreleri.',
    icon: Droplets,
    iconBgDark: 'bg-teal-500/15',
    iconBgLight: 'bg-teal-50',
    iconColorDark: 'text-teal-400',
    iconColorLight: 'text-teal-600',
    borderHoverDark: 'hover:border-teal-500/40',
    borderHoverLight: 'hover:border-teal-400',
    highlightsHeader: 'Kapsanan Alanlar:',
    highlights: [
      { label: 'Rejyonel 3-Sütun', value: 'Pre · Kateter · Post', colorClass: 'text-teal-700 dark:text-teal-300', bgClass: 'bg-teal-500/10', borderClass: 'border-teal-500/30' },
      { label: 'Blok Ayrımı', value: 'Nöro · Derin · Yüzeyel', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'Cerrahi Risk', value: 'PAUSE · BRIDGE', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Renal Profil', value: 'CrCl Uyarlamalı', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' }
    ]
  },
  {
    id: 'pulmonary-risk',
    title: 'Preoperatif Pulmoner Risk & Solunum Değerlendirmesi',
    badge: 'ARISCAT · ERS/ESTS 2025',
    category: 'Pulmoner Risk · Torasik & SFT',
    shortDesc: 'Göğüs dışı cerrahide interaktif ARISCAT PPC hesaplayıcı & önleme paketi, akciğer rezeksiyonunda ppoFEV₁/ppoDLCO & ThRCRI (ACCP/ERS-ESTS 2025) ve SFT/DLCO/AKG/sigara kuralları.',
    icon: Wind,
    iconBgDark: 'bg-sky-500/15',
    iconBgLight: 'bg-sky-50',
    iconColorDark: 'text-sky-400',
    iconColorLight: 'text-sky-600',
    borderHoverDark: 'hover:border-sky-500/40',
    borderHoverLight: 'hover:border-sky-400',
    highlightsHeader: '3 Klinik Modül & Eşikler:',
    highlights: [
      { label: 'ARISCAT', value: '<26 · 26–44 · ≥45', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'Rezeksiyon', value: 'ppoFEV₁ & DLCO', colorClass: 'text-indigo-700 dark:text-indigo-300', bgClass: 'bg-indigo-500/10', borderClass: 'border-indigo-500/30' },
      { label: 'ERS/ESTS 25', value: 'VO₂ <12 · ThRCRI', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'SFT & Sigara', value: 'Karar Matrisi', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  },
  {
    id: 'stop-bang',
    title: 'STOP-BANG · OSAS & OHS Değerlendirmesi',
    badge: '2-Step · SASM / ASA',
    category: 'Uyku Apnesi & Solunum Riski',
    shortDesc: '8 soruluk STOP-BANG hesaplayıcı (2-Step yükseltme + venöz HCO₃⁻ OHS taraması), OSAS & OHS tanı kriterleri, patofizyoloji ve ASA/SASM/ATS perioperatif yönetim rehberi.',
    icon: Moon,
    iconBgDark: 'bg-indigo-500/15',
    iconBgLight: 'bg-indigo-50',
    iconColorDark: 'text-indigo-400',
    iconColorLight: 'text-indigo-600',
    borderHoverDark: 'hover:border-indigo-500/40',
    borderHoverLight: 'hover:border-indigo-400',
    highlightsHeader: 'Tarama & Klinik Eşikler:',
    highlights: [
      { label: 'Yüksek Risk', value: '≥ 5 veya 2-Step', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'OHS Tarama', value: 'HCO₃⁻ ≥ 27', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'OSAS Tanı', value: 'AHI ≥ 15 / 5+', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'Rehber', value: 'SASM · ASA · ATS', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  },
  {
    id: 'mace',
    title: 'Preoperatif Kardiyak Risk & Kardiyovasküler Değerlendirme',
    badge: 'AHA 2024 · EACTS 2024',
    category: 'Kardiyak Risk · KVC & Stent',
    shortDesc: 'Kalp dışı cerrahide AHA/ACC 2024 & ESC 2022 karar motoru + RCRI/Gupta MICA, açık kalp cerrahisi (EACTS/ERAS 2024) hazırlık rehberi, EKG/EKO/MINS & stent bekleme süreleri ve kronik CV ilaçlar.',
    icon: Heart,
    iconBgDark: 'bg-rose-500/15',
    iconBgLight: 'bg-rose-50',
    iconColorDark: 'text-rose-400',
    iconColorLight: 'text-rose-600',
    borderHoverDark: 'hover:border-rose-500/40',
    borderHoverLight: 'hover:border-rose-400',
    highlightsHeader: '4 Klinik Modül & Kılavuzlar:',
    highlights: [
      { label: 'Kalp Dışı', value: 'RCRI · Gupta · AHA 24', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'Açık Kalp', value: 'EACTS · ERAS 2024', colorClass: 'text-indigo-700 dark:text-indigo-300', bgClass: 'bg-indigo-500/10', borderClass: 'border-indigo-500/30' },
      { label: 'Tetkik/Stent', value: 'MINS · 60g / 3–12a', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'İlaç & CIED', value: 'STOP-or-NOT · SGLT2', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  },
  {
    id: 'frailty-geriatric',
    title: 'Preoperatif Kırılganlık (Frailty) & Geriatrik Değerlendirme',
    badge: 'ASA 2025 · ESAIC 2024',
    category: 'Kırılganlık · Biliş & Deliryum',
    shortDesc: 'Rockwood CFS v2.0 (1–9) & FRAIL skalası, Mini-Cog bilişsel tarama, 2025 ASA / 2024 ESAIC Postoperatif Deliryum (POD) koruması, AGS Beers ilaçları ve geriatrik doz ayarı.',
    icon: Brain,
    iconBgDark: 'bg-violet-500/15',
    iconBgLight: 'bg-violet-50',
    iconColorDark: 'text-violet-400',
    iconColorLight: 'text-violet-600',
    borderHoverDark: 'hover:border-violet-500/40',
    borderHoverLight: 'hover:border-violet-400',
    highlightsHeader: '3 Geriatrik Modül & Eşikler:',
    highlights: [
      { label: 'Kırılganlık', value: 'CFS ≥ 5 · FRAIL ≥ 3', colorClass: 'text-violet-700 dark:text-violet-300', bgClass: 'bg-violet-500/10', borderClass: 'border-violet-500/30' },
      { label: 'Biliş / POD', value: 'Mini-Cog ≤ 2 · BIS', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'Beers / İlaç', value: 'BZD · Antikol. ❌', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'Doz & Prehab', value: 'MAC ↓ · %30–50 ↓', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  },
  {
    id: 'dasi',
    title: 'Duke Activity Status Index (DASI)',
    badge: 'METs · VO₂peak',
    category: 'Fonksiyonel Kapasite',
    shortDesc: '12 soruluk yapılandırılmış fiziksel aktivite anketiyle objektif DASI skoru, tahmini VO₂peak (mL/kg/dk) ve METs hesabı; METS Çalışması (≤34) perioperatif risk analizi.',
    icon: Footprints,
    iconBgDark: 'bg-cyan-500/15',
    iconBgLight: 'bg-cyan-50',
    iconColorDark: 'text-cyan-400',
    iconColorLight: 'text-cyan-700',
    borderHoverDark: 'hover:border-cyan-500/40',
    borderHoverLight: 'hover:border-cyan-400',
    highlightsHeader: 'Klinik Parametreler ve Eşikler:',
    highlights: [
      { label: 'Skor Aralığı', value: '0 – 58.20 Puan', colorClass: 'text-cyan-700 dark:text-cyan-300', bgClass: 'bg-cyan-500/10', borderClass: 'border-cyan-500/30' },
      { label: '4.0 MET Eşiği', value: 'DASI ≈ 10.23', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'METS Risk Eşiği', value: 'DASI ≤ 34 Puan', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Kanıt', value: 'Hlatky · Lancet 2018', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  },
  {
    id: 'asa',
    title: 'ASA Fiziksel Durum Sınıflaması',
    badge: 'ASA I – VI · 2025/2026',
    category: 'Sistemik Sağlık Durumu',
    shortDesc: 'Amerikan Anesteziyologlar Derneği resmi tanımları, yetişkin, pediatrik ve obstetrik klinik örnekleri, acil cerrahi (ASA-E) eki ve en güncel resmi konsensüs tablosu.',
    icon: ShieldAlert,
    iconBgDark: 'bg-emerald-500/15',
    iconBgLight: 'bg-emerald-50',
    iconColorDark: 'text-emerald-400',
    iconColorLight: 'text-emerald-600',
    borderHoverDark: 'hover:border-emerald-500/40',
    borderHoverLight: 'hover:border-emerald-400',
    highlightsHeader: 'Kapsanan Alanlar:',
    highlights: [
      { label: 'Resmi Tanım', value: 'ASA I – ASA VI', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' },
      { label: 'Örnek Gruplar', value: 'Erişkin · Pediatri · Gebe', colorClass: 'text-teal-700 dark:text-teal-300', bgClass: 'bg-teal-500/10', borderClass: 'border-teal-500/30' },
      { label: 'Acil Eki', value: 'ASA-E Kriterleri', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Geçerlilik', value: '2025/2026 Güncel', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' }
    ]
  },
  {
    id: 'adult-fasting',
    title: 'Erişkin Preoperatif Açlık Kılavuzu (2 - 6 - 8 Kuralı)',
    badge: 'ASA 2023 · GLP-1 2024',
    category: 'Preop Açlık & Aspirasyon',
    shortDesc: 'Berrak sıvılar (2 sa), hafif öğün (6 sa), ağır/yağlı yemekler (8 sa), sakız çiğneme (vaka ertelenmez) ve Multisociety 2024 GLP-1 risk bazlı (24 sa sıvı diyet) yaklaşımı.',
    icon: Coffee,
    iconBgDark: 'bg-emerald-500/15',
    iconBgLight: 'bg-emerald-50',
    iconColorDark: 'text-emerald-400',
    iconColorLight: 'text-emerald-600',
    borderHoverDark: 'hover:border-emerald-500/40',
    borderHoverLight: 'hover:border-emerald-400',
    highlightsHeader: 'Açlık Pencereleri:',
    highlights: [
      { label: 'Berrak Sıvı', value: '2 Saat', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' },
      { label: 'Hafif Öğün', value: '6 Saat', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Ağır / Et', value: '8 Saat', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' },
      { label: 'Sakız', value: 'İptal Yok', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' }
    ]
  },
  {
    id: 'pediatric-fasting',
    title: 'Pediatrik Preoperatif Açlık Kılavuzu (6 - 4 - 3 - 1 Kuralı)',
    badge: 'ESAIC 2022 · ESPA',
    category: 'Pediatri & Preop Açlık',
    shortDesc: 'Çocuklarda dehidratasyon, hipoglisemi ve ajitasyonu önleyen modern 6-4-3-1 açlık standardı: Berrak sıvılar 1 sa, anne sütü 3 sa, mama 4 sa, katı 6 sa.',
    icon: Baby,
    iconBgDark: 'bg-amber-500/15',
    iconBgLight: 'bg-amber-50',
    iconColorDark: 'text-amber-400',
    iconColorLight: 'text-amber-600',
    borderHoverDark: 'hover:border-amber-500/40',
    borderHoverLight: 'hover:border-amber-400',
    highlightsHeader: 'Pediatrik 6-4-3-1:',
    highlights: [
      { label: 'Berrak Sıvı', value: '1 Saat', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' },
      { label: 'Anne Sütü', value: '3 Saat', colorClass: 'text-teal-700 dark:text-teal-300', bgClass: 'bg-teal-500/10', borderClass: 'border-teal-500/30' },
      { label: 'Bebek Maması', value: '4 Saat', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Katı / İnek Sütü', value: '6 Saat', colorClass: 'text-rose-700 dark:text-rose-300', bgClass: 'bg-rose-500/10', borderClass: 'border-rose-500/30' }
    ]
  },
  {
    id: 'weight-fluid',
    title: 'Doz Ağırlığı, TV & 4-2-1 Sıvı',
    badge: 'IBW · PBW · AdjBW · 4-2-1',
    category: 'Antropometri · Ventilasyon & Sıvı',
    shortDesc: 'İdeal Kilo (IBW Devine), Öngörülen Kilo (PBW ARDSnet), VKİ/BMI, Düzeltilmiş Kilo (AdjBW), Koruyucu Tidal Volüm (6–8 & 4–6 mL/kg) ve Holliday-Segar 4-2-1 İdame Sıvı hızı.',
    icon: Calculator,
    iconBgDark: 'bg-teal-500/15',
    iconBgLight: 'bg-teal-50',
    iconColorDark: 'text-teal-400',
    iconColorLight: 'text-teal-600',
    borderHoverDark: 'hover:border-teal-500/40',
    borderHoverLight: 'hover:border-teal-400',
    highlightsHeader: 'Hesaplanan Parametreler:',
    highlights: [
      { label: 'IBW / PBW', value: 'Devine · ARDSnet', colorClass: 'text-teal-700 dark:text-teal-300', bgClass: 'bg-teal-500/10', borderClass: 'border-teal-500/30' },
      { label: 'Obezite', value: 'VKİ & AdjBW', colorClass: 'text-amber-700 dark:text-amber-300', bgClass: 'bg-amber-500/10', borderClass: 'border-amber-500/30' },
      { label: 'Tidal Volüm', value: '6–8 / 4–6 mL/kg', colorClass: 'text-sky-700 dark:text-sky-300', bgClass: 'bg-sky-500/10', borderClass: 'border-sky-500/30' },
      { label: 'İdame Sıvı', value: '4-2-1 Kuralı', colorClass: 'text-emerald-700 dark:text-emerald-300', bgClass: 'bg-emerald-500/10', borderClass: 'border-emerald-500/30' }
    ]
  }
];

export const PreoperativeEvaluation: React.FC<PreoperativeEvaluationProps> = ({ isDark, initialTool = null, onOpenGastricUsg }) => {
  const {
    activeSubId: activeToolId,
    selectSub: handleSelectTool,
    clearSub: handleClearTool,
    getSubHref
  } = useHashSubRoute<PreopToolId>('preop', initialTool, VALID_PREOP_TOOL_IDS);

  const selectedTool = PREOP_CARDS.find(card => card.id === activeToolId);

  return (
    <div className="space-y-6">
      {/* Üst Navigasyon & Modül Başlığı */}
      <div className={`rounded-2xl border p-5 sm:p-6 transition-all ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {activeToolId ? (
              <PortalLink
                href={getSubHref(null)}
                onNavigate={handleClearTool}
                className={`p-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-center ${
                  isDark 
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700' 
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
                title="Tüm Preoperatif Araçlara Dön"
              >
                <ArrowLeft className="w-5 h-5 text-blue-500" />
              </PortalLink>
            ) : (
              <div className={`p-2.5 rounded-xl ${
                isDark ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20' : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}>
                <ClipboardCheck className="w-6 h-6" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className={`text-lg sm:text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {activeToolId ? selectedTool?.title : 'Preoperatif Değerlendirme'}
                </h2>
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                  isDark ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30' : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}>
                  {activeToolId ? selectedTool?.category : 'Klinik Karar Destek'}
                </span>
              </div>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {activeToolId 
                  ? 'Araçlar listesine dönmek için sol üstteki geri butonuna tıklayabilirsiniz.'
                  : 'Şişli Hamidiye Etfal EAH Anestezi ve Reanimasyon Kliniği Preoperatif Hasta Değerlendirme & Risk Araçları'
                }
              </p>
            </div>
          </div>

          {activeToolId && (
            <PortalLink
              href={getSubHref(null)}
              onNavigate={handleClearTool}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer self-start sm:self-auto ${
                isDark 
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-xs'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-blue-500" />
              <span>Tüm Preoperatif Araçlara Dön</span>
            </PortalLink>
          )}
        </div>
      </div>

      {/* GÖRÜNÜM 1: Preoperatif Araçlar Galerisi (Kartlar Görünümü) */}
      {!activeToolId && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>Kullanmak istediğiniz preoperatif aracın üzerine tıklayın:</span>
            <span className="font-mono text-[11px]">{PREOP_CARDS.length} Klinik Araç</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PREOP_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <PortalLink
                  key={card.id}
                  href={getSubHref(card.id)}
                  onNavigate={() => handleSelectTool(card.id)}
                  className={`group relative rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isDark
                      ? `bg-slate-900 border-slate-800 ${card.borderHoverDark} hover:bg-slate-850 hover:shadow-xl hover:shadow-black/30`
                      : `bg-white border-slate-200 ${card.borderHoverLight} hover:shadow-lg hover:shadow-slate-200/50`
                  }`}
                >
                  <div>
                    {/* Üst Satır: İkon & Rozet */}
                    <div className="flex items-center justify-between mb-3.5">
                      <div className={`p-2.5 rounded-xl transition-transform group-hover:scale-105 duration-200 ${
                        isDark ? `${card.iconBgDark} ${card.iconColorDark}` : `${card.iconBgLight} ${card.iconColorLight}`
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>

                      <span className={`text-[11px] font-semibold font-mono px-2.5 py-0.5 rounded-full border ${
                        isDark ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}>
                        {card.badge}
                      </span>
                    </div>

                    {/* Başlık ve Kategori */}
                    <div className="mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {card.category}
                      </span>
                      <h3 className={`text-base sm:text-lg font-bold transition-colors mt-0.5 ${
                        isDark ? 'text-slate-100 group-hover:text-blue-400' : 'text-slate-900 group-hover:text-blue-600'
                      }`}>
                        {card.title}
                      </h3>
                    </div>

                    {/* Kısa Açıklama */}
                    <p className={`text-xs leading-relaxed mb-4 ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {card.shortDesc}
                    </p>

                    {/* Vurgu Hapları (Highlights) */}
                    <div className="space-y-1.5 mb-4">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">
                        {card.highlightsHeader}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {card.highlights.map((h, i) => (
                          <div
                            key={i}
                            className={`p-1.5 rounded-lg border text-[11px] font-medium flex items-center justify-between ${h.bgClass} ${h.borderClass}`}
                          >
                            <span className="text-slate-500 dark:text-slate-400 text-[10px] truncate">{h.label}</span>
                            <span className={`font-mono font-bold text-[10px] ${h.colorClass} shrink-0 ml-1`}>{h.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Alt Eylem Çubuğu: Tıklayınca Açılma İpucu */}
                  <div className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                    isDark ? 'border-slate-800 text-blue-400 group-hover:text-blue-300' : 'border-slate-100 text-blue-600 group-hover:text-blue-700'
                  }`}>
                    <span>Aracı Başlat &amp; Ayrıntıyı Gör</span>
                    <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Aç</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </PortalLink>
              );
            })}
          </div>
        </div>
      )}

      {/* GÖRÜNÜM 2: AÇIK ARAÇ DETAYLARI (Tıklanınca Açılan Tam Görünüm) */}
      {activeToolId === 'cancellation-matrix' && (
        <SurgicalCancellationMatrixInfographic isDark={isDark} />
      )}

      {activeToolId === 'antithrombotic-matrix' && (
        <PerioperativeAntithromboticMatrixInfographic isDark={isDark} />
      )}

      {activeToolId === 'pulmonary-risk' && (
        <PulmonaryRiskCalculator isDark={isDark} />
      )}

      {activeToolId === 'stop-bang' && (
        <StopBangCalculator isDark={isDark} />
      )}

      {activeToolId === 'mace' && (
        <CardiacRiskEvaluation isDark={isDark} />
      )}

      {activeToolId === 'frailty-geriatric' && (
        <FrailtyGeriatricEvaluation isDark={isDark} />
      )}

      {activeToolId === 'dasi' && (
        <DasiCalculator isDark={isDark} />
      )}

      {activeToolId === 'asa' && (
        <div className="space-y-4">
          <AsaClassification isDark={isDark} />
        </div>
      )}

      {activeToolId === 'adult-fasting' && (
        <AdultFastingInfographic
          isDark={isDark}
          onOpenPediatric={() => handleSelectTool('pediatric-fasting')}
          onOpenGastricUsg={onOpenGastricUsg}
        />
      )}

      {activeToolId === 'pediatric-fasting' && (
        <PediatricFastingInfographic
          isDark={isDark}
          onOpenAdult={() => handleSelectTool('adult-fasting')}
        />
      )}

      {activeToolId === 'weight-fluid' && (
        <WeightFluidCalculator isDark={isDark} />
      )}

    </div>
  );
};

export default PreoperativeEvaluation;
