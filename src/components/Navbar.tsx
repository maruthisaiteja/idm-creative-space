import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { IdmMark } from './MotionPrimitives';
import { IDM_EASE } from '../data/motionTokens';

export type AppRoute =
  | { page: 'home' }
  | { page: 'results' }
  | { page: 'case-study'; slug: string }
  | { page: 'pricing' }
  | { page: 'contact'; selectedPlan?: string; selectedAddons?: string; selectedOffer?: string }
  | { page: 'legal'; doc: 'privacy' | 'terms' | 'cookies' }
  | { page: 'not-found' };

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { label: string; active: boolean; action: () => void }[] = [
    {
      label: 'Services',
      active: false,
      action: () => onNavigate({ page: 'home' }, 'services'),
    },
    {
      label: 'Playbooks',
      active: route.page === 'results' || route.page === 'case-study',
      action: () => onNavigate({ page: 'results' }),
    },
    {
      label: 'Packages',
      active: route.page === 'pricing',
      action: () => onNavigate({ page: 'pricing' }),
    },
    {
      label: 'Contact',
      active: route.page === 'contact',
      action: () => onNavigate({ page: 'contact' }),
    },
  ];

  const handleMobileNav = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-[#092344]/[0.08]'
          : 'bg-white/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-[70px] flex items-center justify-between gap-6">
        {/* Zone 1: Uploaded IDM Brand Mark + Full Brand Name */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2.5 text-[#092344] whitespace-nowrap shrink-0 rounded-xl py-1 pr-2 cursor-pointer active:scale-[0.96] transition-transform duration-150"
          aria-label="IDM Creative Space home"
        >
          <IdmMark variant="mark" className="w-10 h-10 shrink-0" />
          <div className="text-left leading-none">
            <span className="block text-[15px] font-bold tracking-tight text-[#092344]">
              IDM Creative Space
            </span>
            <span className="block text-[10.5px] font-medium text-[#526074] mt-0.5">
              Digital Growth Studio
            </span>
          </div>
        </button>

        {/* Zone 2: Centered Floating Nav Strip */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#F7F5EF] border border-[#092344]/[0.07] text-[13.5px] font-medium text-[#526074]"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              aria-current={item.active ? 'page' : undefined}
              className={`relative px-4 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                item.active ? 'text-[#092344] font-semibold' : 'hover:text-[#092344]'
              }`}
            >
              {item.active && (
                <motion.span
                  layoutId="nav-active-surface"
                  className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#092344]/[0.06]"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Glossy Navy CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-semibold rounded-full idm-btn-navy whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book discovery call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#092344]/12 bg-white text-[#092344] cursor-pointer active:scale-[0.96] transition-transform duration-150"
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                className="flex items-center justify-center"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: IDM_EASE }}
            className="md:hidden border-b border-[#092344]/[0.08] bg-white/95 backdrop-blur-xl"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleMobileNav(item.action)}
                  className={`text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors cursor-pointer ${
                    item.active
                      ? 'bg-[#F7F5EF] text-[#092344] font-semibold'
                      : 'text-[#526074] hover:text-[#092344] hover:bg-[#F7F5EF]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleMobileNav(() => onNavigate({ page: 'contact' }))}
                className="mt-2 w-full py-3 px-4 rounded-full idm-btn-navy text-[14px] font-semibold text-center cursor-pointer"
              >
                Book discovery call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
