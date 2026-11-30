import React from 'react';
import { 
  Mail, 
  Linkedin, 
  Github, 
  ArrowUpRight, 
  FileText, 
  Sparkles,
  TrendingUp,
  BarChart3,
  LineChart,
  Database,
  GraduationCap,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onExploreWork, onConnect, onOpenResume }) {
  const quantitativeHighlights = [
    { number: '5-Year DCF', label: 'Unlisted Valuation Model', sub: 'WACC 13.2% | g 5.5%' },
    { number: 'CCA Multiple', label: 'Relative Pharma Peer Benchmark', sub: 'Implied +75.5% Upside' },
    { number: '1,235 Days', label: 'ARIMA Time-Series Sample', sub: 'ADF Tested | R² = 0.994' },
    { number: '₹4.8M+ BI', label: 'Retail Revenue Tracked', sub: 'DAX & Star Schema Models' }
  ];

  return (
    <section id="hero" className="relative min-h-0 bg-[#FAF8F5] dark:bg-[#080B11] text-slate-900 dark:text-white overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20 flex flex-col justify-center transition-colors duration-200 border-b border-slate-200 dark:border-[#1E293B]">
      
      {/* Background ambient lighting in Navy & Antique Gold */}
      <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-gold/10 dark:bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-navy/10 dark:bg-navy/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Positioning & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6"
          >
            {/* Academic & Target Role Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-white text-xs font-mono font-semibold tracking-wide border border-gold/40">
                <GraduationCap className="w-3.5 h-3.5 text-gold" />
                <span>MBA Business Analytics</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-burgundy/10 text-burgundy dark:bg-burgundy/30 dark:text-[#EFA4AD] text-xs font-mono font-semibold">
                B.Com (Hons) CGPA 7.51
              </span>
            </div>

            {/* Name and Positioning */}
            <div>
              <h1 className="font-grotesk font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-slate-900 dark:text-white">
                Tanu Chaudhary
              </h1>
              <p className="font-grotesk font-semibold text-lg sm:text-xl text-gold-dark dark:text-gold mt-2">
                Data Analyst | Financial Modeling & Business Intelligence
              </p>
            </div>

            {/* Professional Positioning Statement */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] shadow-xs">
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-gold/15 text-gold-dark dark:text-gold mt-0.5 shrink-0 border border-gold/30">
                  <Sparkles className="w-4 h-4" />
                </div>
                <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  "Turning financial models, SQL data extraction, and executive business intelligence into actionable commercial insights."
                </p>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#financial-models"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-gold hover:bg-gold-dark text-slate-950 font-sans font-bold text-sm rounded-xl shadow-md transition-all hover:scale-[1.02]"
              >
                <TrendingUp className="w-4 h-4 text-slate-950" />
                <span>Financial Models</span>
                <ArrowUpRight className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-navy hover:bg-navy-700 text-white font-sans font-bold text-sm rounded-xl shadow-lg border border-gold/40 hover:border-gold transition-all"
              >
                <span>Analytics Projects</span>
              </a>

              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-3.5 bg-white dark:bg-[#121A2B] hover:bg-slate-100 dark:hover:bg-[#1A253C] text-slate-800 dark:text-slate-200 font-sans font-semibold text-sm rounded-xl border border-slate-200 dark:border-slate-700 transition-all shadow-xs"
                >
                  <FileText className="w-4 h-4 text-gold" />
                  <span>Resume</span>
                </button>
              )}
            </div>

            {/* Follow & Direct Connect */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <span className="font-sans text-xs font-semibold text-slate-500 dark:text-slate-400">
                Direct Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/in/tanu-chaudhary-380863276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#111827] hover:bg-navy hover:text-gold dark:hover:bg-navy dark:hover:text-gold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex items-center justify-center transition-all shadow-xs"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/Tanu019"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#111827] hover:bg-navy hover:text-gold dark:hover:bg-navy dark:hover:text-gold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex items-center justify-center transition-all shadow-xs"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="mailto:ctanu608@gmail.com"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#111827] hover:bg-navy hover:text-gold dark:hover:bg-navy dark:hover:text-gold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 flex items-center justify-center transition-all shadow-xs"
                  title="Email ctanu608@gmail.com"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Portrait in Deep Navy / Warm Arch */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col items-center justify-center relative"
          >
            {/* Concentric subtle gold rings */}
            <div className="absolute w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] rounded-full border border-gold/20 dark:border-gold/15 pointer-events-none -z-0" />
            <div className="absolute w-[430px] h-[430px] sm:w-[500px] sm:h-[500px] rounded-full border border-navy/10 dark:border-navy/30 pointer-events-none -z-0" />

            {/* Sculpted Arch Backdrop */}
            <div className="w-[260px] sm:w-[310px] h-[350px] sm:h-[420px] bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 dark:from-[#1B263B] dark:via-[#111827] dark:to-[#080B11] rounded-t-full rounded-b-[48px] overflow-hidden relative shadow-2xl flex items-end justify-center z-10 border-2 border-gold/40 shadow-navy/20">
              <img 
                src="/profile.jpg" 
                alt="Tanu Chaudhary — Business Analyst" 
                className="w-full h-full object-cover object-[center_12%] scale-105 hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-400/20 dark:from-[#080B11] to-transparent pointer-events-none" />
            </div>

            <div className="mt-4 flex flex-col items-center gap-1 z-10">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                Scroll to Explore
              </span>
            </div>
          </motion.div>

          {/* Right Column: Key Recruiter Quantitative Highlights */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-3 flex justify-center lg:justify-end w-full"
          >
            <div className="flex flex-col gap-3 w-full max-w-[320px] sm:max-w-[340px] lg:max-w-[250px]">
              {quantitativeHighlights.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-[#101726] rounded-2xl py-3.5 px-4 sm:px-5 border border-slate-200/90 dark:border-[#202E46] shadow-xs flex flex-col items-start justify-center transition-all duration-300 hover:border-gold/60 hover:shadow-md hover:-translate-y-0.5 group"
                >
                  <span className="font-grotesk font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight group-hover:text-gold-dark dark:group-hover:text-gold transition-colors font-mono">
                    {stat.number}
                  </span>
                  <span className="font-sans text-xs text-slate-800 dark:text-slate-200 font-semibold mt-0.5 leading-snug">
                    {stat.label}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 mt-0.5">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
