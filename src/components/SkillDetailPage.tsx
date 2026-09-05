import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  BookOpen,
  Sparkles,
  Layers,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  Check,
  Compass,
  Cpu,
  Bookmark,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { skillNotesData, skillNotesOrder, SkillNote } from '../data/skillNotesData';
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

// Helper to render icon based on slug
const renderSkillIcon = (slug: string, size = 48) => {
  switch (slug) {
    case 'react':
      return <ReactIcon size={size} />;
    case 'javascript':
      return <JsIcon size={size} />;
    case 'python':
      return <PythonIcon size={size} />;
    case 'nodejs':
      return <NodeIcon size={size} />;
    case 'git-github':
      return <GitGithubIcon size={size} />;
    case 'mongodb':
      return <MongoIcon size={size} />;
    case 'mysql':
      return <MysqlIcon size={size} />;
    case 'c-cpp':
      return <CppIcon size={size} />;
    case 'freelancing':
      return <FreelanceIcon size={size} />;
    case 'html':
      return <HtmlIcon size={size} />;
    case 'css':
      return <CssIcon size={size} />;
    case 'figma':
      return <FigmaIcon size={size} />;
    default:
      return <Code2 size={size} className="text-cyan-400" />;
  }
};

// Cosmic background canvas for detail page
const CosmicNotesCanvas: React.FC = () => {
  useEffect(() => {
    const canvas = document.getElementById('cosmic-notes-bg') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const stars: { x: number; y: number; radius: number; alpha: number; speed: number }[] = [];
    for (let i = 0; i < 70; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.2 + 0.05,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 210, 255, ${s.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.5)';
        ctx.fill();

        s.y -= s.speed;
        if (s.y < 0) {
          s.y = height;
          s.x = Math.random() * width;
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="cosmic-notes-bg"
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
      aria-hidden="true"
    />
  );
};

export const SkillDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  const skill: SkillNote | undefined = slug ? skillNotesData[slug] : undefined;

  // Handle previous & next navigation
  const currentIndex = slug ? skillNotesOrder.indexOf(slug) : -1;
  const prevSlug =
    currentIndex > 0
      ? skillNotesOrder[currentIndex - 1]
      : skillNotesOrder[skillNotesOrder.length - 1];
  const nextSlug =
    currentIndex < skillNotesOrder.length - 1
      ? skillNotesOrder[currentIndex + 1]
      : skillNotesOrder[0];

  const prevSkill = skillNotesData[prevSlug];
  const nextSkill = skillNotesData[nextSlug];

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${skill?.name} Notes | Shivam Singh Portfolio`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleBackToSkills = () => {
    navigate('/#skills');
    setTimeout(() => {
      const el = document.getElementById('skills');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (!skill) {
    return (
      <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <CosmicNotesCanvas />
        <div className="relative z-10 text-center max-w-md p-8 rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <Compass size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Technology Notes Not Found</h1>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            The requested skill documentation &ldquo;{slug}&rdquo; is not currently indexed in Shivam&apos;s portfolio.
          </p>
          <button
            id="back-to-portfolio-notfound"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all shadow-lg shadow-cyan-600/20"
          >
            <ArrowLeft size={16} /> Back to Portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 relative selection:bg-cyan-500/30 selection:text-cyan-200">
      <CosmicNotesCanvas />

      {/* Atmospheric radial glow behind header */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none rounded-full blur-[140px] opacity-25 z-0"
        style={{ background: skill.glowColor }}
        aria-hidden="true"
      />

      {/* Top Fixed Breadcrumb & Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020617]/85 backdrop-blur-xl transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              id="back-to-skills-header-btn"
              onClick={handleBackToSkills}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-cyan-300 hover:text-white bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 hover:border-cyan-400/60 transition-all group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              <span>Skills Hub</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">/</span>
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Developer Notes</span>
              <span className="text-slate-600">/</span>
              <span className="text-white font-medium flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: skill.textColor }}
                />
                {skill.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Previous & Next Mini Buttons */}
            <div className="hidden md:flex items-center gap-1 border border-white/10 rounded-lg p-0.5 bg-white/5">
              <Link
                to={`/skills/${prevSlug}`}
                title={`Previous: ${prevSkill?.name}`}
                className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft size={14} />
              </Link>
              <span className="text-[10px] font-mono text-slate-500 px-1">
                {currentIndex + 1}/{skillNotesOrder.length}
              </span>
              <Link
                to={`/skills/${nextSlug}`}
                title={`Next: ${nextSkill?.name}`}
                className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowRight size={14} />
              </Link>
            </div>

            <button
              id="share-note-btn"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              {copiedShare ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
              <span>{copiedShare ? 'Copied Link' : 'Share'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-24 space-y-16">
        {/* =========================================================================
            1. TECHNOLOGY HEADER
            ========================================================================= */}
        <section
          id="tech-header-section"
          className="relative rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 overflow-hidden shadow-2xl"
          style={{
            borderColor: skill.borderColor,
            boxShadow: `0 20px 50px -15px ${skill.glowColor}`,
          }}
        >
          {/* Subtle decorative grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center p-3 border shadow-inner flex-shrink-0 transition-transform duration-300 hover:scale-105"
                style={{
                  backgroundColor: skill.bgColor,
                  borderColor: skill.borderColor,
                  boxShadow: `0 8px 24px ${skill.glowColor}`,
                }}
              >
                {renderSkillIcon(skill.slug, 46)}
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-white/15 bg-white/5 text-slate-300">
                    {skill.category}
                  </span>
                  <span
                    className="text-xs font-mono px-2.5 py-0.5 rounded-full border"
                    style={{
                      borderColor: skill.borderColor,
                      color: skill.textColor,
                      backgroundColor: `${skill.textColor}12`,
                    }}
                  >
                    Tag: {skill.tag}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
                  {skill.name}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-normal leading-relaxed">
                  &ldquo;{skill.oneLiner}&rdquo;
                </p>
              </div>
            </div>

            {/* Role & Engineering Focus (No fake percentage!) */}
            <div className="flex flex-col sm:items-end justify-center border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Portfolio Engineering Role
              </span>
              <span
                className="text-sm font-semibold tracking-wide"
                style={{ color: skill.textColor }}
              >
                {skill.roleOrTier}
              </span>
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Production & Project Tested
              </span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. BRIEF SUMMARY
            ========================================================================= */}
        <section id="brief-summary-section" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <BookOpen size={18} className="text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Brief Summary & Overview
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md space-y-4 leading-relaxed text-slate-300 font-light text-base sm:text-lg">
            {skill.summary.map((paragraph, idx) => (
              <p key={idx} className="last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* =========================================================================
            3. CORE CONCEPTS
            ========================================================================= */}
        <section id="core-concepts-section" className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Layers size={18} className="text-cyan-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Core Architectural Concepts
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {skill.coreConcepts.length} Essential Pillars
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skill.coreConcepts.map((concept, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="p-5 rounded-xl border border-white/10 bg-slate-900/50 hover:bg-slate-900/80 hover:border-cyan-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">0{idx + 1}.</span>
                      {concept.title}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/5 shrink-0">
                      {concept.subtitle}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {concept.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
                  {concept.keyPoints.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-400">
                      <span
                        className="w-1 h-1 rounded-full shrink-0"
                        style={{ backgroundColor: skill.textColor }}
                      />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            4. IMPORTANT SYNTAX / CODE EXAMPLES
            ========================================================================= */}
        <section id="code-examples-section" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Terminal size={18} className="text-cyan-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Important Syntax & Code Examples
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Interactive Reference Snippets
            </span>
          </div>

          <div className="space-y-6">
            {skill.codeExamples.map((snippet, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/10 bg-[#030712] overflow-hidden shadow-xl"
              >
                {/* Code Header Bar */}
                <div className="px-4 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-xs font-mono text-slate-300 font-medium">
                      {snippet.concept}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(snippet.code, idx)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check size={12} className="text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Explanation text */}
                <div className="px-5 pt-3 pb-2 text-xs sm:text-sm text-slate-300 font-light border-b border-white/5 bg-slate-900/30">
                  {snippet.description}
                </div>

                {/* Preformatted Code Block */}
                <div className="p-4 sm:p-5 overflow-x-auto bg-[#030712]/95 text-xs sm:text-sm font-mono leading-relaxed text-slate-200">
                  <pre className="selection:bg-cyan-900/60 selection:text-cyan-100">
                    <code>{snippet.code}</code>
                  </pre>
                </div>

                {/* Footer Explanation & Output */}
                <div className="px-5 py-3.5 bg-slate-950/90 border-t border-white/10 space-y-2">
                  <p className="text-xs text-slate-300 leading-normal flex items-start gap-2">
                    <span className="text-cyan-400 font-mono shrink-0">Note:</span>
                    <span>{snippet.explanation}</span>
                  </p>
                  {snippet.output && (
                    <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 font-mono text-[11px] sm:text-xs text-emerald-400/90 whitespace-pre-wrap">
                      <span className="text-slate-400 mr-2">$ Expected Output:</span>
                      {snippet.output}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            5. REAL-WORLD USE CASES
            ========================================================================= */}
        <section id="use-cases-section" className="space-y-5">
          <div className="flex items-center gap-2.5">
            <Compass size={18} className="text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Real-World Industry Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skill.realWorldUseCases.map((useCase, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/70 hover:border-cyan-500/30 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-semibold text-white">{useCase.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    {useCase.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            6. WHY I USE IT (PORTFOLIO-SPECIFIC)
            ========================================================================= */}
        <section id="why-i-use-it-section" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Sparkles size={18} className="text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Why I Use It & Portfolio Integration
            </h2>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-950/20 via-slate-900/60 to-slate-950/80 backdrop-blur-xl space-y-5">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              {skill.whyIUseIt.description}
            </p>

            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 block">
                Relevant Portfolio Applications:
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                {skill.whyIUseIt.projectConnections.map((conn, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 shrink-0" />
                    <span>{conn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. RELATED TECHNOLOGIES
            ========================================================================= */}
        <section id="related-technologies-section" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Cpu size={18} className="text-cyan-400" />
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Related Technologies & Ecosystem
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">Click to explore notes</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {skill.relatedTechnologies.map((rel, idx) => (
              <Link
                key={idx}
                to={`/skills/${rel.slug}`}
                className="p-4 rounded-xl border border-white/10 bg-slate-900/40 hover:bg-slate-900/80 hover:border-cyan-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block mb-1">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    <span>{rel.name}</span>
                    <ArrowRight size={13} className="text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  </h3>
                </div>
                <span className="text-xs text-slate-300 mt-3 font-light block line-clamp-1">
                  {rel.relation}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================================
            8. QUICK REVISION
            ========================================================================= */}
        <section id="quick-revision-section" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Bookmark size={18} className="text-cyan-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Quick Revision & Developer Cheat Sheet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Key Takeaways */}
            <div className="p-5 rounded-xl border border-emerald-500/20 bg-emerald-950/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <CheckCircle2 size={16} />
                <h3>Key Takeaways</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-light leading-relaxed">
                {skill.quickRevision.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Pitfalls */}
            <div className="p-5 rounded-xl border border-amber-500/20 bg-amber-950/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                <AlertTriangle size={16} />
                <h3>Common Pitfalls</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-light leading-relaxed">
                {skill.quickRevision.commonPitfalls.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Golden Rules */}
            <div className="p-5 rounded-xl border border-cyan-500/20 bg-cyan-950/10 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm">
                <Lightbulb size={16} />
                <h3>Golden Rules</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-light leading-relaxed">
                {skill.quickRevision.goldenRules.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. NAVIGATION (BOTTOM)
            ========================================================================= */}
        <section
          id="bottom-navigation-section"
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <button
            id="back-to-skills-footer-btn"
            onClick={handleBackToSkills}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all"
          >
            <ArrowLeft size={16} />
            <span>← Back to Skills Hub</span>
          </button>

          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3">
            <Link
              to={`/skills/${prevSlug}`}
              id="prev-skill-nav-btn"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 hover:bg-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-all"
            >
              <ArrowLeft size={14} />
              <span>Prev: {prevSkill?.name}</span>
            </Link>

            <Link
              to={`/skills/${nextSlug}`}
              id="next-skill-nav-btn"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-900/50 text-xs font-mono text-cyan-300 hover:text-white transition-all shadow-md shadow-cyan-950/30"
            >
              <span>Next: {nextSkill?.name}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
