import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IdmLogoMark } from './IdmLogoMark';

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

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
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-200 ${
          scrolled
            ? 'bg-white/88 backdrop-blur-md border-b border-[#092344]/8'
            : 'bg-white/60 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-5 md:px-10">
          <motion.button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            data-cursor-snap
            aria-label="IDM Creative Space — Back to top"
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={
              introCleared
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -14, scale: 0.94 }
            }
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-pointer rounded-xl py-1 pr-2 active:scale-[0.96] transition-transform"
          >
            <IdmLogoMark variant="mark" size="sm" showSubtext />
          </motion.button>

          {/* signature center frosted pill matching user's live reference screenshot */}
          <motion.nav
            aria-label="Primary navigation"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={
              introCleared
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -16, scale: 0.96 }
            }
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center gap-1 rounded-full border border-[#092344]/8 bg-[#F7F5EF]/80 px-2.5 py-1.5 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active = isNavItemActive(item);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  data-cursor-snap
                  onClick={() => handleLinkClick(item)}
                  initial={{ opacity: 0, y: -6 }}
                  animate={introCleared ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: 0.42,
                    delay: introCleared ? 0.14 + idx * 0.045 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                    active ? 'text-[#092344]' : 'text-[#526074] hover:text-[#092344]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-pill-bg"
                      transition={{ type: 'spring', duration: 0.36, bounce: 0 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(9,35,68,0.08)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#FFD21E]" />}
                  </span>
                </motion.button>
              );
            })}
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.95 }}
            animate={
              introCleared
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -14, scale: 0.95 }
            }
            transition={{ duration: 0.52, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
              className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-full idm-btn-primary px-5 py-2.5 text-[13.5px] font-semibold"
            >
              Book discovery call
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#092344]/14 bg-[#F7F5EF] text-[#092344] active:scale-[0.96] transition-transform"
            >
              {mobileOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </motion.div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#092344] px-6 pt-24 pb-10 text-white lg:hidden"
          >
            <nav aria-label="Mobile menu" className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: 'home' });
                }}
                className="py-3 text-left font-display text-3xl font-medium text-white border-b border-white/12"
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
                  className="py-3 text-left font-display text-3xl font-medium text-white/90 border-b border-white/12"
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
                className="py-3 text-left font-editorial italic text-2xl text-[#FFD21E]"
              >
                Explore all 16 divisions
              </button>
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: 'contact' });
                }}
                className="w-full rounded-full idm-btn-gold py-3.5 text-center text-[15px] font-semibold"
              >
                Book discovery call
              </button>
              <p className="text-center text-xs text-white/65">
                Beyond Marketing. Building Businesses.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
