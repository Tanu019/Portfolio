import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  FileText,
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowRight,
  Sparkles,
  BarChart2,
  TrendingUp,
  Sliders,
  Compass,
  X,
  Code2,
  Briefcase,
  Layers
} from 'lucide-react';
import { projectsData, bioData } from '../data/projectsData';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenResume,
  onSelectProject
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const navigationItems = [
    {
      id: 'sec-quant',
      title: 'Section 5: Financial & Quantitative Analysis (DCF / CCA / ARIMA)',
      category: 'Quantitative Models',
      icon: TrendingUp,
      action: () => {
        document.getElementById('quant-analysis')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-lab',
      title: 'Section 6: Interactive Analytics Lab (Simulators)',
      category: 'Interactive Lab',
      icon: Sliders,
      action: () => {
        document.getElementById('analytics-lab')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-projects',
      title: 'Section 4: Filterable Featured Projects',
      category: 'Case Studies',
      icon: BarChart2,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-skills',
      title: 'Section 7: Technical & Analytical Toolkit',
      category: 'Skills',
      icon: Code2,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-exp',
      title: 'Section 8: Education, Experience & Leadership',
      category: 'Background',
      icon: Briefcase,
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-about',
      title: 'Section 2: Executive Profile & About Me',
      category: 'Profile',
      icon: Compass,
      action: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-capabilities',
      title: 'Section 3: What I Bring to the Table (Ranked 1–6)',
      category: 'Competencies',
      icon: Layers,
      action: () => {
        document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'sec-contact',
      title: 'Section 9: Recruiter Connect & Contact',
      category: 'Connect',
      icon: Mail,
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    }
  ];

  const actionItems = [
    {
      id: 'act-resume',
      title: 'View & Download Verified Resume PDF',
      category: 'Quick Action',
      icon: FileText,
      badge: 'PDF',
      action: () => {
        onClose();
        onOpenResume();
      }
    },
    {
      id: 'act-email',
      title: `Email Tanu Chaudhary (${bioData.email})`,
      category: 'Quick Action',
      icon: Mail,
      badge: 'Direct',
      action: () => {
        window.location.href = `mailto:${bioData.email}?subject=Inquiry%20for%20Tanu%20Chaudhary`;
        onClose();
      }
    },
    {
      id: 'act-phone',
      title: `Call Tanu Chaudhary (${bioData.phone})`,
      category: 'Quick Action',
      icon: Phone,
      badge: 'Direct',
      action: () => {
        window.location.href = `tel:${bioData.phone.replace(/\s+/g, '')}`;
        onClose();
      }
    },
    {
      id: 'act-linkedin',
      title: 'Open LinkedIn Profile',
      category: 'Social',
      icon: Linkedin,
      badge: 'External',
      action: () => {
        window.open(bioData.linkedin, '_blank');
        onClose();
      }
    },
    {
      id: 'act-github',
      title: 'Open GitHub Profile (@Tanu019)',
      category: 'Social',
      icon: Github,
      badge: 'External',
      action: () => {
        window.open(bioData.github, '_blank');
        onClose();
      }
    }
  ];

  const projectItems = projectsData.map((p) => ({
    id: `proj-${p.id}`,
    title: `${p.title} — ${p.subtitle || p.shortDesc}`,
    category: p.category || 'Case Studies',
    icon: Code2,
    badge: p.tools.slice(0, 2).join(', '),
    action: () => {
      onClose();
      if (onSelectProject) onSelectProject(p);
    }
  }));

  const allItems = [...projectItems, ...navigationItems, ...actionItems];

  const filteredItems = allItems.filter((item) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.badge && item.badge.toLowerCase().includes(q))
    );
  });

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#101726] text-slate-900 dark:text-white rounded-2xl border border-slate-200 dark:border-[#223049] shadow-2xl overflow-hidden flex flex-col max-h-[80vh] transition-colors"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-[#223049] bg-slate-50 dark:bg-[#0B101B]">
          <Search className="w-5 h-5 text-gold" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a project, model, skill, or section (e.g. DCF, ARIMA, SQL, Power BI)..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-slate-200 dark:bg-[#1A253A] text-slate-600 dark:text-slate-300 rounded border border-slate-300 dark:border-slate-700">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-[#1C273C] max-h-[55vh]">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No matching models, projects, or commands found for "{query}".
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${isSelected
                      ? 'bg-navy text-white shadow-xs'
                      : 'hover:bg-slate-50 dark:hover:bg-[#151F33] text-slate-700 dark:text-slate-200'
                    }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-gold text-slate-950' : 'bg-slate-100 dark:bg-[#162136] text-gold'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs sm:text-sm font-medium truncate">{item.title}</div>
                      <div className={`text-[10px] font-mono ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                        {item.category}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.badge && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${isSelected ? 'bg-white/10 text-white' : 'bg-slate-100 dark:bg-[#182338] text-slate-500'
                        }`}>
                        {item.badge}
                      </span>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-gold' : 'text-slate-400'}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-5 py-2.5 bg-slate-50 dark:bg-[#0B101B] border-t border-slate-200 dark:border-[#223049] flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Navigate with ↑ ↓ and Press ↵ to Select</span>
          <span>{filteredItems.length} results</span>
        </div>
      </div>
    </div>
  );
}
