import React from 'react';
import { createPortal } from 'react-dom';
import { Headphones, Loader2, Moon, Pause, Play, RotateCcw, RotateCw, X } from 'lucide-react';
import { formatDurationClock, PodcastEpisode } from '../../types/podcast';

interface PodcastMiniPlayerProps {
  isDark: boolean;
  episode: PodcastEpisode;
  channelShortTitle: string;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  coverSrc: string | null;
  sleepLabel: string | null;
  onTogglePlayPause: () => void;
  onSkipBySeconds: (delta: number) => void;
  onOpen: () => void;
  onClose: () => void;
}

/**
 * Portal genelinde (Podcast sekmesi dışındayken) ekranın altında sabit duran mini oynatıcı.
 * Ses motoru PodcastWorkspace içinde canlı kaldığı için sekme değişse de oynatma kesilmez.
 */
export const PodcastMiniPlayer: React.FC<PodcastMiniPlayerProps> = ({
  isDark,
  episode,
  channelShortTitle,
  isPlaying,
  isBuffering,
  currentTime,
  duration,
  coverSrc,
  sleepLabel,
  onTogglePlayPause,
  onSkipBySeconds,
  onOpen,
  onClose
}) => {
  if (typeof document === 'undefined') return null;
  const pct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const iconBtn = `inline-flex items-center justify-center rounded-full transition-colors cursor-pointer shrink-0 ${
    isDark ? 'text-slate-300 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
  }`;

  return createPortal(
    <div
      role="region"
      aria-label="Podcast mini oynatıcı"
      className="fixed inset-x-0 bottom-0 z-40 px-2 sm:px-4 pointer-events-none"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 8px)' }}
    >
      <div
        className={`pointer-events-auto max-w-3xl mx-auto rounded-2xl border shadow-xl overflow-hidden backdrop-blur ${
          isDark ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-slate-200'
        }`}
      >
        {/* İnce ilerleme çubuğu */}
        <div className={`h-1 w-full ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
          <div className="h-full bg-violet-500 transition-[width] duration-500 ease-linear" style={{ width: `${pct}%` }} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 py-2">
          <button
            type="button"
            onClick={onOpen}
            title="Podcast oynatıcısını aç"
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
          >
            <div
              className={`w-10 h-10 rounded-lg overflow-hidden shrink-0 flex items-center justify-center border ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-violet-50 border-slate-200'
              }`}
            >
              {coverSrc ? (
                <img src={coverSrc} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              ) : (
                <Headphones className="w-5 h-5 text-violet-500" />
              )}
            </div>
            <div className="min-w-0">
              <div className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {episode.title}
              </div>
              <div
                className={`flex items-center gap-1.5 text-[11px] font-mono tabular-nums ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span className="font-sans font-medium truncate">{channelShortTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">
                  {formatDurationClock(currentTime)}
                  {duration > 0 ? ` / ${formatDurationClock(duration)}` : ''}
                </span>
                {sleepLabel && (
                  <span className="hidden min-[380px]:inline-flex items-center gap-0.5 text-violet-500 whitespace-nowrap">
                    <Moon className="w-3 h-3" />
                    {sleepLabel}
                  </span>
                )}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSkipBySeconds(-15)}
            aria-label="15 saniye geri sar"
            className={`${iconBtn} w-9 h-9`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlayPause}
            aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-violet-600 hover:bg-violet-700 text-white transition-colors cursor-pointer shrink-0"
          >
            {isBuffering ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 translate-x-px" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSkipBySeconds(30)}
            aria-label="30 saniye ileri sar"
            className={`${iconBtn} w-9 h-9 hidden min-[400px]:inline-flex`}
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Mini oynatıcıyı kapat ve durdur"
            title="Kapat (oynatmayı durdurur)"
            className={`${iconBtn} w-8 h-8`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
