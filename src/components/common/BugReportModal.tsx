import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Bug, Check, CheckCircle2, Copy, Loader2, Mail, Send, X } from 'lucide-react';

export const REPORT_CATEGORIES = [
  'Klinik İçerik / Doz Hatası',
  'Hesaplama / Formül Hatası',
  'Görünüm / Mobil Sorunu',
  'Podcast / Medya Sorunu',
  'Öneri / İstek'
] as const;

export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  activeToolTitle: string;
  subSection?: string | null;
  defaultCategory?: ReportCategory;
}

// Basit spam-bot taramasına karşı adres çalışma zamanında birleştirilir
function getSupportEmail(): string {
  return ['furkan_1825', 'hotmail.com'].join('@');
}

const COOLDOWN_MS = 15_000;

export const BugReportModal: React.FC<BugReportModalProps> = ({
  isOpen,
  onClose,
  isDark,
  activeToolTitle,
  subSection,
  defaultCategory = 'Klinik İçerik / Doz Hatası'
}) => {
  const [category, setCategory] = useState<ReportCategory>(defaultCategory);
  const [details, setDetails] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [sendState, setSendState] = useState<'idle' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedMode, setCopiedMode] = useState<'none' | 'email' | 'report'>('none');
  const lastSentAtRef = useRef<number>(0);

  // Modal her açıldığında aktif bölüme göre varsayılan kategoriyi ve durumu hazırla
  useEffect(() => {
    if (!isOpen) return;
    setCategory(defaultCategory);
    setSendState('idle');
    setErrorMessage(null);
  }, [isOpen, defaultCategory]);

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
  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const viewportInfo =
    typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '';
  const locationLabel = subSection ? `${activeToolTitle} (${subSection})` : activeToolTitle;

  const buildReportBody = () => {
    const lines = [
      `Kategori: ${category}`,
      `Bölüm: ${locationLabel}`,
      currentUrl ? `Bağlantı: ${currentUrl}` : '',
      viewportInfo ? `Ekran: ${viewportInfo}` : '',
      senderContact.trim() ? `Gönderen: ${senderContact.trim()}` : '',
      '',
      'Açıklama:',
      details.trim() || '(Hata veya öneri detayını buraya yazabilirsiniz)'
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
    return lines.join('\n');
  };

  const subject = `[Etfal Portal · ${category}] ${locationLabel}`;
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

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    // Bot koruması: gizli alan doluysa sessizce başarılı gibi dön
    if (honeypot.trim().length > 0) {
      setSendState('sent');
      return;
    }

    const trimmedDetails = details.trim();
    if (trimmedDetails.length < 5) {
      setErrorMessage('Lütfen en az birkaç kelimelik kısa bir açıklama yazın.');
      return;
    }

    const elapsed = Date.now() - lastSentAtRef.current;
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      setErrorMessage(`Lütfen yeni bir bildirim göndermeden önce ${waitSec} saniye bekleyin.`);
      return;
    }

    setSending(true);
    setErrorMessage(null);
    setSendState('idle');

    try {
      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject,
            from_name: senderContact.trim() || 'Etfal Portal Kullanıcısı',
            botcheck: '',
            Kategori: category,
            Bölüm: locationLabel,
            Bağlantı: currentUrl,
            Ekran: viewportInfo,
            Gönderen: senderContact.trim() || 'Anonim',
            message: trimmedDetails
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data?.success === false) {
          throw new Error(data?.message || 'Gönderim servisi yanıt vermedi.');
        }
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${supportEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            _honey: '',
            Kategori: category,
            Bolum: locationLabel,
            Baglanti: currentUrl,
            Ekran: viewportInfo,
            Gonderen: senderContact.trim() || 'Anonim',
            Aciklama: trimmedDetails
          })
        });
        const data = await res.json().catch(() => ({}));
        const okFlag = data?.success === true || data?.success === 'true';
        if (!res.ok || !okFlag) {
          throw new Error(data?.message || 'Doğrudan gönderim tamamlanamadı.');
        }
      }

      lastSentAtRef.current = Date.now();
      setSendState('sent');
      setDetails('');
    } catch {
      setSendState('error');
      setErrorMessage(
        'Doğrudan gönderim şu an başarısız oldu (ağ kısıtlaması veya geçici servis hatası). Aşağıdan "E-posta Uygulaması" veya "Raporu Kopyala" ile iletebilirsiniz.'
      );
    } finally {
      setSending(false);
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
        className={`w-full max-w-lg rounded-2xl border shadow-2xl p-5 space-y-4 max-h-[90vh] overflow-y-auto ${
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
                Hata Bildir / İçerik Düzeltme
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Bölüm bilgisi (<strong>{locationLabel}</strong>) rapora otomatik eklenir.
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

        {sendState === 'sent' ? (
          <div
            className={`rounded-xl border p-5 text-center space-y-3 ${
              isDark
                ? 'bg-emerald-950/30 border-emerald-800/70 text-emerald-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <CheckCircle2 className="w-9 h-9 text-emerald-500 mx-auto" />
            <div className="space-y-1">
              <div className="text-sm font-bold">Bildiriminiz İletildi</div>
              <p className={`text-xs ${isDark ? 'text-emerald-200/80' : 'text-emerald-800/90'}`}>
                Katkınız için teşekkürler. <strong>{locationLabel}</strong> kaydıyla iletildi.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSendState('idle')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Yeni Bildirim
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDirectSubmit} className="space-y-4">
            {/* Spam koruması için görünmez honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            {/* Category Pills */}
            <div className="space-y-1.5">
              <span
                className={`block text-[11px] font-semibold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Konu
              </span>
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
                className={`block text-[11px] font-semibold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Açıklama <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="bug-report-details"
                rows={4}
                required
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Karşılaştığınız hatayı, yanlış dozu/kaynağı veya önerinizi kısaca yazın..."
                className={`w-full rounded-xl border px-3 py-2 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>

            {/* Optional contact */}
            <div className="space-y-1.5">
              <label
                htmlFor="bug-report-sender"
                className={`block text-[11px] font-semibold uppercase tracking-wider ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Adınız / İletişim (İsteğe Bağlı)
              </label>
              <input
                id="bug-report-sender"
                type="text"
                value={senderContact}
                onChange={(e) => setSenderContact(e.target.value)}
                placeholder="Geri dönüş isterseniz adınız veya e-postanız (boş bırakılabilir)"
                className={`w-full rounded-xl border px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </div>

            {errorMessage && (
              <div
                className={`rounded-xl border px-3 py-2.5 text-xs flex items-start gap-2 ${
                  isDark
                    ? 'bg-amber-950/35 border-amber-800/70 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Primary Direct Send + Fallback Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href={mailtoHref}
                  title={`Varsayılan e-posta uygulaması ile ${supportEmail} adresine gönder`}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5 text-teal-500" />
                  <span>E-posta Uygulaması</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('report')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {copiedMode === 'report' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white transition-colors cursor-pointer"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Doğrudan Gönder</span>
                  </>
                )}
              </button>
            </div>

            {/* Subtle direct recipient info with copy */}
            <div
              className={`pt-2.5 border-t flex items-center justify-between gap-2 text-[11px] ${
                isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
              }`}
            >
              <span className="truncate">
                İletişim: <span className="font-mono">{supportEmail}</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopy('email')}
                className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer shrink-0 ${
                  isDark ? 'text-slate-300 hover:text-teal-400' : 'text-slate-600 hover:text-teal-700'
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
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};
