import React, { useState } from 'react';
import {
  User,
  Sparkles,
  ArrowUpRight,
  Linkedin,
  Github,
  Mail,
  CheckCircle2,
  Cpu,
  Layers,
  Compass,
  Code2,
  FolderGit2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ScrollReveal } from './animations/ScrollReveal';
import { TextReveal } from './animations/TextReveal';
import { DeepSpaceCanvas } from './animations/DeepSpaceCanvas';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const [hoveredJourney, setHoveredJourney] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const keyMetrics = [
    { label: 'AI-Powered Projects', value: 'Intelligent', sub: 'Practical Systems' },
    { label: 'Web Applications', value: 'Modern', sub: 'Interactive Experiences' },
    { label: 'Problem Solving', value: 'Real-World', sub: 'Useful Solutions' },
    { label: 'Continuous Learning', value: 'Exploring', sub: 'Emerging Tech' },
  ];

  const foundationalPillars = [
    {
      title: 'Software Development',
      desc: 'Building reliable and practical software solutions with clean, maintainable code.',
      icon: <Cpu className="w-4 h-4 text-blue-400" />,
    },
    {
      title: 'Web Development',
      desc: 'Creating responsive, modern and interactive web experiences with a strong focus on usability.',
      icon: <Compass className="w-4 h-4 text-indigo-400" />,
    },
    {
      title: 'AI & Emerging Technology',
      desc: 'Exploring AI, intelligent systems and emerging technologies to build solutions for real-world problems.',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-36 px-3.5 sm:px-6 lg:px-8 border-t hairline-divider overflow-hidden"
    >
      {/* Deep-Space Celestial Environment Background */}
      <DeepSpaceCanvas />

      <div className="max-w-7xl mx-auto">
        {/* Section Tag */}
        <div className="flex items-center gap-2 mb-6 sm:mb-12">
          <ScrollReveal direction="left" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] sm:text-xs font-mono tracking-widest uppercase text-blue-400">
              <span>01</span>
              <span className="text-zinc-600">/</span>
              <span>BIOGRAPHY & PERSPECTIVE</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Section Headline with Animated Text Reveal */}
        <div className="mb-10 sm:mb-16 max-w-3xl">
          <TextReveal
            as="h2"
            text="Building intelligent digital experiences where software, AI and real-world problems meet."
            className="font-display font-extrabold text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.15]"
            highlightWords={['software,', 'software', 'AI', 'digital', 'real-world', 'problems']}
            highlightClassName="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-200"
            delay={0.15}
          />
        </div>

        {/* 12-Column Grid of Visually Engaging Information Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
          {/* Card 1: Persona Spotlight Card (4 cols) */}
          <div className="lg:col-span-4">
            <ScrollReveal direction="up" delay={0.2}>
              <motion.div
                id="about-profile-card"
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-5 sm:p-6 lg:p-8 relative overflow-hidden group shadow-2xl"
              >
                {/* Spotlight ambient bloom on hover */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-blue-500/25 via-indigo-600/15 to-transparent rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

                <div className="relative z-10">
                  {/* Avatar / Developer Silhouette Container */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-400 p-0.5 shadow-[0_10px_30px_rgba(37,99,235,0.4)] mb-5 sm:mb-6 overflow-hidden">
                    <div className="w-full h-full rounded-[14px] bg-[#070912] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-blue-400/20 via-transparent to-black/70 pointer-events-none" />
                      <User className="w-8 h-8 sm:w-9 sm:h-9 text-blue-300 relative z-10" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-medium">
                      {portfolioData.status}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
                    {portfolioData.name}
                  </h3>

                  <p className="text-xs font-mono text-blue-400 font-medium mt-1 tracking-wider uppercase">
                    {portfolioData.tagline}
                  </p>

                  <p className="text-xs text-zinc-400 font-light mt-3 leading-relaxed">
                    Based in India, focused on building modern web applications, AI-powered solutions, and practical software projects.
                  </p>

                  {/* Specialty Focus Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {portfolioData.primaryFocus.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-[11px] font-mono text-zinc-300 hover:text-white hover:border-blue-400/40 hover:bg-blue-600/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Connect dock with touch targets */}
                  <div className="mt-6 pt-5 sm:pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                      Direct Channels
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-white transition-all hover:scale-105"
                        aria-label="GitHub Profile"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-blue-400 transition-all hover:scale-105"
                        aria-label="LinkedIn Profile"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="mailto:dynamoshiv@gmail.com"
                        className="p-2.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-blue-400 transition-all hover:scale-105"
                        aria-label="Email Contact"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Card 2: Narrative Bio & Developer Ethos (4 cols) */}
          <div className="lg:col-span-4 space-y-5 sm:space-y-6">
            <ScrollReveal direction="up" delay={0.25}>
              <motion.div
                id="about-bio-card"
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-5 sm:p-6 lg:p-8 relative overflow-hidden group"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-zinc-300 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Developer Ethos</span>
                  </h4>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    PHILOSOPHY
                  </span>
                </div>

                {/* Animated Bio Text */}
                <TextReveal
                  as="p"
                  text="Curious and passionate software developer focused on turning complex real-world problems into practical digital solutions. I enjoy building web applications, AI-powered systems and technology-driven projects that combine functionality, usability and meaningful impact."
                  className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light"
                  highlightWords={['software', 'developer', 'real-world', 'solutions', 'applications', 'AI-powered', 'impact']}
                  highlightClassName="text-blue-300 font-normal"
                  delay={0.2}
                />

                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.06] flex items-center gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                  </div>
                  <p className="text-[11px] sm:text-xs text-zinc-400 font-light italic">
                    "Every line of code should solve a problem; every product should create value."
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Foundational Pillars Cards */}
            <ScrollReveal direction="up" delay={0.3}>
              <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-3 sm:space-y-4">
                <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-zinc-300 mb-1 flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Foundational Pillars</span>
                </h4>
                <div className="space-y-2.5 sm:space-y-3">
                  {foundationalPillars.map((pillar) => (
                    <motion.div
                      key={pillar.title}
                      whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-blue-500/30 hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {pillar.icon}
                        <h5 className="text-xs font-semibold text-white tracking-wide">
                          {pillar.title}
                        </h5>
                      </div>
                      <p className="text-[11px] text-zinc-400 font-light leading-relaxed pl-6">
                        {pillar.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Card 3: Accurate Development Journey (4 cols) */}
          <div className="lg:col-span-4">
            <ScrollReveal direction="up" delay={0.3}>
              <div
                id="about-career-card"
                className="glass-card rounded-2xl p-5 sm:p-6 lg:p-8 relative overflow-hidden"
              >
                {/* Header Row */}
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <FolderGit2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
                        Development Journey
                      </h4>
                      <span className="text-[10px] font-mono text-zinc-500">
                        PROJECT-BASED EXPERIENCE
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                    MILESTONES
                  </span>
                </div>

                {/* Development Journey List */}
                <div className="space-y-5 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-white/[0.08]">
                  {portfolioData.journey.map((item, idx) => {
                    const isHovered = hoveredJourney === idx;
                    return (
                      <div
                        key={item.title}
                        onMouseEnter={() => setHoveredJourney(idx)}
                        onMouseLeave={() => setHoveredJourney(null)}
                        className="relative pl-6 group transition-all duration-200 cursor-default"
                      >
                        {/* Glowing node point */}
                        <div
                          className={`absolute left-0 top-1 w-4 h-4 rounded-full bg-[#070912] border transition-all duration-300 flex items-center justify-center ${
                            isHovered
                              ? 'border-blue-400 shadow-[0_0_12px_#3b82f6] scale-110'
                              : 'border-white/20'
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${
                              isHovered ? 'bg-blue-400' : 'bg-zinc-500'
                            }`}
                          />
                        </div>

                        <span className="text-[10px] font-mono text-blue-400 uppercase tracking-wider block font-medium">
                          {item.type}
                        </span>
                        <h5 className="text-sm font-semibold text-white mt-0.5 group-hover:text-blue-300 transition-colors">
                          {item.title}
                        </h5>
                        <p className="text-xs text-zinc-400/90 mt-1 font-light leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[9px] font-mono text-zinc-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom callout note */}
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                    Focused on creating useful digital products through software, AI-driven methods, and continuous exploration.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Key Metrics Row - Non-numeric, meaningful indicators */}
        <div className="mt-8 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          {keyMetrics.map((metric, idx) => (
            <ScrollReveal
              key={metric.label}
              direction="up"
              delay={0.35 + idx * 0.05}
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="glass-card rounded-2xl p-3.5 sm:p-5 text-center group transition-colors cursor-default"
              >
                <div className="font-display font-extrabold text-xl sm:text-2xl md:text-3xl text-white tracking-tight group-hover:text-blue-300 transition-colors">
                  {metric.value}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-zinc-300 mt-1 tracking-wide">
                  {metric.label}
                </div>
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-zinc-500 mt-0.5 truncate">
                  {metric.sub}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
