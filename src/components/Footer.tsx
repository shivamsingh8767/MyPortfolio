import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="border-t hairline-divider py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 bg-[#040508] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 text-xs text-zinc-400 font-light text-center sm:text-left">
          <span className="font-semibold text-zinc-200 tracking-wider font-display uppercase">{portfolioData.name}</span>
          <span className="hidden sm:inline text-zinc-700">•</span>
          <span className="font-mono text-[10px] sm:text-[11px] text-zinc-500">© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
          <span className="hidden sm:inline text-zinc-700">•</span>
          <span className="text-zinc-500 text-xs">Software & Web Developer</span>
        </div>

        <motion.button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full btn-ghost-glass text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white cursor-pointer transition-colors"
          aria-label="Back to top"
        >
          <span>Top</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          </motion.span>
        </motion.button>
      </div>
    </footer>
  );
};
