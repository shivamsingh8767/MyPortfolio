import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigationItems, portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();

  const getHref = (hash: string) => {
    return location.pathname === '/' ? hash : `/${hash}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      const sections = navigationItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.header
      id="main-navbar"
      initial={{ y: shouldReduceMotion ? 0 : -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2.5 sm:py-3 bg-[#040508]/90 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_10px_35px_rgba(0,0,0,0.8)]'
          : 'py-4 sm:py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Personal Brand Name with micro-interaction */}
        <motion.a
          id="nav-logo"
          href={getHref('#hero')}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          className="group flex items-center gap-2.5 sm:gap-3 text-white cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="font-display font-bold tracking-wider uppercase text-xs min-[360px]:text-sm sm:text-base text-zinc-100 group-hover:text-white transition-colors truncate max-w-[150px] min-[360px]:max-w-[200px] sm:max-w-none">
              {portfolioData.name}
            </span>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
            </span>
          </div>
        </motion.a>

        {/* Desktop Navigation Floating Pill with active pill spring animation */}
        <nav
          id="desktop-nav"
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl"
        >
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={getHref(item.href)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className={`relative px-4 py-1.5 text-xs uppercase tracking-widest font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 bg-blue-600/25 border border-blue-400/40 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.a>
            );
          })}
        </nav>

        {/* Action Button & Mobile Menu Button with hover micro-interactions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.a
            id="nav-contact-cta"
            href={getHref('#contact')}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -1 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase btn-ghost-glass text-zinc-200 hover:text-white cursor-pointer min-h-[38px]"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
          </motion.a>

          {/* Mobile hamburger button with explicit min 44x44px touch target */}
          <button
            id="nav-mobile-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-white active:scale-95 transition-all flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel with Staggered Entrance */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-white/[0.08] bg-[#06080F]/95 backdrop-blur-2xl px-5 py-5 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {navigationItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  id={`mobile-link-${item.id}`}
                  href={getHref(item.href)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 min-h-[44px] flex items-center rounded-xl text-xs uppercase tracking-widest font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="pt-3.5 mt-2 border-t border-white/[0.06]">
                <a
                  id="mobile-nav-contact"
                  href={getHref('#contact')}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[48px] rounded-full text-xs font-semibold uppercase tracking-wider btn-primary-glow text-white shadow-lg cursor-pointer"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
