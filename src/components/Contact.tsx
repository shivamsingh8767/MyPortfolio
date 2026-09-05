import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Calendar,
  User,
  FileText,
  MessageSquare,
  Send,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ScrollReveal } from './animations/ScrollReveal';
import { CosmicContactCanvas } from './animations/CosmicContactCanvas';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [activeFocus, setActiveFocus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('shivamsingh@example.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    // Simulate polished async submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1200);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: <Github className="w-4 h-4" />,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      name: 'X',
      url: 'https://twitter.com',
      icon: <Twitter className="w-4 h-4" />,
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: <Instagram className="w-4 h-4" />,
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com',
      icon: <Youtube className="w-4 h-4" />,
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 border-t hairline-divider overflow-hidden bg-[#020512]"
    >
      {/* High-definition Cosmic Canvas matching img 5.jpeg:
          Atmospheric Earth sunrise, luminous Moon, rocky crater ridge, and Astronaut with glowing backpack */}
      <CosmicContactCanvas className="z-0" />

      {/* --------------------------------------------------------------- */}
      {/* Sci-Fi HUD Coordinates & Quote Annotations matching img 5.jpeg */}
      {/* --------------------------------------------------------------- */}

      {/* Top Left: NEW IDEAS BRIGHTER TOMORROWS */}
      <div className="absolute top-12 left-4 sm:left-8 lg:left-14 hidden md:flex items-start gap-3 pointer-events-none z-10">
        <div className="w-[2px] h-14 bg-gradient-to-b from-blue-400/60 via-blue-500/30 to-transparent mt-0.5" />
        <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400/80 leading-relaxed uppercase">
          <div>NEW</div>
          <div>IDEAS</div>
          <div>BRIGHTER</div>
          <div>TOMORROWS</div>
        </div>
      </div>

      {/* Bottom Left: THE UNIVERSE ALWAYS CONNECTS THE RIGHT PEOPLE */}
      <div className="absolute bottom-14 left-4 sm:left-8 lg:left-14 hidden md:flex items-start gap-3 pointer-events-none z-10">
        <div className="w-[2px] h-14 bg-gradient-to-b from-blue-400/60 via-blue-500/30 to-transparent mt-0.5" />
        <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400/80 leading-relaxed uppercase">
          <div>THE UNIVERSE</div>
          <div>ALWAYS CONNECTS</div>
          <div>THE RIGHT PEOPLE</div>
        </div>
      </div>

      {/* Top Right: SAME SKY DIFFERENT DREAMS */}
      <div className="absolute top-12 right-6 sm:right-10 lg:right-16 hidden lg:flex items-start gap-3 pointer-events-none z-10 text-right">
        <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400/80 leading-relaxed uppercase">
          <div>SAME</div>
          <div>SKY</div>
          <div>DIFFERENT</div>
          <div>DREAMS</div>
        </div>
      </div>

      {/* Mid Right: EXPLORE COLLABORATE CREATE */}
      <div className="absolute top-1/2 -translate-y-4 right-6 sm:right-10 lg:right-16 hidden lg:flex items-center gap-3 pointer-events-none z-10 text-right">
        <div className="font-mono text-[10px] tracking-[0.25em] text-zinc-400/80 leading-relaxed uppercase">
          <div>EXPLORE</div>
          <div>COLLABORATE</div>
          <div>CREATE</div>
        </div>
        <div className="w-[2px] h-12 bg-gradient-to-b from-blue-400/60 via-blue-500/30 to-transparent" />
      </div>

      {/* --------------------------------------------------------------- */}
      {/* Main Content Container */}
      {/* --------------------------------------------------------------- */}
      <div className="relative z-20 max-w-6xl mx-auto">
        {/* Header matching img 5.jpeg:
            Badge: LET'S CONNECT
            Title: CONTACT ME
            Subtitle: Have an idea, a project or just want to talk about space, tech or opportunities? I'd love to hear from you. */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#071330]/70 border border-blue-400/40 text-[11px] font-mono tracking-[0.25em] uppercase text-blue-300 shadow-[0_0_20px_rgba(56,189,248,0.25)] mb-5">
              <span>LET'S CONNECT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase mb-4">
              CONTACT ME
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-zinc-300/90 font-light leading-relaxed max-w-xl mx-auto">
              Have an idea, a project or just want to talk about space, tech or opportunities? I'd love to hear from you.
            </p>
          </ScrollReveal>
        </div>

        {/* Form & Info Section Grid matching img 5.jpeg */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-16">
          {/* Left Column: Direct Coordinates Card (approx 5 cols) */}
          <ScrollReveal direction="up" delay={0.25} className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#04091a]/80 border border-blue-500/30 backdrop-blur-xl p-5 sm:p-7 flex flex-col justify-between shadow-[0_10px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(147,197,253,0.15)] relative overflow-hidden group">
              {/* Subtle blue corner bloom */}
              <div className="absolute -top-12 -left-12 w-44 h-44 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-4 sm:space-y-5">
                {/* 1. Email Row */}
                <div
                  onClick={handleCopyEmail}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-400/50 flex items-center justify-between gap-3 group/item cursor-pointer transition-all duration-200"
                  title="Click to copy email address"
                >
                  <div className="flex items-center gap-3.5 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover/item:border-blue-400/60 group-hover/item:text-blue-300 group-hover/item:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                        Email
                      </span>
                      <span className="text-xs sm:text-sm font-sans font-medium text-white truncate block">
                        shivamsingh@example.com
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {copiedEmail ? (
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/30">
                        <Check className="w-3 h-3" /> Copied
                      </span>
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/item:text-blue-300 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                    )}
                  </div>
                </div>

                {/* 2. Location Row */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-400/50 flex items-center justify-between gap-3 group/item transition-all duration-200">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover/item:border-blue-400/60 group-hover/item:text-blue-300 group-hover/item:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all shrink-0">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                        Location
                      </span>
                      <span className="text-xs sm:text-sm font-sans font-medium text-white block">
                        India
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/item:text-blue-300 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                </div>

                {/* 3. Availability Row */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-400/50 flex items-center justify-between gap-3 group/item transition-all duration-200">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover/item:border-blue-400/60 group-hover/item:text-blue-300 group-hover/item:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all shrink-0">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                        Availability
                      </span>
                      <span className="text-xs sm:text-sm font-sans font-medium text-white block">
                        Open for opportunities
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/item:text-blue-300 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                </div>
              </div>

              {/* Bottom section: Call to action text & Social Icons */}
              <div className="pt-6 sm:pt-8 mt-4 border-t border-white/[0.08]">
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-4 leading-snug">
                  Let's build something{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    amazing together.
                  </span>
                </h3>

                {/* Social icons row matching img 5.jpeg */}
                <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.05 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                      aria-label={social.name}
                      className="w-10 h-10 rounded-xl bg-[#08122c]/80 border border-blue-500/30 hover:border-blue-400 text-zinc-300 hover:text-white flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] hover:shadow-[0_0_18px_rgba(56,189,248,0.35)] transition-all cursor-pointer"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Send a Message Card (approx 7 cols) */}
          <ScrollReveal direction="up" delay={0.3} className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl bg-[#04091a]/80 border border-blue-500/30 backdrop-blur-xl p-5 sm:p-8 lg:p-9 shadow-[0_10px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(147,197,253,0.15)] relative overflow-hidden flex flex-col justify-between">
              {/* Subtle top-right ambient glow */}
              <div className="absolute -top-16 -right-16 w-52 h-52 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                {/* Header row: Send a Message + Subtitle & IDEAS -> IMPACT */}
                <div className="flex items-start justify-between gap-4 pb-5 sm:pb-6 mb-5 border-b border-white/[0.08]">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                      Send a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-light">
                      Fill out the form and I'll get back to you as soon as possible.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-blue-300/90 shrink-0 uppercase pt-1 hidden sm:inline-block">
                    IDEAS → IMPACT
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    /* Submission confirmation */
                    <motion.div
                      key="submitted-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="py-12 text-center space-y-4"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="font-display font-bold text-xl text-white">
                        Transmission Dispatched!
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-sm mx-auto leading-relaxed">
                        Thank you for reaching out. Your message has reached orbit and I will respond to your coordinates within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="mt-4 px-5 py-2 rounded-full bg-blue-600/30 border border-blue-400/40 text-xs font-mono uppercase tracking-wider text-blue-200 hover:text-white hover:bg-blue-600/50 transition-colors cursor-pointer"
                      >
                        Send Another Transmission
                      </button>
                    </motion.div>
                  ) : (
                    /* Interactive Input Form matching img 5.jpeg */
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                      {/* Row 1: Your Name & Your Email side-by-side */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Your Name */}
                        <div className="relative">
                          <div
                            className={`flex items-center rounded-xl bg-[#060d24]/60 border transition-all duration-200 px-3.5 py-3 ${
                              activeFocus === 'name'
                                ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] bg-[#081232]/80'
                                : 'border-white/[0.08] hover:border-white/[0.16]'
                            }`}
                          >
                            <User className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
                            <input
                              id="contact-name-input"
                              type="text"
                              required
                              placeholder="Your Name"
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              onFocus={() => setActiveFocus('name')}
                              onBlur={() => setActiveFocus(null)}
                              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none font-sans"
                            />
                          </div>
                        </div>

                        {/* Your Email */}
                        <div className="relative">
                          <div
                            className={`flex items-center rounded-xl bg-[#060d24]/60 border transition-all duration-200 px-3.5 py-3 ${
                              activeFocus === 'email'
                                ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] bg-[#081232]/80'
                                : 'border-white/[0.08] hover:border-white/[0.16]'
                            }`}
                          >
                            <Mail className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
                            <input
                              id="contact-email-input"
                              type="email"
                              required
                              placeholder="Your Email"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              onFocus={() => setActiveFocus('email')}
                              onBlur={() => setActiveFocus(null)}
                              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none font-sans"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2: Subject */}
                      <div className="relative">
                        <div
                          className={`flex items-center rounded-xl bg-[#060d24]/60 border transition-all duration-200 px-3.5 py-3 ${
                            activeFocus === 'subject'
                              ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] bg-[#081232]/80'
                              : 'border-white/[0.08] hover:border-white/[0.16]'
                          }`}
                        >
                          <FileText className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
                          <input
                            id="contact-subject-input"
                            type="text"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            onFocus={() => setActiveFocus('subject')}
                            onBlur={() => setActiveFocus(null)}
                            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none font-sans"
                          />
                        </div>
                      </div>

                      {/* Row 3: Your Message */}
                      <div className="relative">
                        <div
                          className={`rounded-xl bg-[#060d24]/60 border transition-all duration-200 p-3.5 ${
                            activeFocus === 'message'
                              ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.25)] bg-[#081232]/80'
                              : 'border-white/[0.08] hover:border-white/[0.16]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <MessageSquare className="w-4 h-4 text-zinc-400 mt-1 shrink-0" />
                            <textarea
                              id="contact-message-input"
                              required
                              rows={4}
                              maxLength={500}
                              placeholder="Your Message"
                              value={form.message}
                              onChange={(e) => setForm({ ...form, message: e.target.value })}
                              onFocus={() => setActiveFocus('message')}
                              onBlur={() => setActiveFocus(null)}
                              className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none resize-none font-sans min-h-[100px]"
                            />
                          </div>

                          {/* Character Counter at bottom-right matching img 5.jpeg: 0/500 */}
                          <div className="flex justify-end pt-2">
                            <span className="text-[11px] font-mono text-zinc-500">
                              {form.message.length}/500
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Error Banner */}
                      {errorMessage && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      {/* Submit Button matching img 5.jpeg:
                          Translucent bright blue button with Send Message -> and glow */}
                      <div className="pt-2">
                        <motion.button
                          id="contact-submit-btn"
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={shouldReduceMotion ? undefined : { scale: isSubmitting ? 1 : 1.015 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: isSubmitting ? 1 : 0.98 }}
                          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600/70 via-blue-500/80 to-cyan-500/70 hover:from-blue-600 hover:to-cyan-400 text-white font-mono text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 border border-blue-400/60 shadow-[0_0_30px_rgba(56,189,248,0.35)] hover:shadow-[0_0_40px_rgba(56,189,248,0.55)] transition-all duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Transmitting Message...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 text-white -rotate-12" />
                              <span>Send Message →</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Center Quote matching img 5.jpeg:
            — SAME CURIOSITY. A BRIGHTER TOMORROW. — */}
        <ScrollReveal direction="up" delay={0.35}>
          <div className="text-center pt-4">
            <div className="inline-flex items-center gap-3 text-zinc-400/80 font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase">
              <span className="w-6 sm:w-10 h-[1px] bg-zinc-600" />
              <span>SAME CURIOSITY. A BRIGHTER TOMORROW.</span>
              <span className="w-6 sm:w-10 h-[1px] bg-zinc-600" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
