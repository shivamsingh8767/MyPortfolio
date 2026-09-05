import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SkillDetailPage } from './components/SkillDetailPage';

// Smooth hash scrolling for internal navigation
const ScrollManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  return null;
};

// Main Single-Page Portfolio Home View
const PortfolioHome: React.FC = () => {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <BrowserRouter>
      <ScrollManager />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative min-h-screen cinematic-bg text-zinc-100 selection:bg-blue-600/30 selection:text-blue-200 overflow-x-hidden"
      >
        {/* Subtle living atmospheric background motion (gentle drift, safe for all users) */}
        {!shouldReduceMotion && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 25, 0, -20, 0],
                y: [0, -20, 15, -10, 0],
              }}
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-1/4 -left-48 w-[600px] h-[600px] bg-blue-600/[0.04] rounded-full blur-[160px] will-change-transform"
            />
            <motion.div
              animate={{
                x: [0, -30, 0, 25, 0],
                y: [0, 25, -20, 15, 0],
              }}
              transition={{
                duration: 26,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 2,
              }}
              className="absolute bottom-1/3 -right-48 w-[650px] h-[650px] bg-indigo-600/[0.04] rounded-full blur-[170px] will-change-transform"
            />
          </div>
        )}

        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="/skills/:slug" element={<SkillDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </BrowserRouter>
  );
}

