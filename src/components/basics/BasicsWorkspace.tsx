import React, { useState, useEffect } from 'react';
import {
  Activity,
  ArrowLeft,
  Baby,
  Beaker,
  BookOpenCheck,
  Brain,
  ChevronRight,
  Clock,
  Droplet,
  Droplets,
  FlaskConical,
  Gauge,
  HeartPulse,
  Network,
  Pill,
  Scale,
  ShieldAlert,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { PortalLink } from '../common/PortalLink';
import { RespiratoryPhysiologyWorkspace } from './RespiratoryPhysiologyWorkspace';
import { CardiovascularPhysiologyWorkspace } from './CardiovascularPhysiologyWorkspace';
import { MedicalText } from './respiratory/MedicalText';
import { buildHashHref, parseHashRoute, updateHashRoute } from '../../utils/deepLink';

interface BasicsWorkspaceProps {
  isDark: boolean;
  initialCardId?: string | null;
  onActiveCardChange?: (cardId: BasicsCardId | null) => void;
}

export type ActiveBasicsCardId = 'respiratory-physiology' | 'cardiovascular-physiology';

export type PlannedBasicsCardId =
  | 'renal-physiology'
  | 'cns-physiology'
  | 'acid-base-electrolytes'
  | 'hepatic-gis-physiology'
  | 'endocrine-metabolic-physiology'
  | 'hemostasis-coagulation'
  | 'neuromuscular-junction-physiology'
  | 'autonomic-nervous-system'
  | 'thermoregulation'
  | 'pain-physiology'
  | 'pharmacokinetics-pharmacodynamics'
  | 'anesthesia-physics-gas-laws'
  | 'inhalation-anesthetics-physicochemistry'
  | 'pregnancy-pediatric-physiology';

export type BasicsCardId = ActiveBasicsCardId | PlannedBasicsCardId;

interface BasicsCardItem {
  id: ActiveBasicsCardId;
  number: string;
  title: string;
  category: string;
  meta: string;
  shortDesc: string;
  publisher: string;
  accent: 'sky' | 'rose';
  icon: React.FC<{ className?: string }>;
  metrics: {
    label: string;
    value: string;
  }[];
}

interface PlannedBasicsCardItem {
  id: PlannedBasicsCardId;
  number: string;
  title: string;
  icon: React.FC<{ className?: string }>;
}

const BASICS_CARDS: BasicsCardItem[] = [
  {
    id: 'respiratory-physiology',
    number: '01',
    title: 'Solunum Fizyolojisi',
    category: 'Fizyoloji · Sistematik Ders Özeti',
    meta: '8 Bölüm · 5 Şematik Görsel · Düz Okuma',
    shortDesc:
      'Fonksiyonel anatomi, statik ve dinamik solunum mekaniği, akciğer hacimleri ve FRC, alveoler ventilasyon–difüzyon, pulmoner dolaşım–West zonları–\\dot{V}/\\dot{Q}, O_{2}/CO_{2} taşınımı–oksijen kaskadı, solunum kontrolü ve genel anestezinin solunum fizyolojisine etkileri.',
    publisher: "West's · Nunn's · Miller's Anesthesia · Morgan & Mikhail · Levitzky",
    accent: 'sky',
    icon: Wind,
    metrics: [
      { label: 'Kapsam', value: '8 Tam Bölüm' },
      { label: 'Görseller', value: '5 Şematik Grafik' },
      { label: 'Referanslar', value: '5 Ana Textbook' },
      { label: 'Format', value: 'Düz Okuma' },
    ],
  },
  {
    id: 'cardiovascular-physiology',
    number: '02',
    title: 'Kardiyovasküler Fizyoloji',
    category: 'Fizyoloji · Sistematik Ders Özeti',
    meta: '9 Bölüm · 6 Şematik Görsel · Düz Okuma',
    shortDesc:
      'Miyokardiyal ultrastrüktür ve ECC, aksiyon potansiyelleri, Wiggers ve LV P–V döngüsü, Frank–Starling ve Guyton venöz dönüş (P_{msf}), glikokaliks–Revize Starling, koroner perfüzyon–otoregülasyon, nörohumoral kontrol, şok/anestezikler, kapak hastalıkları (AS/AR/MS/MR/HOCM), vazopresör/inotrop ve IV vazodilatatör/hız kırıcı ajanlar.',
    publisher: "Klabunde · Guyton & Hall · Miller's · Morgan & Mikhail · Kaplan's · Barash · Marino's · ESC",
    accent: 'rose',
    icon: HeartPulse,
    metrics: [
      { label: 'Kapsam', value: '9 Tam Bölüm' },
      { label: 'Görseller', value: '6 Şematik Grafik' },
      { label: 'Referanslar', value: '9 Kaynak' },
      { label: 'Format', value: 'Düz Okuma' },
    ],
  },
];

const PLANNED_BASICS_CARDS: PlannedBasicsCardItem[] = [
  { id: 'renal-physiology', number: '03', title: 'Renal Fizyoloji', icon: Droplets },
  { id: 'cns-physiology', number: '04', title: 'Santral Sinir Sistemi Fizyolojisi', icon: Brain },
  { id: 'acid-base-electrolytes', number: '05', title: 'Asit-Baz ve Elektrolit Fizyolojisi', icon: Scale },
  { id: 'hepatic-gis-physiology', number: '06', title: 'Hepatik ve Gastrointestinal Fizyoloji', icon: Activity },
  { id: 'endocrine-metabolic-physiology', number: '07', title: 'Endokrin ve Metabolik Fizyoloji', icon: FlaskConical },
  { id: 'hemostasis-coagulation', number: '08', title: 'Hemostaz ve Koagülasyon', icon: Droplet },
  { id: 'neuromuscular-junction-physiology', number: '09', title: 'Nöromüsküler Kavşak Fizyolojisi', icon: Zap },
  { id: 'autonomic-nervous-system', number: '10', title: 'Otonom Sinir Sistemi', icon: Network },
  { id: 'thermoregulation', number: '11', title: 'Termoregülasyon', icon: Thermometer },
  { id: 'pain-physiology', number: '12', title: 'Ağrı Fizyolojisi', icon: ShieldAlert },
  { id: 'pharmacokinetics-pharmacodynamics', number: '13', title: 'Temel Farmakokinetik ve Farmakodinamik', icon: Pill },
  { id: 'anesthesia-physics-gas-laws', number: '14', title: 'Anestezi Fiziği ve Gaz Kanunları', icon: Gauge },
  { id: 'inhalation-anesthetics-physicochemistry', number: '15', title: 'İnhalasyon Anesteziklerinin Fizikokimyası', icon: Beaker },
  { id: 'pregnancy-pediatric-physiology', number: '16', title: 'Gebelik ve Pediatrik Fizyoloji', icon: Baby },
];

const VALID_CARD_IDS = new Set<string>([
  ...BASICS_CARDS.map((c) => c.id),
  ...PLANNED_BASICS_CARDS.map((c) => c.id),
]);

const isValidBasicsCardId = (id: string | null | undefined): id is BasicsCardId =>
  typeof id === 'string' && VALID_CARD_IDS.has(id);

export const BasicsWorkspace: React.FC<BasicsWorkspaceProps> = ({
  isDark,
  initialCardId,
  onActiveCardChange,
}) => {
  const [selectedCardId, setSelectedCardId] = useState<BasicsCardId | null>(() => {
    if (isValidBasicsCardId(initialCardId)) return initialCardId;
    const route = parseHashRoute();
    if (route.type === 'arac' && route.id === 'basics' && isValidBasicsCardId(route.subId)) {
      return route.subId;
    }
    return null;
  });

  useEffect(() => {
    if (isValidBasicsCardId(initialCardId)) {
      setSelectedCardId(initialCardId);
    } else if (initialCardId === null) {
      const route = parseHashRoute();
      if (route.type === 'arac' && route.id === 'basics' && isValidBasicsCardId(route.subId)) {
        setSelectedCardId(route.subId);
      } else {
        setSelectedCardId(null);
      }
    }
  }, [initialCardId]);

  useEffect(() => {
    const handleHash = () => {
      const route = parseHashRoute();
      if (route.type === 'arac' && route.id === 'basics') {
        const nextCard: BasicsCardId | null = isValidBasicsCardId(route.subId) ? route.subId : null;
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

  const handleSelectCard = (cardId: BasicsCardId) => {
    setSelectedCardId(cardId);
    onActiveCardChange?.(cardId);
    updateHashRoute('arac', `basics&sub=${cardId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseCard = () => {
    setSelectedCardId(null);
    onActiveCardChange?.(null);
    updateHashRoute('arac', 'basics');
  };

  if (selectedCardId === 'respiratory-physiology' || selectedCardId === 'cardiovascular-physiology') {
    const isCardio = selectedCardId === 'cardiovascular-physiology';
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
            <span>Temel Bilgiler Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id={`basics&sub=${selectedCardId}`}
            title={
              isCardio
                ? 'Kardiyovasküler Fizyoloji Bağlantısını Kopyala'
                : 'Solunum Fizyolojisi Bağlantısını Kopyala'
            }
            isDark={isDark}
          />
        </div>

        {isCardio ? (
          <CardiovascularPhysiologyWorkspace isDark={isDark} />
        ) : (
          <RespiratoryPhysiologyWorkspace isDark={isDark} />
        )}
      </div>
    );
  }

  const plannedCard = selectedCardId
    ? PLANNED_BASICS_CARDS.find((c) => c.id === selectedCardId)
    : null;

  if (plannedCard) {
    const IconComponent = plannedCard.icon;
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
            <span>Temel Bilgiler Kart Panosuna Dön</span>
          </button>

          <ShareLinkButton
            type="arac"
            id={`basics&sub=${plannedCard.id}`}
            title={`${plannedCard.title} Bağlantısını Kopyala`}
            isDark={isDark}
          />
        </div>

        <div
          className={`rounded-2xl border border-dashed p-8 sm:p-12 text-center space-y-4 ${
            isDark ? 'bg-slate-900/60 border-slate-700' : 'bg-slate-50/80 border-slate-300'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
              isDark ? 'bg-slate-800 text-slate-400' : 'bg-white border border-slate-200 text-slate-500'
            }`}
          >
            <IconComponent className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-slate-400">
              {plannedCard.number}. Modül
            </div>
            <h3 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {plannedCard.title}
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              isDark
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : 'bg-amber-50 border-amber-200 text-amber-700'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Yapım Aşamasında</span>
          </span>
          <p className={`text-sm max-w-md mx-auto leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Bu bölümün içeriği henüz eklenmedi. Hazırlandığında aynı sayfa üzerinden erişime açılacaktır.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Workspace Header */}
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
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono font-semibold text-sky-500">
              Temel Anestezi Bilimleri · Sistematik Kaynak Panosu
            </div>
            <h2 className={`text-xl sm:text-2xl font-extrabold mt-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Temel Bilgiler
            </h2>
            <p className={`text-sm mt-1 max-w-3xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Anesteziyoloji ve reanimasyon uzmanlık müfredatının temel fizyoloji, farmakoloji ve fizik prensipleri; ana ders kitaplarından derlenmiş sade, sistematik okuma özetleri halinde sunulur.
            </p>
          </div>
        </div>

        <ShareLinkButton type="arac" id="basics" title="Temel Bilgiler Bölümünü Paylaş" isDark={isDark} />
      </div>

      {/* Active Card Board Grid (01–02) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {BASICS_CARDS.map((card) => {
          const IconComponent = card.icon;
          const isRose = card.accent === 'rose';
          return (
            <PortalLink
              key={card.id}
              href={buildHashHref('arac', 'basics', card.id)}
              onNavigate={() => handleSelectCard(card.id)}
              className={`group text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between gap-5 cursor-pointer ${
                isDark
                  ? isRose
                    ? 'bg-slate-900/80 border-slate-800 hover:border-rose-500/50 hover:bg-slate-900'
                    : 'bg-slate-900/80 border-slate-800 hover:border-sky-500/50 hover:bg-slate-900'
                  : isRose
                    ? 'bg-white border-slate-200 hover:border-rose-400 hover:shadow-md'
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:shadow-md'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isRose
                          ? isDark
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-rose-50 text-rose-700'
                          : isDark
                            ? 'bg-sky-500/15 text-sky-400'
                            : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <div className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {card.category} ·{' '}
                        <span className={isRose ? 'text-rose-500 font-semibold' : 'text-teal-500 font-semibold'}>
                          {card.meta}
                        </span>
                      </div>
                      <h3
                        className={`text-lg sm:text-xl font-bold mt-0.5 transition-colors ${
                          isDark
                            ? isRose
                              ? 'text-white group-hover:text-rose-300'
                              : 'text-white group-hover:text-sky-300'
                            : isRose
                              ? 'text-slate-900 group-hover:text-rose-700'
                              : 'text-slate-900 group-hover:text-sky-700'
                        }`}
                      >
                        <span className="font-mono text-sm opacity-60 mr-1.5">{card.number}.</span>
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 mt-1 transition-transform group-hover:translate-x-1 ${
                      isDark
                        ? isRose
                          ? 'text-slate-500 group-hover:text-rose-400'
                          : 'text-slate-500 group-hover:text-sky-400'
                        : isRose
                          ? 'text-slate-400 group-hover:text-rose-600'
                          : 'text-slate-400 group-hover:text-sky-600'
                    }`}
                  />
                </div>

                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  <MedicalText text={card.shortDesc} />
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {card.metrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-lg border px-2.5 py-2 ${
                        isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                      <div
                        className={`text-xs font-mono font-bold tabular-nums mt-0.5 ${
                          isRose
                            ? isDark
                              ? 'text-rose-300'
                              : 'text-rose-800'
                            : isDark
                              ? 'text-sky-300'
                              : 'text-sky-800'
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
                <span className={`font-semibold whitespace-nowrap ${isRose ? 'text-rose-500' : 'text-sky-500'}`}>
                  Özeti Oku →
                </span>
              </div>
            </PortalLink>
          );
        })}
      </div>

      {/* Planned Topics Grid (03–16) */}
      <div className="space-y-3 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Planlanan Konular (03–16)
          </h3>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>14 konu yapım aşamasında</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {PLANNED_BASICS_CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <PortalLink
                key={card.id}
                href={buildHashHref('arac', 'basics', card.id)}
                onNavigate={() => handleSelectCard(card.id)}
                className={`group text-left rounded-xl border border-dashed p-4 transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/45 border-slate-800 hover:border-slate-600 hover:bg-slate-900/80'
                    : 'bg-slate-50/70 border-slate-300/90 hover:border-slate-400 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-slate-800/80 text-slate-400' : 'bg-white border border-slate-200 text-slate-500'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono font-semibold text-slate-400">
                        {card.number}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                          isDark
                            ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}
                      >
                        Yapım aşamasında
                      </span>
                    </div>
                    <h4
                      className={`text-sm font-semibold mt-1 truncate ${
                        isDark ? 'text-slate-200' : 'text-slate-800'
                      }`}
                    >
                      {card.title}
                    </h4>
                  </div>
                </div>

                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                    isDark ? 'text-slate-600 group-hover:text-slate-400' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                />
              </PortalLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BasicsWorkspace;
