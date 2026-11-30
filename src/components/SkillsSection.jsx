import React from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  Database, 
  FileSpreadsheet, 
  ArrowUpRight,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SkillsSection() {
  const pillars = [
    {
      num: '01',
      title: 'Financial Modeling & Corporate Valuation',
      icon: TrendingUp,
      accent: 'border-gold/40 text-gold-dark dark:text-gold',
      badge: 'FINANCIAL ANALYTICS',
      desc: 'Institutional Discounted Cash Flow (DCF), Comparable Company Analysis (CCA), WACC, Enterprise Value, and 2D Sensitivity modeling for high-stakes decisions.',
      tools: ['DCF Models', 'CCA Comps', 'WACC & EV', 'Sensitivity Matrices', 'EBITDA Ratios', 'Dark Store Unit Economics'],
      deliverables: 'Executive valuation decks, scenario models, acquisition screening'
    },
    {
      num: '02',
      title: 'SQL & Database Architecture',
      icon: Database,
      accent: 'border-blue-500/40 text-blue-500',
      badge: 'DATA EXTRACTION & ETL',
      desc: 'Advanced relational database extraction, complex multi-table joins, window aggregations, schema design, and analytical data transformation pipelines.',
      tools: ['PostgreSQL', 'MySQL', 'CTEs & Subqueries', 'Window Functions', 'Data Preparation', 'Auto-Healing Pipelines'],
      deliverables: 'Normalized data marts, automated SQL reporting, ETL pipelines'
    },
    {
      num: '03',
      title: 'Business Intelligence & Dashboards',
      icon: BarChart3,
      accent: 'border-amber-500/40 text-amber-500',
      badge: 'EXECUTIVE DATA VISUALIZATION',
      desc: 'Synthesizing millions of retail and operational rows into intuitive Power BI cockpits with DAX calculations, star schema models, and profit leakage alerts.',
      tools: ['Power BI', 'DAX Measures', 'Tableau', 'Star Schema', 'KPI Scorecards', 'Margin Auditing'],
      deliverables: 'Interactive C-suite cockpits, regional sales trackers, revenue audits'
    },
    {
      num: '04',
      title: 'Econometrics & Predictive Analytics',
      icon: FileSpreadsheet,
      accent: 'border-emerald-500/40 text-emerald-500',
      badge: 'TIME-SERIES & STATISTICS',
      desc: 'Rigorous empirical statistical modeling, Augmented Dickey-Fuller (ADF) unit-root stationarity testing, and ARIMA time-series asset price forecasting.',
      tools: ['Python', 'Pandas & NumPy', 'ARIMA Forecasting', 'ADF Unit-Root Test', 'Advanced Excel', 'Pivot Tables'],
      deliverables: 'Econometric forecasts, hypothesis tests, statistical variance reports'
    }
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-slate-50 dark:bg-[#0B101B] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Analytical Stack</span>
          </div>
          <h2 className="font-grotesk font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight">
            Data Analytics & Financial Acumen
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A focused breakdown of core tools, modeling frameworks, and commercial deliverables built for high-impact decision support.
          </p>
        </div>

        {/* 4 Focused Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6 sm:p-7 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group shadow-xs hover:shadow-lg"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#1D2A40]">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-extrabold text-gold-dark dark:text-gold px-2.5 py-1 bg-gold/10 rounded-lg border border-gold/30">
                        Pillar {pillar.num}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        {pillar.badge}
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#182338] text-slate-700 dark:text-slate-300 group-hover:bg-navy group-hover:text-gold flex items-center justify-center transition-all border border-slate-200/50 dark:border-slate-800">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-grotesk font-bold text-xl text-slate-900 dark:text-white mt-5 group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {pillar.desc}
                  </p>

                  {/* Tools Grid */}
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1A2538] flex flex-wrap gap-2">
                    {pillar.tools.map(tool => (
                      <span key={tool} className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#161F33] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Deliverables */}
                <div className="mt-6 pt-3.5 border-t border-slate-100 dark:border-[#1A2538] flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="truncate pr-2">Outcome: {pillar.deliverables}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-gold transition-colors shrink-0" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
