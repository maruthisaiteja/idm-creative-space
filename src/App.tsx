import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import type Lenis from 'lenis';
import { Navbar, type AppRoute } from './components/Navbar';
import { FooterCta } from './components/FooterCta';
import { SmoothScrollProvider } from './components/MotionPrimitives';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { IDM_EASE } from './data/motionTokens';
import { HomePage } from './pages/HomePage';
import { ResultsPage } from './pages/ResultsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function parseHashToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  if (hash === '/results') return { page: 'results' };
  if (hash.startsWith('/results/')) {
    return { page: 'case-study', slug: hash.replace('/results/', '') };
  }
  if (hash === '/pricing') return { page: 'pricing' };
  if (hash === '/contact') return { page: 'contact' };
  if (hash === '/legal/privacy-policy') return { page: 'legal', doc: 'privacy' };
  if (hash === '/legal/terms-of-service') return { page: 'legal', doc: 'terms' };
  if (hash === '/legal/cookie-policy') return { page: 'legal', doc: 'cookies' };
  return { page: 'not-found' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'results':
      return '#/results';
    case 'case-study':
      return `#/results/${route.slug}`;
    case 'pricing':
      return '#/pricing';
    case 'contact':
      return '#/contact';
    case 'legal':
      return route.doc === 'privacy'
        ? '#/legal/privacy-policy'
        : route.doc === 'terms'
        ? '#/legal/terms-of-service'
        : '#/legal/cookie-policy';
    case 'not-found':
      return '#/404';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute());
  const [showIntro, setShowIntro] = useState<boolean>(() => parseHashToRoute().page === 'home');

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashToRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((nextRoute: AppRoute, anchor?: string) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    const lenis = (window as unknown as { __idmLenis?: Lenis }).__idmLenis;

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
      }, 90);
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const routeKey =
    route.page === 'case-study'
      ? `case-${route.slug}`
      : route.page === 'legal'
      ? `legal-${route.doc}`
      : route.page;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen flex flex-col bg-white text-[#092344]">
          <AnimatePresence>
            {showIntro && (
              <LogoIntroOverlay onComplete={() => setShowIntro(false)} />
            )}
          </AnimatePresence>

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#092344] focus:text-[#FFD21E] focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar route={route} onNavigate={handleNavigate} />

          <main id="main-content" className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={routeKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: IDM_EASE }}
              >
                {route.page === 'home' && (
                  <HomePage onNavigate={handleNavigate} introVisible={showIntro} />
                )}
                {route.page === 'results' && <ResultsPage onNavigate={handleNavigate} />}
                {route.page === 'case-study' && (
                  <CaseStudyPage slug={route.slug} onNavigate={handleNavigate} />
                )}
                {route.page === 'pricing' && <PricingPage onNavigate={handleNavigate} />}
                {route.page === 'contact' && (
                  <ContactPage
                    selectedPlan={route.selectedPlan}
                    selectedAddons={route.selectedAddons}
                    onNavigate={handleNavigate}
                  />
                )}
                {route.page === 'legal' && (
                  <LegalPage doc={route.doc} onNavigate={handleNavigate} />
                )}
                {route.page === 'not-found' && (
                  <section className="py-24 md:py-32 px-5 md:px-8 text-center max-w-xl mx-auto">
                    <p className="text-[13px] font-mono-tabular font-semibold text-[#132C68]">
                      404 · Page not found
                    </p>
                    <h1 className="mt-3 text-[36px] md:text-[48px] font-semibold tracking-tight text-[#092344]">
                      This link slipped out of the{' '}
                      <span className="font-serif-editorial italic font-normal">feed</span>
                    </h1>
                    <p className="mt-4 text-[15.5px] text-[#526074] leading-relaxed">
                      Head back to IDM Creative Space home or explore our INR packages directly.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavigate({ page: 'home' })}
                        className="px-6 py-3 rounded-full idm-btn-navy text-[14px] font-semibold cursor-pointer"
                      >
                        Back to home
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate({ page: 'pricing' })}
                        className="px-6 py-3 rounded-full border border-[#092344]/15 text-[14px] font-semibold text-[#092344] hover:border-[#092344]/35 cursor-pointer"
                      >
                        View INR packages
                      </button>
                    </div>
                  </section>
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <FooterCta onNavigate={handleNavigate} />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
