import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IdmLogoMark } from './IdmLogoMark';
import { IDM_EASE, TextRollLabel } from './craft/CraftPrimitives';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services'; divisionId?: string }
  | { page: 'industries' }
  | { page: 'work' }
  | { page: 'insights' }
  | { page: 'contact'; preselected?: string[] }
  | { page: 'legal'; doc: 'privacy' | 'terms' }
  | { page: 'not-found' };

interface NavbarProps {
  route: AppRoute;
  activeSection: string;
  introCleared?: boolean;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const NAV_ITEMS: { id: string; label: string; route: AppRoute; homeAnchor?: string }[] = [
  { id: 'about', label: 'About', route: { page: 'about' } },
  { id: 'services', label: 'Services', route: { page: 'home' }, homeAnchor: 'services-stage' },
  { id: 'industries', label: 'Industries', route: { page: 'home' }, homeAnchor: 'industries-stage' },
  { id: 'work', label: 'Work', route: { page: 'work' } },
  { id: 'insights', label: 'Insights', route: { page: 'insights' } },
];

export const Navbar: React.FC<NavbarProps> = ({
  route,
  activeSection,
  introCleared = true,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navPillRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const handleNavPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = navPillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-opacity', '1');
  };

  const handleNavPointerLeave = () => {
    const el = navPillRef.current;
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
  };

  const handleLinkClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (route.page === 'home' && item.homeAnchor) {
      onNavigate({ page: 'home' }, item.homeAnchor);
      return;
    }
    if (item.id === 'services' && route.page !== 'home') {
      onNavigate({ page: 'services' });
      return;
    }
    if (item.id === 'industries' && route.page !== 'home') {
      onNavigate({ page: 'industries' });
      return;
    }
    onNavigate(item.route, item.homeAnchor);
  };

  const isNavItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (route.page === 'home') {
      return activeSection === item.id;
    }
    return route.page === item.id;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-[background-color,border-color] duration-200 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md border-b border-[#092344]/10'
            : 'bg-white/65 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 md:px-10">
          <motion.button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            data-cursor-snap
            aria-label="IDM Creative Space — Back to top"
            initial={{ opacity: 0, y: -12 }}
            animate={introCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.44, ease: IDM_EASE }}
            className="cursor-pointer rounded-xl py-1 pr-2 active:scale-[0.96] transition-transform duration-150"
          >
            <IdmLogoMark variant="mark" size="sm" showSubtext />
          </motion.button>

          {/* Vengeance UI Spotlight Pill Navbar + OriginKit Active Pill */}
          <motion.nav
            ref={navPillRef}
            aria-label="Primary navigation"
            onPointerMove={handleNavPointerMove}
            onPointerLeave={handleNavPointerLeave}
            initial={{ opacity: 0, y: -12 }}
            animate={introCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.44, delay: 0.06, ease: IDM_EASE }}
            className="idm-spotlight-nav hidden lg:flex items-center gap-1 rounded-full border border-[#092344]/10 bg-[#F7F5EF]/88 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor-snap
                  onClick={() => handleLinkClick(item)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[14px] font-medium transition-[color,transform] duration-150 active:scale-[0.96] ${
                    active ? 'text-[#092344]' : 'text-[#526074] hover:text-[#092344]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-pill-bg"
                      transition={{ duration: 0.28, ease: IDM_EASE }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgba(9,35,68,0.08)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <TextRollLabel>{item.label}</TextRollLabel>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#FFD21E]" />}
                  </span>
                </button>
              );
            })}
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={introCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.44, delay: 0.12, ease: IDM_EASE }}
            className="flex items-center gap-3"
          >
            <button
              type="button"
              data-cursor-snap
              onClick={() => {
                if (route.page === 'home') {
                  onNavigate({ page: 'home' }, 'brief-builder');
                } else {
                  onNavigate({ page: 'contact' });
                }
              }}
              className="idm-corner-cta hidden sm:inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full idm-btn-primary px-5 py-2 text-[14px] font-medium"
            >
              <TextRollLabel>Book discovery call</TextRollLabel>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#092344]/16 bg-[#F7F5EF] text-[#092344] active:scale-[0.96] transition-transform duration-150"
            >
              {mobileOpen ? <X size={18} strokeWidth={1.65} /> : <Menu size={18} strokeWidth={1.65} />}
            </button>
          </motion.div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: IDM_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#092344] px-6 pt-24 pb-10 text-white lg:hidden"
          >
            <nav aria-label="Mobile menu" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: 'home' });
                }}
                className="min-h-[48px] py-3 text-left font-display text-3xl font-medium text-white border-b border-white/12"
              >
                Home
              </button>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLinkClick(item);
                  }}
                  className="min-h-[48px] py-3 text-left font-display text-3xl font-medium text-white/90 border-b border-white/12"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: 'services' });
                }}
                className="min-h-[48px] py-3 text-left font-display text-2xl font-medium text-[#FFD21E]"
              >
                All 16 divisions
              </button>
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: 'contact' });
                }}
                className="w-full min-h-[48px] rounded-full idm-btn-gold py-3.5 text-center text-[15px] font-semibold"
              >
                Book discovery call
              </button>
              <p className="text-center text-xs text-white/68">
                Beyond Marketing. Building Businesses.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
