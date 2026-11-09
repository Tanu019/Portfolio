import React from 'react';
import { 
  GraduationCap, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  Sparkles,
  Compass,
  Lightbulb
} from 'lucide-react';
import { motion } from 'framer-motion';
import { bioData } from '../data/projectsData';

export default function AboutSection({ onOpenResume }) {
  const pillars = [
    {
      num: '01',
      title: 'Commercial Prudence',
      desc: 'Protecting unit contribution margins, working capital, and cash runway before blindly accelerating top-line growth.'
    },
    {
      num: '02',
      title: 'Quantitative Rigor',
      desc: 'Validating every strategic hypothesis with cleaned SQL datasets, DCF & CCA financial models, and econometric stationarity testing.'
    },
    {
      num: '03',
      title: 'Executive Clarity',
      desc: 'Synthesizing millions of rows into interactive Power BI cockpits and concise C-suite recommendations that drive action.'
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-white dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200 dark:border-[#202E46] gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Section 2 // Executive Profile</span>
            </div>
            <h2 className="font-grotesk font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight">
              About Tanu Chaudhary
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md md:text-right leading-relaxed">
              Bridging academic commerce foundations with modern MBA business analytics and automated data engineering.
            </p>

            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy hover:bg-navy-700 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-gold/40 shadow-xs self-start md:self-auto"
              >
                <FileText className="w-4 h-4 text-gold" />
                <span>View Official Resume</span>
              </button>
            )}
          </div>
        </div>

        {/* Narrative & Positioning Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Personal Narrative & Journey */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FAF8F5] dark:bg-[#101726] rounded-2xl border border-slate-200 dark:border-[#202E46] p-6 sm:p-8 space-y-4">
              <h3 className="font-grotesk font-bold text-xl sm:text-2xl text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold" />
                <span>Data-Driven Decision Making & Valuation Strategy</span>
              </h3>
              
              {bioData.fullBio.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200 dark:border-[#1C273C] flex flex-wrap gap-2 text-xs font-mono font-medium">
                <span className="px-3 py-1 bg-white dark:bg-[#151F33] text-slate-800 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-700">
                  Sandip University MBA
                </span>
                <span className="px-3 py-1 bg-white dark:bg-[#151F33] text-slate-800 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-700">
                  B.Com (Hons) CGPA 7.51
                </span>
                <span className="px-3 py-1 bg-gold/15 text-gold-dark dark:text-gold rounded-lg border border-gold/30 font-bold">
                  Target: Business Analyst
                </span>
              </div>
            </div>

            {/* Target Roles Strip */}
            <div className="p-5 rounded-2xl bg-navy text-white border border-gold/30">
              <div className="text-xs font-mono uppercase tracking-wider text-gold mb-2">
                Target Role Alignment
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono font-semibold">
                {bioData.targetRoles.map(role => (
                  <div key={role} className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200">
                    {role}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3 Core Methodological Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Core Methodological Pillars
            </span>

            {pillars.map((pillar) => (
              <div
                key={pillar.num}
                className="bg-[#FAF8F5] dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-5 hover:border-gold/50 transition-all shadow-xs group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-gold-dark dark:text-gold px-2 py-0.5 rounded bg-gold/10 border border-gold/20">
                    Pillar {pillar.num}
                  </span>
                  <Lightbulb className="w-4 h-4 text-slate-400 group-hover:text-gold transition-colors" />
                </div>
                <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white mt-2">
                  {pillar.title}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
