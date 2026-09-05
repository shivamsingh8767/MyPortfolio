import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { BlackHoleCanvas } from './animations/BlackHoleCanvas';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between items-center px-3.5 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-8 sm:pb-14 overflow-hidden select-none"
    >
      {/* Cinematic Realistic Relativistic Black Hole Background */}
      <BlackHoleCanvas />

      {/* Top Header Tagline / Metadata */}
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-widest uppercase text-zinc-400 z-10">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-zinc-300">Portfolio Archive</span>
          <span className="text-zinc-600">/</span>
          <span className="text-blue-400">2024</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 shadow-[0_0_6px_#10b981]" />
          </span>
          <span className="text-zinc-300 text-[10px] tracking-wider font-mono">
            Available for Projects
          </span>
        </motion.div>
      </div>

      {/* Central Iconic Hero Title directly inspired by reference video */}
      <div className="relative z-10 my-auto text-center flex flex-col items-center justify-center px-2 sm:px-4 w-full">
        {/* Category Pill with entrance stagger */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[10px] sm:text-xs font-mono text-blue-300 tracking-widest uppercase mb-5 sm:mb-8 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_#60a5fa]" />
          <span>SOFTWARE & WEB DEVELOPER</span>
        </motion.div>

        {/* Hero Title with fluid mathematical scale and non-breaking dot */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28, scale: shouldReduceMotion ? 1 : 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-flex items-center justify-center"
        >
          <h1
            id="hero-title"
            className="font-display font-extrabold text-[clamp(2.35rem,13vw,10.5rem)] tracking-tight text-white leading-none drop-shadow-[0_25px_40px_rgba(0,0,0,0.9)] select-none whitespace-nowrap inline-flex items-center"
          >
            <span>PORTFOLIO</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              className="text-blue-500 inline-block ml-1 sm:ml-2 text-glow-dot leading-none"
            >
              •
            </motion.span>
          </h1>
        </motion.div>

        {/* Subtitle with soft reveal */}
        <motion.p
          id="hero-subtitle"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 sm:mt-8 text-xs sm:text-base md:text-lg text-zinc-400 max-w-xl font-light tracking-wide px-2 sm:px-4 leading-relaxed"
        >
          {portfolioData.subtitle}
        </motion.p>
      </div>

      {/* Bottom Footer Bar of the Hero section with entrance animation & button micro-interactions */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-wider uppercase text-zinc-400 z-10 pt-5 sm:pt-8 border-t border-white/[0.06] text-center sm:text-left"
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
          <span className="font-semibold text-white tracking-wide font-display text-xs sm:text-sm">
            {portfolioData.name}
          </span>
          <span className="text-zinc-600 hidden sm:inline">—</span>
          <span className="text-zinc-400 text-[11px] sm:text-xs font-light tracking-widest uppercase">
            {portfolioData.tagline}
          </span>
        </div>

        <motion.a
          id="hero-scroll-btn"
          href="#about"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="group inline-flex items-center gap-2.5 px-5 py-2.5 min-h-[44px] rounded-full btn-ghost-glass text-zinc-300 hover:text-white cursor-pointer"
        >
          <span className="text-xs font-medium tracking-wider">Explore Archive</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-blue-400 group-hover:text-blue-300" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
};
