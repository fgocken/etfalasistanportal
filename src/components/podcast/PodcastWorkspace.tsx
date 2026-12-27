import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GraduationCap,
  Headphones,
  Layers,
  RefreshCw
} from 'lucide-react';
import {
  formatDurationClock,
  PODCAST_CHANNELS,
  PodcastChannelDefinition,
  PodcastChannelId,
  PodcastConfig,
  PodcastEpisode,
  PodcastFeedResponse,
  PodcastLocalState,
  PodcastShowMeta,
  PodcastSortOrder,
  toTrLower
} from '../../types/podcast';
import { parsePodcastRssXml } from '../../utils/podcastRssParser';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { PodcastPlayerCard, SleepTimerSetting } from './PodcastPlayerCard';
import { PodcastDetailTab, PodcastNotesPanel } from './PodcastNotesPanel';
import { PodcastEpisodeList, PodcastStatusFilter } from './PodcastEpisodeList';
import { PodcastMiniPlayer } from './PodcastMiniPlayer';

interface PodcastWorkspaceProps {
  isDark: boolean;
  /**
   * Podcast sekmesi şu an görünür mü? Bileşen ilk ziyaretten sonra portalda canlı tutulur;
   * görünmezken yalnızca ses motoru + mini oynatıcı çalışır (sekme değişse de ses kesilmez).
   */
  isVisible?: boolean;
  /** Mini oynatıcıdan Podcast sekmesine dönüş */
  onOpenPodcast?: () => void;
  /** Mini oynatıcı görünürlüğü değiştiğinde üst kapsayıcıyı bilgilendir (footer boşluğu için) */
  onMiniPlayerVisibleChange?: (visible: boolean) => void;
}

const PROGRESS_STORAGE_KEY = 'etfal_podcast_progress_v1';
const ACTIVE_CHANNEL_STORAGE_KEY = 'etfal_podcast_active_channel_v1';
const FEED_CACHE_STORAGE_PREFIX = 'etfal_podcast_feed_cache_v3_';
const LEGACY_FEED_CACHE_PREFIX_V2 = 'etfal_podcast_feed_cache_v2_';
const LEGACY_FEED_CACHE_KEY = 'etfal_podcast_feed_cache_v1';
const PROXY_AVAIL_SESSION_KEY = 'etfal_podcast_proxy_avail_v1';
const TAB_RETURN_REVALIDATE_MS = 30 * 1000;
const PROXY_PROBE_TIMEOUT_MS = 3500;
const RSS_FETCH_TIMEOUT_MS = 10000;

// Kilit ekranı / medya bildirimi için bölüm kapağı yoksa kullanılacak portal ikonu
const FALLBACK_ARTWORK: MediaImage[] = [
  { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
  { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
];

function guessImageMime(url: string): string | undefined {
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  if (clean.endsWith('.webp')) return 'image/webp';
  return undefined;
}


// Remember whether Express /api/podcast/feed proxy exists in this deployment
// (on static Vercel hosting it returns 404/HTML, so skip extra round-trips across reloads in the same session)
function readProxyAvailable(): boolean | null {
  try {
    const saved = sessionStorage.getItem(PROXY_AVAIL_SESSION_KEY);
    if (saved === '1') return true;
    if (saved === '0') return false;
  } catch {
    // ignore storage read error
  }
  return null;
}

function writeProxyAvailable(available: boolean): void {
  backendProxyAvailable = available;
  try {
    sessionStorage.setItem(PROXY_AVAIL_SESSION_KEY, available ? '1' : '0');
  } catch {
    // ignore storage write error
  }
}

let backendProxyAvailable: boolean | null = readProxyAvailable();

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timerId);
  }
}

function getChannelDef(channelId: PodcastChannelId): PodcastChannelDefinition {
  return PODCAST_CHANNELS.find((c) => c.id === channelId) || PODCAST_CHANNELS[0];
}

function getEffectiveChannelConfig(channelId: PodcastChannelId): PodcastConfig {
  const def = getChannelDef(channelId);
  return {
    rssUrl: def.defaultRssUrl,
    spotifyShowUrl: def.defaultSpotifyUrl
  };
}

function getInitialChannelId(): PodcastChannelId {
  try {
    const saved = localStorage.getItem(ACTIVE_CHANNEL_STORAGE_KEY);
    if (saved === 'comez' || saved === 'ileri') {
      return saved;
    }
  } catch {
    // ignore storage read error
  }
  const firstConfigured = PODCAST_CHANNELS.find((ch) => Boolean(getEffectiveChannelConfig(ch.id).rssUrl));
  return firstConfigured ? firstConfigured.id : 'comez';
}

function readLocalState(): PodcastLocalState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          lastPlayedGuid: typeof parsed.lastPlayedGuid === 'string' ? parsed.lastPlayedGuid : null,
          lastPlayedByChannel:
            parsed.lastPlayedByChannel && typeof parsed.lastPlayedByChannel === 'object'
              ? parsed.lastPlayedByChannel
              : undefined,
          playbackRate:
            typeof parsed.playbackRate === 'number' && parsed.playbackRate >= 0.5 && parsed.playbackRate <= 3
              ? parsed.playbackRate
              : 1,
          volume:
            typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
              ? parsed.volume
              : 1,
          isMuted: typeof parsed.isMuted === 'boolean' ? parsed.isMuted : false,
          autoPlayNext: typeof parsed.autoPlayNext === 'boolean' ? parsed.autoPlayNext : true,
          sortOrder: parsed.sortOrder === 'oldest' ? 'oldest' : 'newest',
          episodes: parsed.episodes && typeof parsed.episodes === 'object' ? parsed.episodes : {}
        };
      }
    }
  } catch {
    // ignore storage read error
  }
  return {
    lastPlayedGuid: null,
    lastPlayedByChannel: {},
    playbackRate: 1,
    volume: 1,
    isMuted: false,
    autoPlayNext: true,
    sortOrder: 'newest',
    episodes: {}
  };
}

function writeLocalState(state: PodcastLocalState): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage write error
  }
}

interface CachedFeedSnapshot {
  channelId: PodcastChannelId;
  config: PodcastConfig;
  show: PodcastShowMeta;
  episodes: PodcastEpisode[];
  cachedAt: string;
  cachedAtMs: number;
}

function readLocalFeedCache(channelId: PodcastChannelId): CachedFeedSnapshot | null {
  try {
    const raw = localStorage.getItem(`${FEED_CACHE_STORAGE_PREFIX}${channelId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.show && Array.isArray(parsed.episodes)) {
        return parsed as CachedFeedSnapshot;
      }
    }
  } catch {
    // ignore storage read error
  }
  return null;
}

function writeLocalFeedCache(channelId: PodcastChannelId, snapshot: CachedFeedSnapshot): void {
  try {
    localStorage.setItem(`${FEED_CACHE_STORAGE_PREFIX}${channelId}`, JSON.stringify(snapshot));
    localStorage.removeItem(`${LEGACY_FEED_CACHE_PREFIX_V2}${channelId}`);
    localStorage.removeItem(LEGACY_FEED_CACHE_KEY);
  } catch {
    // ignore storage write error
  }
}

async function fetchDirectRssXml(rssBaseUrl: string): Promise<string> {
  const sep = rssBaseUrl.includes('?') ? '&' : '?';
  let lastError: unknown = null;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    if (attempt > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, 700));
    }
    try {
      const rssUrl = `${rssBaseUrl}${sep}_t=${Date.now()}&r=${attempt}`;
      const rssRes = await fetchWithTimeout(rssUrl, { cache: 'no-store' }, RSS_FETCH_TIMEOUT_MS);
      if (!rssRes.ok) {
        throw new Error(`RSS yanıt kodu: ${rssRes.status}`);
      }
      const xmlText = await rssRes.text();
      if (!/<(rss|channel|feed)\b/i.test(xmlText)) {
        throw new Error('Geçerli RSS/XML içeriği alınamadı.');
      }
      return xmlText;
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError instanceof Error ? lastError : new Error('RSS yayını alınamadı.');
}

async function fetchLiveChannelFeed(channelId: PodcastChannelId): Promise<PodcastFeedResponse> {
  const effectiveConfig = getEffectiveChannelConfig(channelId);
  const cacheBust = Date.now();

  // 1. Try Express backend proxy (/api/podcast/feed) if available in this deployment
  if (backendProxyAvailable !== false) {
    try {
      const apiUrl = `/api/podcast/feed?channel=${channelId}&refresh=1&_t=${cacheBust}`;
      const res = await fetchWithTimeout(apiUrl, { cache: 'no-store' }, PROXY_PROBE_TIMEOUT_MS);
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        writeProxyAvailable(true);
        const data: PodcastFeedResponse = await res.json();
        if (data.success) {
          if (data.configured && data.show && data.config) {
            writeLocalFeedCache(channelId, {
              channelId,
              config: data.config,
              show: data.show,
              episodes: data.episodes,
              cachedAt: data.cachedAt || new Date().toISOString(),
              cachedAtMs: Date.now()
            });
            return data;
          }
          if (!data.configured && !effectiveConfig.rssUrl) {
            return data;
          }
        }
      } else if (res.status === 404 || !contentType.includes('application/json')) {
        writeProxyAvailable(false);
      }
    } catch {
      // Fall through cleanly to direct browser RSS fetch on static deployments
    }
  }

  if (!effectiveConfig.rssUrl) {
    return {
      success: true,
      configured: false,
      channelId,
      config: effectiveConfig,
      show: null,
      episodes: [],
      cachedAt: null,
      fromCache: false
    };
  }

  // 2. Direct browser RSS fetch with timeout, cache-busting param, and 1x automatic retry
  const xmlText = await fetchDirectRssXml(effectiveConfig.rssUrl);

  const { show: parsedShow, episodes: parsedEpisodes } = parsePodcastRssXml(
    xmlText,
    effectiveConfig.spotifyShowUrl
  );
  const nowIso = new Date().toISOString();
  const resolvedConfig: PodcastConfig = {
    rssUrl: effectiveConfig.rssUrl,
    spotifyShowUrl: parsedShow.link || effectiveConfig.spotifyShowUrl,
    updatedAt: nowIso
  };

  writeLocalFeedCache(channelId, {
    channelId,
    config: resolvedConfig,
    show: parsedShow,
    episodes: parsedEpisodes,
    cachedAt: nowIso,
    cachedAtMs: Date.now()
  });

  return {
    success: true,
    configured: true,
    channelId,
    config: resolvedConfig,
    show: parsedShow,
    episodes: parsedEpisodes,
    cachedAt: nowIso,
    fromCache: false
  };
}

function getSafeAudioDuration(audio: HTMLAudioElement | null, fallbackSec = 0): number {
  if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
    return audio.duration;
  }
  return Number.isFinite(fallbackSec) && fallbackSec > 0 ? fallbackSec : 0;
}

export const PodcastWorkspace: React.FC<PodcastWorkspaceProps> = ({
  isDark,
  isVisible = true,
  onOpenPodcast,
  onMiniPlayerVisibleChange
}) => {
  const [activeChannelId, setActiveChannelId] = useState<PodcastChannelId>(() => getInitialChannelId());
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [channelConfigured, setChannelConfigured] = useState<boolean>(true);
  const [config, setConfig] = useState<PodcastConfig | null>(null);
  const [show, setShow] = useState<PodcastShowMeta | null>(null);
  const [episodes, setEpisodes] = useState<PodcastEpisode[]>([]);
  const [cachedAt, setCachedAt] = useState<string | null>(null);
  const [staleWarning, setStaleWarning] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [newEpisodesNotice, setNewEpisodesNotice] = useState<{
    count: number;
    channelId: PodcastChannelId;
  } | null>(null);
  const [channelCounts, setChannelCounts] = useState<Partial<Record<PodcastChannelId, number>>>(() => {
    const counts: Partial<Record<PodcastChannelId, number>> = {};
    PODCAST_CHANNELS.forEach((ch) => {
      const cached = readLocalFeedCache(ch.id);
      if (cached) counts[ch.id] = cached.episodes.length;
    });
    return counts;
  });

  // Library filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [statusFilter, setStatusFilter] = useState<PodcastStatusFilter>('all');

  // Player & local progress state
  const [localState, setLocalState] = useState<PodcastLocalState>(() => readLocalState());
  const [activeGuid, setActiveGuid] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<PodcastDetailTab>('notes');
  const [showSpotifyEmbed, setShowSpotifyEmbed] = useState<boolean>(false);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const autoPlayPendingRef = useRef<boolean>(false);
  const lastSavedTickRef = useRef<number>(0);
  const lastNetworkSyncMsRef = useRef<number>(0);
  const fetchSeqRef = useRef<number>(0);
  const newNoticeTimerRef = useRef<number | null>(null);
  const activeChannelRef = useRef<PodcastChannelId>(activeChannelId);
  const episodesRef = useRef<PodcastEpisode[]>(episodes);
  const localStateRef = useRef<PodcastLocalState>(localState);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Ses kaynağı React `src` prop'u yerine elle yönetilir: kilit ekranında otomatik sonraki
  // bölüme geçişte `play()` aynı olay içinde, kaynak değiştirildikten hemen sonra çağrılabilsin.
  const loadedSrcRef = useRef<string | null>(null);

  // Mini oynatıcı: bu oturumda oynatma başladıysa Podcast sekmesi dışındayken gösterilir
  const [miniSessionActive, setMiniSessionActive] = useState<boolean>(false);

  // Uyku zamanlayıcısı (gerçek zamanlı; oynatma hızından bağımsız)
  const [sleepSetting, setSleepSetting] = useState<SleepTimerSetting>('off');
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number>(0);
  const sleepSettingRef = useRef<SleepTimerSetting>('off');
  const sleepRemainingRef = useRef<number>(0);
  const sleepLastTickRef = useRef<number | null>(null);
  sleepSettingRef.current = sleepSetting;

  activeChannelRef.current = activeChannelId;
  episodesRef.current = episodes;
  localStateRef.current = localState;

  const activeChannelDef = getChannelDef(activeChannelId);
  const volume = localState.volume ?? 1;
  const isMuted = localState.isMuted ?? false;
  const autoPlayNext = localState.autoPlayNext ?? true;
  const sortOrder: PodcastSortOrder = localState.sortOrder ?? 'newest';

  const showNewEpisodesToast = useCallback((channelId: PodcastChannelId, count: number) => {
    if (count <= 0) return;
    if (newNoticeTimerRef.current !== null) {
      window.clearTimeout(newNoticeTimerRef.current);
    }
    setNewEpisodesNotice({ count, channelId });
    newNoticeTimerRef.current = window.setTimeout(() => {
      setNewEpisodesNotice(null);
      newNoticeTimerRef.current = null;
    }, 12000);
  }, []);

  useEffect(() => {
    return () => {
      if (newNoticeTimerRef.current !== null) {
        window.clearTimeout(newNoticeTimerRef.current);
      }
    };
  }, []);

  const applyFeedData = useCallback((channelId: PodcastChannelId, data: PodcastFeedResponse) => {
    if (activeChannelRef.current !== channelId) return;

    setChannelConfigured(data.configured);
    setConfig(data.config || null);
    setShow(data.show || null);
    const nextEpisodes = Array.isArray(data.episodes) ? data.episodes : [];
    setEpisodes(nextEpisodes);
    setCachedAt(data.cachedAt || null);
    setStaleWarning(data.staleWarning || null);

    if (data.configured) {
      setChannelCounts((prev) => ({ ...prev, [channelId]: nextEpisodes.length }));
    }

    if (nextEpisodes.length > 0) {
      setActiveGuid((prev) => {
        if (prev && nextEpisodes.some((ep) => ep.guid === prev)) return prev;
        const latestState = readLocalState();
        const storedForChannel =
          latestState.lastPlayedByChannel?.[channelId] ??
          (channelId === 'ileri' ? latestState.lastPlayedGuid : null);
        if (storedForChannel && nextEpisodes.some((ep) => ep.guid === storedForChannel)) {
          return storedForChannel;
        }
        return nextEpisodes[0].guid;
      });
    } else {
      setActiveGuid(null);
    }
  }, []);

  const refreshInactiveChannels = useCallback((excludeChannelId?: PodcastChannelId) => {
    const activeId = excludeChannelId ?? activeChannelRef.current;
    const otherChannels = PODCAST_CHANNELS.filter((ch) => ch.id !== activeId);
    otherChannels.forEach((ch) => {
      fetchLiveChannelFeed(ch.id)
        .then((data) => {
          if (data.configured) {
            setChannelCounts((prev) => ({ ...prev, [ch.id]: data.episodes.length }));
          }
        })
        .catch(() => {
          // ignore silent background prefetch failure
        });
    });
  }, []);

  const fetchFeed = useCallback(
    async (channelId: PodcastChannelId, forceRefresh = false) => {
      const requestSeq = ++fetchSeqRef.current;
      const effectiveConfig = getEffectiveChannelConfig(channelId);
      const cached = readLocalFeedCache(channelId);

      // Snapshot previously known GUIDs before network sync so newly published episodes can be highlighted
      const previousEpisodes =
        cached?.episodes && cached.episodes.length > 0
          ? cached.episodes
          : activeChannelRef.current === channelId
            ? episodesRef.current
            : [];
      const previousGuids = new Set(previousEpisodes.map((ep) => ep.guid));

      // Show cached episodes immediately (stale-while-revalidate) while ALWAYS fetching fresh RSS live
      if (!forceRefresh && cached && effectiveConfig.rssUrl) {
        applyFeedData(channelId, {
          success: true,
          configured: true,
          channelId,
          config: cached.config,
          show: cached.show,
          episodes: cached.episodes,
          cachedAt: cached.cachedAt,
          fromCache: true
        });
        setLoading(false);
        setRefreshing(true);
      } else if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
        setShow(null);
        setEpisodes([]);
        setActiveGuid(null);
      }
      setErrorMsg(null);

      try {
        const freshData = await fetchLiveChannelFeed(channelId);
        if (requestSeq !== fetchSeqRef.current || activeChannelRef.current !== channelId) {
          return;
        }
        lastNetworkSyncMsRef.current = Date.now();
        applyFeedData(channelId, freshData);

        if (previousGuids.size > 0 && Array.isArray(freshData.episodes)) {
          const addedCount = freshData.episodes.filter((ep) => !previousGuids.has(ep.guid)).length;
          if (addedCount > 0) {
            showNewEpisodesToast(channelId, addedCount);
          }
        }
      } catch (err: any) {
        if (requestSeq !== fetchSeqRef.current || activeChannelRef.current !== channelId) {
          return;
        }
        if (cached) {
          applyFeedData(channelId, {
            success: true,
            configured: true,
            channelId,
            config: cached.config,
            show: cached.show,
            episodes: cached.episodes,
            cachedAt: cached.cachedAt,
            fromCache: true,
            staleWarning: 'Güncel yayın alınamadı; son önbellekteki bölümler gösteriliyor.'
          });
        } else {
          setChannelConfigured(true);
          setErrorMsg(err?.message || 'Podcast servisine bağlanılamadı.');
        }
      } finally {
        if (requestSeq === fetchSeqRef.current && activeChannelRef.current === channelId) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [applyFeedData, showNewEpisodesToast]
  );

  // Fetch live feed on every mount and channel switch
  useEffect(() => {
    setNewEpisodesNotice(null);
    void fetchFeed(activeChannelId, false);
  }, [activeChannelId, fetchFeed]);

  // Silently refresh inactive channel(s) in the background on mount so both channel cards show live episode counts
  useEffect(() => {
    refreshInactiveChannels(activeChannelRef.current);
  }, [refreshInactiveChannels]);

  const isVisibleRef = useRef<boolean>(isVisible);
  const wasVisibleRef = useRef<boolean>(isVisible);
  isVisibleRef.current = isVisible;

  // Automatically revalidate active & inactive channels whenever user returns to the Podcast tab inside the portal
  useEffect(() => {
    const justBecameVisible = isVisible && !wasVisibleRef.current;
    wasVisibleRef.current = isVisible;

    if (
      justBecameVisible &&
      Date.now() - lastNetworkSyncMsRef.current > TAB_RETURN_REVALIDATE_MS
    ) {
      void fetchFeed(activeChannelRef.current, false);
      refreshInactiveChannels(activeChannelRef.current);
    }
  }, [isVisible, fetchFeed, refreshInactiveChannels]);

  // Revalidate live feed on browser tab return, window focus, or network reconnect while Podcast tab is open
  useEffect(() => {
    const revalidateIfStale = (ignoreThrottle = false) => {
      if (!isVisibleRef.current || document.visibilityState !== 'visible') return;
      if (ignoreThrottle || Date.now() - lastNetworkSyncMsRef.current > TAB_RETURN_REVALIDATE_MS) {
        void fetchFeed(activeChannelRef.current, false);
        refreshInactiveChannels(activeChannelRef.current);
      }
    };

    const handleVisibilityChange = () => revalidateIfStale(false);
    const handleWindowFocus = () => revalidateIfStale(false);
    const handleOnline = () => revalidateIfStale(true);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('online', handleOnline);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('online', handleOnline);
    };
  }, [fetchFeed, refreshInactiveChannels]);

  const activeEpisode = useMemo(
    () => episodes.find((ep) => ep.guid === activeGuid) || null,
    [episodes, activeGuid]
  );
  const activeEpisodeRef = useRef<PodcastEpisode | null>(activeEpisode);
  activeEpisodeRef.current = activeEpisode;

  const activeProgress = activeEpisode ? localState.episodes[activeEpisode.guid] : undefined;

  const updateLocalPreferences = useCallback((patch: Partial<PodcastLocalState>) => {
    setLocalState((prev) => {
      const next: PodcastLocalState = { ...prev, ...patch };
      writeLocalState(next);
      return next;
    });
  }, []);

  const updateEpisodeProgress = useCallback(
    (
      guid: string,
      patch: Partial<{ positionSec: number; durationSec: number; completed: boolean; personalNote: string }>,
      setAsLastPlayed = true,
      channelIdOverride?: PodcastChannelId
    ) => {
      const targetChannel = channelIdOverride || activeChannelRef.current;
      setLocalState((prev) => {
        const existing = prev.episodes[guid] || {
          positionSec: 0,
          durationSec: 0,
          completed: false,
          updatedAt: new Date().toISOString()
        };
        const nextState: PodcastLocalState = {
          ...prev,
          lastPlayedGuid: setAsLastPlayed ? guid : prev.lastPlayedGuid,
          lastPlayedByChannel: setAsLastPlayed
            ? { ...(prev.lastPlayedByChannel || {}), [targetChannel]: guid }
            : prev.lastPlayedByChannel,
          episodes: {
            ...prev.episodes,
            [guid]: {
              ...existing,
              ...patch,
              updatedAt: new Date().toISOString()
            }
          }
        };
        writeLocalState(nextState);
        return nextState;
      });
    },
    []
  );

  // Flush exact playback position synchronously to localStorage on unmount / tab hide / page close
  const flushCurrentPosition = useCallback(() => {
    const ep = activeEpisodeRef.current;
    const audio = audioRef.current;
    if (!ep || !audio) return;
    const pos = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const dur = getSafeAudioDuration(audio, ep.durationSec);
    if (pos <= 0 && !localStateRef.current.episodes[ep.guid]) return;

    const latest = readLocalState();
    const existing = latest.episodes[ep.guid] || {
      positionSec: 0,
      durationSec: dur,
      completed: false,
      updatedAt: new Date().toISOString()
    };
    const autoCompleted = dur > 15 && pos / dur >= 0.95;
    const nextState: PodcastLocalState = {
      ...latest,
      lastPlayedGuid: ep.guid,
      lastPlayedByChannel: {
        ...(latest.lastPlayedByChannel || {}),
        [activeChannelRef.current]: ep.guid
      },
      episodes: {
        ...latest.episodes,
        [ep.guid]: {
          ...existing,
          positionSec: pos,
          durationSec: dur || existing.durationSec,
          completed: existing.completed || autoCompleted,
          updatedAt: new Date().toISOString()
        }
      }
    };
    writeLocalState(nextState);
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushCurrentPosition();
      }
    };
    window.addEventListener('pagehide', flushCurrentPosition);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', flushCurrentPosition);
      document.removeEventListener('visibilitychange', handleVisibility);
      flushCurrentPosition();
    };
  }, [flushCurrentPosition]);

  // Sorted and filtered episode lists
  const sortedEpisodes = useMemo(() => {
    if (sortOrder === 'newest') return episodes;
    // Oldest-first (episode order): prefer explicit episodeNumber asc, else pubDate asc, else reversed feed order
    return [...episodes].reverse().sort((a, b) => {
      if (a.episodeNumber !== null && b.episodeNumber !== null && a.episodeNumber !== b.episodeNumber) {
        return a.episodeNumber - b.episodeNumber;
      }
      if (a.pubDateIso && b.pubDateIso && a.pubDateIso !== b.pubDateIso) {
        return a.pubDateIso.localeCompare(b.pubDateIso);
      }
      return 0;
    });
  }, [episodes, sortOrder]);

  const availableCategories = useMemo(() => {
    const cats = Array.from(new Set(episodes.map((e) => e.category)));
    return ['Tümü', ...cats];
  }, [episodes]);

  const filteredEpisodes = useMemo(() => {
    const q = toTrLower(searchQuery.trim());
    return sortedEpisodes.filter((ep) => {
      if (selectedCategory !== 'Tümü' && ep.category !== selectedCategory) return false;
      const prog = localState.episodes[ep.guid];
      if (statusFilter === 'completed' && !prog?.completed) return false;
      if (statusFilter === 'in_progress' && (!prog || prog.completed || prog.positionSec < 3)) return false;
      if (!q) return true;
      return (
        toTrLower(ep.title).includes(q) ||
        toTrLower(ep.descriptionText).includes(q) ||
        toTrLower(ep.category).includes(q)
      );
    });
  }, [sortedEpisodes, searchQuery, selectedCategory, statusFilter, localState.episodes]);

  // Navigation queue follows the visible filtered list when active episode is inside it, else full sorted channel list
  const playbackQueue = useMemo(() => {
    if (activeEpisode && filteredEpisodes.some((ep) => ep.guid === activeEpisode.guid)) {
      return filteredEpisodes;
    }
    return sortedEpisodes;
  }, [activeEpisode, filteredEpisodes, sortedEpisodes]);

  const currentQueueIndex = useMemo(() => {
    if (!activeEpisode) return -1;
    return playbackQueue.findIndex((ep) => ep.guid === activeEpisode.guid);
  }, [playbackQueue, activeEpisode]);

  const prevEpisode = currentQueueIndex > 0 ? playbackQueue[currentQueueIndex - 1] : null;
  const nextEpisode =
    currentQueueIndex >= 0 && currentQueueIndex < playbackQueue.length - 1
      ? playbackQueue[currentQueueIndex + 1]
      : null;

  const handleSelectChannel = (nextChannelId: PodcastChannelId) => {
    if (nextChannelId === activeChannelId) return;

    if (audioRef.current) {
      if (activeEpisode) {
        updateEpisodeProgress(
          activeEpisode.guid,
          {
            positionSec: Number.isFinite(audioRef.current.currentTime) ? audioRef.current.currentTime : 0,
            durationSec: getSafeAudioDuration(audioRef.current, activeEpisode.durationSec)
          },
          true,
          activeChannelId
        );
      }
      audioRef.current.pause();
    }

    autoPlayPendingRef.current = false;
    pendingSeekRef.current = null;
    sleepLastTickRef.current = null;
    setIsPlaying(false);
    setIsBuffering(false);
    setAudioError(null);
    setShowSpotifyEmbed(false);
    setSearchQuery('');
    setSelectedCategory('Tümü');
    setStatusFilter('all');
    setCurrentTime(0);
    setAudioDuration(0);

    try {
      localStorage.setItem(ACTIVE_CHANNEL_STORAGE_KEY, nextChannelId);
    } catch {
      // ignore storage write error
    }
    setActiveChannelId(nextChannelId);
  };

  const attemptSafePlay = useCallback(async (audio: HTMLAudioElement) => {
    try {
      audio.playbackRate = localStateRef.current.playbackRate;
      audio.volume = localStateRef.current.volume ?? 1;
      audio.muted = localStateRef.current.isMuted ?? false;
      await audio.play();
      autoPlayPendingRef.current = false;
      setIsPlaying(true);
      setIsBuffering(false);
      setAudioError(null);
    } catch (err: any) {
      // Ignore AbortError caused by rapid next/prev track switches
      if (err?.name === 'AbortError') return;
      // Kaynak henüz yüklenmeden reddedildiyse onCanPlay bir kez daha deneyecek
      if (autoPlayPendingRef.current) return;
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError(
        'Ses tarayıcıda başlatılamadı. Tekrar deneyin veya "Spotify’da Aç" bağlantısını kullanın.'
      );
    }
  }, []);

  /** Ses öğesine yeni bölüm kaynağını (gerekirse) yükler. `src` ataması yüklemeyi kendiliğinden başlatır. */
  const loadSourceIfNeeded = useCallback((audio: HTMLAudioElement, ep: PodcastEpisode): boolean => {
    if (loadedSrcRef.current === ep.audioUrl) return false;
    loadedSrcRef.current = ep.audioUrl;
    audio.src = ep.audioUrl;
    audio.playbackRate = localStateRef.current.playbackRate;
    audio.volume = localStateRef.current.volume ?? 1;
    audio.muted = localStateRef.current.isMuted ?? false;
    return true;
  }, []);

  const selectEpisode = useCallback(
    (ep: PodcastEpisode, autoPlay = false) => {
      const currentEp = activeEpisodeRef.current;
      if (currentEp && currentEp.guid !== ep.guid && audioRef.current) {
        updateEpisodeProgress(currentEp.guid, {
          positionSec: Number.isFinite(audioRef.current.currentTime) ? audioRef.current.currentTime : 0,
          durationSec: getSafeAudioDuration(audioRef.current, currentEp.durationSec)
        });
      }

      const saved = localStateRef.current.episodes[ep.guid];
      const savedPos = saved?.positionSec || 0;
      const savedDone = saved?.completed || false;
      const resumeFrom = !savedDone && savedPos > 2 ? savedPos : 0;

      pendingSeekRef.current = resumeFrom;
      autoPlayPendingRef.current = autoPlay;
      setActiveGuid(ep.guid);
      setCurrentTime(resumeFrom);
      setAudioDuration(ep.durationSec || 0);
      setAudioError(null);
      setShowSpotifyEmbed(false);
      setIsBuffering(autoPlay);
      if (!autoPlay) {
        setIsPlaying(false);
      }

      // Kaynağı hemen değiştir ve (gerekirse) aynı olay döngüsünde oynat:
      // kilit ekranında `ended` → sonraki bölüm geçişinin güvenilir çalışması için şart.
      const audio = audioRef.current;
      if (audio) {
        const changed = loadSourceIfNeeded(audio, ep);
        if (!changed) {
          if (audio.readyState >= 1) {
            const target =
              Number.isFinite(audio.duration) && audio.duration > 0
                ? Math.min(resumeFrom, Math.max(0, audio.duration - 2))
                : resumeFrom;
            audio.currentTime = target;
            pendingSeekRef.current = null;
          }
          if (!autoPlay && !audio.paused) {
            audio.pause();
          }
        }
        if (autoPlay) {
          void attemptSafePlay(audio);
        }
      }

      setLocalState((prev) => {
        const next: PodcastLocalState = {
          ...prev,
          lastPlayedGuid: ep.guid,
          lastPlayedByChannel: {
            ...(prev.lastPlayedByChannel || {}),
            [activeChannelRef.current]: ep.guid
          }
        };
        writeLocalState(next);
        return next;
      });
    },
    [updateEpisodeProgress, loadSourceIfNeeded, attemptSafePlay]
  );

  // Aktif bölüm selectEpisode dışında değiştiğinde (ilk açılış, kanal değişimi, akış yenileme)
  // kaynağı yükle. selectEpisode zaten yüklediyse hiçbir şey yapma.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeEpisode) return;
    if (loadedSrcRef.current === activeEpisode.audioUrl) return;

    const saved = localStateRef.current.episodes[activeEpisode.guid];
    const startSec = saved && !saved.completed && saved.positionSec > 2 ? saved.positionSec : 0;
    if (pendingSeekRef.current === null) {
      pendingSeekRef.current = startSec;
    }
    setCurrentTime(pendingSeekRef.current);
    setAudioDuration(activeEpisode.durationSec || 0);
    setAudioError(null);

    loadSourceIfNeeded(audio, activeEpisode);
  }, [activeEpisode?.guid, activeEpisode?.audioUrl, loadSourceIfNeeded]);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    const ep = activeEpisodeRef.current;
    if (!audio || !ep) return;
    setAudioError(null);

    if (audio.paused) {
      loadSourceIfNeeded(audio, ep);
      autoPlayPendingRef.current = false;
      setIsBuffering(audio.readyState < 3);
      await attemptSafePlay(audio);
    } else {
      autoPlayPendingRef.current = false;
      audio.pause();
      setIsPlaying(false);
      setIsBuffering(false);
      updateEpisodeProgress(ep.guid, {
        positionSec: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
        durationSec: getSafeAudioDuration(audio, ep.durationSec)
      });
    }
  }, [attemptSafePlay, loadSourceIfNeeded, updateEpisodeProgress]);

  const seekToSeconds = useCallback(
    (targetSec: number) => {
      const audio = audioRef.current;
      const ep = activeEpisodeRef.current;
      if (!ep) return;
      const total = getSafeAudioDuration(audio, ep.durationSec);
      const clamped = Math.max(0, total > 0 ? Math.min(total, targetSec) : targetSec);
      setCurrentTime(clamped);
      if (audio) {
        if (audio.readyState >= 1) {
          audio.currentTime = clamped;
        } else {
          pendingSeekRef.current = clamped;
        }
      }
      updateEpisodeProgress(ep.guid, {
        positionSec: clamped,
        durationSec: total
      });
    },
    [updateEpisodeProgress]
  );

  const currentTimeRef = useRef<number>(currentTime);
  currentTimeRef.current = currentTime;

  const skipBySeconds = useCallback(
    (delta: number) => {
      const audio = audioRef.current;
      const ep = activeEpisodeRef.current;
      if (!audio || !ep) return;
      const base = Number.isFinite(audio.currentTime) ? audio.currentTime : currentTimeRef.current;
      seekToSeconds(base + delta);
    },
    [seekToSeconds]
  );

  const handleSelectPrevious = useCallback(() => {
    if (!prevEpisode) return;
    selectEpisode(prevEpisode, isPlaying);
  }, [prevEpisode, selectEpisode, isPlaying]);

  const handleSelectNext = useCallback(() => {
    if (!nextEpisode) return;
    selectEpisode(nextEpisode, isPlaying);
  }, [nextEpisode, selectEpisode, isPlaying]);

  const handlePlaybackRateChange = (rate: number) => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
    updateLocalPreferences({ playbackRate: rate });
  };

  const handleVolumeChange = (nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
    }
    updateLocalPreferences({ volume: clamped, isMuted: clamped === 0 });
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
      if (!nextMuted && volume === 0) {
        audioRef.current.volume = 0.8;
      }
    }
    updateLocalPreferences({
      isMuted: nextMuted,
      ...(nextMuted === false && volume === 0 ? { volume: 0.8 } : {})
    });
  };

  const handleToggleAutoPlayNext = () => {
    updateLocalPreferences({ autoPlayNext: !autoPlayNext });
  };

  const handleToggleSortOrder = () => {
    updateLocalPreferences({ sortOrder: sortOrder === 'newest' ? 'oldest' : 'newest' });
  };

  const handleToggleCompleted = (ep: PodcastEpisode) => {
    const currentlyDone = Boolean(localState.episodes[ep.guid]?.completed);
    updateEpisodeProgress(
      ep.guid,
      {
        completed: !currentlyDone,
        positionSec: currentlyDone ? 0 : localState.episodes[ep.guid]?.positionSec || 0,
        durationSec: ep.durationSec || localState.episodes[ep.guid]?.durationSec || 0
      },
      false
    );
  };

  const handleSaveNote = useCallback(
    (guid: string, note: string) => {
      updateEpisodeProgress(guid, { personalNote: note }, false);
    },
    [updateEpisodeProgress]
  );

  // Uyku zamanlayıcısı: arka planda setTimeout/setInterval kısıtlandığı için süre, ses öğesinin
  // `timeupdate` olayları arasındaki gerçek (duvar saati) süre farkıyla düşülür.
  const handleSetSleepTimer = useCallback((setting: SleepTimerSetting) => {
    setSleepSetting(setting);
    if (typeof setting === 'number') {
      const total = setting * 60;
      sleepRemainingRef.current = total;
      setSleepRemainingSec(total);
      const audio = audioRef.current;
      sleepLastTickRef.current = audio && !audio.paused ? Date.now() : null;
    } else {
      sleepRemainingRef.current = 0;
      setSleepRemainingSec(0);
      sleepLastTickRef.current = null;
    }
  }, []);

  const tickSleepTimer = useCallback(
    (el: HTMLAudioElement, allowWhilePaused = false) => {
      if (typeof sleepSettingRef.current !== 'number') return;
      const now = Date.now();
      const last = sleepLastTickRef.current;
      sleepLastTickRef.current = now;
      if (last === null || (!allowWhilePaused && el.paused)) return;
      const deltaSec = Math.min(600, Math.max(0, (now - last) / 1000));
      sleepRemainingRef.current -= deltaSec;
      const rounded = Math.max(0, Math.ceil(sleepRemainingRef.current));
      setSleepRemainingSec((prev) => (prev === rounded ? prev : rounded));
      if (sleepRemainingRef.current <= 0) {
        el.pause();
        setIsPlaying(false);
        setIsBuffering(false);
        flushCurrentPosition();
        handleSetSleepTimer('off');
      }
    },
    [flushCurrentPosition, handleSetSleepTimer]
  );

  useEffect(() => {
    if (!isPlaying || typeof sleepSetting !== 'number') return;
    const id = window.setInterval(() => {
      const audio = audioRef.current;
      if (audio) tickSleepTimer(audio);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, sleepSetting, tickSleepTimer]);

  const handleCloseMiniPlayer = useCallback(() => {
    const audio = audioRef.current;
    autoPlayPendingRef.current = false;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
    setIsBuffering(false);
    flushCurrentPosition();
    handleSetSleepTimer('off');
    setMiniSessionActive(false);
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      try {
        navigator.mediaSession.playbackState = 'none';
      } catch {
        // ignore
      }
    }
  }, [flushCurrentPosition, handleSetSleepTimer]);

  // Güncel değerleri MediaSession işleyicilerine ref üzerinden ilet:
  // duraklatma veya zaman ilerlemesi sırasında işleyiciler asla `null` yapılmaz.
  const mediaHandlersRef = useRef({
    attemptSafePlay,
    loadSourceIfNeeded,
    flushCurrentPosition,
    skipBySeconds,
    seekToSeconds,
    selectEpisode,
    prevEpisode,
    nextEpisode,
    isPlaying
  });
  mediaHandlersRef.current = {
    attemptSafePlay,
    loadSourceIfNeeded,
    flushCurrentPosition,
    skipBySeconds,
    seekToSeconds,
    selectEpisode,
    prevEpisode,
    nextEpisode,
    isPlaying
  };

  // 1) Media Session metadata: yalnızca bölüm / yayın / kapak değiştiğinde güncelle
  const isActiveCoverBroken = Boolean(activeEpisode && brokenImages[activeEpisode.guid]);
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !activeEpisode) return;
    try {
      if (typeof MediaMetadata !== 'undefined') {
        const cover = activeEpisode.coverImage && !isActiveCoverBroken ? activeEpisode.coverImage : '';
        const coverMime = cover ? guessImageMime(cover) : undefined;
        navigator.mediaSession.metadata = new MediaMetadata({
          title: activeEpisode.title,
          artist: show?.author || 'Şişli Etfal Anestezi & Reanimasyon',
          album: show?.title || activeChannelDef.title,
          artwork: cover
            ? [{ src: cover, sizes: '512x512', ...(coverMime ? { type: coverMime } : {}) }]
            : FALLBACK_ARTWORK
        });
      }
    } catch {
      // ignore unsupported MediaMetadata errors
    }
  }, [
    activeEpisode?.guid,
    activeEpisode?.title,
    activeEpisode?.coverImage,
    isActiveCoverBroken,
    show?.author,
    show?.title,
    activeChannelDef.title
  ]);

  // 2) Temel Media Session kontrolleri: yalnızca bileşen mount/unmount olurken bağla.
  // Böylece duraklatınca tarayıcı oturumu bozulmaz ve kilit ekranı kontrolü başka uygulamaya düşmez.
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;

    const safeSetHandler = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null
    ) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        // unsupported action in this browser
      }
    };

    safeSetHandler('play', () => {
      const audio = audioRef.current;
      const ep = activeEpisodeRef.current;
      if (audio && ep && audio.paused) {
        mediaHandlersRef.current.loadSourceIfNeeded(audio, ep);
        void mediaHandlersRef.current.attemptSafePlay(audio);
      }
    });
    safeSetHandler('pause', () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
        mediaHandlersRef.current.flushCurrentPosition();
      }
    });
    safeSetHandler('seekbackward', (details) => {
      mediaHandlersRef.current.skipBySeconds(-(details?.seekOffset || 15));
    });
    safeSetHandler('seekforward', (details) => {
      mediaHandlersRef.current.skipBySeconds(details?.seekOffset || 30);
    });
    safeSetHandler('seekto', (details) => {
      if (typeof details?.seekTime === 'number' && Number.isFinite(details.seekTime)) {
        mediaHandlersRef.current.seekToSeconds(details.seekTime);
      }
    });

    return () => {
      safeSetHandler('play', null);
      safeSetHandler('pause', null);
      safeSetHandler('seekbackward', null);
      safeSetHandler('seekforward', null);
      safeSetHandler('seekto', null);
      safeSetHandler('previoustrack', null);
      safeSetHandler('nexttrack', null);
    };
  }, []);

  // 3) Önceki / sonraki bölüm düğmeleri: yalnızca kuyrukta önceki/sonraki varlığı değişince güncelle
  const hasPrevEpisode = Boolean(prevEpisode);
  const hasNextEpisode = Boolean(nextEpisode);
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    try {
      ms.setActionHandler(
        'previoustrack',
        hasPrevEpisode
          ? () => {
              const { prevEpisode: prev, selectEpisode: sel, isPlaying: playing } = mediaHandlersRef.current;
              if (prev) sel(prev, playing);
            }
          : null
      );
      ms.setActionHandler(
        'nexttrack',
        hasNextEpisode
          ? () => {
              const { nextEpisode: next, selectEpisode: sel, isPlaying: playing } = mediaHandlersRef.current;
              if (next) sel(next, playing);
            }
          : null
      );
    } catch {
      // ignore
    }
  }, [hasPrevEpisode, hasNextEpisode]);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    if (!isPlaying && !miniSessionActive) return;
    try {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch {
      // ignore
    }
  }, [isPlaying, miniSessionActive]);

  // Keyboard shortcuts when not focused on form fields (yalnızca Podcast sekmesi görünürken)
  useEffect(() => {
    if (!activeEpisode || !isVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        void togglePlayPause();
      } else if (e.key === 'ArrowLeft' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        skipBySeconds(-15);
      } else if (e.key === 'ArrowRight' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        skipBySeconds(30);
      } else if (e.shiftKey && (e.key === 'N' || e.key === 'n')) {
        if (nextEpisode) {
          e.preventDefault();
          selectEpisode(nextEpisode, isPlaying);
        }
      } else if (e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        if (prevEpisode) {
          e.preventDefault();
          selectEpisode(prevEpisode, isPlaying);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeEpisode, isVisible, togglePlayPause, skipBySeconds, prevEpisode, nextEpisode, selectEpisode, isPlaying]);

  const effectiveDuration = audioDuration || activeEpisode?.durationSec || 0;

  const showMiniPlayer = !isVisible && miniSessionActive && Boolean(activeEpisode);

  useEffect(() => {
    onMiniPlayerVisibleChange?.(showMiniPlayer);
    return () => onMiniPlayerVisibleChange?.(false);
  }, [showMiniPlayer, onMiniPlayerVisibleChange]);

  const miniCover =
    activeEpisode?.coverImage && !brokenImages[activeEpisode.guid] ? activeEpisode.coverImage : null;
  const sleepLabel =
    sleepSetting === 'end'
      ? 'Bölüm sonu'
      : typeof sleepSetting === 'number'
        ? formatDurationClock(sleepRemainingSec)
        : null;

  // Gizli yerel ses motoru: Podcast sekmesi görünmezken ve akış yüklenirken de DOM'da kalır
  const audioEngine = (
    <audio
      ref={audioRef}
      preload="metadata"
      className="hidden"
      onLoadedMetadata={(e) => {
        const el = e.currentTarget;
        const ep = activeEpisodeRef.current;
        el.playbackRate = localStateRef.current.playbackRate;
        el.volume = localStateRef.current.volume ?? 1;
        el.muted = localStateRef.current.isMuted ?? false;

        const validDur = getSafeAudioDuration(el, ep?.durationSec || 0);
        if (validDur > 0) {
          setAudioDuration(validDur);
        }

        if (pendingSeekRef.current !== null && pendingSeekRef.current > 0) {
          const seekTo =
            Number.isFinite(el.duration) && el.duration > 0
              ? Math.min(pendingSeekRef.current, Math.max(0, el.duration - 2))
              : pendingSeekRef.current;
          el.currentTime = seekTo;
          setCurrentTime(seekTo);
        }
        pendingSeekRef.current = null;
      }}
      onCanPlay={(e) => {
        setIsBuffering(false);
        if (autoPlayPendingRef.current) {
          autoPlayPendingRef.current = false;
          if (e.currentTarget.paused) {
            void attemptSafePlay(e.currentTarget);
          }
        }
      }}
      onWaiting={() => {
        if (isPlaying || autoPlayPendingRef.current) {
          setIsBuffering(true);
        }
      }}
      onPlaying={() => {
        setIsBuffering(false);
        setIsPlaying(true);
      }}
      onTimeUpdate={(e) => {
        const el = e.currentTarget;
        const ep = activeEpisodeRef.current;
        if (!ep) return;
        const t = Number.isFinite(el.currentTime) ? el.currentTime : 0;
        const d = getSafeAudioDuration(el, ep.durationSec);
        tickSleepTimer(el);

        // Kaldığı yere atlama henüz uygulanmadıysa 0 konumunu kaydedip ilerlemeyi ezme
        if (pendingSeekRef.current !== null && pendingSeekRef.current > 0) return;
        setCurrentTime(t);

        if (typeof navigator !== 'undefined' && 'mediaSession' in navigator && d > 0) {
          try {
            navigator.mediaSession.setPositionState({
              duration: d,
              playbackRate: el.playbackRate || 1,
              position: Math.min(t, d)
            });
          } catch {
            // ignore position state errors in unsupported browsers
          }
        }

        const now = Date.now();
        if (now - lastSavedTickRef.current >= 2500) {
          lastSavedTickRef.current = now;
          const autoCompleted = d > 15 && t / d >= 0.95;
          updateEpisodeProgress(ep.guid, {
            positionSec: t,
            durationSec: d,
            ...(autoCompleted ? { completed: true } : {})
          });
        }
      }}
      onPlay={() => {
        setIsPlaying(true);
        setMiniSessionActive(true);
        sleepLastTickRef.current = Date.now();
      }}
      onPause={(e) => {
        tickSleepTimer(e.currentTarget, true);
        setIsPlaying(false);
        setIsBuffering(false);
        sleepLastTickRef.current = null;
      }}
      onEnded={() => {
        const ep = activeEpisodeRef.current;
        setIsPlaying(false);
        setIsBuffering(false);
        if (!ep) return;
        const finalDur = getSafeAudioDuration(audioRef.current, ep.durationSec);
        updateEpisodeProgress(ep.guid, {
          positionSec: finalDur,
          durationSec: finalDur,
          completed: true
        });
        // Uyku zamanlayıcısı "Bölüm sonu" modundaysa sıradakine geçme
        if (sleepSettingRef.current === 'end') {
          handleSetSleepTimer('off');
          return;
        }
        if (autoPlayNext && nextEpisode) {
          selectEpisode(nextEpisode, true);
        }
      }}
      onError={() => {
        autoPlayPendingRef.current = false;
        setIsPlaying(false);
        setIsBuffering(false);
        setAudioError(
          'Ses dosyası doğrudan yüklenemedi. Aşağıdan "Spotify’da Aç" veya "Spotify Embed" seçeneğini kullanabilirsiniz.'
        );
      }}
    />
  );

  return (
    <>
      {audioEngine}

      {showMiniPlayer && activeEpisode && (
        <PodcastMiniPlayer
          isDark={isDark}
          episode={activeEpisode}
          channelShortTitle={activeChannelDef.shortTitle}
          isPlaying={isPlaying}
          isBuffering={isBuffering}
          currentTime={currentTime}
          duration={effectiveDuration}
          coverSrc={miniCover}
          sleepLabel={sleepLabel}
          onTogglePlayPause={togglePlayPause}
          onSkipBySeconds={skipBySeconds}
          onOpen={() => onOpenPodcast?.()}
          onClose={handleCloseMiniPlayer}
        />
      )}

    <div className={isVisible ? 'space-y-5' : 'hidden'} aria-hidden={!isVisible}>
      {/* Header */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`p-2.5 rounded-xl border shrink-0 ${
              activeChannelId === 'comez'
                ? isDark
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : isDark
                  ? 'bg-violet-500/15 border-violet-500/30 text-violet-400'
                  : 'bg-violet-50 border-violet-200 text-violet-700'
            }`}
          >
            <Headphones className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className={`text-xl font-bold tracking-tight truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {show?.title || activeChannelDef.title}
            </h2>
            <div className={`flex flex-wrap items-center gap-1.5 text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span>{activeChannelDef.levelLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{show?.author || 'Şişli Etfal Anestezi & Reanimasyon'}</span>
              {episodes.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{episodes.length} bölüm</span>
                </>
              )}
              {cachedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Son eşitleme:{' '}
                    {new Date(cachedAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {newEpisodesNotice && newEpisodesNotice.channelId === activeChannelId && episodes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Tümü');
                setStatusFilter('all');
                if (sortOrder !== 'newest') {
                  updateLocalPreferences({ sortOrder: 'newest' });
                }
                selectEpisode(episodes[0], false);
                setNewEpisodesNotice(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isDark
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
              }`}
              title="En yeni bölümü seçmek için tıklayın"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {newEpisodesNotice.count} yeni bölüm eklendi · En yeniyi aç
              </span>
            </button>
          )}

          {channelConfigured && (
            <button
              type="button"
              onClick={() => {
                void fetchFeed(activeChannelId, true);
                refreshInactiveChannels(activeChannelId);
              }}
              disabled={refreshing}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-violet-500' : ''}`} />
              <span>{refreshing ? 'Yenileniyor' : 'Yenile'}</span>
            </button>
          )}

          <ShareLinkButton
            type="arac"
            id="podcast"
            isDark={isDark}
            variant="compact"
            title="Podcast Bağlantısını Paylaş"
          />
        </div>
      </div>

      {/* Dual Podcast Channel Selector (Çömez & İleri Düzey) */}
      <div role="tablist" aria-label="Podcast kanalları" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PODCAST_CHANNELS.map((ch) => {
          const isSelected = activeChannelId === ch.id;
          const isComez = ch.id === 'comez';
          const Icon = isComez ? GraduationCap : Layers;
          const count = channelCounts[ch.id];
          const hasDefaultOrOverride = Boolean(getEffectiveChannelConfig(ch.id).rssUrl);

          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectChannel(ch.id)}
              className={`text-left rounded-xl border p-4 transition-colors cursor-pointer flex items-start gap-3.5 ${
                isSelected
                  ? isComez
                    ? isDark
                      ? 'bg-emerald-950/30 border-emerald-500/70 text-white'
                      : 'bg-emerald-50/70 border-emerald-500 text-slate-900'
                    : isDark
                      ? 'bg-violet-950/30 border-violet-500/70 text-white'
                      : 'bg-violet-50/70 border-violet-500 text-slate-900'
                  : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <div
                className={`p-2.5 rounded-lg border shrink-0 mt-0.5 ${
                  isSelected
                    ? isComez
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-violet-600 border-violet-500 text-white'
                    : isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-400'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-medium truncate ${
                      isSelected
                        ? isComez
                          ? isDark
                            ? 'text-emerald-300'
                            : 'text-emerald-800'
                          : isDark
                            ? 'text-violet-300'
                            : 'text-violet-800'
                        : isDark
                          ? 'text-slate-400'
                          : 'text-slate-500'
                    }`}
                  >
                    {ch.levelLabel}
                  </span>
                  <span
                    className={`text-[11px] font-mono tabular-nums whitespace-nowrap shrink-0 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {typeof count === 'number'
                      ? `${count} bölüm`
                      : hasDefaultOrOverride
                        ? 'Yayında'
                        : 'Yakında'}
                  </span>
                </div>

                <div className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {ch.title}
                </div>

                <p className={`text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {ch.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {staleWarning && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs flex items-center gap-2 ${
            isDark
              ? 'bg-amber-950/30 border-amber-800/70 text-amber-200'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{staleWarning}</span>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div
          className={`rounded-xl border p-8 text-center text-xs ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
          }`}
        >
          {activeChannelDef.title} bölümleri yükleniyor...
        </div>
      )}

      {/* Channel Not Yet Connected */}
      {!loading && !channelConfigured && (
        <div
          className={`rounded-xl border p-8 text-center space-y-4 ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl border mx-auto flex items-center justify-center ${
              activeChannelId === 'comez'
                ? isDark
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : isDark
                  ? 'bg-violet-500/15 border-violet-500/30 text-violet-400'
                  : 'bg-violet-50 border-violet-200 text-violet-700'
            }`}
          >
            {activeChannelId === 'comez' ? (
              <GraduationCap className="w-5 h-5" />
            ) : (
              <Layers className="w-5 h-5" />
            )}
          </div>

          <div className="space-y-1.5 max-w-lg mx-auto">
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {activeChannelDef.title} Yayına Hazırlanıyor
            </h3>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {activeChannelDef.description} Bu kanalın Spotify for Podcasters RSS bağlantısı tanımlandığında tüm bölümler otomatik olarak burada listelenecektir.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleSelectChannel(activeChannelId === 'comez' ? 'ileri' : 'comez')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-violet-600 hover:bg-violet-700 text-white transition-colors cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>
                {activeChannelId === 'comez'
                  ? 'İleri Düzey Podcast Kanalına Geç'
                  : 'Çömez Podcast Kanalına Geç'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Error State (without episodes) */}
      {!loading && channelConfigured && errorMsg && episodes.length === 0 && (
        <div
          className={`rounded-xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isDark ? 'bg-rose-950/25 border-rose-800/70 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-start gap-2.5 text-xs">
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Podcast yayını okunamadı</div>
              <div className="mt-0.5 opacity-90">{errorMsg}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => fetchFeed(activeChannelId, true)}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tekrar Dene
          </button>
        </div>
      )}

      {/* Empty Episodes State */}
      {!loading && channelConfigured && !errorMsg && episodes.length === 0 && (
        <div
          className={`rounded-xl border border-dashed p-10 text-center space-y-2 ${
            isDark ? 'bg-slate-900/50 border-slate-800 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
          }`}
        >
          <Headphones className="w-8 h-8 mx-auto text-violet-500 opacity-80" />
          <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Henüz yayınlanmış bölüm bulunamadı
          </h3>
          <p className={`text-xs max-w-md mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Yeni bölüm yayınlandıktan kısa süre sonra &ldquo;Yenile&rdquo; butonuna tıklayarak listeyi güncelleyebilirsiniz.
          </p>
        </div>
      )}

      {/* Main Two-Zone Hybrid Podcast Workspace */}
      {!loading && channelConfigured && episodes.length > 0 && activeEpisode && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* ZONE 1: Active Player Stage + Show Notes / Personal Notes */}
          <section className="lg:col-span-7 space-y-4 min-w-0">
            <PodcastPlayerCard
              isDark={isDark}
              activeChannelId={activeChannelId}
              activeChannelDef={activeChannelDef}
              config={config}
              activeEpisode={activeEpisode}
              activeProgress={activeProgress}
              prevEpisode={prevEpisode}
              nextEpisode={nextEpisode}
              currentIndex={currentQueueIndex}
              totalInQueue={playbackQueue.length}
              isPlaying={isPlaying}
              isBuffering={isBuffering}
              currentTime={currentTime}
              effectiveDuration={effectiveDuration}
              playbackRate={localState.playbackRate}
              volume={volume}
              isMuted={isMuted}
              autoPlayNext={autoPlayNext}
              sleepSetting={sleepSetting}
              sleepRemainingSec={sleepRemainingSec}
              audioError={audioError}
              showSpotifyEmbed={showSpotifyEmbed}
              isImageBroken={Boolean(brokenImages[activeEpisode.guid])}
              onImageError={(guid) => setBrokenImages((prev) => ({ ...prev, [guid]: true }))}
              onTogglePlayPause={togglePlayPause}
              onSkipBySeconds={skipBySeconds}
              onSelectPrevious={handleSelectPrevious}
              onSelectNext={handleSelectNext}
              onSeekCommit={seekToSeconds}
              onPlaybackRateChange={handlePlaybackRateChange}
              onVolumeChange={handleVolumeChange}
              onToggleMute={handleToggleMute}
              onToggleAutoPlayNext={handleToggleAutoPlayNext}
              onSetSleepTimer={handleSetSleepTimer}
              onToggleSpotifyEmbed={() => setShowSpotifyEmbed((v) => !v)}
              onToggleCompleted={handleToggleCompleted}
            />

            <PodcastNotesPanel
              isDark={isDark}
              activeEpisode={activeEpisode}
              savedNote={activeProgress?.personalNote || ''}
              currentTime={currentTime}
              detailTab={detailTab}
              onDetailTabChange={setDetailTab}
              onSaveNote={handleSaveNote}
              onSeekTo={seekToSeconds}
            />
          </section>

          {/* ZONE 2: Episode Library & Filtering Deck */}
          <PodcastEpisodeList
            isDark={isDark}
            channelShortTitle={activeChannelDef.shortTitle}
            episodesCount={episodes.length}
            filteredEpisodes={filteredEpisodes}
            activeEpisodeGuid={activeEpisode.guid}
            isPlaying={isPlaying}
            episodeProgressMap={localState.episodes}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            availableCategories={availableCategories}
            statusFilter={statusFilter}
            sortOrder={sortOrder}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onStatusFilterChange={setStatusFilter}
            onToggleSortOrder={handleToggleSortOrder}
            onSelectEpisode={(ep) => selectEpisode(ep, false)}
          />
        </div>
      )}
    </div>
    </>
  );
};
