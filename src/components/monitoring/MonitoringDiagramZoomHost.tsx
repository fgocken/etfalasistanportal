import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, MoveHorizontal, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface MonitoringDiagramZoomHostProps {
  isDark: boolean;
  moduleKey: string;
  children: React.ReactNode;
}

interface ZoomedDiagramState {
  svgHtml: string;
  title: string;
  vbWidth: number;
  vbHeight: number;
  darkSurface: boolean;
}

const ZOOM_STEPS = [1, 1.25, 1.5, 2, 2.5];

/**
 * Klonlanan SVG içindeki <defs> ID'lerini (gradient, clipPath, marker, filter)
 * çakışmayı önlemek için `mzoom-` önekiyle izole eder.
 */
function cloneAndScopeSvg(svgEl: SVGSVGElement): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  const prefix = 'mzoom-';

  const idElements = clone.querySelectorAll('[id]');
  const renamedIds = new Set<string>();
  idElements.forEach((el) => {
    const oldId = el.getAttribute('id');
    if (oldId && !oldId.startsWith(prefix)) {
      renamedIds.add(oldId);
      el.setAttribute('id', `${prefix}${oldId}`);
    }
  });

  if (renamedIds.size > 0) {
    const allEls = clone.querySelectorAll('*');
    allEls.forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        let val = attr.value;
        let changed = false;

        if (val.includes('url(#')) {
          val = val.replace(/url\(#([^)]+)\)/g, (_m, idName: string) => {
            if (renamedIds.has(idName)) {
              changed = true;
              return `url(#${prefix}${idName})`;
            }
            return `url(#${idName})`;
          });
        }

        if ((attr.name === 'href' || attr.name === 'xlink:href') && val.startsWith('#')) {
          const idName = val.slice(1);
          if (renamedIds.has(idName)) {
            val = `#${prefix}${idName}`;
            changed = true;
          }
        }

        if (changed) {
          el.setAttribute(attr.name, val);
        }
      });
    });
  }

  // Modal içinde tam ölçekli ve keskin görünüm için eski min-w/w-full sınıflarını sadeleştir
  clone.removeAttribute('width');
  clone.removeAttribute('height');
  clone.setAttribute('class', 'w-full h-auto block select-none');
  return clone.outerHTML;
}

/**
 * Diyagramın en yakın kart/bölüm başlığını veya ilk okunabilir SVG etiketini bulur.
 */
function inferDiagramTitle(svgEl: SVGSVGElement): string {
  let cursor: HTMLElement | null = svgEl.parentElement;
  for (let depth = 0; depth < 5 && cursor; depth += 1) {
    const heading = cursor.querySelector('h2, h3, h4');
    if (heading && heading.textContent) {
      const cleaned = heading.textContent.trim().replace(/\s+/g, ' ');
      if (cleaned.length >= 4 && cleaned.length <= 120) {
        return cleaned;
      }
    }
    cursor = cursor.parentElement;
  }

  const firstText = svgEl.querySelector('text');
  if (firstText?.textContent) {
    const cleaned = firstText.textContent.trim().replace(/\s+/g, ' ');
    if (cleaned.length >= 3) return cleaned.slice(0, 90);
  }
  return 'Monitör Diyagramı';
}

/**
 * Orijinal diyagramın koyu monitör zemininde (örn. bg-slate-950 / bg-[#04070d]) olup olmadığını saptar.
 */
function isDarkMonitorSurface(svgEl: SVGSVGElement, fallbackDark: boolean): boolean {
  let cursor: Element | null = svgEl;
  for (let depth = 0; depth < 4 && cursor; depth += 1) {
    const cls = typeof cursor.className === 'string'
      ? cursor.className
      : (cursor.className as SVGAnimatedString)?.baseVal || '';
    if (/(bg-slate-950|bg-slate-900|bg-\[#0|bg-black|bg-zinc-950)/.test(cls)) {
      return true;
    }
    if (/(bg-white|bg-slate-50)\b/.test(cls) && !cls.includes('dark:bg-slate-9')) {
      return false;
    }
    cursor = cursor.parentElement;
  }
  return fallbackDark;
}

export const MonitoringDiagramZoomHost: React.FC<MonitoringDiagramZoomHostProps> = ({
  isDark,
  moduleKey,
  children,
}) => {
  const [zoomed, setZoomed] = useState<ZoomedDiagramState | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1.25);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);

  // Modül değiştiğinde açık modalı kapat
  useEffect(() => {
    setZoomed(null);
  }, [moduleKey]);

  // ESC ile kapatma ve arka plan kaydırmasını kilitleme
  useEffect(() => {
    if (!zoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomed(null);
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((prev) => {
          const next = ZOOM_STEPS.find((s) => s > prev);
          return next ?? prev;
        });
      } else if (e.key === '-') {
        setZoomLevel((prev) => {
          const lower = [...ZOOM_STEPS].reverse().find((s) => s < prev);
          return lower ?? prev;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomed]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Yatay sürükleme (kaydırma) yapıldıysa büyütme modalını yanlışlıkla açma
      if (pointerDownRef.current) {
        const dx = Math.abs(e.clientX - pointerDownRef.current.x);
        const dy = Math.abs(e.clientY - pointerDownRef.current.y);
        pointerDownRef.current = null;
        if (dx > 10 || dy > 10) return;
      }

      const target = e.target as Element | null;
      if (!target) return;
      if (target.closest('button, a, input, select, textarea, label')) return;

      const svgEl = target.closest('svg');
      if (!svgEl) return;

      const cls = svgEl.getAttribute('class') || '';
      if (cls.includes('lucide') || cls.includes('pointer-events-none')) return;

      const vbAttr = svgEl.getAttribute('viewBox');
      if (!vbAttr) return;
      const parts = vbAttr.trim().split(/[\s,]+/).map(Number);
      if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) return;

      const [, , vbWidth, vbHeight] = parts;
      // Yalnızca gerçek monitör diyagramlarını ve panellerini büyüt (küçük ikon / ince şeritleri hariç tut)
      if (vbWidth < 150 || vbHeight < 70) return;

      const svgHtml = cloneAndScopeSvg(svgEl);
      const title = inferDiagramTitle(svgEl);
      const darkSurface = isDarkMonitorSurface(svgEl, isDark);

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
      setZoomLevel(isMobile ? 1.25 : 1);
      setZoomed({
        svgHtml,
        title,
        vbWidth,
        vbHeight,
        darkSurface,
      });
    },
    [isDark]
  );

  const handleZoomIn = () => {
    setZoomLevel((prev) => {
      const next = ZOOM_STEPS.find((s) => s > prev);
      return next ?? prev;
    });
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const lower = [...ZOOM_STEPS].reverse().find((s) => s < prev);
      return lower ?? prev;
    });
  };

  // Modal içinde okunabilir baz genişlik: viewBox genişliğinden küçük olmamalı
  const modalBaseWidth = zoomed ? Math.max(zoomed.vbWidth, 680) : 680;
  const computedWidthPx = Math.round(modalBaseWidth * zoomLevel);

  return (
    <div
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="space-y-3 [&_svg[viewBox]:not(.lucide):not(.pointer-events-none)]:cursor-zoom-in"
    >
      {/* Mobil ve masaüstü için sade diyagram etkileşim ipucu */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border text-[11px] ${
          isDark
            ? 'bg-slate-900/70 border-slate-800 text-slate-300'
            : 'bg-slate-50 border-slate-200 text-slate-600'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <MoveHorizontal className="w-3.5 h-3.5 shrink-0 text-sky-500 sm:hidden" />
          <Maximize2 className="w-3.5 h-3.5 shrink-0 text-sky-500 hidden sm:block" />
          <span className="leading-snug">
            <span className="sm:hidden">
              Grafikleri <strong>yatay kaydırabilir</strong> veya üzerine dokunarak{' '}
              <strong>tam ekranda büyütebilirsiniz</strong>.
            </span>
            <span className="hidden sm:inline">
              Tüm monitör diyagramlarının üzerine tıklayarak <strong>tam ekran büyütme (1×–2,5×)</strong> modunda
              inceleyebilirsiniz.
            </span>
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono font-semibold text-[10px] border shrink-0 ${
            isDark
              ? 'bg-sky-500/10 border-sky-500/30 text-sky-300'
              : 'bg-sky-50 border-sky-200 text-sky-700'
          }`}
        >
          <ZoomIn className="w-3 h-3" />
          Dokun &amp; Büyüt
        </span>
      </div>

      {children}

      {/* Tam Ekran Yakınlaştırma (Lightbox) Modalı */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          className="fixed inset-0 z-[90] flex flex-col bg-slate-950/92 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomed(null);
          }}
        >
          {/* Üst Araç Çubuğu */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-3 border-b border-slate-800 bg-slate-950/95 shrink-0">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-sky-400">
                Tam Ekran Monitör Diyagramı · Kaydır &amp; Yakınlaştır
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white truncate">{zoomed.title}</h3>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoomLevel <= ZOOM_STEPS[0]}
                aria-label="Uzaklaştır"
                className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs font-bold text-sky-300 min-w-[52px] text-center">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoomLevel >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                aria-label="Yakınlaştır"
                className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                aria-label="Yakınlaştırmayı sıfırla"
                title="100% Sıfırla"
                className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Kapat"
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-200 hover:bg-rose-500/30 text-xs font-bold transition-colors ml-1"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Kapat</span>
              </button>
            </div>
          </div>

          {/* Kaydırılabilir Diyagram Tuvali */}
          <div
            className="flex-1 overflow-auto p-3 sm:p-6 flex items-start sm:items-center justify-start sm:justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomed(null);
            }}
          >
            <div
              className={`rounded-2xl border p-3 sm:p-4 shadow-2xl shrink-0 ${
                zoomed.darkSurface
                  ? 'bg-slate-950 border-slate-700'
                  : 'bg-white border-slate-300'
              }`}
              style={{
                width: `${computedWidthPx}px`,
                maxWidth: 'none',
              }}
              dangerouslySetInnerHTML={{ __html: zoomed.svgHtml }}
            />
          </div>

          {/* Alt Mobil İpucu */}
          <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/95 text-center text-[11px] text-slate-400 shrink-0">
            <span className="sm:hidden">
              Parmağınızla sağa-sola kaydırabilir, telefonu yatay çevirebilir veya + / − ile büyütebilirsiniz.
            </span>
            <span className="hidden sm:inline">
              + / − tuşlarıyla yakınlaştırabilir, ESC veya boş alana tıklayarak kapatabilirsiniz.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
