import React, { useEffect, useRef } from 'react';
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  CheckCircle2,
  Play,
  Search,
  X
} from 'lucide-react';
import {
  formatDurationClock,
  formatDurationShortTr,
  formatPubDateTr,
  PodcastEpisode,
  PodcastEpisodeProgress,
  PodcastSortOrder
} from '../../types/podcast';

export type PodcastStatusFilter = 'all' | 'in_progress' | 'completed';

interface PodcastEpisodeListProps {
  isDark: boolean;
  channelShortTitle: string;
  episodesCount: number;
  filteredEpisodes: PodcastEpisode[];
  activeEpisodeGuid: string;
  isPlaying: boolean;
  episodeProgressMap: Record<string, PodcastEpisodeProgress>;
  searchQuery: string;
  selectedCategory: string;
  availableCategories: string[];
  statusFilter: PodcastStatusFilter;
  sortOrder: PodcastSortOrder;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onStatusFilterChange: (status: PodcastStatusFilter) => void;
  onToggleSortOrder: () => void;
  onSelectEpisode: (episode: PodcastEpisode) => void;
}

export const PodcastEpisodeList: React.FC<PodcastEpisodeListProps> = ({
  isDark,
  channelShortTitle,
  episodesCount,
  filteredEpisodes,
  activeEpisodeGuid,
  isPlaying,
  episodeProgressMap,
  searchQuery,
  selectedCategory,
  availableCategories,
  statusFilter,
  sortOrder,
  onSearchChange,
  onCategoryChange,
  onStatusFilterChange,
  onToggleSortOrder,
  onSelectEpisode
}) => {
  const activeItemRef = useRef<HTMLButtonElement | null>(null);
  const lastScrolledGuidRef = useRef<string | null>(null);

  // Keep the active episode visible inside the scrollable library when navigating via Prev/Next/Auto-Next
  useEffect(() => {
    if (!activeEpisodeGuid || lastScrolledGuidRef.current === activeEpisodeGuid) return;
    lastScrolledGuidRef.current = activeEpisodeGuid;
    const el = activeItemRef.current;
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeEpisodeGuid]);

  return (
    <aside
      className={`lg:col-span-5 rounded-xl border p-4 space-y-3.5 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Bölüm Kitaplığı ({channelShortTitle})
        </h3>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSortOrder}
            title={
              sortOrder === 'newest'
                ? 'Şu an: En Yeni → En Eski. Bölüm sırasına (En Eski → En Yeni) geçmek için tıklayın.'
                : 'Şu an: Bölüm Sırası (En Eski → En Yeni). En Yeniye geçmek için tıklayın.'
            }
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {sortOrder === 'newest' ? (
              <>
                <ArrowDownWideNarrow className="w-3.5 h-3.5 text-violet-500" />
                <span>En Yeni</span>
              </>
            ) : (
              <>
                <ArrowUpNarrowWide className="w-3.5 h-3.5 text-teal-500" />
                <span>Bölüm Sırası</span>
              </>
            )}
          </button>

          <span className={`text-xs font-mono tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {filteredEpisodes.length} / {episodesCount}
          </span>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Bölüm veya konuda ara..."
          className={`w-full pl-8 pr-8 py-2 text-xs rounded-lg border focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${
            isDark
              ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600'
              : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
          }`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Aramayı temizle"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Status Segmented Tabs */}
      <div
        className={`grid grid-cols-3 gap-1 p-1 rounded-lg border ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}
      >
        {(
          [
            { id: 'all', label: 'Tümü' },
            { id: 'in_progress', label: 'Devam Eden' },
            { id: 'completed', label: 'Tamamlanan' }
          ] as { id: PodcastStatusFilter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onStatusFilterChange(tab.id)}
            className={`px-2 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap truncate ${
              statusFilter === tab.id
                ? isDark
                  ? 'bg-slate-800 text-white'
                  : 'bg-white text-slate-900 shadow-2xs'
                : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category Interactive Filter Strip */}
      {availableCategories.length > 2 && (
        <div className="flex flex-wrap gap-1.5">
          {availableCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? isDark
                      ? 'bg-violet-600/25 border-violet-500 text-violet-200 font-semibold'
                      : 'bg-violet-50 border-violet-400 text-violet-900 font-semibold'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Episode List */}
      <div className="space-y-2 max-h-[540px] overflow-y-auto pr-0.5">
        {filteredEpisodes.length === 0 ? (
          <div className={`py-8 text-center text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Seçili filtrelere uygun bölüm bulunamadı.
          </div>
        ) : (
          filteredEpisodes.map((ep) => {
            const isActive = ep.guid === activeEpisodeGuid;
            const prog = episodeProgressMap[ep.guid];
            const totalSec = prog?.durationSec || ep.durationSec || 0;
            const pct =
              prog && totalSec > 0 ? Math.min(100, Math.round((prog.positionSec / totalSec) * 100)) : 0;

            return (
              <button
                key={ep.guid}
                ref={isActive ? activeItemRef : undefined}
                type="button"
                onClick={() => onSelectEpisode(ep)}
                className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-2 ${
                  isActive
                    ? isDark
                      ? 'bg-violet-950/30 border-violet-500/70'
                      : 'bg-violet-50/70 border-violet-400'
                    : isDark
                      ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-violet-600 text-white text-[10px] font-bold">
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>{isPlaying ? 'Çalıyor' : 'Seçili'}</span>
                    </span>
                  )}
                  {ep.episodeNumber !== null && (
                    <>
                      <span className="font-mono tabular-nums font-semibold">#{ep.episodeNumber}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  {ep.pubDateIso && (
                    <>
                      <span>{formatPubDateTr(ep.pubDateIso)}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span className="font-mono tabular-nums">{formatDurationShortTr(ep.durationSec)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ep.category}</span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className={`text-xs sm:text-[13px] font-bold leading-snug line-clamp-2 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    {ep.title}
                  </div>
                  {prog?.completed && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-label="Tamamlandı" />
                  )}
                </div>

                {prog && !prog.completed && pct > 0 && (
                  <div className="space-y-1">
                    <div className={`h-1 w-full rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div
                        className="h-full bg-violet-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className={`text-[10.5px] font-mono tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      %{pct} dinlendi ({formatDurationClock(prog.positionSec)})
                    </div>
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
};
