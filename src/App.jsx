import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectShowcase from './components/ProjectShowcase';
import FinancialQuantSection from './components/FinancialQuantSection';
import AnalyticsLab from './components/AnalyticsLab';
import TechnicalSkillsSection from './components/TechnicalSkillsSection';
import ExperienceEducationSection from './components/ExperienceEducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import NotFound from './components/NotFound';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  // 404 Route Detection
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path !== '/' && path !== '' && !path.endsWith('/index.html');
    }
    return false;
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setIsNotFound(path !== '/' && path !== '' && !path.endsWith('/index.html'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Smooth scroll to hash anchor on mount or hashchange
  useEffect(() => {
    const scrollToHash = () => {
      if (typeof window !== 'undefined' && window.location.hash) {
        const id = window.location.hash.replace('#', '');
        const el = document.getElementById(id);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth' });
          }, 150);
        }
      }
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  // Theme state: defaults to dark matching Deep Navy aesthetic
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      return 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Global keyboard shortcut listener for Command Palette (Ctrl+K / Cmd+K or '/')
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Top scroll progress indicator in Antique Gold & Navy
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isNotFound) {
    return (
      <NotFound
        onGoHome={() => {
          window.history.pushState(null, '', '/');
          setIsNotFound(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenResume={() => setResumeOpen(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#080B11] text-slate-900 dark:text-white font-sans selection:bg-navy selection:text-gold transition-colors duration-200 relative overflow-x-hidden max-w-full w-full">
      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-gold to-gold-light z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* SECTION 1: HERO */}
      <Hero
        onExploreWork={() => scrollToSection('projects')}
        onConnect={() => scrollToSection('contact')}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* SECTION 2: ABOUT ME */}
      <AboutSection onOpenResume={() => setResumeOpen(true)} />

      {/* SECTION 3: WHAT I BRING TO THE TABLE (Ranked 1-6) */}
      <SkillsSection />

      {/* SECTION 4: FEATURED PROJECTS (Filterable) */}
      <ProjectShowcase 
        onSelectProjectFromParent={(proj) => setSelectedModalProject(proj)}
        externalSelectedProject={selectedModalProject}
      />

      {/* SECTION 5: FINANCIAL & QUANTITATIVE ANALYSIS (DCF / CCA / ARIMA Deep Dives) */}
      <FinancialQuantSection />

      {/* SECTION 6: INTERACTIVE ANALYTICS LAB (Live Simulators) */}
      <AnalyticsLab />

      {/* SECTION 7: TECHNICAL SKILLS TOOLKIT */}
      <TechnicalSkillsSection />

      {/* SECTION 8: EDUCATION, EXPERIENCE & LEADERSHIP */}
      <ExperienceEducationSection />

      {/* SECTION 9: CONTACT & RECRUITER CONNECT */}
      <ContactSection onOpenResume={() => setResumeOpen(true)} />

      {/* Footer */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Global Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Global Command Palette Spotlight Search (Ctrl + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={(proj) => {
          setSelectedModalProject(proj);
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}
