import React, { useState, useEffect, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { PortalWorkspace } from './components/PortalWorkspace';
import { DisclaimerView } from './components/DisclaimerView';
import {
  buildCleanPath,
  parseHashRoute,
  ParsedHashRoute,
  trackRoutePageView,
  updateHashRoute,
  HashRouteType
} from './utils/deepLink';
import { initFirestoreRealtimeSync, stopFirestoreRealtimeSync } from './services/firestoreSyncService';
import { testConnection } from './firebase';

export default function App() {
  const [initialRoute, setInitialRoute] = useState<ParsedHashRoute>(() => {
    const route = parseHashRoute();
    if (route.type !== null && route.id !== null) return route;
    try {
      if (localStorage.getItem('etfal_skip_welcome') === 'true') {
        return { type: 'arac', id: 'dashboard' };
      }
    } catch {
      // ignore storage errors
    }
    return route;
  });
  const [currentView, setCurrentView] = useState<'welcome' | 'portal' | 'disclaimer'>(() => {
    const route = parseHashRoute();
    // If a direct hash link exists (#infografik=... or #arac=...), land directly on portal
    if (route.type !== null && route.id !== null) {
      return 'portal';
    }
    try {
      if (localStorage.getItem('etfal_skip_welcome') === 'true') {
        return 'portal';
      }
    } catch {
      // ignore storage errors
    }
    return 'welcome';
  });
  const [previousView, setPreviousView] = useState<'welcome' | 'portal'>('welcome');
  const lastTrackedPathRef = useRef<string | null>(null);

  // Theme state: defaults to dark or stored preference
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('etfal_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'dark';
    }
  });

  const isDark = theme === 'dark';

  useEffect(() => {
    try {
      localStorage.setItem('etfal_theme', theme);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.error(e);
    }
  }, [theme, isDark]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Listen for hash or pathname changes (e.g. user navigation, browser back/forward, or clicked deep link)
  useEffect(() => {
    const syncCanonicalMeta = () => {
      try {
        const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
        let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'canonical';
          document.head.appendChild(link);
        }
        link.href = canonicalUrl;
        const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
        if (ogUrl) {
          ogUrl.content = canonicalUrl;
        }
      } catch {
        // ignore
      }
    };

    const syncAnalytics = (route: ParsedHashRoute) => {
      const routePath =
        route.type && route.id
          ? buildCleanPath(route.type, route.id, route.subId)
          : window.location.pathname || '/';
      if (lastTrackedPathRef.current !== routePath) {
        lastTrackedPathRef.current = routePath;
        trackRoutePageView(route);
      }
    };

    const handleRouteChange = () => {
      const route = parseHashRoute();
      // Eski #tedavi=... / #infografik=... / #arac=... / #blok=... linklerini temiz pathname'e normalize et (sayfa içi #sec-... anchor'larına dokunma!)
      const isLegacyRouteHash = /^#(?:tedavi|ilac|ilaç|protocol|blok|block|infografik|infographic|arac|araç|tool)=/i.test(
        window.location.hash
      );
      if (route.type && route.id && isLegacyRouteHash) {
        const cleanId = route.subId ? `${route.id}&sub=${route.subId}` : route.id;
        updateHashRoute(route.type, cleanId, { replace: true });
      }
      syncCanonicalMeta();
      syncAnalytics(route);
      if (route.type !== null && route.id !== null) {
        setInitialRoute(route);
        setCurrentView('portal');
      }
    };

    // İlk açılışta canonical + GA4/GTM sanal sayfa görüntülemesi + eski hash normalizasyonu
    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Initialize real-time cloud synchronization (Firebase Firestore)
  useEffect(() => {
    testConnection().catch(console.warn);
    initFirestoreRealtimeSync();
    return () => {
      stopFirestoreRealtimeSync();
    };
  }, []);

  const openDisclaimer = () => {
    if (currentView !== 'disclaimer') {
      setPreviousView(currentView);
    }
    setCurrentView('disclaimer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDisclaimer = () => {
    setCurrentView(previousView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentView !== 'disclaimer') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        setCurrentView(previousView);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentView, previousView]);

  const handleBackToWelcome = () => {
    updateHashRoute(null, null);
    setCurrentView('welcome');
  };

  const handleProceed = (target?: { type: HashRouteType; id: string }) => {
    if (target?.type && target?.id) {
      updateHashRoute(target.type, target.id);
      setInitialRoute({ type: target.type, id: target.id });
    } else {
      const route = parseHashRoute();
      if (route.type !== null && route.id !== null) {
        setInitialRoute(route);
      } else {
        updateHashRoute('arac', 'dashboard');
        setInitialRoute({ type: 'arac', id: 'dashboard' });
      }
    }
    setCurrentView('portal');
  };

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-teal-500 selection:text-slate-950 relative overflow-x-hidden ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Vercel Web Analytics */}
      <Analytics />

      {/* Background Institutional Watermark (Şişli Etfal 1899 Emblem) */}
      <div 
        aria-hidden="true" 
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <img
          src="/assets/aistudio/sisli-etfal-logo-png_seeklogo-246491_e70206cc.png"
          alt=""
          className={`w-[480px] sm:w-[620px] md:w-[740px] max-w-[85vw] max-h-[85vh] object-contain transition-all duration-300 pointer-events-none ${
            isDark 
              ? 'opacity-[0.038] invert brightness-200 contrast-125' 
              : 'opacity-[0.045] grayscale contrast-125'
          }`}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {currentView === 'welcome' && (
          <WelcomeScreen
            onProceed={handleProceed}
            onOpenDisclaimer={openDisclaimer}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}

        {currentView === 'portal' && (
          <PortalWorkspace
            onBackToWelcome={handleBackToWelcome}
            onOpenDisclaimer={openDisclaimer}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            initialRoute={initialRoute}
          />
        )}

        {currentView === 'disclaimer' && (
          <DisclaimerView
            onBack={closeDisclaimer}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}
      </div>
    </div>
  );
}
