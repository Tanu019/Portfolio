import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock, Mail, Phone, Linkedin, Github, FileText, ChevronRight, TrendingUp, Sliders } from 'lucide-react';
import { bioData } from '../data/projectsData';

export default function Footer({ onOpenResume }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About Me', href: '#about' },
    { label: 'What I Bring', href: '#capabilities' },
    { label: 'Featured Projects', href: '#projects' },
    { label: 'Quant Models (DCF/CCA/ARIMA)', href: '#quant-analysis' },
    { label: 'Interactive Analytics Lab', href: '#analytics-lab' },
    { label: 'Technical Toolkit', href: '#skills' },
    { label: 'Education & Track Record', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-100 dark:bg-[#070B13] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#1E293B] py-12 select-none transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-200 dark:border-[#1E293B]">
          
          {/* Brand Info & Clickable Logo */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-3 group cursor-pointer focus:outline-none"
              title="Return to top of page"
            >
              <div className="w-11 h-11 rounded-xl bg-navy text-gold font-grotesk font-extrabold text-lg flex items-center justify-center border border-gold/40 shadow-sm group-hover:scale-105 transition-transform">
                T
              </div>
              <div>
                <h4 className="font-grotesk font-extrabold text-xl text-slate-900 dark:text-white tracking-tight group-hover:text-gold transition-colors">
                  Tanu Chaudhary
                </h4>
                <p className="font-sans text-xs text-gold-dark dark:text-gold font-medium">
                  Business Analyst | Financial & Data Analytics
                </p>
              </div>
            </a>

            <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm font-normal">
              Turning financial data, business intelligence, and predictive analytics into actionable business insights.
            </p>

            {/* Real-Time Status & IST Clock */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-[#223049] text-[11px] font-mono text-slate-700 dark:text-slate-300 shadow-xs">
                <Clock className="w-3.5 h-3.5 text-gold" />
                <span>{time || '12:00:00 AM'} IST</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 bg-navy text-white rounded-xl border border-gold/30 text-[11px] font-sans font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span>Targeting Business Analyst Roles</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              Site Navigation
            </h5>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-xs sm:text-sm text-slate-600 hover:text-gold-dark dark:text-slate-400 dark:hover:text-gold transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-gold group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social Links */}
          <div className="lg:col-span-4 space-y-3">
            <h5 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              Direct Contact
            </h5>
            <div className="space-y-2.5 font-sans text-xs sm:text-sm">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(bioData.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-600 hover:text-gold-dark dark:text-slate-400 dark:hover:text-gold transition-colors font-mono"
                title="Email Tanu Chaudhary via Gmail"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="truncate">{bioData.email}</span>
              </a>

              <a
                href={`tel:${bioData.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-slate-600 hover:text-gold-dark dark:text-slate-400 dark:hover:text-gold transition-colors font-mono"
                title="Call Tanu Chaudhary"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{bioData.phone}</span>
              </a>

              <div className="flex items-center gap-2.5 pt-3">
                <a
                  href={bioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white hover:bg-navy hover:text-gold dark:bg-[#111827] dark:hover:bg-navy dark:hover:text-gold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#223049] transition-all shadow-xs"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={bioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white hover:bg-navy hover:text-gold dark:bg-[#111827] dark:hover:bg-navy dark:hover:text-gold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#223049] transition-all shadow-xs"
                  title="GitHub Repositories"
                >
                  <Github className="w-4 h-4" />
                </a>

                {onOpenResume && (
                  <button
                    onClick={onOpenResume}
                    className="flex items-center gap-1.5 px-3 py-2 bg-gold hover:bg-gold-dark text-slate-950 font-bold text-xs rounded-xl transition-all shadow-xs"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-950" />
                    <span>Resume</span>
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Sub-Footer Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-500">
          <p>© {new Date().getFullYear()} Tanu Chaudhary. Built for Business Analytics & Quantitative Strategy.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-4 py-2 bg-navy hover:bg-navy-700 text-white rounded-xl font-sans text-xs font-bold transition-all border border-gold/40 cursor-pointer"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-gold" />
          </button>
        </div>

      </div>
    </footer>
  );
}
