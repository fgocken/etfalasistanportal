import React, { useState, useMemo, useEffect, useCallback } from 'react';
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
  BookOpen,
  LayoutGrid,
  LayoutList,
  Stethoscope,
  Star,
  Clock,
  FolderOpen,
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
  getSubgroupBucketsForCategory,
  searchComorbidities,
  COMORBIDITY_TOTAL_COUNT,
  ORPHAN_TOTAL_COUNT,
  ComorbiditySubgroupBucket,
} from '../../data/comorbidities';
import { ComorbidityDetailView } from './ComorbidityDetailView';
import { PortalLink } from '../common/PortalLink';
import { useHashSubRoute } from '../../hooks/useHashSubRoute';
import { extractShortEnglishName } from '../../utils/comorbidityTextFormat';

interface ComorbiditiesWorkspaceProps {
  isDark: boolean;
  initialComorbidityId?: string | null;
}

type ViewMode = 'compact' | 'cards';

const FAVORITES_STORAGE_KEY = 'etfal_comorbidity_favorites';
const RECENT_STORAGE_KEY = 'etfal_comorbidity_recent';
const VIEW_MODE_STORAGE_KEY = 'etfal_comorbidity_view_mode';
const MAX_RECENT_ITEMS = 6;

function readStoredIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string' && Boolean(getComorbidityById(item)));
  } catch {
    return [];
  }
}

function readStoredViewMode(): ViewMode {
  try {
    const raw = localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    return raw === 'cards' ? 'cards' : 'compact';
  } catch {
    return 'compact';
  }
}

function stripInlineMarkdown(text: string): string {
  return text.replace(/\*\*/g, '').replace(/`/g, '');
}

/** Hepatobilier & GİS: Karaciğer & Safra Yolları SVG İkonu */
const LiverIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.5 14.5C3.5 11.5 5 6.5 10 6c3.5-.3 7 .5 9.5 2.2 1.2.8 1.3 2.5.2 3.5-2.2 2-5.2 2.3-7.5 3.8-1.5 1-3 2.5-5 2.5-1.4 0-2.2-1.5-2.7-3.5Z" />
    <path d="M11 11.5c1.5 1 2.2 2.5 2 4.5" />
    <circle cx="15" cy="16.5" r="1.5" />
  </svg>
);

/** Renal: Böbrek SVG İkonu */
const KidneyIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7.5 4.5c-2.5 0-4 2-4 5 0 4.5 2 9 4.5 9 1.6 0 2.5-1.3 2.5-3.2 0-1.5-.8-2.3-.8-3.8s.8-2.3.8-3.8c0-2-1-3.2-3-3.2Z" />
    <path d="M16.5 4.5c2.5 0 4 2 4 5 0 4.5-2 9-4.5 9-1.6 0-2.5-1.3-2.5-3.2 0-1.5.8-2.3.8-3.8s-.8-2.3-.8-3.8c0-2 1-3.2 3-3.2Z" />
  </svg>
);

const CATEGORY_STYLE: Record<
  ComorbidityCategory,
  {
    icon: React.ComponentType<{ className?: string }>;
    accentDark: string;
    accentLight: string;
    tabActiveDark: string;
    tabActiveLight: string;
  }
> = {
  kardiyovaskuler: {
    icon: HeartPulse,
    accentDark: 'text-rose-400',
    accentLight: 'text-rose-700',
    tabActiveDark: 'bg-rose-600 border-rose-500 text-white',
    tabActiveLight: 'bg-rose-600 border-rose-600 text-white',
  },
  solunum: {
    icon: Wind,
    accentDark: 'text-sky-400',
    accentLight: 'text-sky-700',
    tabActiveDark: 'bg-sky-600 border-sky-500 text-white',
    tabActiveLight: 'bg-sky-600 border-sky-600 text-white',
  },
  endokrin_metabolik: {
    icon: Flame,
    accentDark: 'text-amber-400',
    accentLight: 'text-amber-700',
    tabActiveDark: 'bg-amber-600 border-amber-500 text-white',
    tabActiveLight: 'bg-amber-600 border-amber-600 text-white',
  },
  norolojik_noromuskuler: {
    icon: Brain,
    accentDark: 'text-indigo-400',
    accentLight: 'text-indigo-700',
    tabActiveDark: 'bg-indigo-600 border-indigo-500 text-white',
    tabActiveLight: 'bg-indigo-600 border-indigo-600 text-white',
  },
  renal_elektrolit: {
    icon: KidneyIcon,
    accentDark: 'text-cyan-400',
    accentLight: 'text-cyan-700',
    tabActiveDark: 'bg-cyan-600 border-cyan-500 text-white',
    tabActiveLight: 'bg-cyan-600 border-cyan-600 text-white',
  },
  hepatobilier_gis: {
    icon: LiverIcon,
    accentDark: 'text-emerald-400',
    accentLight: 'text-emerald-700',
    tabActiveDark: 'bg-emerald-600 border-emerald-500 text-white',
    tabActiveLight: 'bg-emerald-600 border-emerald-600 text-white',
  },
  hematolojik_onkolojik: {
    icon: Droplets,
    accentDark: 'text-red-400',
    accentLight: 'text-red-700',
    tabActiveDark: 'bg-red-600 border-red-500 text-white',
    tabActiveLight: 'bg-red-600 border-red-600 text-white',
  },
  romatolojik_immunolojik: {
    icon: ShieldAlert,
    accentDark: 'text-teal-400',
    accentLight: 'text-teal-700',
    tabActiveDark: 'bg-teal-600 border-teal-500 text-white',
    tabActiveLight: 'bg-teal-600 border-teal-600 text-white',
  },
  ozel_populasyon: {
    icon: Baby,
    accentDark: 'text-pink-400',
    accentLight: 'text-pink-700',
    tabActiveDark: 'bg-pink-600 border-pink-500 text-white',
    tabActiveLight: 'bg-pink-600 border-pink-600 text-white',
  },
  oksuz_hastaliklar: {
    icon: Dna,
    accentDark: 'text-violet-300',
    accentLight: 'text-violet-700',
    tabActiveDark: 'bg-violet-600 border-violet-500 text-white',
    tabActiveLight: 'bg-violet-600 border-violet-600 text-white',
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

interface DisplaySection {
  id: string;
  categoryId?: ComorbidityCategory;
  categoryTitle?: string;
  title: string;
  isCrossSystem?: boolean;
  items: ComorbidityDefinition[];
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
  const [selectedSubgroup, setSelectedSubgroup] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>(readStoredViewMode);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readStoredIds(FAVORITES_STORAGE_KEY));
  const [recentIds, setRecentIds] = useState<string[]>(() => readStoredIds(RECENT_STORAGE_KEY));

  const selectedDisease = useMemo(
    () => (activeSubId ? getComorbidityById(activeSubId) || null : null),
    [activeSubId]
  );

  // Açılan her hastalığı son bakılanlar listesine kaydet (derin bağlantılar dahil)
  useEffect(() => {
    if (!selectedDisease) return;
    setRecentIds((prev) => {
      const next = [selectedDisease.id, ...prev.filter((id) => id !== selectedDisease.id)].slice(0, MAX_RECENT_ITEMS);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, [selectedDisease]);

  const handleSetViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    try {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleFavorite = useCallback((id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecentIds([]);
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSelectCategory = useCallback((cat: ComorbidityCategory | null) => {
    setSelectedCategory(cat);
    setSelectedSubgroup(null);
  }, []);

  // Aktif ve henüz içeriği olmayan organ sistemlerini ayır
  const { activeCategories, plannedCategories } = useMemo(() => {
    const active: { meta: (typeof COMORBIDITY_CATEGORIES)[number]; count: number }[] = [];
    const planned: (typeof COMORBIDITY_CATEGORIES)[number][] = [];

    for (const cat of COMORBIDITY_CATEGORIES) {
      const count = getComorbiditiesByCategory(cat.id).length;
      if (count > 0) {
        active.push({ meta: cat, count });
      } else {
        planned.push(cat);
      }
    }
    return { activeCategories: active, plannedCategories: planned };
  }, []);

  // Seçili kategori altındaki klinik alt gruplar (çip çubuğu için)
  const categorySubgroupBuckets: ComorbiditySubgroupBucket[] = useMemo(() => {
    if (!selectedCategory) return [];
    const categoryDiseases = getComorbiditiesByCategory(selectedCategory);
    return getSubgroupBucketsForCategory(selectedCategory, categoryDiseases);
  }, [selectedCategory]);

  // Ekranda gösterilecek gruplanmış bölümler
  const displaySections: DisplaySection[] = useMemo(() => {
    const trimmed = searchQuery.trim();

    // 1. Arama aktifse: tek liste hâlinde anlık arama sonuçları
    if (trimmed) {
      let matches = searchComorbidities(trimmed);
      if (selectedCategory) {
        const catIds = new Set(getComorbiditiesByCategory(selectedCategory).map((d) => d.id));
        matches = matches.filter((d) => catIds.has(d.id));
      }
      if (selectedCategory && selectedSubgroup) {
        const bucket = categorySubgroupBuckets.find((b) => b.id === selectedSubgroup);
        if (bucket) {
          const subIds = new Set(bucket.items.map((d) => d.id));
          matches = matches.filter((d) => subIds.has(d.id));
        }
      }
      return matches.length > 0
        ? [
            {
              id: 'search-results',
              title: `Arama Sonuçları`,
              items: matches,
            },
          ]
        : [];
    }

    // 2. Belirli bir organ sistemi seçiliyse: alt gruplara göre bölünmüş görünüm
    if (selectedCategory) {
      const bucketsToShow = selectedSubgroup
        ? categorySubgroupBuckets.filter((b) => b.id === selectedSubgroup)
        : categorySubgroupBuckets;

      return bucketsToShow.map((bucket) => ({
        id: bucket.id,
        categoryId: selectedCategory,
        title: bucket.label,
        isCrossSystem: bucket.isCrossSystem,
        items: bucket.items,
      }));
    }

    // 3. "Tümü" seçiliyse: Her hastalığı yalnızca birincil organ sistemi ve klinik alt grubu altında grupla (tekrarsız)
    const sections: DisplaySection[] = [];
    for (const cat of COMORBIDITY_CATEGORIES) {
      if (cat.isOrphanBucket) continue;
      const primaryInCat = REGISTERED_COMORBIDITIES.filter((d) => d.category === cat.id);
      if (primaryInCat.length === 0) continue;

      const buckets = getSubgroupBucketsForCategory(cat.id, primaryInCat);
      for (const bucket of buckets) {
        sections.push({
          id: `all-${cat.id}-${bucket.id}`,
          categoryId: cat.id,
          categoryTitle: cat.shortName,
          title: buckets.length === 1 ? cat.name : bucket.label,
          items: bucket.items,
        });
      }
    }
    return sections;
  }, [searchQuery, selectedCategory, selectedSubgroup, categorySubgroupBuckets]);

  const allOrderedDiseases = useMemo(() => {
    const ordered: ComorbidityDefinition[] = [];
    const seen = new Set<string>();
    for (const cat of COMORBIDITY_CATEGORIES) {
      if (cat.isOrphanBucket) continue;
      const primaryInCat = REGISTERED_COMORBIDITIES.filter((d) => d.category === cat.id);
      if (primaryInCat.length === 0) continue;
      const buckets = getSubgroupBucketsForCategory(cat.id, primaryInCat);
      for (const bucket of buckets) {
        for (const item of bucket.items) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            ordered.push(item);
          }
        }
      }
    }
    for (const item of REGISTERED_COMORBIDITIES) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        ordered.push(item);
      }
    }
    return ordered;
  }, []);

  const flattenedVisibleDiseases = useMemo(() => {
    const seen = new Set<string>();
    const list: ComorbidityDefinition[] = [];
    for (const section of displaySections) {
      for (const item of section.items) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          list.push(item);
        }
      }
    }
    return list;
  }, [displaySections]);

  const adjacentDiseases = useMemo(() => {
    if (!selectedDisease) return undefined;

    let navList = flattenedVisibleDiseases;
    let idx = navList.findIndex((d) => d.id === selectedDisease.id);
    let scopeLabel: string | undefined;

    if (idx !== -1 && navList.length > 1) {
      if (searchQuery.trim()) {
        scopeLabel = 'Arama';
      } else if (selectedCategory) {
        const catMeta = COMORBIDITY_CATEGORIES.find((c) => c.id === selectedCategory);
        scopeLabel = catMeta?.shortName;
      } else {
        scopeLabel = 'Tümü';
      }
    } else {
      navList = allOrderedDiseases;
      idx = navList.findIndex((d) => d.id === selectedDisease.id);
      scopeLabel = 'Tümü';
    }

    if (idx === -1 || navList.length <= 1) return undefined;

    return {
      prev: idx > 0 ? navList[idx - 1] : undefined,
      next: idx < navList.length - 1 ? navList[idx + 1] : undefined,
      currentIndex: idx + 1,
      totalCount: navList.length,
      scopeLabel,
    };
  }, [selectedDisease, flattenedVisibleDiseases, allOrderedDiseases, searchQuery, selectedCategory]);

  const favoriteDiseases = useMemo(
    () => favoriteIds.map((id) => getComorbidityById(id)).filter((d): d is ComorbidityDefinition => Boolean(d)),
    [favoriteIds]
  );

  const recentOnlyDiseases = useMemo(
    () =>
      recentIds
        .filter((id) => !favoriteIds.includes(id))
        .map((id) => getComorbidityById(id))
        .filter((d): d is ComorbidityDefinition => Boolean(d)),
    [recentIds, favoriteIds]
  );

  if (selectedDisease) {
    return (
      <ComorbidityDetailView
        disease={selectedDisease}
        isDark={isDark}
        onBack={() => selectSub(null)}
        backLabel="Komorbiditeler Listesine Dön"
        onSelectDisease={(id) => selectSub(id)}
        adjacentDiseases={adjacentDiseases}
      />
    );
  }

  const activeCategoryMeta = selectedCategory
    ? COMORBIDITY_CATEGORIES.find((c) => c.id === selectedCategory) || null
    : null;

  const showSubgroupBar = Boolean(selectedCategory && categorySubgroupBuckets.length > 1);
  const showQuickAccessStrip = !searchQuery.trim() && (favoriteDiseases.length > 0 || recentOnlyDiseases.length > 0);

  return (
    <div className="space-y-4">
      {/* Üst Başlık, Arama ve Doğrudan Organ Sistemi Sekmeleri */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/30 border-slate-800'
            : 'bg-gradient-to-br from-white via-white to-indigo-50/40 border-slate-200/90 shadow-xs'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  isDark
                    ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                    : 'bg-indigo-50 text-indigo-800 border-indigo-200'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Stoelting · Miller · OrphanAnesthesia</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
                  isDark
                    ? 'bg-slate-800/80 text-slate-300 border-slate-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Activity className="w-3 h-3" />
                <span>{COMORBIDITY_TOTAL_COUNT} Hastalık · {ORPHAN_TOTAL_COUNT} Öksüz</span>
              </span>
            </div>

            <h1 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
              Perioperatif Komorbiditelerin Yönetimi
            </h1>
          </div>

          {/* Kompakt Fihrist / Detaylı Kart Görünüm Seçici */}
          <div
            className={`inline-flex items-center self-start md:self-auto rounded-xl border p-1 ${
              isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100/80 border-slate-200'
            }`}
            role="group"
            aria-label="Görünüm modu"
          >
            <button
              type="button"
              onClick={() => handleSetViewMode('compact')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'compact'
                  ? isDark
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-900 shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>Fihrist</span>
            </button>
            <button
              type="button"
              onClick={() => handleSetViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'cards'
                  ? isDark
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-900 shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Kart</span>
            </button>
          </div>
        </div>

        {/* Arama Çubuğu */}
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
            placeholder="Hastalık, kısaltma, ORPHA kodu veya ilaç ara (örn: Aort, NPPE, WPW, Amiodaron, GLP-1)..."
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

        {/* 1. Satır: Aktif Organ Sistemi Sekmeleri */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectCategory(null)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === null
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : isDark
                  ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Tümü</span>
            <span
              className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono font-bold ${
                selectedCategory === null
                  ? 'bg-white/20 text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-100 text-slate-500'
              }`}
            >
              {COMORBIDITY_TOTAL_COUNT}
            </span>
          </button>

          {activeCategories.map(({ meta, count }) => {
            const style = CATEGORY_STYLE[meta.id];
            const Icon = style.icon;
            const active = selectedCategory === meta.id;
            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => handleSelectCategory(active ? null : meta.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? isDark
                      ? style.tabActiveDark
                      : style.tabActiveLight
                    : isDark
                      ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : isDark ? style.accentDark : style.accentLight}`} />
                <span>{meta.shortName}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono font-bold ${
                    active
                      ? 'bg-white/20 text-white'
                      : isDark
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Satır: Seçili Sistemdeki Klinik Alt Gruplar (Örn: Kapak · Konjenital · Aritmi) */}
        {showSubgroupBar && (
          <div
            className={`pt-2.5 border-t flex flex-wrap items-center gap-1.5 ${
              isDark ? 'border-slate-800/80' : 'border-slate-200/80'
            }`}
          >
            <span className={`text-[11px] font-semibold mr-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Alt Grup:
            </span>
            <button
              type="button"
              onClick={() => setSelectedSubgroup(null)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                selectedSubgroup === null
                  ? isDark
                    ? 'bg-slate-100 border-slate-100 text-slate-950'
                    : 'bg-slate-900 border-slate-900 text-white'
                  : isDark
                    ? 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Tümü ({categorySubgroupBuckets.reduce((sum, b) => sum + b.items.length, 0)})
            </button>

            {categorySubgroupBuckets.map((bucket) => {
              const active = selectedSubgroup === bucket.id;
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => setSelectedSubgroup(active ? null : bucket.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-slate-100 border-slate-100 text-slate-950'
                        : 'bg-slate-900 border-slate-900 text-white'
                      : bucket.isCrossSystem
                        ? isDark
                          ? 'bg-slate-950/60 border-dashed border-slate-700 text-slate-400 hover:text-slate-200'
                          : 'bg-slate-50/70 border-dashed border-slate-300 text-slate-600 hover:text-slate-900'
                        : isDark
                          ? 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{bucket.shortLabel}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active
                        ? isDark
                          ? 'text-slate-700'
                          : 'text-slate-300'
                        : isDark
                          ? 'text-slate-500'
                          : 'text-slate-400'
                    }`}
                  >
                    {bucket.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Favoriler ve Son Bakılanlar İnce Şeridi (Yalnızca kayıt varsa görünür) */}
      {showQuickAccessStrip && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center gap-2 ${
            isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50/80 border-slate-200/90'
          }`}
        >
          {favoriteDiseases.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold mr-0.5 ${
                  isDark ? 'text-amber-400' : 'text-amber-700'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>Favoriler:</span>
              </span>
              {favoriteDiseases.map((d) => (
                <PortalLink
                  key={`fav-${d.id}`}
                  href={getSubHref(d.id)}
                  onNavigate={() => selectSub(d.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors ${
                    isDark
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-200 hover:bg-amber-500/20'
                      : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <span>{d.shortCode || d.name}</span>
                </PortalLink>
              ))}
            </div>
          )}

          {favoriteDiseases.length > 0 && recentOnlyDiseases.length > 0 && (
            <span className={`hidden sm:inline text-xs ${isDark ? 'text-slate-700' : 'text-slate-300'}`}>|</span>
          )}

          {recentOnlyDiseases.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 flex-1">
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-semibold mr-0.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Son Bakılanlar:</span>
              </span>
              {recentOnlyDiseases.map((d) => (
                <PortalLink
                  key={`recent-${d.id}`}
                  href={getSubHref(d.id)}
                  onNavigate={() => selectSub(d.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
                    isDark
                      ? 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-indigo-500/50 hover:text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-slate-950'
                  }`}
                >
                  <span>{d.shortCode || d.name}</span>
                </PortalLink>
              ))}
              <button
                type="button"
                onClick={clearRecent}
                className={`ml-auto text-[11px] font-medium px-1.5 py-0.5 rounded hover:underline cursor-pointer ${
                  isDark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Temizle
              </button>
            </div>
          )}
        </div>
      )}

      {/* Aktif Filtre Özeti & Sonuç Sayacı */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2">
          <h2 className={`text-sm sm:text-base font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {searchQuery.trim()
              ? `“${searchQuery.trim()}” için sonuçlar`
              : activeCategoryMeta
                ? activeCategoryMeta.name
                : 'Tüm Komorbiditeler (Sistem ve Alt Gruplara Göre)'}
          </h2>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
              isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {flattenedVisibleDiseases.length}
          </span>
        </div>

        {(selectedCategory || selectedSubgroup || searchQuery.trim()) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(null);
              setSelectedSubgroup(null);
              setSearchQuery('');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
            }`}
          >
            <X className="w-3 h-3" />
            <span>Filtreleri Sıfırla</span>
          </button>
        )}
      </div>

      {/* Gruplanmış Hastalık Listesi (Kompakt Fihrist veya Detaylı Kart) */}
      {displaySections.length === 0 ? (
        <div
          className={`rounded-2xl border p-8 text-center space-y-2 ${
            isDark ? 'bg-slate-900/60 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <p className="text-sm font-semibold">Bu arama veya filtrede eşleşen hastalık bulunamadı.</p>
          <p className="text-xs">Farklı bir anahtar kelime deneyin veya kategori filtresini kaldırın.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {displaySections.map((section) => {
            const catStyle = section.categoryId ? CATEGORY_STYLE[section.categoryId] : null;
            const SectionIcon = catStyle?.icon || FolderOpen;

            return (
              <section key={section.id} className="space-y-2.5">
                {/* Alt Grup / Bölüm Başlığı */}
                <div
                  className={`flex items-center justify-between gap-2 pb-1.5 border-b ${
                    isDark ? 'border-slate-800/90' : 'border-slate-200/90'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <SectionIcon
                      className={`w-4 h-4 shrink-0 ${
                        catStyle
                          ? isDark
                            ? catStyle.accentDark
                            : catStyle.accentLight
                          : isDark
                            ? 'text-indigo-400'
                            : 'text-indigo-600'
                      }`}
                    />
                    {section.categoryTitle && (
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                          catStyle
                            ? isDark
                              ? catStyle.accentDark
                              : catStyle.accentLight
                            : isDark
                              ? 'text-slate-400'
                              : 'text-slate-500'
                        }`}
                      >
                        {section.categoryTitle} ·
                      </span>
                    )}
                    <h3
                      className={`text-xs sm:text-sm font-bold truncate ${
                        section.isCrossSystem
                          ? isDark
                            ? 'text-slate-400'
                            : 'text-slate-600'
                          : isDark
                            ? 'text-slate-100'
                            : 'text-slate-900'
                      }`}
                    >
                      {section.title}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                      isDark ? 'bg-slate-800/80 text-slate-400' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {section.items.length}
                  </span>
                </div>

                {/* Kompakt Klinik Fihrist Görünümü (Varsayılan — Tek Bakışta 20+ Hastalık) */}
                {viewMode === 'compact' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
                    {section.items.map((disease) => {
                      const isFav = favoriteIds.includes(disease.id);
                      const hasEcg = Boolean(disease.ecgStrip || (disease.ecgStrips && disease.ecgStrips.length > 0));
                      return (
                        <PortalLink
                          key={`${section.id}-${disease.id}`}
                          href={getSubHref(disease.id)}
                          onNavigate={() => selectSub(disease.id)}
                          className={`group rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-all ${
                            isDark
                              ? 'bg-slate-900/85 border-slate-800 hover:border-indigo-500/60 hover:bg-slate-900'
                              : 'bg-white border-slate-200/90 hover:border-indigo-400 hover:shadow-xs'
                          }`}
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`text-[13px] font-bold leading-snug truncate transition-colors ${
                                  isDark
                                    ? 'text-slate-100 group-hover:text-indigo-300'
                                    : 'text-slate-900 group-hover:text-indigo-700'
                                }`}
                                title={disease.name}
                              >
                                {disease.name}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {disease.shortCode && (
                                <span
                                  className={`font-mono text-[10px] font-semibold px-1.5 py-0.2 rounded ${
                                    isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {disease.shortCode}
                                </span>
                              )}
                              {hasEcg && (
                                <span
                                  className={`font-mono text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                                    isDark
                                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  }`}
                                >
                                  EKG
                                </span>
                              )}
                              {disease.isOrphan && (
                                <span
                                  className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                                    isDark
                                      ? 'bg-violet-500/15 text-violet-200 border-violet-500/35'
                                      : 'bg-violet-50 text-violet-700 border-violet-200'
                                  }`}
                                >
                                  <Dna className="w-2.5 h-2.5" />
                                  <span>{disease.orphaCode || 'Öksüz'}</span>
                                </span>
                              )}
                              {section.isCrossSystem && (
                                <span
                                  className={`text-[10px] font-medium px-1.5 py-0.2 rounded ${
                                    isDark ? 'bg-slate-800/70 text-slate-400' : 'bg-slate-100 text-slate-500'
                                  }`}
                                >
                                  {disease.categoryName}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => toggleFavorite(disease.id, e)}
                              title={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                              aria-label={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                              className={`p-1 rounded-lg transition-colors cursor-pointer ${
                                isFav
                                  ? 'text-amber-500 hover:bg-amber-500/15'
                                  : isDark
                                    ? 'text-slate-600 opacity-60 group-hover:opacity-100 hover:text-amber-400 hover:bg-slate-800'
                                    : 'text-slate-300 opacity-70 group-hover:opacity-100 hover:text-amber-500 hover:bg-slate-100'
                              }`}
                            >
                              <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                            </button>
                            <ChevronRight
                              className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                                isDark ? 'text-slate-500 group-hover:text-indigo-400' : 'text-slate-400 group-hover:text-indigo-600'
                              }`}
                            />
                          </div>
                        </PortalLink>
                      );
                    })}
                  </div>
                ) : (
                  /* Detaylı Kart Görünümü */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {section.items.map((disease) => {
                      const isFav = favoriteIds.includes(disease.id);
                      const hasEcg = Boolean(disease.ecgStrip || (disease.ecgStrips && disease.ecgStrips.length > 0));
                      return (
                        <PortalLink
                          key={`${section.id}-${disease.id}`}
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
                                {hasEcg && (
                                  <span
                                    className={`font-mono px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                                      isDark
                                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    }`}
                                  >
                                    EKG Şeritli
                                  </span>
                                )}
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

                              <div className="flex items-center gap-1.5">
                                {disease.shortCode && (
                                  <span
                                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                      isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                                    }`}
                                  >
                                    {disease.shortCode}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={(e) => toggleFavorite(disease.id, e)}
                                  title={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                                  aria-label={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                                  className={`p-1 rounded-lg transition-colors cursor-pointer ${
                                    isFav
                                      ? 'text-amber-500 hover:bg-amber-500/15'
                                      : isDark
                                        ? 'text-slate-500 hover:text-amber-400 hover:bg-slate-800'
                                        : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
                                  }`}
                                >
                                  <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                                </button>
                              </div>
                            </div>

                            <div>
                              <h4
                                className={`text-base font-extrabold leading-snug transition-colors ${
                                  isDark
                                    ? 'text-slate-100 group-hover:text-indigo-300'
                                    : 'text-slate-900 group-hover:text-indigo-700'
                                }`}
                              >
                                {disease.name}
                              </h4>
                              {disease.englishName && (
                                <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                  {extractShortEnglishName(disease.englishName)}
                                </p>
                              )}
                            </div>

                            <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                              {stripInlineMarkdown(disease.summary)}
                            </p>

                            {disease.tags && disease.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                {disease.tags.slice(0, 3).map((tag, idx) => (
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
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Henüz İçerik Eklenmemiş Planlanan Sistemler (Alt Bilgi Şeridi) */}
      {plannedCategories.length > 0 && !searchQuery.trim() && !selectedCategory && (
        <div
          className={`rounded-xl border px-4 py-3 flex flex-wrap items-center gap-2 text-xs ${
            isDark ? 'bg-slate-950/50 border-slate-800/80 text-slate-400' : 'bg-slate-50/80 border-slate-200/80 text-slate-500'
          }`}
        >
          <span className="font-semibold">Sıradaki Organ Sistemleri:</span>
          {plannedCategories.map((cat) => {
            const Icon = CATEGORY_STYLE[cat.id].icon;
            return (
              <span
                key={cat.id}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] ${
                  isDark ? 'bg-slate-900/70 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{cat.shortName}</span>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};
