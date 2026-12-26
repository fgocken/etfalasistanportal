import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Search,
  LayoutGrid,
  ArrowLeft,
  Bug,
  Sun,
  Moon,
  Clock,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import type { ToolTabId, ToolItemDef } from '../PortalWorkspace';

export interface DrawerNavGroup {
  id: string;
  label: string;
  toolIds: ToolTabId[];
}

/**
 * Alternatif 1 — Perioperatif Kronoloji (Anestezi İş Akışı Sırası)
 * Acil Kriz en üstte ayrı vurgulu kart olarak yer alır; kalan 22 modül 6 klinik grupta toplanır (toplam 23 araç).
 */
export const PERIOPERATIVE_DRAWER_GROUPS: DrawerNavGroup[] = [
  {
    id: 'preop-planlama',
    label: 'Preoperatif & Vaka Planlama',
    toolIds: ['preop', 'comorbidities', 'procedures'],
  },
  {
    id: 'ilac-hesaplayici',
    label: 'İlaçlar & Hesaplayıcılar',
    toolIds: ['treatments', 'infusion', 'calculator', 'abg'],
  },
  {
    id: 'intraop-girisim',
    label: 'İntraoperatif & Girişimler',
    toolIds: ['airway', 'vascular-access', 'nerve-blocks', 'monitoring', 'intraop'],
  },
  {
    id: 'solunum-ybu',
    label: 'Solunum & Yoğun Bakım',
    toolIds: ['mechanical-ventilation', 'icu'],
  },
  {
    id: 'egitim-kutuphane',
    label: 'Eğitim & Kütüphane',
    toolIds: ['basics', 'infographics', 'question-bank', 'podcast', 'references'],
  },
  {
    id: 'klinik-nobet',
    label: 'Klinik & Nöbet',
    toolIds: ['schedule', 'roster', 'contacts'],
  },
];

/** Drawer satırlarında tek satırda temiz okunan kısa başlıklar */
export const DRAWER_SHORT_LABELS: Partial<Record<ToolTabId, string>> = {
  emergencies: 'Anestezi Acilleri & Troubleshooting',
  preop: 'Preoperatif Değerlendirme',
  comorbidities: 'Komorbiditelerin Yönetimi',
  procedures: 'Prosedür Bazlı Anestezi',
  treatments: 'Tedaviler ve İlaçlar',
  infusion: 'İnfüzyon Hızı Hesaplayıcı',
  calculator: 'Doz Ağırlığı, TV & 4-2-1 Sıvı',
  abg: 'Yatak Başı Kan Gazı Analizi',
  airway: 'Hava Yolu Yönetimi',
  'vascular-access': 'Güvenli Vasküler Erişim',
  'nerve-blocks': 'Nöraksiyel, Sinir Blokları & LAST',
  monitoring: 'Monitörizasyon & İntraop Takip',
  intraop: 'İntraoperatif Sıvı Yönetimi',
  'mechanical-ventilation': 'Solunumsal Destek',
  icu: 'Yoğun Bakım (YBÜ · CRRT)',
  basics: 'Temel Bilgiler',
  infographics: 'Klinik İnfografikler',
  'question-bank': 'Soru Bankası',
  podcast: 'Etfal Anestezi Podcast',
  references: 'Kaynaklar ve İleri Okuma',
  schedule: 'Haftalık Mesai Programı',
  roster: 'Asistan Nöbet Çizelgesi',
  contacts: 'Klinik ve Dahili Hatlar',
};

function normalizeTr(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}

interface PortalNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: 'tools' | ToolTabId;
  onSelectTab: (tabId: 'tools' | ToolTabId) => void;
  allTools: Record<ToolTabId, ToolItemDef>;
  recentTools: ToolTabId[];
  onOpenGlobalSearch: () => void;
  onBackToWelcome: () => void;
  onOpenBugReport: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  emergencyCount: number;
  comorbidityCount: number;
  procedureCount: number;
}

export const PortalNavigationDrawer: React.FC<PortalNavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  allTools,
  recentTools,
  onOpenGlobalSearch,
  onBackToWelcome,
  onOpenBugReport,
  isDark,
  onToggleTheme,
  emergencyCount,
  comorbidityCount,
  procedureCount,
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const filterInputRef = useRef<HTMLInputElement>(null);

  // Lock background scroll while drawer is open and clear filter on close
  useEffect(() => {
    if (!isOpen) {
      setFilterQuery('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const normalizedQuery = useMemo(() => normalizeTr(filterQuery), [filterQuery]);

  const matchesTool = (toolId: ToolTabId, groupLabel?: string): boolean => {
    if (!normalizedQuery) return true;
    const def = allTools[toolId];
    if (!def) return false;
    const shortLabel = DRAWER_SHORT_LABELS[toolId] || def.title;
    const haystack = normalizeTr(
      `${shortLabel} ${def.title} ${def.badge || ''} ${groupLabel || ''}`
    );
    return haystack.includes(normalizedQuery);
  };

  const showEmergencyCard = matchesTool('emergencies', 'Acil Kriz');

  const filteredGroups = useMemo(() => {
    return PERIOPERATIVE_DRAWER_GROUPS.map((group) => ({
      ...group,
      toolIds: group.toolIds.filter((id) => matchesTool(id, group.label)),
    })).filter((group) => group.toolIds.length > 0);
  }, [normalizedQuery, allTools]);

  const hasAnyMatch = showEmergencyCard || filteredGroups.length > 0;

  const getCompactCountBadge = (toolId: ToolTabId): string | null => {
    if (toolId === 'comorbidities') return `${comorbidityCount}`;
    if (toolId === 'procedures') return `${procedureCount}`;
    if (toolId === 'emergencies') return `${emergencyCount}`;
    return null;
  };

  const handleNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: 'tools' | ToolTabId
  ) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      onSelectTab(target);
      onClose();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const validRecents = useMemo(
    () => recentTools.filter((id) => Boolean(allTools[id])).slice(0, 4),
    [recentTools, allTools]
  );

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 transition-opacity duration-200 ${
          isDark ? 'bg-slate-950/70 backdrop-blur-[2px]' : 'bg-slate-900/40 backdrop-blur-[2px]'
        }`}
      />

      {/* Slide-Over Drawer Panel */}
      <aside
        role="dialog"
        aria-modal={isOpen ? 'true' : undefined}
        aria-label="Klinik navigasyon menüsü"
        className={`fixed top-0 left-0 bottom-0 w-[312px] sm:w-[336px] max-w-[88vw] flex flex-col border-r shadow-2xl transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          isDark
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Top Institutional Header */}
        <div
          className={`px-4 py-3.5 border-b flex items-center justify-between gap-2 shrink-0 ${
            isDark ? 'border-slate-800/90 bg-slate-900/60' : 'border-slate-200/90 bg-slate-50/70'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/aistudio/sisli-etfal-logo-png_seeklogo-246491_e70206cc.png"
              alt="Şişli Etfal"
              className={`w-8 h-8 object-contain shrink-0 ${
                isDark ? 'invert brightness-200 opacity-90' : 'opacity-90'
              }`}
            />
            <div className="min-w-0">
              <div
                className={`text-[10px] font-semibold uppercase tracking-[0.1em] truncate ${
                  isDark ? 'text-teal-400/90' : 'text-teal-700'
                }`}
              >
                Şişli Etfal Anestezi
              </div>
              <div className="font-serif text-base font-semibold leading-tight truncate">
                Klinik Menü
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Menüyü kapat"
            title="Kapat (Esc)"
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
              isDark
                ? 'border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Filter & Global Search Trigger */}
        <div
          className={`px-3.5 py-2.5 border-b space-y-2 shrink-0 ${
            isDark ? 'border-slate-800/80' : 'border-slate-100'
          }`}
        >
          <div className="relative">
            <Search
              className={`w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            />
            <input
              ref={filterInputRef}
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Modül filtrele (örn. kan gazı, blok)..."
              className={`w-full pl-8 pr-7 py-1.5 text-xs rounded-lg border outline-none transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:border-teal-500/60'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-teal-500'
              }`}
            />
            {filterQuery && (
              <button
                type="button"
                onClick={() => setFilterQuery('')}
                aria-label="Filtreyi temizle"
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded cursor-pointer ${
                  isDark ? 'text-slate-500 hover:text-slate-200' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenGlobalSearch();
            }}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <span className="truncate">İlaç, hastalık veya protokol içinde ara</span>
            <kbd
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0 ml-2 ${
                isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
              }`}
            >
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <nav
          aria-label="Perioperatif modüller"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-4"
        >
          {/* Overview (Dashboard) Link */}
          {!normalizedQuery && (
            <div className="space-y-2.5">
              <a
                href="#arac=dashboard"
                onClick={(e) => handleNavigate(e, 'tools')}
                className={`flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  activeTab === 'tools'
                    ? isDark
                      ? 'bg-teal-500/15 text-teal-300 border-teal-500/35'
                      : 'bg-teal-50 text-teal-800 border-teal-200'
                    : isDark
                      ? 'border-transparent text-slate-300 hover:bg-slate-900 hover:text-white'
                      : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <LayoutGrid
                    className={`w-4 h-4 shrink-0 ${
                      activeTab === 'tools'
                        ? isDark
                          ? 'text-teal-400'
                          : 'text-teal-700'
                        : isDark
                          ? 'text-slate-500'
                          : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">Genel Bakış (Dashboard)</span>
                </span>
                <span
                  className={`text-[10px] font-mono tabular-nums ${
                    isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  23
                </span>
              </a>

              {/* Recently Visited Strip */}
              {validRecents.length > 0 && (
                <div className="px-1">
                  <div
                    className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] mb-1.5 ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>Son Kullanılanlar</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {validRecents.map((toolId) => {
                      const shortLabel =
                        DRAWER_SHORT_LABELS[toolId] || allTools[toolId]?.title || toolId;
                      const isCurrent = activeTab === toolId;
                      return (
                        <a
                          key={toolId}
                          href={`#arac=${toolId}`}
                          onClick={(e) => handleNavigate(e, toolId)}
                          className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors max-w-[140px] truncate ${
                            isCurrent
                              ? isDark
                                ? 'bg-teal-500/20 text-teal-200 border-teal-500/40'
                                : 'bg-teal-50 text-teal-800 border-teal-200'
                              : isDark
                                ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                          title={allTools[toolId]?.title}
                        >
                          {shortLabel}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Priority Top Section: Acil Kriz */}
          {showEmergencyCard && allTools.emergencies && (
            <div>
              <div
                className={`px-2 mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.09em] ${
                  isDark ? 'text-rose-400/90' : 'text-rose-700'
                }`}
              >
                <span>Acil Kriz</span>
                <span className="font-mono tabular-nums opacity-80">{emergencyCount} protokol</span>
              </div>
              <a
                href="#arac=emergencies"
                onClick={(e) => handleNavigate(e, 'emergencies')}
                title={allTools.emergencies.title}
                className={`group flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl border transition-all ${
                  activeTab === 'emergencies'
                    ? isDark
                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-100'
                      : 'bg-rose-100/90 border-rose-300 text-rose-950'
                    : isDark
                      ? 'bg-rose-950/35 border-rose-500/25 text-rose-200 hover:bg-rose-950/60 hover:border-rose-500/40'
                      : 'bg-rose-50/90 border-rose-200/90 text-rose-900 hover:bg-rose-100/80 hover:border-rose-300'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold leading-snug truncate">
                      Anestezi Acilleri
                    </span>
                    <span
                      className={`block text-[10px] truncate ${
                        isDark ? 'text-rose-300/75' : 'text-rose-700/80'
                      }`}
                    >
                      Kriz protokolleri & troubleshooting
                    </span>
                  </span>
                </span>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                    isDark ? 'text-rose-400' : 'text-rose-600'
                  }`}
                />
              </a>
            </div>
          )}

          {/* 6 Perioperative Chronology Groups */}
          {filteredGroups.map((group) => (
            <div key={group.id}>
              <div
                className={`px-2 mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.08em] ${
                  isDark ? 'text-slate-500' : 'text-slate-500'
                }`}
              >
                <span>{group.label}</span>
              </div>

              <div className="space-y-0.5">
                {group.toolIds.map((toolId) => {
                  const def = allTools[toolId];
                  if (!def) return null;
                  const Icon = def.icon;
                  const isActive = activeTab === toolId;
                  const label = DRAWER_SHORT_LABELS[toolId] || def.title;
                  const countBadge = getCompactCountBadge(toolId);

                  return (
                    <a
                      key={toolId}
                      href={`#arac=${toolId}`}
                      onClick={(e) => handleNavigate(e, toolId)}
                      title={def.title}
                      className={`relative flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors ${
                        isActive
                          ? isDark
                            ? 'bg-slate-900 text-teal-300 font-semibold'
                            : 'bg-teal-50/90 text-teal-900 font-semibold'
                          : isDark
                            ? 'text-slate-300 hover:bg-slate-900/80 hover:text-white font-medium'
                            : 'text-slate-700 hover:bg-slate-100/90 hover:text-slate-950 font-medium'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full ${
                            isDark ? 'bg-teal-400' : 'bg-teal-600'
                          }`}
                        />
                      )}

                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive
                              ? isDark
                                ? 'text-teal-400'
                                : 'text-teal-700'
                              : isDark
                                ? 'text-slate-500'
                                : 'text-slate-400'
                          }`}
                        />
                        <span className="truncate">{label}</span>
                      </span>

                      {countBadge && (
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums shrink-0 ${
                            isActive
                              ? isDark
                                ? 'bg-teal-500/20 text-teal-300'
                                : 'bg-teal-100 text-teal-800'
                              : isDark
                                ? 'bg-slate-800/90 text-slate-400'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {countBadge}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Empty Filter State */}
          {!hasAnyMatch && (
            <div
              className={`px-3 py-6 text-center rounded-xl border border-dashed ${
                isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
              }`}
            >
              <p className="text-xs font-medium">“{filterQuery}” ile eşleşen modül bulunamadı.</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGlobalSearch();
                }}
                className={`mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  isDark
                    ? 'bg-teal-500/15 text-teal-300 hover:bg-teal-500/25'
                    : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Tüm portalda ara (⌘K)</span>
              </button>
            </div>
          )}
        </nav>

        {/* Sticky Utility Footer */}
        <div
          className={`px-3 py-2.5 border-t shrink-0 flex items-center justify-between gap-1.5 ${
            isDark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onBackToWelcome();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-teal-500" />
            <span>Karşılama</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBugReport();
              }}
              title="Hata veya içerik önerisi bildir"
              className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              <Bug className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bildir</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
              aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-slate-800 text-amber-300 hover:bg-slate-800'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
