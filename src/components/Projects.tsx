import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Github,
  X,
  Sparkles,
  Shield,
  Orbit,
  Waves,
  HeartPulse,
  Telescope,
} from 'lucide-react';
import { ScrollReveal } from './animations/ScrollReveal';
import { CosmicProjectsCanvas } from './animations/CosmicProjectsCanvas';

type ProjectCategory = 'all' | 'ai-impact' | 'space-science' | 'data-tech';

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  icon: React.ReactNode;
  category: ProjectCategory;
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
}

const projectsData: ProjectItem[] = [
  {
    id: 'sanrakshak',
    number: '01',
    title: 'Sanrakshak',
    subtitle: 'AI-Powered Infrastructure Lifecycle & Accountability Platform',
    description:
      'An AI-powered infrastructure lifecycle and accountability platform designed to help identify, track and manage public infrastructure problems while improving transparency and accountability.',
    longDescription:
      'Sanrakshak is an intelligent infrastructure platform built to address critical public works challenges. By combining software development and AI-powered detection, it helps identify civic infrastructure faults, automate lifecycle tracking, and ensure accountability with transparent audit workflows for administrators and citizens.',
    image:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
    tags: ['AI & Machine Learning', 'Web Development', 'Computer Vision', 'Lifecycle Tracking'],
    icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />,
    category: 'ai-impact',
    featured: true,
    githubUrl: 'https://github.com',
    highlights: [
      'Automated defect identification and infrastructure tracking through software and AI',
      'End-to-end lifecycle management to systematically resolve public infrastructure issues',
      'Promotes civic transparency, governance efficiency, and public accountability',
    ],
  },
  {
    id: 'sahayak-ai',
    number: '02',
    title: 'SAHAYAK AI',
    subtitle: 'Smart Doctor Queue Management System',
    description:
      'Smart doctor queue management system inspired by IRCTC, using AI to make hospital/doctor queue management more organized and accessible.',
    longDescription:
      'SAHAYAK AI is a healthcare technology solution inspired by IRCTC booking and queuing paradigms. It utilizes AI to make hospital and doctor queue management more organized and accessible, dynamically managing patient flow, reducing waiting times, and providing clear transparency into queue status.',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    tags: ['AI & Smart Queues', 'Healthcare Tech', 'Web Systems', 'Queue Management'],
    icon: <HeartPulse className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />,
    category: 'ai-impact',
    githubUrl: 'https://github.com',
    highlights: [
      'IRCTC-inspired structured queue allocation and live digital token tracking',
      'AI-assisted priority flow to organize outpatient consultations and minimize congestion',
      'Enhances healthcare accessibility and predictability for patients and clinics',
    ],
  },
  {
    id: 'floodlens',
    number: '03',
    title: 'FloodLens',
    subtitle: 'Flood Analysis & Situational Technology Project',
    description:
      'A technology-driven project focused on helping analyze and understand flood-related situations using software and data-driven approaches.',
    longDescription:
      'FloodLens applies software engineering and data-driven analytical models to analyze and understand flood-prone conditions and situational hazards. By aggregating hydrological indicators and geospatial data, it empowers rapid assessment, situational awareness, and data-informed decision making.',
    image:
      'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80',
    tags: ['Data Analysis', 'Python', 'Situational Analytics', 'Software Engineering'],
    icon: <Waves className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />,
    category: 'data-tech',
    githubUrl: 'https://github.com',
    highlights: [
      'Software-driven situational analysis for flood event understanding and risk awareness',
      'Data-driven processing to evaluate hydrological and environmental indicators',
      'Designed to assist planners and response coordinators with clear situational data',
    ],
  },
  {
    id: 'exoplanet-discovery',
    number: '04',
    title: 'Exoplanet Discovery & Tracking',
    subtitle: 'Astronomy & Data-driven Computational Project',
    description:
      'A project focused on discovering, analyzing and tracking exoplanets using astronomical data and computational techniques.',
    longDescription:
      'Exoplanet Discovery & Tracking is an astronomy-driven computational software project that analyzes observational astronomical datasets to discover and monitor extra-solar planets. Leveraging mathematical models, light-curve analysis, and interactive computational techniques, it enables exploration of distant worlds.',
    image:
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
    tags: ['Astronomical Data', 'Computational Techniques', 'Interactive WebGL', 'Data Analysis'],
    icon: <Orbit className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />,
    category: 'space-science',
    githubUrl: 'https://github.com',
    highlights: [
      'Computational analysis of astronomical datasets to detect planetary transit signals',
      'Tracking and calculating orbital characteristics and celestial parameters',
      'Interactive visual interfaces for astronomical exploration and scientific curiosity',
    ],
  },
  {
    id: 'habitable-zone-tracking',
    number: '05',
    title: 'Habitable Zone Tracking for Planets',
    subtitle: 'Planetary Habitable Zone & Astrobiology Analysis',
    description:
      'An astronomy-focused project for analyzing planetary systems and tracking whether planets fall within the habitable zone, helping explore potential conditions for life.',
    longDescription:
      'Habitable Zone Tracking for Planets is an astronomy-focused computational project dedicated to analyzing planetary systems. By calculating stellar luminosities, planetary orbits, and thermal boundaries, it tracks whether orbiting planets fall within the habitable zone (the Goldilocks Zone) to explore potential conditions suitable for life.',
    image:
      'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80',
    tags: ['Astronomy & Physics', 'Habitable Zones', 'Computational Analysis', 'Data Visualization'],
    icon: <Telescope className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />,
    category: 'space-science',
    githubUrl: 'https://github.com',
    highlights: [
      'Calculates circumstellar habitable zone boundaries from stellar temperature and flux',
      'Tracks planetary positions relative to equilibrium zones supporting liquid water',
      'Visualizes planetary systems to explore exoplanet astrobiological potential',
    ],
  },
];

export const Projects: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const categoryTabs = [
    { key: 'all' as ProjectCategory, label: 'All Projects', count: projectsData.length },
    { key: 'ai-impact' as ProjectCategory, label: 'AI & Smart Systems', count: 2 },
    { key: 'space-science' as ProjectCategory, label: 'Astronomy & Computation', count: 2 },
    { key: 'data-tech' as ProjectCategory, label: 'Data & Situational Tech', count: 1 },
  ];

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 lg:py-36 px-3.5 sm:px-6 lg:px-8 border-t hairline-divider overflow-hidden"
    >
      {/* Dynamic Animated Cosmic Projects Canvas matching img 4.jpeg */}
      <CosmicProjectsCanvas className="z-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Sci-Fi Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/40 border border-blue-400/40 text-xs font-mono tracking-widest uppercase text-blue-300 shadow-[0_0_20px_rgba(56,189,248,0.25)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
              <span>REAL IDEAS. REAL IMPACT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <span>PROJECTS</span>
              <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-blue-400 shadow-[0_0_18px_#38bdf8] inline-block animate-pulse" />
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-zinc-300/90 font-light leading-relaxed max-w-xl mx-auto">
              Turning real-world challenges into practical software solutions and data-driven systems.
            </p>
          </ScrollReveal>

          {/* Interactive Category Filter Pills */}
          <ScrollReveal direction="up" delay={0.25}>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8">
              {categoryTabs.map((tab) => {
                const isActive = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                      isActive
                        ? 'bg-blue-600/40 border-blue-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                        : 'bg-[#060c20]/60 border-blue-500/20 text-zinc-400 hover:text-zinc-200 hover:border-blue-400/40'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-blue-400 text-black font-bold' : 'bg-white/10 text-zinc-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Projects Grid with 5 Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch mb-12 sm:mb-16 max-w-7xl mx-auto">
          {filteredProjects.map((project, idx) => {
            const isFeatured = project.featured;

            return (
              <ScrollReveal
                key={project.id}
                direction="up"
                delay={0.1 + idx * 0.06}
                className="flex"
              >
                <motion.div
                  layout={!shouldReduceMotion}
                  whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.015 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full rounded-2xl flex flex-col justify-between transition-all duration-300 backdrop-blur-md overflow-hidden relative group border ${
                    isFeatured
                      ? 'bg-[#050c22]/85 border-blue-400/50 shadow-[0_0_35px_rgba(56,189,248,0.28),inset_0_1px_0_rgba(147,197,253,0.3)] hover:border-blue-400 hover:shadow-[0_0_45px_rgba(56,189,248,0.4)] p-5 sm:p-6'
                      : 'bg-[#050b1d]/75 border-blue-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.22)] p-5 sm:p-6'
                  }`}
                >
                  {/* Subtle interior gradient flare */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                    style={{
                      background: 'radial-gradient(circle at top center, rgba(56,189,248,0.12) 0%, transparent 70%)',
                    }}
                  />

                  {/* Top Card Header: Number & Outline Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs sm:text-sm font-bold text-blue-400 tracking-wider">
                        {project.number}
                      </span>
                      <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 group-hover:border-blue-400/40 transition-colors">
                        {project.icon}
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight mb-1 group-hover:text-blue-200 transition-colors">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="text-xs font-mono text-blue-300/80 mb-2 leading-snug">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="text-xs text-zinc-300/80 font-light leading-relaxed mb-4 line-clamp-3 min-h-[3.25rem]">
                      {project.description}
                    </p>

                    {/* Project Thumbnail Image with glowing container */}
                    <div className="relative rounded-xl overflow-hidden mb-4 border border-white/10 group-hover:border-blue-400/40 transition-colors aspect-[16/10] bg-[#030612]">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Atmospheric blue vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050b1d] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    </div>

                    {/* Tech Tags Row */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-blue-950/40 border border-blue-500/25 text-[10px] sm:text-[11px] font-mono text-zinc-300 group-hover:text-white transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Button */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="w-full py-2.5 px-3.5 rounded-xl font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer bg-white/[0.04] hover:bg-blue-600/30 text-zinc-200 hover:text-white border border-white/[0.08] hover:border-blue-400/50 shadow-sm hover:shadow-[0_0_15px_rgba(56,189,248,0.25)]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Motivational Cosmic Quote */}
        <ScrollReveal direction="up" delay={0.35}>
          <div className="text-center">
            <p className="font-mono text-[11px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.35em] uppercase text-zinc-400/90">
              <span className="text-blue-400 mr-2 text-sm sm:text-base font-serif">“</span>
              PRACTICAL CODE, MEANINGFUL DIGITAL PRODUCTS
              <span className="text-blue-400 ml-2 text-sm sm:text-base font-serif">”</span>
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Project Case Study / Interactive Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#060c22] border border-blue-500/40 shadow-[0_0_50px_rgba(56,189,248,0.3)] p-6 sm:p-8 overflow-hidden text-left max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors cursor-pointer border border-white/[0.08]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-950/60 border border-blue-400/40 text-xs font-mono text-blue-300">
                  {activeModalProject.number}
                </span>
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  Project Deep Dive
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-1">
                {activeModalProject.title}
              </h3>

              {activeModalProject.subtitle && (
                <p className="text-xs sm:text-sm font-mono text-blue-400 mb-4">
                  {activeModalProject.subtitle}
                </p>
              )}

              <div className="relative rounded-xl overflow-hidden mb-5 border border-white/10 aspect-video bg-[#030612]">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-5">
                {activeModalProject.longDescription}
              </p>

              {/* Highlights */}
              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-blue-400 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Key Highlights & Capabilities
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300/90 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Core Technologies & Focus
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-md bg-blue-950/40 border border-blue-400/30 text-xs font-mono text-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08]">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>Project Overview / Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
