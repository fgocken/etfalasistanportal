import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MobileStepItem {
  id: string;
  shortTitle: string;
}

interface MobileStickyStepBarProps {
  steps: MobileStepItem[];
  stepIndex: number;
  onSelectStep: (idx: number) => void;
  isDark: boolean;
  accent?: 'teal' | 'sky' | 'rose' | 'amber';
  unitLabel?: string;
  sticky?: boolean;
}

/**
 * Smoothly scrolls the viewport so the target card's top lands neatly below
 * the fixed portal header (64px) and mobile sticky step bar (~84px).
 */
export const scrollToCardTop = (
  el: HTMLElement | null,
  options?: { mobileOffset?: number; desktopOffset?: number; always?: boolean }
) => {
  if (!el || typeof window === 'undefined') return;
  const isMobile = window.innerWidth < 1024;
  const offset = isMobile ? (options?.mobileOffset ?? 152) : (options?.desktopOffset ?? 92);
  const rect = el.getBoundingClientRect();

  // Only scroll if top is hidden under header/sticky bar, or card is scrolled far down, or forced
  const needsScroll = options?.always || rect.top < offset - 12 || rect.top > window.innerHeight * 0.55;
  if (!needsScroll) return;

  const targetY = Math.max(0, window.scrollY + rect.top - offset);
  window.scrollTo({ top: targetY, behavior: 'smooth' });
};

/**
 * Lightweight horizontal touch-swipe detector that ignores normal vertical scrolling.
 */
export const useHorizontalSwipe = (onSwipeLeft: () => void, onSwipeRight: () => void) => {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    startRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!startRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - startRef.current.x;
    const dy = e.changedTouches[0].clientY - startRef.current.y;
    startRef.current = null;

    // Require clear horizontal intent so vertical reading never misfires
    if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        onSwipeLeft();
      } else {
        onSwipeRight();
      }
    }
  };

  return { onTouchStart, onTouchEnd };
};

/**
 * Compact sticky mobile-only step navigator (1–6 numbered pills + prev/next arrows + active title).
 * Sits directly beneath the portal's 64px (top-16) sticky header on mobile (< lg).
 */
export const MobileStickyStepBar: React.FC<MobileStickyStepBarProps> = ({
  steps,
  stepIndex,
  onSelectStep,
  isDark,
  accent = 'teal',
  unitLabel = 'Adım',
  sticky = true
}) => {
  const activeStep = steps[stepIndex] || steps[0];

  const activePillClass =
    accent === 'rose'
      ? 'bg-rose-600 border-rose-500 text-white shadow-xs'
      : accent === 'amber'
        ? 'bg-amber-600 border-amber-500 text-white shadow-xs'
        : accent === 'sky'
          ? 'bg-sky-600 border-sky-500 text-white shadow-xs'
          : 'bg-teal-600 border-teal-500 text-white shadow-xs';

  const activeTextClass =
    accent === 'rose'
      ? 'text-rose-600 dark:text-rose-400'
      : accent === 'amber'
        ? 'text-amber-700 dark:text-amber-400'
        : accent === 'sky'
          ? 'text-sky-600 dark:text-sky-400'
          : 'text-teal-600 dark:text-teal-400';

  return (
    <div
      className={`lg:hidden ${sticky ? 'sticky top-16 z-20 -mx-1 shadow-sm backdrop-blur-md' : ''} px-2.5 py-2 rounded-xl border transition-colors ${
        isDark
          ? 'bg-slate-900/95 border-slate-700/90'
          : 'bg-white/95 border-slate-200'
      }`}
    >
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label={`Önceki ${unitLabel}`}
          disabled={stepIndex === 0}
          onClick={() => onSelectStep(Math.max(0, stepIndex - 1))}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
            stepIndex === 0
              ? 'opacity-35 cursor-not-allowed border-slate-300 dark:border-slate-700 text-slate-400'
              : isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 active:bg-slate-700 cursor-pointer'
                : 'bg-slate-50 border-slate-300 text-slate-700 active:bg-slate-200 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, idx) => {
            const isCurrent = idx === stepIndex;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`${unitLabel} ${idx + 1}: ${s.shortTitle}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => onSelectStep(idx)}
                className={`h-8 rounded-lg border font-mono text-xs font-extrabold transition-all cursor-pointer ${
                  isCurrent
                    ? activePillClass
                    : isDark
                      ? 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={`Sonraki ${unitLabel}`}
          disabled={stepIndex === steps.length - 1}
          onClick={() => onSelectStep(Math.min(steps.length - 1, stepIndex + 1))}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
            stepIndex === steps.length - 1
              ? 'opacity-35 cursor-not-allowed border-slate-300 dark:border-slate-700 text-slate-400'
              : `${activePillClass} cursor-pointer`
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
        <div className="truncate font-semibold text-slate-700 dark:text-slate-200">
          <span className={`font-mono font-bold mr-1 ${activeTextClass}`}>
            {unitLabel} {stepIndex + 1}/{steps.length}:
          </span>
          <span>{activeStep?.shortTitle}</span>
        </div>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0 font-medium">
          ← Kaydır →
        </span>
      </div>
    </div>
  );
};
