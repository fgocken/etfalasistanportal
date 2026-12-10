import React, { useEffect, useState } from 'react';
import { Activity, ArrowLeft, ChevronRight, Droplets, Gauge, Wind } from 'lucide-react';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { PortalLink } from '../common/PortalLink';
import { OxygenTherapyModule } from './OxygenTherapyModule';
import { NivSupportModule } from './NivSupportModule';
import { HfncSupportModule } from './HfncSupportModule';
import { ImvSupportModule } from './ImvSupportModule';
import { buildHashHref, parseHashRoute, updateHashRoute } from '../../utils/deepLink';

export type VentilationCardId = 'oxygen-therapy' | 'niv' | 'hfnc' | 'imv';

interface MechanicalVentilationWorkspaceProps {
  isDark: boolean;
  initialCardId?: string | null;
  onActiveCardChange?: (cardId: VentilationCardId | null) => void;
}

const isValidVentilationCardId = (id: string | null | undefined): id is VentilationCardId =>
  id === 'oxygen-therapy' || id === 'niv' || id === 'hfnc' || id === 'imv';

type VentilationCardAccent = 'sky' | 'indigo' | 'teal' | 'rose';

interface VentilationCardHighlight {
  label: string;
  tag: string;
  desc: string;
}

interface VentilationCardItem {
  id: VentilationCardId;
  step: string;
  title: string;
  meta: string;
  accent: VentilationCardAccent;
  icon: React.ComponentType<{ className?: string }>;
  highlights: VentilationCardHighlight[];
  publisher: string;
  metrics: {
    label: string;
    value: string;
  }[];
}

const ACCENT_STYLES: Record<
  VentilationCardAccent,
  {
    cardHoverDark: string;
    cardHoverLight: string;
    iconDark: string;
    iconLight: string;
    stepDark: string;
    stepLight: string;
    titleHoverDark: string;
    titleHoverLight: string;
    chevronHoverDark: string;
    chevronHoverLight: string;
    rowLabelDark: string;
    rowLabelLight: string;
    metricValDark: string;
    metricValLight: string;
    ctaDark: string;
    ctaLight: string;
  }
> = {
  sky: {
    cardHoverDark: 'hover:border-sky-500/50 hover:bg-slate-900',
    cardHoverLight: 'hover:border-sky-400 hover:shadow-md',
    iconDark: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
    iconLight: 'bg-sky-50 text-sky-700 border-sky-100',
    stepDark: 'text-sky-400',
    stepLight: 'text-sky-700',
    titleHoverDark: 'group-hover:text-sky-300',
    titleHoverLight: 'group-hover:text-sky-700',
    chevronHoverDark: 'group-hover:text-sky-400',
    chevronHoverLight: 'group-hover:text-sky-600',
    rowLabelDark: 'text-sky-400',
    rowLabelLight: 'text-sky-700',
    metricValDark: 'text-sky-300',
    metricValLight: 'text-sky-800',
    ctaDark: 'text-sky-400',
    ctaLight: 'text-sky-600',
  },
  indigo: {
    cardHoverDark: 'hover:border-indigo-500/50 hover:bg-slate-900',
    cardHoverLight: 'hover:border-indigo-400 hover:shadow-md',
    iconDark: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
    iconLight: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    stepDark: 'text-indigo-400',
    stepLight: 'text-indigo-700',
    titleHoverDark: 'group-hover:text-indigo-300',
    titleHoverLight: 'group-hover:text-indigo-700',
    chevronHoverDark: 'group-hover:text-indigo-400',
    chevronHoverLight: 'group-hover:text-indigo-600',
    rowLabelDark: 'text-indigo-400',
    rowLabelLight: 'text-indigo-700',
    metricValDark: 'text-indigo-300',
    metricValLight: 'text-indigo-800',
    ctaDark: 'text-indigo-400',
    ctaLight: 'text-indigo-600',
  },
  teal: {
    cardHoverDark: 'hover:border-teal-500/50 hover:bg-slate-900',
    cardHoverLight: 'hover:border-teal-400 hover:shadow-md',
    iconDark: 'bg-teal-500/15 text-teal-400 border-teal-500/20',
    iconLight: 'bg-teal-50 text-teal-700 border-teal-100',
    stepDark: 'text-teal-400',
    stepLight: 'text-teal-700',
    titleHoverDark: 'group-hover:text-teal-300',
    titleHoverLight: 'group-hover:text-teal-700',
    chevronHoverDark: 'group-hover:text-teal-400',
    chevronHoverLight: 'group-hover:text-teal-600',
    rowLabelDark: 'text-teal-400',
    rowLabelLight: 'text-teal-700',
    metricValDark: 'text-teal-300',
    metricValLight: 'text-teal-800',
    ctaDark: 'text-teal-400',
    ctaLight: 'text-teal-600',
  },
  rose: {
    cardHoverDark: 'hover:border-rose-500/50 hover:bg-slate-900',
    cardHoverLight: 'hover:border-rose-400 hover:shadow-md',
    iconDark: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
    iconLight: 'bg-rose-50 text-rose-700 border-rose-100',
    stepDark: 'text-rose-400',
    stepLight: 'text-rose-700',
    titleHoverDark: 'group-hover:text-rose-300',
    titleHoverLight: 'group-hover:text-rose-700',
    chevronHoverDark: 'group-hover:text-rose-400',
    chevronHoverLight: 'group-hover:text-rose-600',
    rowLabelDark: 'text-rose-400',
    rowLabelLight: 'text-rose-700',
    metricValDark: 'text-rose-300',
    metricValLight: 'text-rose-800',
    ctaDark: 'text-rose-400',
    ctaLight: 'text-rose-600',
  },
};

const VENTILATION_CARDS: VentilationCardItem[] = [
  {
    id: 'oxygen-therapy',
    step: 'Modül 01',
    title: 'Klinik ve Perioperatif Oksijen Tedavisi',
    meta: '6 Sekme · ODC & Apne SVG · 6 Vaka',
    accent: 'sky',
    icon: Wind,
    highlights: [
      {
        label: 'Hedef SpO₂, Kaskad & ODC',
        tag: 'BTS 2017 · Canlı P₅₀',
        desc: '%94–98 vs %88–92, Oksijen Kaskadı, 5 hipoksemi mekanizması & DO₂I/ODC simülatörü',
      },
      {
        label: 'Cihaz Sihirbazı, P/F & Ventüri',
        tag: 'S/F 2024 · HAFOE',
        desc: '3 adımlı cihaz sihirbazı, FiO₂/P/F/S/F hesabı, Ventüri renkleri & KOAH hiperkapnisi',
      },
      {
        label: 'Periop, Gaz Sistemi & 6 Vaka',
        tag: 'Benumof · PREOXI · VIE',
        desc: 'Benumof apne eğrisi, VIE/PISS/Flush güvenliği, checklist, Boyle tüp & 6 vaka',
      },
    ],
    publisher: "BTS 2017 · ERS 2022 · PREOXI · Miller's · Nunn's · Dorsch",
    metrics: [
      { label: 'Kapsam', value: '6 Sekme · 6 Vaka' },
      { label: 'Normal Hedef', value: '%94 – %98' },
      { label: 'KOAH / OHS', value: '%88 – %92' },
      { label: 'Simülasyon', value: 'ODC + Benumof' },
    ],
  },
  {
    id: 'niv',
    step: 'Modül 02',
    title: 'Non-İnvaziv Ventilasyon (NIV)',
    meta: '5 Sekme · HACOR-U & Dalga',
    accent: 'indigo',
    icon: Activity,
    highlights: [
      {
        label: 'Karar, Donanım & İlaç',
        tag: 'ERS/ATS · PREOXI',
        desc: 'Endikasyon ağacı, Vented/Non-Vented/Helmet seçimi, sedasyon & VMN aerosol',
      },
      {
        label: 'HFNC + NIV & Weaning',
        tag: 'HIGH-WEAN · RENOVATE',
        desc: 'Kombine mola/post-ekstübasyon stratejisi ve kademeli ayrılma',
      },
      {
        label: 'Skorlar, Dalga & Vaka',
        tag: 'HACOR-U · 6 Dalga',
        desc: 'Updated HACOR, P-SILI (VTe > 9,5 mL/kg), canlı asenkroni monitörü & 6 vaka',
      },
    ],
    publisher: 'ERS/ATS 2017 · BTS/ICS · ESICM 2023 · PREOXI · RENOVATE · Duan 2022',
    metrics: [
      { label: 'Altın Pencere', value: '1. – 2. Saat' },
      { label: 'P-SILI Eşiği', value: 'VTe > 9,5 mL/kg' },
      { label: 'Tek Hatlı EPAP', value: '≥ 4 cmH₂O' },
      { label: 'Simülasyon', value: '6 Dalga + 6 Vaka' },
    ],
  },
  {
    id: 'hfnc',
    step: 'Modül 03',
    title: 'Yüksek Akımlı Nazal Oksijen (HFNO / HFNC)',
    meta: '5 Sekme · Dinamik PEEP & ROX',
    accent: 'teal',
    icon: Droplets,
    highlights: [
      {
        label: 'Fizyoloji & Canlı Simülatör',
        tag: '5 Mekanizma · HFT',
        desc: 'PIFR, oda havası sürüklenmesi, dinamik PEEP, nemlendirme & trakeostomi HFT',
      },
      {
        label: 'Klinik Protokol & Weaning',
        tag: 'ARDS 2024 · SOHO',
        desc: 'Uyanık pron, "Önce FiO₂, Sonra Akım" ayırma ve THRIVE ameliyathane güvenliği',
      },
      {
        label: 'Hesaplayıcılar & Vakalar',
        tag: 'ROX · ROX-HR',
        desc: '2/6/12. saat ROX/ROX-HR skoru, türbinli tüp süresi ve 6 klinik vaka',
      },
    ],
    publisher: 'ERS 2022 · ESICM 2023 · Global ARDS 2024 · SOHO 2026 · Roca 2019',
    metrics: [
      { label: 'Fizyolojik Nem', value: '37 °C · 44 mg/L' },
      { label: 'Kanül Çapı', value: '< %50 Nares' },
      { label: 'ROX Eşiği', value: '≥ 4,88 (2/6/12.sa)' },
      { label: 'Global ARDS', value: '≥ 30 L/dk' },
    ],
  },
  {
    id: 'imv',
    step: 'Modül 04',
    title: 'İnvaziv Mekanik Ventilasyon (IMV)',
    meta: '6 Sekme · 12 Mod · 10 Dalga',
    accent: 'rose',
    icon: Gauge,
    highlights: [
      {
        label: 'Modlar & Akciğer Mekaniği',
        tag: 'Chatburn 12 Mod',
        desc: 'Tip 1–4 & 20–30–40 kuralı, hareket denklemi, ΔP (< 15) ve Mekanik Güç (< 17 J/dk)',
      },
      {
        label: '9 Fenotip & Ameliyathane',
        tag: 'ARDS 2024 · OLV',
        desc: 'ARDS, KOAH, Astım, TBI, RV, Post-ROSC, Tek Akciğer (OLV) ve Laparoskopi',
      },
      {
        label: 'Canlı Monitör, Hesap & Vaka',
        tag: '10 Dalga · 5’li Hesap',
        desc: '10 senaryolu canlı SVG dalga monitörü, WIPO/Liberation ve 6 klinik vaka',
      },
    ],
    publisher: 'ESICM 2023 · ATS 2024 · Chatburn · ATS/CHEST · TAME · Miller’s',
    metrics: [
      { label: 'ARDS Hedef VT', value: '6 mL/kg PBW' },
      { label: 'Pplat & ΔP', value: '≤30 & <15 cmH₂O' },
      { label: 'Mekanik Güç', value: '< 17 J/dk' },
      { label: 'Simülasyon', value: '10 Dalga + 6 Vaka' },
    ],
  },
];

export const MechanicalVentilationWorkspace: React.FC<MechanicalVentilationWorkspaceProps> = ({
  isDark,
  initialCardId,
  onActiveCardChange,
}) => {
  const [selectedCardId, setSelectedCardId] = useState<VentilationCardId | null>(() => {
    if (isValidVentilationCardId(initialCardId)) return initialCardId;
    const route = parseHashRoute();
    if (route.type === 'arac' && route.id === 'mechanical-ventilation' && isValidVentilationCardId(route.subId)) {
      return route.subId;
    }
    return null;
  });

  useEffect(() => {
    if (isValidVentilationCardId(initialCardId)) {
      setSelectedCardId(initialCardId);
    } else if (initialCardId === null) {
      const route = parseHashRoute();
      if (route.type === 'arac' && route.id === 'mechanical-ventilation' && isValidVentilationCardId(route.subId)) {
        setSelectedCardId(route.subId);
      } else {
        setSelectedCardId(null);
      }
    }
  }, [initialCardId]);

  useEffect(() => {
    const handleHash = () => {
      const route = parseHashRoute();
      if (route.type === 'arac' && route.id === 'mechanical-ventilation') {
        const nextCard: VentilationCardId | null = isValidVentilationCardId(route.subId)
          ? route.subId
          : null;
        setSelectedCardId(nextCard);
        onActiveCardChange?.(nextCard);
      }
    };
    window.addEventListener('hashchange', handleHash);
    window.addEventListener('popstate', handleHash);
    return () => {
      window.removeEventListener('hashchange', handleHash);
      window.removeEventListener('popstate', handleHash);
    };
  }, [onActiveCardChange]);

  const handleSelectCard = (cardId: VentilationCardId) => {
    setSelectedCardId(cardId);
    onActiveCardChange?.(cardId);
    updateHashRoute('arac', `mechanical-ventilation&sub=${cardId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseCard = () => {
    setSelectedCardId(null);
    onActiveCardChange?.(null);
    updateHashRoute('arac', 'mechanical-ventilation');
  };

  if (selectedCardId === 'oxygen-therapy') {
    return (
      <div className="space-y-5 animate-in fade-in duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCloseCard}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Solunumsal Destek Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id="mechanical-ventilation&sub=oxygen-therapy"
            title="Klinik ve Perioperatif Oksijen Tedavisi Bağlantısını Kopyala"
            isDark={isDark}
          />
        </div>

        <OxygenTherapyModule isDark={isDark} />
      </div>
    );
  }

  if (selectedCardId === 'niv') {
    return (
      <div className="space-y-5 animate-in fade-in duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCloseCard}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Solunumsal Destek Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id="mechanical-ventilation&sub=niv"
            title="Non-İnvaziv Ventilasyon (NIV) Klinik Rehberi Bağlantısını Kopyala"
            isDark={isDark}
          />
        </div>

        <NivSupportModule isDark={isDark} />
      </div>
    );
  }

  if (selectedCardId === 'hfnc') {
    return (
      <div className="space-y-5 animate-in fade-in duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCloseCard}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Solunumsal Destek Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id="mechanical-ventilation&sub=hfnc"
            title="Yüksek Akımlı Nazal Oksijen (HFNO / HFNC) Rehberi Bağlantısını Kopyala"
            isDark={isDark}
          />
        </div>

        <HfncSupportModule isDark={isDark} />
      </div>
    );
  }

  if (selectedCardId === 'imv') {
    return (
      <div className="space-y-5 animate-in fade-in duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCloseCard}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Solunumsal Destek Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id="mechanical-ventilation&sub=imv"
            title="İnvaziv Mekanik Ventilasyon (IMV) Klinik Rehberi Bağlantısını Kopyala"
            isDark={isDark}
          />
        </div>

        <ImvSupportModule isDark={isDark} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Solunumsal Destek Card Board Header */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isDark ? 'bg-slate-900/75 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              isDark ? 'bg-sky-500/15 text-sky-400' : 'bg-sky-50 text-sky-700'
            }`}
          >
            <Gauge className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono font-semibold text-sky-500">
              Solunum Desteği &amp; Mekanik Ventilasyon · 4 Modüllü Klinik Seri
            </div>
            <h2 className={`text-xl sm:text-2xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Solunumsal Destek
            </h2>
            <p className={`text-sm mt-1 max-w-3xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Konvansiyonel ve perioperatif oksijen tedavisinden yüksek akımlı nazal oksijene (HFNC), non-invaziv (NIV) ve invaziv mekanik ventilasyon (IMV) stratejilerine uzanan tam basamaklı klinik kılavuz ve simülasyon stüdyoları.
            </p>
          </div>
        </div>

        <ShareLinkButton
          type="arac"
          id="mechanical-ventilation"
          title="Solunumsal Destek Bölümünü Paylaş"
          isDark={isDark}
        />
      </div>

      {/* Card Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {VENTILATION_CARDS.map((card) => {
          const style = ACCENT_STYLES[card.accent];
          const CardIcon = card.icon;

          return (
            <PortalLink
              key={card.id}
              href={buildHashHref('arac', 'mechanical-ventilation', card.id)}
              onNavigate={() => handleSelectCard(card.id)}
              className={`group text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer ${
                isDark
                  ? `bg-slate-900/80 border-slate-800 ${style.cardHoverDark}`
                  : `bg-white border-slate-200 ${style.cardHoverLight}`
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${
                        isDark ? style.iconDark : style.iconLight
                      }`}
                    >
                      <CardIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className={`text-xs font-medium flex flex-wrap items-center gap-x-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <span className={`font-mono font-bold ${isDark ? style.stepDark : style.stepLight}`}>
                          {card.step}
                        </span>
                        <span className="opacity-50">·</span>
                        <span>{card.meta}</span>
                      </div>
                      <h3
                        className={`text-base sm:text-lg font-bold mt-0.5 leading-snug transition-colors ${
                          isDark
                            ? `text-white ${style.titleHoverDark}`
                            : `text-slate-900 ${style.titleHoverLight}`
                        }`}
                      >
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 mt-1 transition-transform group-hover:translate-x-1 ${
                      isDark
                        ? `text-slate-500 ${style.chevronHoverDark}`
                        : `text-slate-400 ${style.chevronHoverLight}`
                    }`}
                  />
                </div>

                {/* Structured Module Content Highlights */}
                <div
                  className={`rounded-xl border divide-y ${
                    isDark
                      ? 'bg-slate-950/50 border-slate-800/90 divide-slate-800/80'
                      : 'bg-slate-50/70 border-slate-200/80 divide-slate-200/70'
                  }`}
                >
                  {card.highlights.map((row) => (
                    <div key={row.label} className="px-3.5 py-2.5 space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className={isDark ? style.rowLabelDark : style.rowLabelLight}>
                          {row.label}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-medium shrink-0 ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {row.tag}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-snug ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {row.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Key Clinical Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {card.metrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-lg border px-2.5 py-2 ${
                        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {m.label}
                      </div>
                      <div
                        className={`text-xs font-mono font-bold tabular-nums mt-0.5 ${
                          isDark ? style.metricValDark : style.metricValLight
                        }`}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`pt-3.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
                  isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                }`}
              >
                <span className="truncate">{card.publisher}</span>
                <span className={`font-semibold whitespace-nowrap ${isDark ? style.ctaDark : style.ctaLight}`}>
                  Modülü Oku →
                </span>
              </div>
            </PortalLink>
          );
        })}
      </div>

      {/* Continuum Summary Note */}
      <p className={`text-xs px-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        Solunumsal Destek basamak zinciri: 01 Oksijen Tedavisi → 02 Non-İnvaziv Ventilasyon (NIV) → 03 Yüksek Akımlı Nazal Oksijen (HFNO/HFNC) → 04 İnvaziv Mekanik Ventilasyon (IMV).
      </p>
    </div>
  );
};
