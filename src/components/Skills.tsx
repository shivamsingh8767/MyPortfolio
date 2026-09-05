import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Cpu,
  Code2,
  Database,
  Terminal,
  Compass,
  CheckCircle2,
  Workflow,
  ArrowRight,
  Sliders,
  Layers,
  GitBranch,
  Briefcase,
  BookOpen,
} from 'lucide-react';

import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ScrollReveal } from './animations/ScrollReveal';
import { CosmicSkillsCanvas } from './animations/CosmicSkillsCanvas';
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  ReactIcon,
  NodeIcon,
  PythonIcon,
  CppIcon,
  MongoIcon,
  MysqlIcon,
  GitGithubIcon,
  FigmaIcon,
  FreelanceIcon,
} from './SkillIcons';
import { portfolioData } from '../data/portfolioData';

interface SkillDetail {
  tag: string;
  name: string;
  category: 'frontend' | 'backend' | 'languages' | 'tools';
  role: string;
  tier: string;
  highlights: string[];
  specs: string;
  focus: string;
  textColor: string;
  borderColor: string;
  bgColor: string;
  glowColor: string;
}

const detailedSkills: Record<string, SkillDetail> = {
  React: {
    tag: 'React',
    name: 'React',
    category: 'frontend',
    role: 'Component Architecture & Interactive Frontends',
    tier: 'Frontend Engine',
    highlights: ['Component-Driven UI', 'State Management & Hooks', 'Responsive Layouts', 'Virtual DOM Optimization'],
    specs: 'Modular, accessible web interfaces and fluid client-side experiences',
    focus: 'Frontend Framework',
    textColor: '#61DAFB',
    borderColor: 'rgba(97, 218, 251, 0.45)',
    bgColor: '#002233',
    glowColor: 'rgba(97, 218, 251, 0.25)',
  },
  JS: {
    tag: 'JS',
    name: 'JavaScript',
    category: 'languages',
    role: 'Modern Web Scripting & Asynchronous Logic',
    tier: 'Core Language',
    highlights: ['ES6+ Modern Syntax', 'Async / Await Workflows', 'DOM Manipulation', 'API Integration'],
    specs: 'Dynamic client-side functionality, asynchronous events, and interactive web logic',
    focus: 'Web Logic',
    textColor: '#F7DF1E',
    borderColor: 'rgba(247, 223, 30, 0.45)',
    bgColor: '#2E2B00',
    glowColor: 'rgba(247, 223, 30, 0.25)',
  },
  Py: {
    tag: 'Py',
    name: 'Python',
    category: 'languages',
    role: 'Data Analysis, Computational Logic & AI Modeling',
    tier: 'Data & Systems',
    highlights: ['Data Processing', 'Computational Scripts', 'AI / ML Prototyping', 'Algorithm Automation'],
    specs: 'Analytical modeling, data-driven pipelines, and mathematical problem-solving',
    focus: 'Data & Computation',
    textColor: '#3776AB',
    borderColor: 'rgba(55, 118, 171, 0.45)',
    bgColor: '#0B2236',
    glowColor: 'rgba(55, 118, 171, 0.25)',
  },
  Node: {
    tag: 'Node',
    name: 'Node.js',
    category: 'backend',
    role: 'Server Runtime & RESTful Backend Services',
    tier: 'Backend Runtime',
    highlights: ['REST API Development', 'Server Logic Architecture', 'JSON Data Handlers', 'Middleware Pipelines'],
    specs: 'Networked services, backend business logic, and API endpoints',
    focus: 'Backend Services',
    textColor: '#68A063',
    borderColor: 'rgba(104, 160, 99, 0.45)',
    bgColor: '#0C2B11',
    glowColor: 'rgba(104, 160, 99, 0.25)',
  },
  Free: {
    tag: 'Free',
    name: 'Freelancing & Client Delivery',
    category: 'tools',
    role: 'Independent Software Engineering & Client Solutions',
    tier: 'Client Practice',
    highlights: ['End-to-End Delivery', 'Client Collaboration', 'Requirement Scoping', 'Agile Milestones'],
    specs: 'Autonomous problem-solving, scoping client requirements, and shipping dependable full-stack web and software products',
    focus: 'Client Solutions',
    textColor: '#38BDF8',
    borderColor: 'rgba(56, 189, 248, 0.45)',
    bgColor: '#082F49',
    glowColor: 'rgba(56, 189, 248, 0.25)',
  },
  Git: {
    tag: 'Git',
    name: 'Git & GitHub',
    category: 'tools',
    role: 'Version Control & Code Collaboration',
    tier: 'Development Tool',
    highlights: ['Branch Management', 'Repository Tracking', 'Version History', 'Code Collaboration'],
    specs: 'Clean code tracking, reproducible releases, and structured development workflows',
    focus: 'Version Control',
    textColor: '#F05032',
    borderColor: 'rgba(240, 80, 50, 0.45)',
    bgColor: '#330B00',
    glowColor: 'rgba(240, 80, 50, 0.25)',
  },
  Mongo: {
    tag: 'Mongo',
    name: 'MongoDB',
    category: 'backend',
    role: 'Document-Based Data Persistence',
    tier: 'Data Persistence',
    highlights: ['NoSQL Schemas', 'CRUD Operations', 'JSON Document Storage', 'Database Queries'],
    specs: 'Flexible document storage and scalable persistence for web applications',
    focus: 'Database',
    textColor: '#47A248',
    borderColor: 'rgba(71, 162, 72, 0.45)',
    bgColor: '#002B08',
    glowColor: 'rgba(71, 162, 72, 0.25)',
  },
  SQL: {
    tag: 'SQL',
    name: 'MySQL',
    category: 'backend',
    role: 'Relational Database Management & Structured Queries',
    tier: 'Data Persistence',
    highlights: ['Relational Schema Design', 'SQL Query Optimization', 'Data Normalization', 'ACID Reliability'],
    specs: 'Structured tabular data storage with relational integrity and efficient queries',
    focus: 'Database',
    textColor: '#00758F',
    borderColor: 'rgba(0, 117, 143, 0.45)',
    bgColor: '#002333',
    glowColor: 'rgba(0, 117, 143, 0.25)',
  },
  'C++': {
    tag: 'C++',
    name: 'C / C++',
    category: 'languages',
    role: 'Foundational Programming & Computational Concepts',
    tier: 'Core Systems',
    highlights: ['Memory Awareness', 'Data Structures', 'Algorithmic Problem Solving', 'Computational Efficiency'],
    specs: 'Foundational principles of computational logic, algorithms, and system resources',
    focus: 'Core Logic',
    textColor: '#00599C',
    borderColor: 'rgba(0, 89, 156, 0.45)',
    bgColor: '#001A33',
    glowColor: 'rgba(0, 89, 156, 0.25)',
  },
};

const developerWorkflowSteps = [
  {
    step: '01',
    title: 'Requirements & Client Scoping',
    desc: 'Analyzing real-world problem constraints, client specifications, and establishing structured component and data models.',
    icon: <Compass className="w-4 h-4 text-blue-400" />,
  },
  {
    step: '02',
    title: 'Frontend & UI Engineering',
    desc: 'Crafting responsive, accessible interfaces with semantic HTML, modern Tailwind CSS, and modular React state.',
    icon: <Code2 className="w-4 h-4 text-indigo-400" />,
  },
  {
    step: '03',
    title: 'Backend & Data Flow',
    desc: 'Building server logic, RESTful API endpoints, and connecting structured database schemas for seamless data transfer.',
    icon: <Database className="w-4 h-4 text-cyan-400" />,
  },
  {
    step: '04',
    title: 'Testing & Continuous Optimization',
    desc: 'Refactoring code for maintainability, verifying edge cases, and delivering reliable, performant digital solutions.',
    icon: <Cpu className="w-4 h-4 text-emerald-400" />,
  },
];

const specializedDeveloperTags = [
  { name: 'Web Applications', category: 'Web' },
  { name: 'AI & ML Exploration', category: 'AI' },
  { name: 'Freelance & Client Delivery', category: 'Practice' },
  { name: 'Component Architecture', category: 'Frontend' },
  { name: 'RESTful APIs', category: 'Backend' },
  { name: 'Data Analysis', category: 'Data' },
  { name: 'Problem Solving', category: 'Logic' },
  { name: 'Database Schemas', category: 'Storage' },
  { name: 'Responsive Design', category: 'UI' },
  { name: 'Version Control (Git)', category: 'Tools' },
  { name: 'Clean Code Practices', category: 'Engineering' },
];

interface CreationTool {
  name: string;
  slug: string;
  category: string;
  icon: React.ReactNode;
  accent: string;
  glow: string;
}

export const tagToSlug: Record<string, string> = {
  React: 'react',
  JS: 'javascript',
  Py: 'python',
  Node: 'nodejs',
  Free: 'freelancing',
  Git: 'git-github',
  Mongo: 'mongodb',
  SQL: 'mysql',
  'C++': 'c-cpp',
};

const creationTools: CreationTool[] = [
  { name: 'HTML', slug: 'html', category: 'Frontend', icon: <HtmlIcon size={38} />, accent: '#E34F26', glow: 'rgba(227, 79, 38, 0.45)' },
  { name: 'CSS', slug: 'css', category: 'Styling', icon: <CssIcon size={38} />, accent: '#1572B6', glow: 'rgba(21, 114, 182, 0.45)' },
  { name: 'JavaScript', slug: 'javascript', category: 'Logic', icon: <JsIcon size={38} />, accent: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.4)' },
  { name: 'React', slug: 'react', category: 'Framework', icon: <ReactIcon size={38} />, accent: '#61DAFB', glow: 'rgba(97, 218, 251, 0.45)' },
  { name: 'Node.js', slug: 'nodejs', category: 'Runtime', icon: <NodeIcon size={38} />, accent: '#5FA04E', glow: 'rgba(95, 160, 78, 0.45)' },
  { name: 'Python', slug: 'python', category: 'Languages', icon: <PythonIcon size={38} />, accent: '#3776AB', glow: 'rgba(56, 126, 184, 0.45)' },
  { name: 'C / C++', slug: 'c-cpp', category: 'Core', icon: <CppIcon size={38} />, accent: '#00599C', glow: 'rgba(0, 89, 156, 0.45)' },
  { name: 'Freelancing', slug: 'freelancing', category: 'Delivery', icon: <FreelanceIcon size={38} />, accent: '#38BDF8', glow: 'rgba(56, 189, 248, 0.45)' },
  { name: 'MongoDB', slug: 'mongodb', category: 'Database', icon: <MongoIcon size={38} />, accent: '#47A248', glow: 'rgba(71, 162, 72, 0.45)' },
  { name: 'MySQL', slug: 'mysql', category: 'Database', icon: <MysqlIcon size={38} />, accent: '#00758F', glow: 'rgba(0, 117, 143, 0.45)' },
  { name: 'Git & GitHub', slug: 'git-github', category: 'VCS', icon: <GitGithubIcon size={46} />, accent: '#F05032', glow: 'rgba(240, 80, 50, 0.45)' },
  { name: 'Figma', slug: 'figma', category: 'UI/UX', icon: <FigmaIcon size={38} />, accent: '#A259FF', glow: 'rgba(162, 89, 255, 0.45)' },
];


export const Skills: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'frontend' | 'backend' | 'languages' | 'tools'>('all');
  const [selectedSkillTag, setSelectedSkillTag] = useState<string>('React');
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills = portfolioData.skills.filter((skill) => {
    if (selectedFilter === 'all') return true;
    return skill.category === selectedFilter;
  });

  const activeSkill = detailedSkills[selectedSkillTag] || detailedSkills['React'];

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 lg:py-36 px-3.5 sm:px-6 lg:px-8 border-t hairline-divider overflow-hidden"
    >
      {/* Animated Deep Space Canvas matching the cosmic theme */}
      <CosmicSkillsCanvas className="z-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-950/40 border border-blue-400/40 text-xs font-mono tracking-widest uppercase text-blue-300 shadow-[0_0_20px_rgba(56,189,248,0.25)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
              <span>TOOLS OF CREATION</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <span>SKILLS</span>
              <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-blue-400 shadow-[0_0_18px_#38bdf8] inline-block animate-pulse" />
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-zinc-300/90 font-light leading-relaxed max-w-xl mx-auto">
              Technologies, software tools, and freelance engineering practices applied to build practical software, web applications and client projects.
            </p>
          </ScrollReveal>
        </div>

        {/* 12 Creation Tools Grid */}
        <ScrollReveal direction="up" delay={0.25}>
          <div className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 max-w-5xl mx-auto mb-10 sm:mb-12">
            {creationTools.map((tool, idx) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
                onClick={() => navigate(`/skills/${tool.slug}`)}
                id={`creation-tool-${tool.slug}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    navigate(`/skills/${tool.slug}`);
                  }
                }}
                className="group relative rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer overflow-hidden border bg-[#060c20]/75 border-blue-500/20 hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(56,189,248,0.28)] backdrop-blur-md min-h-[125px] sm:min-h-[135px]"
              >
                {/* Subtle card interior ambient glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at center, ${tool.glow} 0%, rgba(0,0,0,0) 70%)`,
                  }}
                />
                <div className="relative z-10 mb-2.5 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {tool.icon}
                </div>
                <span className="relative z-10 text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white transition-colors tracking-wide">
                  {tool.name}
                </span>
                <span className="relative z-10 text-[10px] font-mono text-cyan-400/90 group-hover:text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 mt-1">
                  <span>Notes</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* Motivational Sci-Fi Quote */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className="text-center mb-16 sm:mb-20">
            <p className="font-mono text-[11px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.35em] uppercase text-zinc-400/90">
              <span className="text-blue-400 mr-2 text-sm sm:text-base font-serif">“</span>
              CONSTANTLY LEARNING, ALWAYS EXPLORING
              <span className="text-blue-400 ml-2 text-sm sm:text-base font-serif">”</span>
            </p>
          </div>
        </ScrollReveal>

        {/* Technical Architecture & Stack Deep Dive */}
        <div className="pt-8 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] sm:text-xs font-mono tracking-widest uppercase text-blue-400 mb-3">
                <span>02.B</span>
                <span className="text-zinc-600">/</span>
                <span>ENGINEERING STACK & WORKFLOW</span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
                Software & Web Development Capabilities
              </h3>
            </div>

            {/* Filter Pills Navigation */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {[
                { id: 'all', label: 'All Technologies' },
                { id: 'frontend', label: 'Frontend' },
                { id: 'backend', label: 'Backend & Data' },
                { id: 'languages', label: 'Languages' },
                { id: 'tools', label: 'Tools & Practice' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedFilter(tab.id as typeof selectedFilter)}
                  className={`relative px-3 sm:px-4 py-2 min-h-[38px] rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    selectedFilter === tab.id
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200 bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05]'
                  }`}
                >
                  {selectedFilter === tab.id && (
                    <motion.span
                      layoutId="skillCategoryPill"
                      className="absolute inset-0 rounded-full bg-blue-600/30 border border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.35)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Software & Skill Cards Grid */}
          <div className="grid grid-cols-2 min-[390px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-9 gap-2.5 sm:gap-4 mb-8 sm:mb-10">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => {
                const details = detailedSkills[skill.tag] || detailedSkills['React'];
                const isSelected = selectedSkillTag === skill.tag;
                const skillSlug = tagToSlug[skill.tag] || 'react';

                return (
                  <motion.div
                    key={skill.tag}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.04,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="w-full"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedSkillTag(skill.tag)}
                      onClick={() => navigate(`/skills/${skillSlug}`)}
                      id={`skill-card-${skill.tag.toLowerCase()}`}
                      title={`Open ${skill.name} Developer Notes`}
                      className={`w-full group relative rounded-2xl p-3 sm:p-4 min-h-[120px] flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer overflow-hidden border ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#0e1733] to-[#070b19] border-blue-400/60 shadow-[0_12px_35px_rgba(37,99,235,0.3),inset_0_1px_0_rgba(147,197,253,0.3)]'
                          : 'glass-card hover:border-blue-400/40 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(56,189,248,0.2)]'
                      }`}
                    >
                      {/* Top ambient highlight */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at 50% 25%, ${details.glowColor} 0%, transparent 70%)`,
                        }}
                      />

                      {/* Software Badge Icon */}
                      <div
                        className="w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-2 sm:mb-2.5 transition-transform duration-300 group-hover:scale-105 shadow-inner"
                        style={{
                          backgroundColor: details.bgColor,
                          border: `1.5px solid ${details.borderColor}`,
                          boxShadow: `0 4px 14px ${details.glowColor}`,
                        }}
                      >
                        <span
                          className="font-display font-extrabold text-xs min-[360px]:text-sm sm:text-base tracking-tight"
                          style={{ color: details.textColor }}
                        >
                          {skill.tag}
                        </span>
                      </div>

                      <span className="text-[11px] sm:text-xs font-semibold text-zinc-100 group-hover:text-white transition-colors tracking-wide truncate w-full">
                        {skill.name}
                      </span>

                      <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-zinc-400 mt-0.5 truncate w-full">
                        {details.focus}
                      </span>

                      {/* Interactive indicator badge */}
                      <span className="text-[9px] font-mono text-cyan-400/80 group-hover:text-cyan-300 mt-1 flex items-center justify-center gap-1 transition-colors">
                        <span>Notes</span>
                        <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>

                      {isSelected && (
                        <div className="absolute bottom-1 w-6 h-1 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]" />
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Selected Skill Spotlight Deck */}
          <ScrollReveal direction="up" delay={0.25} className="mb-10 sm:mb-14">
            <div className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8 relative overflow-hidden border-blue-500/20">
              <div
                className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl pointer-events-none opacity-40"
                style={{ backgroundColor: activeSkill.glowColor }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.tag}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start lg:items-center"
                >
                  {/* Left Column: Tool Identity & Tier */}
                  <div className="lg:col-span-4 flex items-center gap-3.5 sm:gap-4">
                    <div
                      className="w-14 h-14 min-[360px]:w-16 min-[360px]:h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-xl"
                      style={{
                        backgroundColor: activeSkill.bgColor,
                        border: `2px solid ${activeSkill.borderColor}`,
                        boxShadow: `0 6px 20px ${activeSkill.glowColor}`,
                      }}
                    >
                      <span
                        className="font-display font-extrabold text-base sm:text-xl lg:text-2xl tracking-tight"
                        style={{ color: activeSkill.textColor }}
                      >
                        {activeSkill.tag}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-mono uppercase tracking-wider bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {activeSkill.tier}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400">
                          {activeSkill.focus}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold font-display text-white mt-1">
                        {activeSkill.name}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light mt-0.5">
                        {activeSkill.role}
                      </p>
                    </div>
                  </div>

                  {/* Middle Column: Production Specifications */}
                  <div className="lg:col-span-4">
                    <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 mb-1.5 sm:mb-2 flex items-center gap-2">
                      <Sliders className="w-3.5 h-3.5 text-blue-400" />
                      <span>Technical Application</span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      {activeSkill.specs}
                    </p>
                  </div>

                  {/* Right Column: Core Competencies */}
                  <div className="lg:col-span-4">
                    <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2 sm:mb-2.5 flex items-center gap-2">
                      <Workflow className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Key Workflows & Patterns</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeSkill.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-[11px] font-mono text-zinc-300 flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3 h-3 text-blue-400 shrink-0" />
                          <span>{highlight}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigate(`/skills/${tagToSlug[activeSkill.tag] || 'react'}`)}
                        id="open-full-skill-notes-btn"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/60 border border-blue-400/40 text-blue-200 hover:text-white text-xs font-mono transition-all group"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-blue-400 group-hover:text-white" />
                        <span>Open {activeSkill.name} Notes</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* Section 2: Developer Workflow Pipeline */}
          <div className="mb-10 sm:mb-14">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <ScrollReveal direction="left" delay={0.1}>
                <h4 className="font-display font-bold text-base sm:text-xl text-white tracking-tight flex items-center gap-2">
                  <Workflow className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  <span>Engineering & Development Workflow</span>
                </h4>
              </ScrollReveal>
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                METHODOLOGY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {developerWorkflowSteps.map((step, idx) => (
                <ScrollReveal
                  key={step.step}
                  direction="up"
                  delay={0.15 + idx * 0.08}
                >
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="glass-card rounded-2xl p-4 sm:p-6 relative group h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                          {step.icon}
                        </div>
                        <span className="font-mono text-xs font-semibold text-zinc-500 group-hover:text-blue-400 transition-colors">
                          {step.step}
                        </span>
                      </div>
                      <h5 className="text-sm font-semibold text-white tracking-wide mb-1.5 sm:mb-2 group-hover:text-blue-300 transition-colors">
                        {step.title}
                      </h5>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-3.5 sm:mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>Phase {step.step}</span>
                      <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Section 3: Specialized Competencies Matrix */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-white/[0.06] mb-5 sm:mb-6">
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                    <span>Technical & Software Competencies</span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 font-light">
                    Direct technical practices and freelance delivery applied across modern web applications and software projects.
                  </p>
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-blue-400 bg-blue-500/10 px-2.5 sm:px-3 py-1 rounded-full border border-blue-500/20 w-fit">
                  Core Competencies
                </div>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {specializedDeveloperTags.map((tag) => (
                  <motion.div
                    key={tag.name}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="px-3 sm:px-3.5 py-1.5 sm:py-2 min-h-[34px] rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-400/40 hover:bg-blue-600/10 hover:text-white transition-all cursor-default group flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
                    <span className="text-xs font-medium text-zinc-300 group-hover:text-white">
                      {tag.name}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono text-zinc-500 group-hover:text-blue-300">
                      [{tag.category}]
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
