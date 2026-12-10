import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  HeartPulse,
  Wind,
  Activity,
  Brain,
  Droplets,
  Flame,
  ShieldAlert,
  Baby,
  Dna,
  ChevronRight,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Pill,
  CalendarClock,
  LayoutGrid,
  Stethoscope,
} from 'lucide-react';
import {
  ComorbidityCategory,
  ComorbidityDefinition,
  CockpitTone,
} from '../../types/comorbidities';
import {
  COMORBIDITY_CATEGORIES,
  REGISTERED_COMORBIDITIES,
  getComorbidityById,
  getComorbiditiesByCategory,
  searchComorbidities,
  COMORBIDITY_TOTAL_COUNT,
  ORPHAN_TOTAL_COUNT,
} from '../../data/comorbidities';
import { ComorbidityDetailView } from './ComorbidityDetailView';
import { PortalLink } from '../common/PortalLink';
import { useHashSubRoute } from '../../hooks/useHashSubRoute';

interface ComorbiditiesWorkspaceProps {
  isDark: boolean;
  initialComorbidityId?: string | null;
}

type QuickFilterId = 'all' | 'orphan' | 'red_drugs' | 'deferral' | 'crisis';

/** Hepatobilier & GİS: Karaciğer & Safra Yolları SVG İkonu */
const LiverIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.5 14.5C3.5 11.5 5 6.5 10 6c3.5-.3 7 .5 9.5 2.2 1.2.8 1.3 2.5.2 3.5-2.2 2-5.2 2.3-7.5 3.8-1.5 1-3 2.5-5 2.5-1.4 0-2.2-1.5-2.7-3.5Z" />
    <path d="M11 11.5c1.5 1 2.2 2.5 2 4.5" />
    <circle cx="15" cy="16.5" r="1.5" />
  </svg>
);

/** Renal: Böbrek SVG İkonu */
const KidneyIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7.5 4.5c-2.5 0-4 2-4 5 0 4.5 2 9 4.5 9 1.6 0 2.5-1.3 2.5-3.2 0-1.5-.8-2.3-.8-3.8s.8-2.3.8-3.8c0-2-1-3.2-3-3.2Z" />
    <path d="M16.5 4.5c2.5 0 4 2 4 5 0 4.5-2 9-4.5 9-1.6 0-2.5-1.3-2.5-3.2 0-1.5.8-2.3.8-3.8s-.8-2.3-.8-3.8c0-2 1-3.2 3-3.2Z" />
  </svg>
);

const CATEGORY_STYLE: Record<
  ComorbidityCategory,
  {
    icon: React.ComponentType<{ className?: string }>;
    iconBgDark: string;
    iconBgLight: string;
    iconTextDark: string;
    iconTextLight: string;
    activeRingDark: string;
    activeRingLight: string;
  }
> = {
  kardiyovaskuler: {
    icon: HeartPulse,
    iconBgDark: 'bg-rose-500/15',
    iconBgLight: 'bg-rose-50',
    iconTextDark: 'text-rose-400',
    iconTextLight: 'text-rose-700',
    activeRingDark: 'border-rose-500/60 bg-rose-950/25',
    activeRingLight: 'border-rose-400 bg-rose-50/70',
  },
  solunum: {
    icon: Wind,
    iconBgDark: 'bg-sky-500/15',
    iconBgLight: 'bg-sky-50',
    iconTextDark: 'text-sky-400',
    iconTextLight: 'text-sky-700',
    activeRingDark: 'border-sky-500/60 bg-sky-950/25',
    activeRingLight: 'border-sky-400 bg-sky-50/70',
  },
  endokrin_metabolik: {
    icon: Flame,
    iconBgDark: 'bg-amber-500/15',
    iconBgLight: 'bg-amber-50',
    iconTextDark: 'text-amber-400',
    iconTextLight: 'text-amber-700',
    activeRingDark: 'border-amber-500/60 bg-amber-950/25',
    activeRingLight: 'border-amber-400 bg-amber-50/70',
  },
  norolojik_noromuskuler: {
    icon: Brain,
    iconBgDark: 'bg-indigo-500/15',
    iconBgLight: 'bg-indigo-50',
    iconTextDark: 'text-indigo-400',
    iconTextLight: 'text-indigo-700',
    activeRingDark: 'border-indigo-500/60 bg-indigo-950/25',
    activeRingLight: 'border-indigo-400 bg-indigo-50/70',
  },
  renal_elektrolit: {
    icon: KidneyIcon,
    iconBgDark: 'bg-cyan-500/15',
    iconBgLight: 'bg-cyan-50',
    iconTextDark: 'text-cyan-400',
    iconTextLight: 'text-cyan-700',
    activeRingDark: 'border-cyan-500/60 bg-cyan-950/25',
    activeRingLight: 'border-cyan-400 bg-cyan-50/70',
  },
  hepatobilier_gis: {
    icon: LiverIcon,
    iconBgDark: 'bg-emerald-500/15',
    iconBgLight: 'bg-emerald-50',
    iconTextDark: 'text-emerald-400',
    iconTextLight: 'text-emerald-700',
    activeRingDark: 'border-emerald-500/60 bg-emerald-950/25',
    activeRingLight: 'border-emerald-400 bg-emerald-50/70',
  },
  hematolojik_onkolojik: {
    icon: Droplets,
    iconBgDark: 'bg-red-500/15',
    iconBgLight: 'bg-red-50',
    iconTextDark: 'text-red-400',
    iconTextLight: 'text-red-700',
    activeRingDark: 'border-red-500/60 bg-red-950/25',
    activeRingLight: 'border-red-400 bg-red-50/70',
  },
  romatolojik_immunolojik: {
    icon: ShieldAlert,
    iconBgDark: 'bg-teal-500/15',
    iconBgLight: 'bg-teal-50',
    iconTextDark: 'text-teal-400',
    iconTextLight: 'text-teal-700',
    activeRingDark: 'border-teal-500/60 bg-teal-950/25',
    activeRingLight: 'border-teal-400 bg-teal-50/70',
  },
  ozel_populasyon: {
    icon: Baby,
    iconBgDark: 'bg-pink-500/15',
    iconBgLight: 'bg-pink-50',
    iconTextDark: 'text-pink-400',
    iconTextLight: 'text-pink-700',
    activeRingDark: 'border-pink-500/60 bg-pink-950/25',
    activeRingLight: 'border-pink-400 bg-pink-50/70',
  },
  oksuz_hastaliklar: {
    icon: Dna,
    iconBgDark: 'bg-violet-500/20',
    iconBgLight: 'bg-violet-50',
    iconTextDark: 'text-violet-300',
    iconTextLight: 'text-violet-700',
    activeRingDark: 'border-violet-500/60 bg-violet-950/30',
    activeRingLight: 'border-violet-400 bg-violet-50/80',
  },
};

function getTagBadgeClass(tone: CockpitTone, isDark: boolean) {
  const map: Record<CockpitTone, string> = {
    teal: isDark ? 'bg-teal-500/15 text-teal-300 border-teal-500/30' : 'bg-teal-50 text-teal-800 border-teal-200',
    sky: isDark ? 'bg-sky-500/15 text-sky-300 border-sky-500/30' : 'bg-sky-50 text-sky-800 border-sky-200',
    amber: isDark ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-amber-50 text-amber-800 border-amber-200',
    rose: isDark ? 'bg-rose-500/15 text-rose-300 border-rose-500/30' : 'bg-rose-50 text-rose-800 border-rose-200',
    indigo: isDark ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-800 border-indigo-200',
    emerald: isDark ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-emerald-50 text-emerald-800 border-emerald-200',
  };
  return map[tone];
}

export const ComorbiditiesWorkspace: React.FC<ComorbiditiesWorkspaceProps> = ({
  isDark,
  initialComorbidityId,
}) => {
  const { activeSubId, selectSub, getSubHref } = useHashSubRoute<string>(
    'comorbidities',
    initialComorbidityId || null
  );
  const [selectedCategory, setSelectedCategory] = useState<ComorbidityCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilterId>('all');

  const selectedDisease = useMemo(
    () => (activeSubId ? getComorbidityById(activeSubId) || null : null),
    [activeSubId]
  );

  const filteredDiseases = useMemo(() => {
    let base: ComorbidityDefinition[] = searchQuery.trim()
      ? searchComorbidities(searchQuery)
      : selectedCategory
        ? getComorbiditiesByCategory(selectedCategory)
        : REGISTERED_COMORBIDITIES;

    if (searchQuery.trim() && selectedCategory) {
      const catIds = new Set(getComorbiditiesByCategory(selectedCategory).map((d) => d.id));
      base = base.filter((d) => catIds.has(d.id));
    }

    if (quickFilter === 'orphan') {
      base = base.filter((d) => Boolean(d.isOrphan));
    } else if (quickFilter === 'red_drugs') {
      base = base.filter((d) => Boolean(d.drugSafety?.avoid && d.drugSafety.avoid.length > 0));
    } else if (quickFilter === 'deferral') {
      base = base.filter((d) => Boolean(d.deferralCriteria && d.deferralCriteria.length > 0));
    } else if (quickFilter === 'crisis') {
      base = base.filter((d) => Boolean(d.crisisProtocol));
    }

    return base;
  }, [searchQuery, selectedCategory, quickFilter]);

  const adjacentDiseases = useMemo(() => {
    if (!selectedDisease || filteredDiseases.length <= 1) return undefined;
    const idx = filteredDiseases.findIndex((d) => d.id === selectedDisease.id);
    if (idx === -1) return undefined;
    return {
      prev: idx > 0 ? filteredDiseases[idx - 1] : undefined,
      next: idx < filteredDiseases.length - 1 ? filteredDiseases[idx + 1] : undefined,
    };
  }, [selectedDisease, filteredDiseases]);

  if (selectedDisease) {
    return (
      <ComorbidityDetailView
        disease={selectedDisease}
        isDark={isDark}
        onBack={() => selectSub(null)}
        backLabel="Komorbidite & Öksüz Anestezi Listesine Dön"
        onSelectDisease={(id) => selectSub(id)}
        adjacentDiseases={adjacentDiseases}
      />
    );
  }

  const activeCategoryMeta = selectedCategory
    ? COMORBIDITY_CATEGORIES.find((c) => c.id === selectedCategory) || null
    : null;

  const activeCategoryCount = COMORBIDITY_CATEGORIES.filter(
    (c) => getComorbiditiesByCategory(c.id).length > 0
  ).length;

  const quickFilters: { id: QuickFilterId; label: string; count: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'all', label: 'Tümü', count: REGISTERED_COMORBIDITIES.length, icon: LayoutGrid },
    { id: 'orphan', label: 'Öksüz Anestezi', count: ORPHAN_TOTAL_COUNT, icon: Dna },
    {
      id: 'red_drugs',
      label: 'İlaç Kısıtlamalı',
      count: REGISTERED_COMORBIDITIES.filter((d) => (d.drugSafety?.avoid?.length || 0) > 0).length,
      icon: Pill,
    },
    {
      id: 'deferral',
      label: 'Erteleme Kriterli',
      count: REGISTERED_COMORBIDITIES.filter((d) => (d.deferralCriteria?.length || 0) > 0).length,
      icon: CalendarClock,
    },
    {
      id: 'crisis',
      label: 'Kriz Protokollü',
      count: REGISTERED_COMORBIDITIES.filter((d) => Boolean(d.crisisProtocol)).length,
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Üst Başlık & Özet Hero */}
      <div
        className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35 border-slate-800'
            : 'bg-gradient-to-br from-white via-white to-indigo-50/50 border-slate-200/90 shadow-xs'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  isDark
                    ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                    : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Stoelting · Miller · OrphanAnesthesia · Güncel Kılavuzlar</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  isDark
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                <Activity className="w-3 h-3" />
                <span>{COMORBIDITY_TOTAL_COUNT} Aktif Hastalık</span>
              </span>
              {ORPHAN_TOTAL_COUNT > 0 && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    isDark
                      ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                      : 'bg-violet-50 text-violet-800 border-violet-200'
                  }`}
                >
                  <Dna className="w-3 h-3" />
                  <span>{ORPHAN_TOTAL_COUNT} Öksüz Hastalık</span>
                </span>
              )}
            </div>

            <h1 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
              Perioperatif Komorbiditelerin Yönetimi (+Öksüz Anestezi)
            </h1>
            <p className={`text-xs sm:text-sm max-w-3xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Hastalık bazlı, sıfır dolgulu, kanıta dayalı perioperatif anestezi rehberi: dinamik nöbet kokpiti, trafik ışığı ilaç güvenliği, elektif erteleme eşikleri, hemodinamik hedefler ve hastalığa özgü kriz protokolleri.
            </p>
          </div>

          <div
            className={`shrink-0 rounded-xl border px-3.5 py-2.5 text-xs space-y-1 ${
              isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Kayıtlı Hastalık</span>
              <span className="font-mono font-extrabold">{COMORBIDITY_TOTAL_COUNT}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Aktif Sistem</span>
              <span className="font-mono font-extrabold">{activeCategoryCount} / {COMORBIDITY_CATEGORIES.length}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Öksüz (ORPHA)</span>
              <span className="font-mono font-extrabold">{ORPHAN_TOTAL_COUNT}</span>
            </div>
          </div>
        </div>

        {/* Arama Çubuğu & Hızlı Filtreler */}
        <div className="space-y-3 pt-1">
          <div className="relative">
            <Search
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hastalık, kısaltma, ORPHA kodu veya ilaç adı ara (örn: Hipertansiyon, HT, ACEi, beta-bloker, STOP-or-NOT)..."
              className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-xs sm:text-sm outline-none transition-colors ${
                isDark
                  ? 'bg-slate-950/90 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500'
                  : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-indigo-400'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Aramayı temizle"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {quickFilters.map((f) => {
              const Icon = f.icon;
              const active = quickFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setQuickFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-indigo-600 border-indigo-600 text-white'
                      : isDark
                        ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{f.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : isDark
                          ? 'bg-slate-800 text-slate-400'
                          : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Aktif Hastalıklar Listesi (Hızlı Erişim — 1 Tıkla Aç) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`} />
            <h2 className={`text-sm sm:text-base font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {activeCategoryMeta
                ? `${activeCategoryMeta.name} (${filteredDiseases.length})`
                : searchQuery.trim()
                  ? `Arama Sonuçları (${filteredDiseases.length})`
                  : `Aktif Hastalık Rehberleri (${filteredDiseases.length})`}
            </h2>
          </div>

          {selectedCategory && (
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <X className="w-3 h-3" />
              <span>Kategori Filtresini Kaldır</span>
            </button>
          )}
        </div>

        {filteredDiseases.length === 0 ? (
          <div
            className={`rounded-2xl border p-6 text-center space-y-1.5 ${
              isDark ? 'bg-slate-900/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <p className="text-sm font-semibold">Bu filtrede henüz eklenmiş hastalık bulunmuyor.</p>
            <p className="text-xs">Hastalıklar sırayla eklendikçe bu kategori otomatik dolacaktır.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDiseases.map((disease) => (
              <PortalLink
                key={disease.id}
                href={getSubHref(disease.id)}
                onNavigate={() => selectSub(disease.id)}
                className={`group rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 transition-all ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          isDark
                            ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                            : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                        }`}
                      >
                        {disease.categoryName}
                      </span>
                      {disease.isOrphan && (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                            isDark
                              ? 'bg-violet-500/20 text-violet-200 border-violet-500/40'
                              : 'bg-violet-100 text-violet-800 border-violet-300'
                          }`}
                        >
                          <Dna className="w-3 h-3" />
                          <span>Öksüz{disease.orphaCode ? ` · ${disease.orphaCode}` : ''}</span>
                        </span>
                      )}
                    </div>
                    {disease.shortCode && (
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {disease.shortCode}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3
                      className={`text-base font-extrabold leading-snug transition-colors ${
                        isDark
                          ? 'text-slate-100 group-hover:text-indigo-300'
                          : 'text-slate-900 group-hover:text-indigo-700'
                      }`}
                    >
                      {disease.name}
                    </h3>
                    {disease.englishName && (
                      <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {disease.englishName}
                      </p>
                    )}
                  </div>

                  <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {disease.summary}
                  </p>

                  {disease.tags && disease.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {disease.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${getTagBadgeClass(
                            tag.tone,
                            isDark
                          )}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className={`pt-2.5 border-t flex items-center justify-between text-xs ${
                    isDark ? 'border-slate-800' : 'border-slate-100'
                  }`}
                >
                  <span className={`text-[11px] font-medium truncate pr-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {disease.keyRules.length} Altın Kural · {disease.references.length} Kaynak
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold shrink-0 ${
                      isDark ? 'text-indigo-400 group-hover:translate-x-0.5' : 'text-indigo-700 group-hover:translate-x-0.5'
                    } transition-transform`}
                  >
                    <span>Rehberi Aç</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </PortalLink>
            ))}
          </div>
        )}
      </div>

      {/* Organ Sistemleri & Öksüz Anestezi Kategorileri Grid */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className={`w-4 h-4 ${isDark ? 'text-violet-400' : 'text-violet-700'}`} />
            <h2 className={`text-sm sm:text-base font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Organ Sistemleri &amp; Öksüz Anestezi Kategorileri
            </h2>
          </div>
          <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Hastalıklar sırayla eklendikçe aktifleşir
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5">
          {COMORBIDITY_CATEGORIES.map((cat) => {
            const style = CATEGORY_STYLE[cat.id];
            const Icon = style.icon;
            const count = getComorbiditiesByCategory(cat.id).length;
            const isSelected = selectedCategory === cat.id;
            const hasItems = count > 0;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                className={`rounded-2xl border p-3.5 text-left transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
                  isSelected
                    ? isDark
                      ? style.activeRingDark
                      : style.activeRingLight
                    : hasItems
                      ? isDark
                        ? 'bg-slate-900/90 border-slate-700/90 hover:border-indigo-500/50'
                        : 'bg-white border-slate-200 hover:border-indigo-300 shadow-xs'
                      : isDark
                        ? 'bg-slate-950/50 border-slate-800/70 opacity-70 hover:opacity-95'
                        : 'bg-slate-50/70 border-slate-200/70 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isDark ? `${style.iconBgDark} ${style.iconTextDark}` : `${style.iconBgLight} ${style.iconTextLight}`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                      hasItems
                        ? isDark
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : isDark
                          ? 'bg-slate-900 text-slate-500 border-slate-800'
                          : 'bg-white text-slate-400 border-slate-200'
                    }`}
                  >
                    {hasItems ? `${count} Aktif` : 'Yakında'}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className={`text-xs font-extrabold leading-snug ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    {cat.shortName}
                  </div>
                  <p className={`text-[11px] leading-snug line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
