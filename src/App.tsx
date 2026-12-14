import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Navbar, type AppRoute } from './components/Navbar';
import { SignatureFooter } from './components/BriefAndFooter';
import { SmoothScrollShell, ScrollChapterRail } from './components/MotionSystem';
import { PrecisionCursor } from './components/PrecisionCursor';
import { LogoIntroOverlay, INTRO_SESSION_KEY } from './components/LogoIntroOverlay';
import { ScopeDrawer } from './components/ScopeDrawer';
import { SERVICE_DIVISIONS, type EngagementModel, type ServiceDivision } from './data/catalogueData';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);

function parseHashToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  if (hash === '/about') return { page: 'about' };
  if (hash === '/services') return { page: 'services' };
  if (hash === '/industries') return { page: 'industries' };
  if (hash === '/work' || hash === '/results') return { page: 'work' };
  if (hash === '/insights') return { page: 'insights' };
  if (hash === '/contact' || hash === '/pricing') return { page: 'contact' };
  if (hash === '/legal/privacy-policy') return { page: 'legal', doc: 'privacy' };
  if (hash === '/legal/terms-of-service') return { page: 'legal', doc: 'terms' };
  return { page: 'not-found' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'services':
      return '#/services';
    case 'industries':
      return '#/industries';
    case 'work':
      return '#/work';
    case 'insights':
      return '#/insights';
    case 'contact':
      return '#/contact';
    case 'legal':
      return route.doc === 'privacy' ? '#/legal/privacy-policy' : '#/legal/terms-of-service';
    case 'not-found':
      return '#/404';
  }
}

function shouldShowInitialIntro(): boolean {
  if (parseHashToRoute().page !== 'home') return false;
  if (typeof window === 'undefined') return true;
  try {
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
  } catch {
    return true;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute());
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldShowInitialIntro());
  const [introCleared, setIntroCleared] = useState<boolean>(() => !shouldShowInitialIntro());
  const [activeNavKey, setActiveNavKey] = useState<string>('about');
  const [activeChapterId, setActiveChapterId] = useState<string>('hero-stage');
  const [activeDivisionId, setActiveDivisionId] = useState<string>(SERVICE_DIVISIONS[0].id);
  const [drawerDivision, setDrawerDivision] = useState<ServiceDivision | null>(null);
  const [selectedBriefDivisions, setSelectedBriefDivisions] = useState<string[]>([
    'brand-strategy',
    'web-development',
    'ai-search',
  ]);
  const [briefHorizon, setBriefHorizon] = useState<string>('Growth Studio');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.__idmLenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('idm:intro-complete'));
      window.__idmLenis?.resize();
    }, 60);
  }, []);

  useEffect(() => {
    if (showIntro || introCleared) return;
    const fallbackTimer = window.setTimeout(() => setIntroCleared(true), 480);
    return () => window.clearTimeout(fallbackTimer);
  }, [showIntro, introCleared]);

  useEffect(() => {
    if (route.page !== 'home') return;
    const targets: { id: string; navKey: string }[] = [
      { id: 'hero-stage', navKey: 'about' },
      { id: 'partner-stage', navKey: 'about' },
      { id: 'services-stage', navKey: 'services' },
      { id: 'storytelling-stage', navKey: 'work' },
      { id: 'industries-stage', navKey: 'industries' },
      { id: 'process-stage', navKey: 'services' },
      { id: 'plans-stage', navKey: 'services' },
      { id: 'brief-builder', navKey: '' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = targets.find((t) => t.id === entry.target.id);
            if (match) {
              setActiveChapterId(match.id);
              setActiveNavKey(match.navKey);
            }
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px' }
    );

    targets.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [route.page]);

  const handleNavigate = useCallback((nextRoute: AppRoute, anchor?: string) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    const lenis = window.__idmLenis;
    if (anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -72, duration: 1.05 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 80);
    } else {
      lenis?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const toggleBriefDivision = useCallback((divisionId: string) => {
    setSelectedBriefDivisions((prev) =>
      prev.includes(divisionId) ? prev.filter((id) => id !== divisionId) : [...prev, divisionId]
    );
  }, []);

  const handleApplyModel = useCallback(
    (model: EngagementModel) => {
      setSelectedBriefDivisions(model.recommendedDivisions);
      setBriefHorizon(model.name);
      handleNavigate({ page: 'home' }, 'brief-builder');
    },
    [handleNavigate]
  );

  const routeKey = route.page === 'legal' ? `legal-${route.doc}` : route.page;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollShell enabled={!showIntro}>
        <div className="min-h-screen flex flex-col bg-white text-[#092344] overflow-x-clip">
          <AnimatePresence onExitComplete={() => setIntroCleared(true)}>
            {showIntro && <LogoIntroOverlay onComplete={handleIntroComplete} />}
          </AnimatePresence>

          <PrecisionCursor />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[95] focus:rounded-full focus:bg-[#092344] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFD21E]"
          >
            Skip to main content
          </a>

          <Navbar
            route={route}
            activeSection={activeNavKey}
            introCleared={introCleared}
            onNavigate={handleNavigate}
          />

          {route.page === 'home' && (
            <ScrollChapterRail
              activeSectionId={activeChapterId}
              onJump={(id) => handleNavigate({ page: 'home' }, id)}
            />
          )}

          <main id="main-content" className="flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={routeKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
                  {route.page === 'home' && (
                    <HomePage
                      introVisible={!introCleared}
                      activeDivisionId={activeDivisionId}
                      onChangeDivision={setActiveDivisionId}
                      onInspectScope={setDrawerDivision}
                      selectedBriefDivisions={selectedBriefDivisions}
                      onToggleBriefDivision={toggleBriefDivision}
                      onApplyModel={handleApplyModel}
                      briefHorizon={briefHorizon}
                      onChangeHorizon={setBriefHorizon}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
                  {route.page === 'services' && (
                    <ServicesPage
                      onInspectScope={setDrawerDivision}
                      selectedBriefDivisions={selectedBriefDivisions}
                      onToggleBriefDivision={toggleBriefDivision}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {route.page === 'industries' && (
                    <IndustriesPage
                      onToggleBriefDivision={toggleBriefDivision}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {route.page === 'work' && <WorkPage onNavigate={handleNavigate} />}
                  {route.page === 'insights' && <InsightsPage onNavigate={handleNavigate} />}
                  {route.page === 'contact' && (
                    <ContactPage
                      selectedDivisions={selectedBriefDivisions}
                      onToggleDivision={toggleBriefDivision}
                      horizon={briefHorizon}
                      onChangeHorizon={setBriefHorizon}
                    />
                  )}
                  {route.page === 'legal' && (
                    <LegalPage doc={route.doc} onNavigate={handleNavigate} />
                  )}
                </Suspense>
                {route.page === 'not-found' && (
                  <section className="py-36 px-5 text-center max-w-xl mx-auto">
                    <span className="font-mono-tabular text-xs text-[#526074]">404</span>
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#092344]">
                      Page{' '}
                      <span className="font-editorial italic font-normal">not found</span>
                    </h1>
                    <p className="mt-3 text-[15px] text-[#526074]">
                      Return to the IDM Creative Space home studio or browse all 16 divisions.
                    </p>
                    <div className="mt-7 flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavigate({ page: 'home' })}
                        className="cursor-pointer rounded-full idm-btn-primary px-6 py-3 text-[14px] font-semibold"
                      >
                        Back to home
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate({ page: 'services' })}
                        className="cursor-pointer rounded-full border border-[#092344]/15 bg-[#F7F5EF] px-6 py-3 text-[14px] font-medium text-[#092344]"
                      >
                        All 16 divisions
                      </button>
                    </div>
                  </section>
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <SignatureFooter
            selectedDivisions={selectedBriefDivisions}
            onNavigate={handleNavigate}
          />

          <ScopeDrawer
            division={drawerDivision}
            onClose={() => setDrawerDivision(null)}
            isSelectedInBrief={
              drawerDivision ? selectedBriefDivisions.includes(drawerDivision.id) : false
            }
            onToggleBrief={toggleBriefDivision}
          />
        </div>
      </SmoothScrollShell>
    </MotionConfig>
  );
}
