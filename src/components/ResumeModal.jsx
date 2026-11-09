import React, { useRef } from 'react';
import { X, Printer, Mail, Phone, Linkedin, Github, ExternalLink, Download } from 'lucide-react';
import { bioData } from '../data/projectsData';

export default function ResumeModal({ isOpen, onClose }) {
  const resumeRef = useRef(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-white dark:bg-[#101726] text-slate-900 dark:text-white rounded-2xl border border-slate-200 dark:border-[#223049] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Action Bar */}
        <div className="bg-slate-100 dark:bg-[#0B101B] px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-[#1E293B] shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase bg-gold/15 text-gold-dark dark:text-gold border border-gold/30 px-3 py-1 rounded-md font-bold">
              Official Verified Resume
            </span>
            <span className="font-grotesk font-semibold text-sm tracking-wide text-slate-700 dark:text-slate-200 hidden sm:inline">
              Tanu Chaudhary — Business Analyst
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gold hover:bg-gold-dark text-slate-950 rounded-xl font-sans text-xs font-bold transition-all shadow-xs"
            >
              <Printer className="w-3.5 h-3.5 text-slate-950" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-[#1E293B] dark:hover:bg-[#2A3852] text-slate-800 dark:text-white rounded-lg font-sans text-xs font-bold transition-all"
              aria-label="Close Resume Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Content */}
        <div ref={resumeRef} className="overflow-y-auto p-6 sm:p-10 space-y-7 bg-white dark:bg-[#0B101B] text-slate-900 dark:text-white print:p-0 print:bg-white print:text-black">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-[#1E293B] pb-6 print:border-gray-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/profile.jpg"
                  alt="Tanu Chaudhary"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-[center_15%] border-2 border-gold/40 shadow-md shrink-0 print:border-gray-400"
                />
                <div>
                  <h1 className="font-grotesk font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white print:text-black tracking-tight">
                    Tanu Chaudhary
                  </h1>
                  <p className="font-sans text-sm sm:text-base font-semibold text-gold-dark dark:text-gold print:text-gray-800 mt-1">
                    Business Analyst | Financial & Data Analytics
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end text-xs font-sans text-slate-600 dark:text-slate-300 print:text-gray-800 space-y-1 font-mono">
                <a
                  href={`mailto:${bioData.email}`}
                  className="flex items-center gap-1.5 hover:text-gold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold print:text-black" /> {bioData.email}
                </a>
                <a
                  href={`tel:${bioData.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-1.5 hover:text-gold transition-colors font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-gold print:text-black" /> {bioData.phone}
                </a>

                <div className="flex items-center gap-3 pt-1">
                  <a href={bioData.linkedin} target="_blank" rel="noreferrer" className="text-gold hover:underline flex items-center gap-1">
                    <Linkedin className="w-3 h-3" /> LinkedIn
                  </a>
                  <a href={bioData.github} target="_blank" rel="noreferrer" className="text-gold hover:underline flex items-center gap-1">
                    <Github className="w-3 h-3" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-2 print:bg-gray-100 print:text-black font-mono">
              Professional Summary
            </h3>
            <p className="font-sans text-sm text-slate-700 dark:text-slate-300 print:text-gray-900 leading-relaxed font-normal">
              MBA Business Analytics student with hands-on experience in data cleaning, business reporting, dashboard development, market research, and AI-enabled web applications. Skilled in Advanced Excel, Power BI, Tableau, Python, SQL, and LLM-based tools. Passionate about translating business requirements and data into clear insights that support operational and strategic decisions.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-3 print:bg-gray-100 print:text-black font-mono">
              Education
            </h3>
            <div className="space-y-3">
              {bioData.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-sm border-b border-slate-100 dark:border-[#1E293B] pb-2 last:border-b-0 print:border-gray-200">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white print:text-black">{edu.degree}</span>
                    <span className="text-slate-600 dark:text-slate-300 block sm:inline sm:ml-2">— {edu.institution}</span>
                    {edu.grade && <span className="text-xs font-mono font-bold text-gold-dark dark:text-gold sm:ml-2">({edu.grade})</span>}
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-500 shrink-0 mt-1 sm:mt-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Internship Experience */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-3 print:bg-gray-100 print:text-black font-mono">
              Internship Experience
            </h3>
            <div className="space-y-4">
              {bioData.experience.map((exp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div>
                      <span className="font-bold text-base text-slate-900 dark:text-white print:text-black">{exp.role}</span>
                      <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 print:text-gray-700 sm:ml-2">— {exp.company}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-gold-dark dark:text-gold print:text-gray-800">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-slate-700 dark:text-slate-300 print:text-gray-800 space-y-1 pl-1 font-normal">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Core Projects from Resume */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-3 print:bg-gray-100 print:text-black font-mono">
              Key Projects
            </h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#223049]">
                <div className="font-bold text-slate-900 dark:text-white flex justify-between">
                  <span>CaseCraft MBA | Business Simulation Platform</span>
                  <span className="font-mono text-xs text-gold">Live App</span>
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">Tools: Python, Antigravity, Supabase, Claude LLM, GitHub</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Contributed to the development and testing of an MBA business simulation platform featuring multi-stage business cases, real-time analytics, and scoring.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#223049]">
                <div className="font-bold text-slate-900 dark:text-white flex justify-between">
                  <span>SwiftKart | BI & SQL Assistant</span>
                  <span className="font-mono text-xs text-gold">Live App</span>
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">Tools: FastAPI, DuckDB, Groq, LLMs, SQL Pipelines</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Built an AI database assistant that converts natural language questions into database queries, helps debug syntax errors, and outputs tabular and dynamic charts.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#223049]">
                <div className="font-bold text-slate-900 dark:text-white flex justify-between">
                  <span>Cancer Sakhi | Healthcare Companion</span>
                  <span className="font-mono text-xs text-gold">Live App</span>
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">Tools: Python, Supabase, Claude LLM, UI/UX Design, GitHub</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Designed user interface and supported launch of an AI-powered multilingual assistant for breast cancer awareness and early detection education in India.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-3 print:bg-gray-100 print:text-black font-mono">
              Skills Breakdown
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-[#151F33] rounded-xl border border-slate-200 dark:border-[#223049]">
                <span className="font-bold text-slate-900 dark:text-white block mb-1">Technical Tools</span>
                <p className="text-slate-600 dark:text-slate-300">Power BI, Tableau, Advanced Excel, Python (Pandas), SQL, MS Office, GenAI, LLMs</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#151F33] rounded-xl border border-slate-200 dark:border-[#223049]">
                <span className="font-bold text-slate-900 dark:text-white block mb-1">Business & Analytics</span>
                <p className="text-slate-600 dark:text-slate-300">Data Cleaning, Dashboard Development, Business Reporting, Market Research, Data Storytelling</p>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#151F33] rounded-xl border border-slate-200 dark:border-[#223049]">
                <span className="font-bold text-slate-900 dark:text-white block mb-1">Leadership & Soft Skills</span>
                <p className="text-slate-600 dark:text-slate-300">Communication, Problem Solving (MECE), Design Thinking, Team Collaboration, Agile Sprint Cadence</p>
              </div>
            </div>
          </div>

          {/* Certifications & Leadership */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-2 font-mono">
                Certifications
              </h3>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                {bioData.certifications.map((c, i) => (
                  <li key={i}>• {c.name} — <span className="font-mono text-slate-500">{c.issuer}</span></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#151F33] px-3 py-1.5 border-l-4 border-gold mb-2 font-mono">
                Leadership & Activities
              </h3>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                {bioData.leadership.map((l, i) => (
                  <li key={i}>• {l.activity} ({l.role}, {l.organization})</li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
