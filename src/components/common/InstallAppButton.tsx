import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Tarayıcı olayı bileşen mount olmadan önce tetiklenirse yakalayıp sakla
let cachedDeferredPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<() => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    cachedDeferredPrompt = e as BeforeInstallPromptEvent;
    promptListeners.forEach((fn) => fn());
  });
  window.addEventListener('appinstalled', () => {
    cachedDeferredPrompt = null;
    promptListeners.forEach((fn) => fn());
  });
}

function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isTouchMac = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/.test(ua) || isTouchMac;
}

interface InstallAppButtonProps {
  isDark: boolean;
  /** 'pill' = altbilgi için ince hap görünümü, 'bar' = Dashboard arama satırı için kompakt düğme */
  variant?: 'pill' | 'bar';
}

export const InstallAppButton: React.FC<InstallAppButtonProps> = ({ isDark, variant = 'pill' }) => {
  const [installed, setInstalled] = useState<boolean>(() => isRunningStandalone());
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => cachedDeferredPrompt
  );
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const sync = () => {
      setDeferredPrompt(cachedDeferredPrompt);
      if (isRunningStandalone()) {
        setInstalled(true);
      }
    };
    promptListeners.add(sync);

    const onInstalled = () => {
      setInstalled(true);
      setShowGuide(false);
    };
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      promptListeners.delete(sync);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Zaten ana ekrandan bağımsız uygulama olarak açıldıysa düğmeyi gizle
  if (installed) return null;

  const isIos = detectIos();

  const handleClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          cachedDeferredPrompt = null;
          setDeferredPrompt(null);
        }
        return;
      } catch {
        // Fallback: manuel kurulum rehberini aç
      }
    }
    setShowGuide(true);
  };

  const buttonClass =
    variant === 'bar'
      ? `inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer shrink-0 whitespace-nowrap ${
          isDark
            ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:border-teal-500/50 hover:text-teal-300'
            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-800 shadow-2xs'
        }`
      : `inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
          isDark
            ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-teal-300 hover:border-teal-500/50 hover:bg-slate-800'
            : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-teal-700 hover:border-teal-300 hover:shadow-2xs'
        }`;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="Tüm portalı telefonunuzun ana ekranına uygulama gibi ekleyin"
        className={buttonClass}
      >
        {deferredPrompt ? (
          <Download className="w-3.5 h-3.5 text-teal-500 shrink-0" />
        ) : (
          <Smartphone className="w-3.5 h-3.5 text-teal-500 shrink-0" />
        )}
        <span>Ana Ekrana Ekle</span>
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-app-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setShowGuide(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md rounded-2xl border shadow-2xl p-5 space-y-4 ${
                isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-xl border ${
                      isDark ? 'bg-teal-500/15 border-teal-500/30 text-teal-400' : 'bg-teal-50 border-teal-200 text-teal-700'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 id="install-app-guide-title" className="text-sm font-bold">
                      Ana Ekrana Ekle
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Etfal Anestezi Portalı’nın tamamı tek simgeden açılır.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Kapat"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isIos ? (
                <ol className={`space-y-2.5 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      Safari alt çubuğundaki{' '}
                      <strong className="inline-flex items-center gap-1 font-semibold">
                        <Share className="w-3.5 h-3.5 text-teal-500 inline" /> Paylaş
                      </strong>{' '}
                      simgesine dokunun.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      Açılan menüde aşağı kaydırıp{' '}
                      <strong className="inline-flex items-center gap-1 font-semibold">
                        <PlusSquare className="w-3.5 h-3.5 text-teal-500 inline" /> Ana Ekrana Ekle
                      </strong>{' '}
                      seçeneğine dokunun.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>
                      Sağ üstteki <strong>Ekle</strong> düğmesine dokunun. İpucu: Dashboard açıkken eklerseniz uygulama her seferinde ana sayfadan başlar.
                    </span>
                  </li>
                </ol>
              ) : (
                <ol className={`space-y-2.5 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>
                      Tarayıcının sağ üstündeki{' '}
                      <strong className="inline-flex items-center gap-0.5 font-semibold">
                        <MoreVertical className="w-3.5 h-3.5 text-teal-500 inline" /> Menü
                      </strong>{' '}
                      (veya adres çubuğundaki yükleme) simgesine dokunun.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>
                      <strong>Ana ekrana ekle</strong> veya <strong>Uygulamayı yükle</strong> seçeneğini onaylayın.
                    </span>
                  </li>
                </ol>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
                >
                  Anladım
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
