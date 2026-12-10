import React, { useState, useEffect } from 'react';
import {
  FileText,
  ArrowUpRight,
  Menu,
  X,
  MessageSquare,
  Search,
  Sun,
  Moon,
  Phone,
  Mail,
  Linkedin,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ theme, onToggleTheme, onOpenResume, onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/95 dark:bg-[#08090C]/95 backdrop-blur-md py-3 border-b border-slate-200 dark:border-[#1E2330] shadow-sm dark:shadow-2xl'
          : 'bg-transparent py-4 sm:py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand Logo & Avatar (Monogram T in Emerald Mint) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 focus:outline-none group cursor-pointer"
            aria-label="Tanu Chaudhary"
          >
            {/* Monogram Circle */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 via-amber-700 to-stone-900 text-white font-grotesk font-extrabold text-lg flex items-center justify-center shadow-md shadow-emerald-600/30 group-hover:scale-105 transition-transform">
              T
            </div>

            <div className="flex flex-col shrink-0">
              <span className="font-grotesk font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-none whitespace-nowrap">
                Tanu Chaudhary
              </span>
              <span className="font-sans text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 tracking-wide whitespace-nowrap">
                Business Analyst
              </span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-medium text-sm text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">

            {/* Search Button (Command Palette) */}
            <button
              onClick={onOpenCommandPalette}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-[#121620] dark:hover:bg-[#1A2030] text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 border border-slate-200 dark:border-[#1E2536] transition-colors"
              title="Search commands (⌘K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Toggle Button (Light / Dark) */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-[#121620] dark:hover:bg-[#1A2030] text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 border border-slate-200 dark:border-[#1E2536] transition-colors"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-600" />}
            </button>

            {/* Resume Button */}
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full font-sans font-semibold text-xs text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-[#121620] dark:hover:bg-[#1A2030] border border-slate-200 dark:border-[#1E2536] hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            )}

            {/* Let's talk Button in Emerald Mint */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-sans font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/30 hover:shadow-lg hover:shadow-emerald-600/40 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 text-white" />
              <span>Let's talk</span>
            </a>
          </div>

          {/* Mobile & Tablet Menu Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-[#121620] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1E2536]"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-emerald-600" />}
            </button>

            <button
              onClick={onOpenResume}
              className="p-2 rounded-full bg-slate-100 dark:bg-[#121620] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1E2536]"
              aria-label="View Resume"
            >
              <FileText className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-slate-900 dark:text-white bg-slate-100 dark:bg-[#121620] border border-slate-200 dark:border-[#1E2536]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer with Backdrop Blur and Direct Contact Channels */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Dimming Layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-[60px] bg-slate-950/60 backdrop-blur-xs z-40"
            />

            {/* Slide Down Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="lg:hidden fixed top-[60px] left-0 right-0 bg-white dark:bg-[#0B0E17] text-slate-900 dark:text-white border-b border-slate-200 dark:border-[#1E2536] px-6 py-6 shadow-2xl z-50 max-h-[calc(100vh-60px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-grotesk font-semibold text-base text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 border-b border-slate-200 dark:border-[#1E2536]/60 flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </a>
                ))}

                <div className="pt-2 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCommandPalette();
                    }}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 dark:bg-[#121620] text-slate-800 dark:text-slate-200 font-sans text-xs font-semibold rounded-full border border-slate-200 dark:border-[#1E2536] active:scale-95 transition-transform"
                  >
                    <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Search Portfolio (⌘K)</span>
                  </button>

                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-sans font-bold text-sm rounded-full shadow-lg shadow-emerald-600/30 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Let's talk</span>
                  </a>
                </div>

                {/* Direct 1-Tap Mobile Channels */}
                <div className="pt-4 border-t border-slate-200 dark:border-[#1E2536] flex items-center justify-between text-xs text-slate-500">
                  <span className="font-sans font-medium text-[11px] text-slate-500 dark:text-slate-400">Direct Contact:</span>
                  <div className="flex items-center gap-2.5">
                    <a
                      href="tel:+918931075330"
                      className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#141A29] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-all shadow-xs"
                      title="Call Tanu directly"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <a
                      href="mailto:ctanu608@gmail.com"
                      className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#141A29] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-all shadow-xs"
                      title="Email Tanu directly"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/tanu-chaudhary-380863276"
                      target="_blank"
                      rel="noreferrer"
                      className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#141A29] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-all shadow-xs"
                      title="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="https://github.com/Tanu019"
                      target="_blank"
                      rel="noreferrer"
                      className="w-9 h-9 rounded-full bg-slate-100 dark:bg-[#141A29] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white transition-all shadow-xs"
                      title="GitHub Profile"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
