import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Users, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { bioData } from '../data/projectsData';

export default function ExperienceEducationSection() {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-[#0B101B] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Section 8 // Background & Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-grotesk font-extrabold tracking-tight text-slate-900 dark:text-white">
            Education, Experience & Leadership
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            A balanced foundation spanning commerce, business analytics, hands-on internships, and certified professional workshops.
          </p>
        </div>

        {/* Dual Grid: Education & Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* COLUMN 1: EDUCATION */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-[#223049]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center border border-gold/30">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-grotesk font-bold text-xl text-slate-900 dark:text-white">
                  Academic Credentials
                </h3>
                <p className="text-xs text-slate-500 font-mono">Formal Degrees & Specializations</p>
              </div>
            </div>

            <div className="space-y-4">
              {bioData.education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6 hover:border-gold/40 transition-all shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold">
                        {edu.period}
                      </span>
                      <h4 className="text-lg font-grotesk font-bold text-slate-900 dark:text-white mt-1">
                        {edu.degree}
                      </h4>
                      <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mt-0.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>{edu.institution}</span>
                        {edu.board && <span className="text-xs text-slate-400">({edu.board})</span>}
                      </div>
                    </div>

                    {edu.grade && (
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-[#182338] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 self-start">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-[#1A2538] pt-3">
                    <strong className="text-slate-700 dark:text-slate-300">Focus Areas:</strong> {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: WORK EXPERIENCE */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-[#223049]">
              <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center border border-gold/30">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-grotesk font-bold text-xl text-slate-900 dark:text-white">
                  Internship Experience
                </h3>
                <p className="text-xs text-slate-500 font-mono">Hands-on Industry Practice</p>
              </div>
            </div>

            <div className="space-y-4">
              {bioData.experience.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6 hover:border-gold/40 transition-all shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-burgundy dark:text-[#EFA4AD]">
                        {exp.period}
                      </span>
                      <h4 className="text-lg font-grotesk font-bold text-slate-900 dark:text-white mt-1">
                        {exp.role}
                      </h4>
                      <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mt-0.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono uppercase tracking-wider font-bold bg-gold/10 text-gold-dark dark:text-gold border border-gold/30 self-start">
                      {exp.type}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 dark:border-[#1A2538] pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Strip: Certifications & Leadership */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-slate-200 dark:border-[#223049]">
          {/* Certifications */}
          <div className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-gold" />
              <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white">
                Verified Certifications
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {bioData.certifications.map((cert, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753]">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{cert.name}</div>
                  <div className="text-[11px] font-mono text-slate-500 mt-0.5 flex justify-between">
                    <span>{cert.issuer}</span>
                    <span className="text-gold font-semibold">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Activities */}
          <div className="bg-white dark:bg-[#101726] border border-slate-200 dark:border-[#202E46] rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-gold" />
              <h4 className="font-grotesk font-bold text-base text-slate-900 dark:text-white">
                Leadership & Campus Activities
              </h4>
            </div>
            <div className="space-y-3">
              {bioData.leadership.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{item.activity}</div>
                    <div className="text-[11px] font-mono text-slate-500">{item.organization}</div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-gold-dark dark:text-gold px-2 py-0.5 bg-gold/10 rounded">
                    {item.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

