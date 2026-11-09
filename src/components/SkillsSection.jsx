import React from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  Database, 
  FileSpreadsheet, 
  Briefcase, 
  Cpu, 
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { motion } from 'framer-motion';
import { coreCapabilitiesRanked } from '../data/projectsData';

export default function SkillsSection() {
  const iconMap = {
    '01': TrendingUp,
    '02': BarChart3,
    '03': Database,
    '04': FileSpreadsheet,
    '05': Briefcase,
    '06': Cpu
  };

  return (
    <section id="capabilities" className="py-20 sm:py-24 bg-slate-50 dark:bg-[#0B101B] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Section 3 // Core Competencies Ranked</span>
          </div>
          <h2 className="font-grotesk font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight">
            What I Bring to the Table
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A ranked breakdown of core business analytics strengths, institutional finance tools, and practical execution deliverables.
          </p>
        </div>

        {/* 6 Ranked Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreCapabilitiesRanked.map((item, idx) => {
            const Icon = iconMap[item.rank] || TrendingUp;
            return (
              <motion.div
                key={item.rank}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group shadow-xs hover:shadow-lg"
              >
                <div>
                  {/* Top Rank Badge & Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#1D2A40]">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-extrabold text-gold-dark dark:text-gold px-2.5 py-1 bg-gold/10 rounded-lg border border-gold/30">
                        #{item.rank}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        {item.priority}
                      </span>
                    </div>

                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#182338] text-slate-700 dark:text-slate-300 group-hover:bg-navy group-hover:text-gold flex items-center justify-center transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-grotesk font-bold text-lg text-slate-900 dark:text-white mt-4 group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    {item.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tools Strip */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1A2538] flex flex-wrap gap-1.5">
                    {item.tools.map(tool => (
                      <span key={tool} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#161F33] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Deliverables Tag */}
                <div className="mt-6 pt-3 border-t border-slate-100 dark:border-[#1A2538] flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Deliverables: {item.deliverables.slice(0, 2).join(', ')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-gold transition-colors shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
