import React, { useEffect, useRef } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';

export interface VentilationNavTabItem {
  id: string;
  shortLabel: string;
  fullLabel?: string;
}

export type VentilationNavAccent = 'sky' | 'cyan' | 'teal' | 'indigo';

/**
 * Smoothly scrolls viewport so the start of the active module tab content lands
 * neatly below the fixed portal header (64px) and mobile sticky module bar (~84px).
 */
export const scrollToVentilationTabTop = (el: HTMLElement | null) => {
  if (!el || typeof window === 'undefined') return;
  const isMobile = window.innerWidth < 1024;
  const offset = isMobile ? 156 : 88;
  const rect = el.getBoundingClientRect();
  const targetY = Math.max(0, window.scrollY + rect.top - offset);
  window.scrollTo({ top: targetY, behavior: 'smooth' });
};

const getAccentStyles = (accent: VentilationNavAccent) => {
  switch (accent) {
    case 'cyan':
      return {
        activePill: 'bg-cyan-600 border-cyan-500 text-white shadow-xs',
        activeSoft:
          'bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300',
        activeText: 'text-cyan-600 dark:text-cyan-400',
        nextCard:
          'bg-cyan-600 hover:bg-cyan-500 border-cyan-500 text-white shadow-sm'
      };
    case 'teal':
      return {
        activePill: 'bg-teal-600 border-teal-500 text-white shadow-xs',
        activeSoft:
          'bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-300',
        activeText: 'text-teal-600 dark:text-teal-400',
        nextCard:
          'bg-teal-600 hover:bg-teal-500 border-teal-500 text-white shadow-sm'
      };
    case 'indigo':
      return {
        activePill: 'bg-indigo-600 border-indigo-500 text-white shadow-xs',
        activeSoft:
          'bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
        activeText: 'text-indigo-600 dark:text-indigo-400',
        nextCard:
          'bg-indigo-600 hover:bg-indigo-500 border-indigo-500 text-white shadow-sm'
      };
    default:
      return {
        activePill: 'bg-sky-600 border-sky-500 text-white shadow-xs',
        activeSoft:
          'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300',
        activeText: 'text-sky-600 dark:text-sky-400',
        nextCard:
          'bg-sky-600 hover:bg-sky-500 border-sky-500 text-white shadow-sm'
      };
  }
};

interface VentilationMobileStickyTabBarProps {
  tabs: VentilationNavTabItem[];
  activeTabId: string;
  onSelectTab: (tabId: string) => void;
  isDark: boolean;
  accent?: VentilationNavAccent;
}

/**
 * Compact mobile-only (< lg) sticky section bar sitting directly under the 64px portal header.
 * Displays named section pills (horizontally scrollable with auto-centering) + Prev/Next controls.
 */
export const VentilationMobileStickyTabBar: React.FC<VentilationMobileStickyTabBarProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  isDark,
  accent = 'sky'
}) => {
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeTabId)
  );
  const styles = getAccentStyles(accent);
  const pillStripRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const strip = pillStripRef.current;
    const activeBtn = pillRefs.current[activeTabId];
    if (!strip || !activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth'
    });
  }, [activeTabId]);

  return (
    <div
      className={`lg:hidden sticky top-16 z-30 -mx-1 px-2.5 py-2 rounded-xl border shadow-sm backdrop-blur-md transition-colors ${
        isDark
          ? 'bg-slate-900/95 border-slate-700/90'
          : 'bg-white/95 border-slate-200'
      }`}
      role="navigation"
      aria-label="Modül Başlıkları Hızlı Geçiş Çubuğu"
    >
      {/* Row 1: Named Section Pills (Horizontally Scrollable) */}
      <div
        ref={pillStripRef}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
      >
        {tabs.map((t) => {
          const isCurrent = t.id === activeTabId;
          return (
            <button
              key={t.id}
              ref={(el) => {
                pillRefs.current[t.id] = el;
              }}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onSelectTab(t.id)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isCurrent
                  ? styles.activePill
                  : isDark
                    ? 'bg-slate-950/75 border-slate-800 text-slate-300 hover:text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950'
              }`}
            >
              {t.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Row 2: Compact Prev / Step Indicator / Top / Next */}
      <div className="mt-1.5 pt-1.5 border-t border-slate-200/70 dark:border-slate-800/90 flex items-center justify-between gap-2 text-[11px]">
        <button
          type="button"
          disabled={activeIndex <= 0}
          onClick={() => {
            if (activeIndex > 0) onSelectTab(tabs[activeIndex - 1].id);
          }}
          className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md border font-bold transition-colors ${
            activeIndex <= 0
              ? 'opacity-35 cursor-not-allowed border-slate-300 dark:border-slate-800 text-slate-400'
              : isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 active:bg-slate-700 cursor-pointer'
                : 'bg-slate-100 border-slate-300 text-slate-700 active:bg-slate-200 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Önceki</span>
        </button>

        <div className="flex items-center gap-2.5">
          <span className={`font-mono font-bold ${styles.activeText}`}>
            {activeIndex + 1} / {tabs.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectTab(activeTabId)}
            className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-sky-500 cursor-pointer"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Başa</span>
          </button>
        </div>

        <button
          type="button"
          disabled={activeIndex >= tabs.length - 1}
          onClick={() => {
            if (activeIndex < tabs.length - 1) onSelectTab(tabs[activeIndex + 1].id);
          }}
          className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md border font-bold transition-colors ${
            activeIndex >= tabs.length - 1
              ? 'opacity-35 cursor-not-allowed border-slate-300 dark:border-slate-800 text-slate-400'
              : `${styles.activePill} cursor-pointer`
          }`}
        >
          <span>Sonraki</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

interface VentilationSectionFooterNavProps {
  tabs: VentilationNavTabItem[];
  activeTabId: string;
  onSelectTab: (tabId: string) => void;
  isDark: boolean;
  accent?: VentilationNavAccent;
}

/**
 * Rendered at the end of the active section's content so readers on mobile & desktop
 * can advance to the next/previous heading or jump directly to any heading without
 * scrolling back up to the top of the page.
 */
export const VentilationSectionFooterNav: React.FC<VentilationSectionFooterNavProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  isDark,
  accent = 'sky'
}) => {
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeTabId)
  );
  const prevTab = activeIndex > 0 ? tabs[activeIndex - 1] : null;
  const nextTab = activeIndex < tabs.length - 1 ? tabs[activeIndex + 1] : null;
  const styles = getAccentStyles(accent);

  return (
    <nav
      aria-label="Bölüm Sonu Başlık Geçişi"
      className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      {/* Top Row: Previous & Next Section Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {prevTab ? (
          <button
            type="button"
            onClick={() => onSelectTab(prevTab.id)}
            className={`group rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center gap-3 ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 hover:border-slate-600 text-slate-200'
                : 'bg-slate-50 border-slate-200 hover:border-slate-400 text-slate-800'
            }`}
          >
            <div
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-transform group-hover:-translate-x-0.5 ${
                isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-mono font-semibold text-slate-400">
                ← Önceki Başlık ({activeIndex}/{tabs.length})
              </div>
              <div className="text-xs sm:text-sm font-extrabold truncate mt-0.5">
                {prevTab.fullLabel || prevTab.shortLabel}
              </div>
            </div>
          </button>
        ) : (
          <div
            className={`hidden sm:flex rounded-xl border p-3.5 items-center gap-3 opacity-50 ${
              isDark ? 'bg-slate-950/40 border-slate-800/70 text-slate-500' : 'bg-slate-50/60 border-slate-200 text-slate-400'
            }`}
          >
            <div className="w-9 h-9 rounded-lg border border-current/20 flex items-center justify-center shrink-0">
              <ChevronLeft className="w-4 h-4" />
            </div>
            <div className="text-xs font-semibold">İlk Başlıktasınız (1/{tabs.length})</div>
          </div>
        )}

        {nextTab ? (
          <button
            type="button"
            onClick={() => onSelectTab(nextTab.id)}
            className={`group rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${styles.nextCard}`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-mono font-semibold text-white/85">
                Sonraki Başlığa Geç ({activeIndex + 2}/{tabs.length}) →
              </div>
              <div className="text-xs sm:text-sm font-extrabold truncate mt-0.5 text-white">
                {nextTab.fullLabel || nextTab.shortLabel}
              </div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
              <ChevronRight className="w-4 h-4 text-white" />
            </div>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSelectTab(tabs[0].id)}
            className={`group rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              isDark
                ? 'bg-slate-950/80 border-slate-700 hover:border-sky-500/50 text-slate-200'
                : 'bg-slate-50 border-slate-200 hover:border-sky-400 text-slate-800'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-mono font-semibold text-slate-400">
                Son Başlık Tamamlandı · İlk Başlığa Dön ↺
              </div>
              <div className="text-xs sm:text-sm font-extrabold truncate mt-0.5">
                {tabs[0].fullLabel || tabs[0].shortLabel}
              </div>
            </div>
            <div className="w-9 h-9 rounded-lg border border-current/20 flex items-center justify-center shrink-0">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        )}
      </div>

      {/* Bottom Row: Direct Jump Pills to All Module Headings */}
      <div
        className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
          isDark ? 'border-slate-800' : 'border-slate-200/80'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-400 mr-1">Başlığa Atla:</span>
          {tabs.map((t) => {
            const isCurrent = t.id === activeTabId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                  isCurrent
                    ? styles.activeSoft
                    : isDark
                      ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-950 hover:border-slate-300'
                }`}
              >
                {t.shortLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectTab(activeTabId)}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
            isDark
              ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Bu Başlığın Başına Çık</span>
        </button>
      </div>
    </nav>
  );
};
