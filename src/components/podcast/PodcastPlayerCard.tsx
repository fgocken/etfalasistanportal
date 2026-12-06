import React, { useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Headphones,
  Loader2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX
} from 'lucide-react';
import {
  extractSpotifyEmbedUrl,
  formatDurationClock,
  formatDurationShortTr,
  formatPubDateTr,
  PodcastChannelDefinition,
  PodcastChannelId,
  PodcastConfig,
  PodcastEpisode,
  PodcastEpisodeProgress
} from '../../types/podcast';

export const PLAYBACK_RATES = [1, 1.25, 1.5, 1.75, 2] as const;

export type SleepTimerSetting = 'off' | 15 | 30 | 45 | 'end';

const SLEEP_TIMER_OPTIONS: { value: SleepTimerSetting; label: string }[] = [
  { value: 'off', label: 'Kapalı' },
  { value: 15, label: '15 dk' },
  { value: 30, label: '30 dk' },
  { value: 45, label: '45 dk' },
  { value: 'end', label: 'Bölüm sonu' }
];

interface PodcastPlayerCardProps {
  isDark: boolean;
  activeChannelId: PodcastChannelId;
  activeChannelDef: PodcastChannelDefinition;
  config: PodcastConfig | null;
  activeEpisode: PodcastEpisode;
  activeProgress?: PodcastEpisodeProgress;
  prevEpisode: PodcastEpisode | null;
  nextEpisode: PodcastEpisode | null;
  currentIndex: number;
  totalInQueue: number;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  effectiveDuration: number;
  playbackRate: number;
  volume: number;
  isMuted: boolean;
  autoPlayNext: boolean;
  sleepSetting: SleepTimerSetting;
  sleepRemainingSec: number;
  audioError: string | null;
  showSpotifyEmbed: boolean;
  isImageBroken: boolean;
  onImageError: (guid: string) => void;
  onTogglePlayPause: () => void;
  onSkipBySeconds: (delta: number) => void;
  onSelectPrevious: () => void;
  onSelectNext: () => void;
  onSeekCommit: (seconds: number) => void;
  onPlaybackRateChange: (rate: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onToggleAutoPlayNext: () => void;
  onSetSleepTimer: (setting: SleepTimerSetting) => void;
  onToggleSpotifyEmbed: () => void;
  onToggleCompleted: (episode: PodcastEpisode) => void;
}

export const PodcastPlayerCard: React.FC<PodcastPlayerCardProps> = ({
  isDark,
  activeChannelId,
  activeChannelDef,
  config,
  activeEpisode,
  activeProgress,
  prevEpisode,
  nextEpisode,
  currentIndex,
  totalInQueue,
  isPlaying,
  isBuffering,
  currentTime,
  effectiveDuration,
  playbackRate,
  volume,
  isMuted,
  autoPlayNext,
  sleepSetting,
  sleepRemainingSec,
  audioError,
  showSpotifyEmbed,
  isImageBroken,
  onImageError,
  onTogglePlayPause,
  onSkipBySeconds,
  onSelectPrevious,
  onSelectNext,
  onSeekCommit,
  onPlaybackRateChange,
  onVolumeChange,
  onToggleMute,
  onToggleAutoPlayNext,
  onSetSleepTimer,
  onToggleSpotifyEmbed,
  onToggleCompleted
}) => {
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [scrubValue, setScrubValue] = useState(0);
  const [showSleepPicker, setShowSleepPicker] = useState(false);

  const maxDuration = effectiveDuration > 0 ? effectiveDuration : 100;
  const displayedTime = isScrubbing ? scrubValue : Math.min(currentTime, maxDuration);

  const spotifyExternalUrl =
    activeEpisode.spotifyUrl || config?.spotifyShowUrl || activeEpisode.episodeLink || '';
  const spotifyEmbedSrc = extractSpotifyEmbedUrl(
    activeEpisode.spotifyUrl || config?.spotifyShowUrl || ''
  );

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextSec = Number(e.target.value);
    if (!Number.isFinite(nextSec)) return;
    setScrubValue(nextSec);
    if (!isScrubbing) {
      // Keyboard arrow scrubbing or single click without pointerdown
      onSeekCommit(nextSec);
    }
  };

  const commitScrub = () => {
    if (isScrubbing) {
      setIsScrubbing(false);
      onSeekCommit(scrubValue);
    }
  };

  const sleepStatusLabel =
    sleepSetting === 'end'
      ? 'Bölüm sonu'
      : typeof sleepSetting === 'number'
        ? formatDurationClock(sleepRemainingSec)
        : null;

  return (
    <div
      className={`rounded-xl border p-5 space-y-5 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      {/* Episode Header with Cover Art & Metadata */}
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-violet-600/20 via-teal-500/10 to-slate-900/20 flex items-center justify-center">
          {activeEpisode.coverImage && !isImageBroken ? (
            <img
              src={activeEpisode.coverImage}
              alt={activeEpisode.title}
              referrerPolicy="no-referrer"
              onError={() => onImageError(activeEpisode.guid)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-2 text-center">
              <Headphones className="w-8 h-8 text-violet-500" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <span
              className={
                activeChannelId === 'comez'
                  ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                  : 'font-semibold text-violet-600 dark:text-violet-400'
              }
            >
              {activeChannelDef.shortTitle}
            </span>
            <span aria-hidden="true">·</span>
            {activeEpisode.episodeNumber !== null && (
              <>
                <span className="font-mono tabular-nums font-semibold">
                  Bölüm #{activeEpisode.episodeNumber}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            {currentIndex >= 0 && totalInQueue > 0 && (
              <>
                <span className="font-mono tabular-nums">
                  {currentIndex + 1}/{totalInQueue}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            {activeEpisode.pubDateIso && (
              <>
                <span>{formatPubDateTr(activeEpisode.pubDateIso)}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-mono tabular-nums">{formatDurationShortTr(effectiveDuration)}</span>
            <span aria-hidden="true">·</span>
            <span>{activeEpisode.category}</span>
            {activeProgress?.completed && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Tamamlandı</span>
                </span>
              </>
            )}
          </div>

          <h3 className={`text-lg sm:text-xl font-bold leading-snug text-balance ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {activeEpisode.title}
          </h3>

          {activeProgress && !activeProgress.completed && activeProgress.positionSec > 3 && (
            <div className={`text-[11px] font-mono tabular-nums flex items-center gap-1.5 ${isDark ? 'text-teal-400' : 'text-teal-700'}`}>
              <Clock className="w-3.5 h-3.5" />
              <span>Kaldığı yer: {formatDurationClock(activeProgress.positionSec)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Audio Timeline Scrubber */}
      <div className="space-y-1.5">
        <input
          type="range"
          aria-label="Ses oynatma konumu"
          min={0}
          max={maxDuration}
          step={1}
          value={Math.min(displayedTime, maxDuration)}
          onPointerDown={() => {
            setIsScrubbing(true);
            setScrubValue(currentTime);
          }}
          onPointerUp={commitScrub}
          onPointerCancel={commitScrub}
          onBlur={commitScrub}
          onChange={handleRangeChange}
          className="w-full h-2 accent-violet-600 cursor-pointer"
        />
        <div className={`flex items-center justify-between text-xs font-mono tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <span>{formatDurationClock(displayedTime)}</span>
          {isBuffering && (
            <span className="inline-flex items-center gap-1 text-[11px] text-violet-500 font-sans font-medium">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Yükleniyor...</span>
            </span>
          )}
          <span>{formatDurationClock(effectiveDuration)}</span>
        </div>
      </div>

      {/* Transport Controls (Prev / -15s / Play-Pause / +30s / Next) + Speed + Volume */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onSelectPrevious}
            disabled={!prevEpisode}
            aria-label={prevEpisode ? `Önceki bölüm: ${prevEpisode.title}` : 'Önceki bölüm yok'}
            title={prevEpisode ? `Önceki Bölüm: ${prevEpisode.title} (Shift+P)` : 'Önceki bölüm yok'}
            className={`inline-flex items-center justify-center p-2.5 min-h-[40px] min-w-[40px] text-xs font-semibold rounded-lg border transition-colors shrink-0 ${
              !prevEpisode
                ? isDark
                  ? 'bg-slate-950/40 border-slate-800/60 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-50/50 border-slate-200/70 text-slate-300 cursor-not-allowed'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800 cursor-pointer'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer'
            }`}
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSkipBySeconds(-15)}
            title="15 saniye geri sar (←)"
            aria-label="15 saniye geri sar"
            className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 min-h-[40px] text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>15s</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlayPause}
            title={isPlaying ? 'Duraklat (Space)' : 'Oynat (Space)'}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 min-h-[44px] text-xs font-bold rounded-lg bg-violet-600 hover:bg-violet-700 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isBuffering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>
              {isBuffering
                ? 'Yükleniyor'
                : isPlaying
                  ? 'Duraklat'
                  : activeProgress && activeProgress.positionSec > 3 && !activeProgress.completed
                    ? 'Devam Et'
                    : 'Oynat'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSkipBySeconds(30)}
            title="30 saniye ileri sar (→)"
            aria-label="30 saniye ileri sar"
            className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 min-h-[40px] text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>30s</span>
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onSelectNext}
            disabled={!nextEpisode}
            aria-label={nextEpisode ? `Sonraki bölüm: ${nextEpisode.title}` : 'Sonraki bölüm yok'}
            title={nextEpisode ? `Sonraki Bölüm: ${nextEpisode.title} (Shift+N)` : 'Sonraki bölüm yok'}
            className={`inline-flex items-center justify-center p-2.5 min-h-[40px] min-w-[40px] text-xs font-semibold rounded-lg border transition-colors shrink-0 ${
              !nextEpisode
                ? isDark
                  ? 'bg-slate-950/40 border-slate-800/60 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-50/50 border-slate-200/70 text-slate-300 cursor-not-allowed'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-800 cursor-pointer'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer'
            }`}
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Speed & Volume */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Oynatma hızı"
            className={`inline-flex items-center p-0.5 rounded-lg border ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
          >
            {PLAYBACK_RATES.map((rate) => {
              const activeRate = playbackRate === rate;
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onPlaybackRateChange(rate)}
                  className={`px-2 py-1 text-[11px] font-mono tabular-nums font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeRate
                      ? isDark
                        ? 'bg-violet-600 text-white'
                        : 'bg-white text-slate-900 shadow-2xs'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {String(rate).replace('.', ',')}x
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              aria-label="Ses seviyesi"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="w-16 h-1.5 accent-violet-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {audioError && (
        <div
          className={`rounded-lg border px-3 py-2 text-xs flex items-center gap-2 ${
            isDark ? 'bg-amber-950/30 border-amber-800 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{audioError}</span>
        </div>
      )}

      {/* Hybrid Actions Row */}
      <div
        className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {spotifyExternalUrl && (
            <a
              href={spotifyExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                isDark
                  ? 'bg-emerald-950/40 border-emerald-800/70 text-emerald-300 hover:bg-emerald-900/50'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Spotify&apos;da Aç</span>
            </a>
          )}

          {spotifyEmbedSrc && (
            <button
              type="button"
              onClick={onToggleSpotifyEmbed}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showSpotifyEmbed
                  ? isDark
                    ? 'bg-slate-800 border-slate-600 text-white'
                    : 'bg-slate-900 border-slate-900 text-white'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{showSpotifyEmbed ? 'Spotify Embed Gizle' : 'Spotify Embed Oynatıcı'}</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-expanded={showSleepPicker}
            onClick={() => setShowSleepPicker((v) => !v)}
            title="Uyku zamanlayıcısı"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              sleepSetting !== 'off'
                ? isDark
                  ? 'bg-indigo-950/60 border-indigo-500/70 text-indigo-200'
                  : 'bg-indigo-50 border-indigo-300 text-indigo-800'
                : showSleepPicker
                  ? isDark
                    ? 'bg-slate-800 border-slate-600 text-white'
                    : 'bg-slate-100 border-slate-300 text-slate-900'
                  : isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span className={sleepStatusLabel ? 'font-mono tabular-nums' : undefined}>
              {sleepStatusLabel ? `Uyku: ${sleepStatusLabel}` : 'Uyku Zamanlayıcı'}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={autoPlayNext}
            onClick={onToggleAutoPlayNext}
            title="Bölüm bittiğinde sıradaki bölüme otomatik geç"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              autoPlayNext
                ? isDark
                  ? 'bg-violet-950/50 border-violet-600/70 text-violet-200'
                  : 'bg-violet-50 border-violet-300 text-violet-800'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>Otomatik Geç: {autoPlayNext ? 'Açık' : 'Kapalı'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompleted(activeEpisode)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeProgress?.completed
                ? isDark
                  ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>{activeProgress?.completed ? 'Tamamlandı İşaretli' : 'Tamamlandı İşaretle'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Sleep Timer Preset Strip */}
      {showSleepPicker && (
        <div
          role="group"
          aria-label="Uyku zamanlayıcısı seçenekleri"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
            isDark ? 'bg-slate-950/80 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Moon className="w-3.5 h-3.5 text-indigo-500" />
            <span>Oynatmayı durdur:</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {SLEEP_TIMER_OPTIONS.map((opt) => {
              const active = sleepSetting === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  onClick={() => {
                    onSetSleepTimer(opt.value);
                    setShowSleepPicker(false);
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Subtle Keyboard Shortcuts Hint */}
      <div
        className={`hidden sm:flex items-center justify-between text-[11px] ${
          isDark ? 'text-slate-500' : 'text-slate-400'
        }`}
      >
        <span>Kısayollar: Space (Oynat/Duraklat) · ← / → (-15s / +30s) · Shift+P / Shift+N (Önceki / Sonraki)</span>
      </div>

      {/* Optional Collapsible Spotify Embed */}
      {showSpotifyEmbed && spotifyEmbedSrc && (
        <div className="pt-1">
          <iframe
            title="Spotify Podcast Embed"
            src={spotifyEmbedSrc}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl border-0"
          />
        </div>
      )}
    </div>
  );
};
