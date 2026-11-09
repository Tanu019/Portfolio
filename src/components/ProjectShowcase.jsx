import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Download, 
  FileSpreadsheet, 
  Sparkles, 
  Terminal, 
  Bot, 
  TrendingUp, 
  CheckCircle2, 
  Layers, 
  Database,
  BarChart3,
  LineChart,
  Briefcase,
  Users,
  Compass,
  FolderKanban
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';

export default function ProjectShowcase({ onSelectProjectFromParent, externalSelectedProject }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');

  // Exact 5 categories requested by user + ALL
  const categories = [
    { id: 'ALL', label: 'All Projects', count: projectsData.length },
    { id: 'FINANCE', label: 'Financial Analysis', count: projectsData.filter(p => p.showcaseCategory === 'Financial Analysis').length },
    { id: 'BI', label: 'Business Intelligence', count: projectsData.filter(p => p.showcaseCategory === 'Business Intelligence').length },
    { id: 'PREDICTIVE', label: 'Predictive Analytics', count: projectsData.filter(p => p.showcaseCategory === 'Predictive Analytics').length },
    { id: 'AI', label: 'AI & Business Solutions', count: projectsData.filter(p => p.showcaseCategory === 'AI & Business Solutions').length },
    { id: 'ANALYTICS', label: 'Business Analytics', count: projectsData.filter(p => p.showcaseCategory === 'Business Analytics').length },
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'FINANCE') return p.showcaseCategory === 'Financial Analysis';
    if (filter === 'BI') return p.showcaseCategory === 'Business Intelligence';
    if (filter === 'PREDICTIVE') return p.showcaseCategory === 'Predictive Analytics';
    if (filter === 'AI') return p.showcaseCategory === 'AI & Business Solutions';
    if (filter === 'ANALYTICS') return p.showcaseCategory === 'Business Analytics';
    return true;
  });

  const activeModalProject = selectedProject || externalSelectedProject;

  return (
    <section 
      id="projects" 
      className="py-20 sm:py-24 bg-[#FAF8F5] dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200 overflow-hidden"
    >
      {/* Ambient background accents */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold/10 dark:bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-navy/10 dark:bg-navy/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#202E46]">
            
            {/* Title & Description */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold mb-3">
                <FolderKanban className="w-3.5 h-3.5" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Section 4 // Empirical Case Studies & Applications
                </span>
              </div>

              <h2 className="font-grotesk font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight">
                Featured Projects
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                Filterable showcase of institutional valuation models, interactive BI dashboards, econometric forecasting, and deployed AI assistants.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="shrink-0 w-full md:w-auto">
              <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 bg-slate-200/70 dark:bg-[#111827] rounded-2xl border border-slate-300/80 dark:border-[#223049] overflow-x-auto no-scrollbar flex-nowrap whitespace-nowrap shadow-xs">
                {categories.map((cat) => {
                  const isActive = filter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setFilter(cat.id)}
                      className={`relative px-3.5 sm:px-4 py-2 rounded-xl font-sans text-xs font-semibold tracking-wide transition-all duration-200 shrink-0 flex items-center gap-1.5 select-none ${
                        isActive
                          ? 'text-white font-bold'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeProjectFilter"
                          className="absolute inset-0 bg-navy dark:bg-navy-800 rounded-xl shadow-md border border-gold/40"
                          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                      <span 
                        className={`relative z-10 text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                          isActive 
                            ? 'bg-gold text-slate-950 font-bold' 
                            : 'bg-slate-300 dark:bg-[#1A253A] text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Projects Grid: 3-Column Clean Card Layout */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-white hover:bg-slate-50/90 dark:bg-[#101726] dark:hover:bg-[#131D30] rounded-2xl border border-slate-200 dark:border-[#202E46] hover:border-gold/60 p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold text-gold-dark dark:text-gold uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#161F33] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                      {project.highlightBadge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-grotesk font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>

                  {project.subtitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 font-mono">
                      {project.subtitle}
                    </p>
                  )}

                  {/* Concise Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-3 leading-relaxed">
                    {project.shortDesc}
                  </p>

                  {/* Clean Feature / Tool Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools?.slice(0, 3).map((tool, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#161F33] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-[#1C273C] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold">
                    {project.metrics[0]?.value}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.fileUrl && (
                      <a
                        href={project.fileUrl}
                        download={project.fileName || true}
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-mono font-bold px-3 py-1 bg-gold text-slate-950 rounded-lg hover:bg-gold-dark transition-all flex items-center gap-1 shadow-xs"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-mono font-bold px-3 py-1 bg-navy text-white rounded-lg hover:bg-navy-700 transition-all flex items-center gap-1 shadow-xs border border-gold/40"
                      >
                        <ExternalLink className="w-3 h-3 text-gold" />
                        <span>Live</span>
                      </a>
                    )}

                    <span className="text-xs font-semibold text-slate-500 group-hover:text-gold transition-colors flex items-center gap-1">
                      Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Details Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          isOpen={!!activeModalProject}
          onClose={() => {
            setSelectedProject(null);
            if (onSelectProjectFromParent) onSelectProjectFromParent(null);
          }}
        />
      )}
    </section>
  );
}
