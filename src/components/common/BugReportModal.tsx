import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bug, Check, Copy, Mail, X } from 'lucide-react';

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  activeToolTitle: string;
}

const REPORT_CATEGORIES = [
  'Klinik İçerik / Doz Hatası',
  'Hesaplama / Formül Hatası',
  'Görünüm / Mobil Sorunu',
  'Podcast / Medya Sorunu',
  'Öneri / İstek'
] as const;

type ReportCategory = (typeof REPORT_CATEGORIES)[number];

// Basit spam-bot taramasına karşı adres çalışma zamanında birleştirilir
function getSupportEmail(): string {
  return ['furkan_1825', 'hotmail.com'].join('@');
}

export const BugReportModal: React.FC<BugReportModalProps> = ({
  isOpen,
  onClose,
  isDark,
  activeToolTitle
}) => {
  const [category, setCategory] = useState<ReportCategory>('Klinik İçerik / Doz Hatası');
  const [details, setDetails] = useState('');
  const [copiedMode, setCopiedMode] = useState<'none' | 'email' | 'report'>('none');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const supportEmail = getSupportEmail();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const viewportInfo =
    typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '';

  const buildReportBody = () => {
    const lines = [
      `Kategori: ${category}`,
      `Bölüm: ${activeToolTitle}`,
      currentUrl ? `Bağlantı: ${currentUrl}` : '',
      viewportInfo ? `Ekran: ${viewportInfo}` : '',
      '',
      'Açıklama:',
      details.trim() || '(Hata veya öneri detayını buraya yazabilirsiniz)'
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
    return lines.join('\n');
  };

  const subject = `[Etfal Portal · ${category}] ${activeToolTitle}`;
  const mailtoHref = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildReportBody()
  )}`;

  const handleCopy = async (mode: 'email' | 'report') => {
    const text =
      mode === 'email'
        ? supportEmail
        : `Alıcı: ${supportEmail}\nKonu: ${subject}\n\n${buildReportBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      window.setTimeout(() => setCopiedMode('none'), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bug-report-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg rounded-2xl border shadow-2xl p-5 space-y-4 ${
          isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`p-2 rounded-xl border ${
                isDark
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                  : 'bg-amber-50 border-amber-200 text-amber-700'
              }`}
            >
              <Bug className="w-4 h-4" />
            </div>
            <div>
              <h3 id="bug-report-modal-title" className="text-sm font-bold">
                Hata Bildir / Geri Bildirim
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Bulunduğunuz sayfa ({activeToolTitle}) rapora otomatik eklenir.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="space-y-1.5">
          <label className={`text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Konu
          </label>
          <div className="flex flex-wrap gap-1.5">
            {REPORT_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-600 border-teal-500 text-white'
                      : isDark
                        ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label
            htmlFor="bug-report-details"
            className={`text-[11px] font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
          >
            Kısa Açıklama (İsteğe Bağlı)
          </label>
          <textarea
            id="bug-report-details"
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Karşılaştığınız hatayı veya düzeltme önerinizi kısaca yazın..."
            className={`w-full rounded-xl border px-3 py-2 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
            }`}
          />
        </div>

        {/* Recipient bar with one-click copy */}
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
            isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-teal-500 shrink-0" />
            <span className="font-mono text-[11px] truncate">{supportEmail}</span>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('email')}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
              isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}
          >
            {copiedMode === 'email' ? (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                <span>Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Adresi Kopyala</span>
              </>
            )}
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleCopy('report')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {copiedMode === 'report' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Rapor Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Raporu Kopyala</span>
              </>
            )}
          </button>

          <a
            href={mailtoHref}
            onClick={() => window.setTimeout(onClose, 150)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>E-posta ile Gönder</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};
