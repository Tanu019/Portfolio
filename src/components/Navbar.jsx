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
  TrendingUp,
  Sliders
} from 'lucide-react';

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

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Projects', href: '#projects' },
    { name: 'Quant Analysis', href: '#quant-analysis' },
    { name: 'Analytics Lab', href: '#analytics-lab' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0B101B]/95 backdrop-blur-md py-3 border-b border-slate-200 dark:border-[#1E293B] shadow-sm'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Avatar (Monogram T in Deep Navy & Gold) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 focus:outline-none group cursor-pointer"
            aria-label="Tanu Chaudhary"
          >
            <div className="w-10 h-10 rounded-xl bg-navy text-gold font-grotesk font-extrabold text-lg flex items-center justify-center border border-gold/40 shadow-sm group-hover:border-gold transition-all">
              T
            </div>

            <div className="flex flex-col">
              <span className="font-grotesk font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-none">
                Tanu Chaudhary
              </span>
              <span className="font-sans text-[11px] text-gold-dark dark:text-gold font-semibold mt-0.5 tracking-wide">
                Business Analyst
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-medium text-xs sm:text-sm text-slate-600 hover:text-gold-dark dark:text-slate-300 dark:hover:text-gold transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Search Button (Command Palette) */}
            <button
              onClick={onOpenCommandPalette}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#151F33] dark:hover:bg-[#1F2C46] text-slate-600 hover:text-gold-dark dark:text-slate-300 dark:hover:text-gold border border-slate-200 dark:border-[#223049] transition-colors"
              title="Search commands (⌘K or Ctrl+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Theme Toggle Button (Light / Dark) */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#151F33] dark:hover:bg-[#1F2C46] text-slate-600 hover:text-gold-dark dark:text-slate-300 dark:hover:text-gold border border-slate-200 dark:border-[#223049] transition-colors"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-navy" />}
            </button>

            {/* Resume Button */}
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-sans font-semibold text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-[#151F33] border border-slate-200 dark:border-[#223049] hover:border-gold hover:text-gold-dark dark:hover:text-gold transition-all shadow-xs"
              >
                <FileText className="w-3.5 h-3.5 text-gold" />
                <span>Resume</span>
              </button>
            )}

            {/* Connect CTA */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-sans font-bold text-xs text-white bg-navy hover:bg-navy-700 transition-all shadow-md border border-gold/40"
            >
              <MessageSquare className="w-3.5 h-3.5 text-gold" />
              <span>Connect</span>
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#151F33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#223049]"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-navy" />}
            </button>

            <button
              onClick={onOpenResume}
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#151F33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#223049]"
              aria-label="View Resume"
            >
              <FileText className="w-4 h-4 text-gold" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] border border-slate-200 dark:border-[#223049]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-[#0B101B] text-slate-900 dark:text-white border-b border-slate-200 dark:border-[#1E293B] px-6 py-6 shadow-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-grotesk font-semibold text-sm text-slate-800 dark:text-slate-200 hover:text-gold py-2.5 border-b border-slate-100 dark:border-[#192233] flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-gold" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-100 dark:bg-[#151F33] text-slate-800 dark:text-slate-200 font-sans text-xs font-semibold rounded-xl border border-slate-200 dark:border-[#223049]"
              >
                <Search className="w-4 h-4 text-gold" />
                <span>Search Portfolio (⌘K or Ctrl+K)</span>
              </button>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-navy hover:bg-navy-700 text-white font-sans font-bold text-sm rounded-xl shadow-lg border border-gold/40"
              >
                <MessageSquare className="w-4 h-4 text-gold" />
                <span>Let's Talk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
