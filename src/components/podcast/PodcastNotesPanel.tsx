import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Link2,
  NotebookPen
} from 'lucide-react';
import {
  extractGoogleDocEmbedsFromEpisode,
  extractTimestampsFromNote,
  formatDurationClock,
  PodcastEpisode
} from '../../types/podcast';

export type PodcastDetailTab = 'notes' | 'personal';

interface PodcastNotesPanelProps {
  isDark: boolean;
  activeEpisode: PodcastEpisode;
  savedNote: string;
  currentTime: number;
  detailTab: PodcastDetailTab;
  onDetailTabChange: (tab: PodcastDetailTab) => void;
  onSaveNote: (guid: string, note: string) => void;
  onSeekTo: (seconds: number) => void;
}

export const PodcastNotesPanel: React.FC<PodcastNotesPanelProps> = ({
  isDark,
  activeEpisode,
  savedNote,
  currentTime,
  detailTab,
  onDetailTabChange,
  onSaveNote,
  onSeekTo
}) => {
  const [collapsedDocs, setCollapsedDocs] = useState<Record<string, boolean>>({});
  const [draftNote, setDraftNote] = useState<string>(savedNote);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestDraftRef = useRef<{ guid: string; text: string }>({
    guid: activeEpisode.guid,
    text: savedNote
  });
  const dirtyRef = useRef<boolean>(false);

  // Sync draft when episode changes (flushing pending draft of previous episode first)
  useEffect(() => {
    if (dirtyRef.current && latestDraftRef.current.guid !== activeEpisode.guid) {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      onSaveNote(latestDraftRef.current.guid, latestDraftRef.current.text);
      dirtyRef.current = false;
    }
    setDraftNote(savedNote);
    latestDraftRef.current = { guid: activeEpisode.guid, text: savedNote };
  }, [activeEpisode.guid, savedNote, onSaveNote]);

  // Flush any pending note edit on unmount
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      if (dirtyRef.current) {
        onSaveNote(latestDraftRef.current.guid, latestDraftRef.current.text);
        dirtyRef.current = false;
      }
    };
  }, [onSaveNote]);

  const scheduleNoteSave = (nextText: string) => {
    setDraftNote(nextText);
    latestDraftRef.current = { guid: activeEpisode.guid, text: nextText };
    dirtyRef.current = true;

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = setTimeout(() => {
      onSaveNote(activeEpisode.guid, nextText);
      dirtyRef.current = false;
      saveTimerRef.current = null;
    }, 400);
  };

  const flushNoteNow = () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    if (dirtyRef.current) {
      onSaveNote(latestDraftRef.current.guid, latestDraftRef.current.text);
      dirtyRef.current = false;
    }
  };

  const insertTimestampToNote = () => {
    const stamp = `[${formatDurationClock(currentTime)}] `;
    const prefix = draftNote && !draftNote.endsWith('\n') ? `${draftNote}\n` : draftNote;
    const nextText = `${prefix}${stamp}`;
    setDraftNote(nextText);
    latestDraftRef.current = { guid: activeEpisode.guid, text: nextText };
    dirtyRef.current = false;
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    onSaveNote(activeEpisode.guid, nextText);
    onDetailTabChange('personal');
  };

  const googleDocEmbeds = useMemo(
    () => extractGoogleDocEmbedsFromEpisode(activeEpisode),
    [activeEpisode]
  );

  const noteTimestamps = useMemo(
    () => extractTimestampsFromNote(draftNote),
    [draftNote]
  );

  return (
    <div
      className={`rounded-xl border p-5 space-y-4 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className={`inline-flex items-center p-1 rounded-lg border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            type="button"
            onClick={() => onDetailTabChange('notes')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              detailTab === 'notes'
                ? isDark
                  ? 'bg-slate-800 text-white'
                  : 'bg-white text-slate-900 shadow-2xs'
                : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Bölüm Notları &amp; Kaynaklar</span>
          </button>

          <button
            type="button"
            onClick={() => onDetailTabChange('personal')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              detailTab === 'personal'
                ? isDark
                  ? 'bg-slate-800 text-white'
                  : 'bg-white text-slate-900 shadow-2xs'
                : isDark
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5" />
            <span>Kişisel Klinik Notum</span>
          </button>
        </div>

        <button
          type="button"
          onClick={insertTimestampToNote}
          className={`text-xs font-mono tabular-nums px-2.5 py-1 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isDark
              ? 'bg-slate-950 border-slate-800 text-violet-300 hover:bg-slate-800'
              : 'bg-violet-50 border-violet-200 text-violet-800 hover:bg-violet-100'
          }`}
        >
          + Zaman Damgası ({formatDurationClock(currentTime)})
        </button>
      </div>

      {detailTab === 'notes' ? (
        <div className="space-y-4">
          {activeEpisode.descriptionText ? (
            <div className={`text-xs sm:text-[13px] leading-relaxed space-y-2.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {activeEpisode.descriptionText.split(/\n{2,}/).map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Bu bölüm için RSS açıklamasında metin yer almıyor.
            </p>
          )}

          {googleDocEmbeds.length > 0 && (
            <div className={`pt-3 border-t space-y-3 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              {googleDocEmbeds.map((docItem) => {
                const isCollapsed = Boolean(collapsedDocs[docItem.docId]);
                return (
                  <div
                    key={docItem.docId}
                    className={`rounded-xl border overflow-hidden ${
                      isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div
                      className={`px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b ${
                        isDark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-sky-500 shrink-0" />
                        <span className={`text-xs font-bold truncate ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                          {docItem.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={docItem.openUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors whitespace-nowrap ${
                            isDark
                              ? 'bg-slate-900 border-slate-700 text-sky-300 hover:bg-slate-800'
                              : 'bg-slate-50 border-slate-200 text-sky-700 hover:bg-slate-100'
                          }`}
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Yeni Sekmede Aç</span>
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            setCollapsedDocs((prev) => ({
                              ...prev,
                              [docItem.docId]: !prev[docItem.docId]
                            }))
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            isDark
                              ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {isCollapsed ? (
                            <>
                              <ChevronDown className="w-3 h-3" />
                              <span>Önizlemeyi Aç</span>
                            </>
                          ) : (
                            <>
                              <ChevronUp className="w-3 h-3" />
                              <span>Gizle</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {!isCollapsed && (
                      <>
                        <iframe
                          title={docItem.label}
                          src={docItem.embedUrl}
                          className="w-full h-[540px] border-0 bg-white"
                          loading="lazy"
                          allow="clipboard-read; clipboard-write"
                        />
                        <div
                          className={`px-3.5 py-2 text-[11px] border-t ${
                            isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          Doküman görüntülenemiyorsa Google Drive paylaşım ayarının &ldquo;Bağlantıya sahip herkes görüntüleyebilir&rdquo; olduğundan emin olun.
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeEpisode.links.length > 0 && (
            <div className={`pt-3 border-t space-y-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                <Link2 className="w-3.5 h-3.5 text-teal-500" />
                <span>Bölüm İçi Bağlantılar</span>
              </div>
              <ul className="space-y-1.5">
                {activeEpisode.links.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs underline underline-offset-2 ${
                        isDark ? 'text-teal-400 hover:text-teal-300' : 'text-teal-700 hover:text-teal-900'
                      }`}
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="break-all">{lnk.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {/* Clickable Timestamp Jump Chips */}
          {noteTimestamps.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Hızlı atla:
              </span>
              {noteTimestamps.map((ts) => (
                <button
                  key={ts.seconds}
                  type="button"
                  onClick={() => onSeekTo(ts.seconds)}
                  title={`${ts.label} konumuna git`}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono tabular-nums font-semibold rounded-md border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-violet-950/40 border-violet-700/60 text-violet-300 hover:bg-violet-900/50'
                      : 'bg-violet-50 border-violet-200 text-violet-800 hover:bg-violet-100'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  <span>{ts.label}</span>
                </button>
              ))}
            </div>
          )}

          <textarea
            rows={5}
            placeholder="Dinlerken öne çıkan dozlar, kılavuz eşikleri veya klinik özet notlarınızı buraya yazabilirsiniz..."
            value={draftNote}
            onChange={(e) => scheduleNoteSave(e.target.value)}
            onBlur={flushNoteNow}
            className={`w-full px-3 py-2.5 text-xs leading-relaxed rounded-lg border focus:outline-none focus:ring-2 focus:ring-violet-500/50 ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-600'
                : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
            }`}
          />
          <div className={`text-[11px] ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Notlarınız bölüm bazında otomatik saklanır; <code className="font-mono">[04:12]</code> biçimindeki zaman damgalarına tıklayarak o ana dönebilirsiniz.
          </div>
        </div>
      )}
    </div>
  );
};
