import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  BarChart3, 
  Database, 
  LineChart, 
  Cpu, 
  Briefcase, 
  CheckCircle2, 
  Search,
  Code2,
  Layers
} from 'lucide-react';
import { technicalSkillsStructured } from '../data/projectsData';

export default function TechnicalSkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Competencies', icon: Layers },
    { id: 'financialModeling', name: 'Financial Valuation', icon: TrendingUp },
    { id: 'businessIntelligence', name: 'Business Intelligence', icon: BarChart3 },
    { id: 'programmingAnalytics', name: 'SQL & Data Analytics', icon: Database },
    { id: 'predictiveAnalytics', name: 'Predictive & Statistics', icon: LineChart },
    { id: 'aiMachineLearning', name: 'Applied AI & Tech', icon: Cpu },
    { id: 'businessAnalysis', name: 'Business Analysis', icon: Briefcase }
  ];

  const getFilteredCategories = () => {
    if (activeCategory === 'all') {
      return Object.entries(technicalSkillsStructured);
    }
    return Object.entries(technicalSkillsStructured).filter(([key]) => key === activeCategory);
  };

  const iconMap = {
    TrendingUp,
    BarChart3,
    Database,
    LineChart,
    Cpu,
    Briefcase
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Section 7 // Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-grotesk font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical & Analytical Toolkit
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A comprehensive, evidence-backed matrix across corporate finance, business intelligence, database analytics, and predictive modeling.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-navy text-white shadow-md border border-gold/40 ring-1 ring-gold/30'
                    : 'bg-slate-100 dark:bg-[#121A2B] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-gold' : 'text-slate-400'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Structured Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getFilteredCategories().map(([key, domain]) => {
            const DomainIcon = iconMap[domain.icon] || Layers;
            return (
              <div
                key={key}
                className="bg-[#FAF8F5] dark:bg-[#0F1523] border border-slate-200 dark:border-[#223049] rounded-2xl p-6 hover:border-gold/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#202C42]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center border border-gold/30 shrink-0">
                        <DomainIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-grotesk font-bold text-base text-slate-900 dark:text-white">
                        {domain.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    {domain.skills.map((skill) => (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between">
                          <span className="font-sans font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 group-hover:text-gold transition-colors">
                            {skill.name}
                          </span>
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                            skill.level === 'Expert' || skill.level === 'Advanced'
                              ? 'bg-gold/15 text-gold-dark dark:text-gold border border-gold/30'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}>
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#1E2A40] flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Verified Competency</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

