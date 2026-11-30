import React, { useRef } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';
import { bioData } from '../data/projectsData';

export default function ResumeModal({ isOpen, onClose }) {
  const resumeRef = useRef(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 lg:p-8 overflow-y-auto bg-slate-950/75 dark:bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-[#0F141F] text-slate-900 dark:text-white rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[96vh] sm:max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Action Bar */}
        <div className="bg-slate-100 dark:bg-[#0A0F17] px-3.5 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[10px] sm:text-[11px] uppercase bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md font-bold">
              Official Resume
            </span>
            <span className="font-grotesk font-semibold text-xs sm:text-sm tracking-wide text-slate-700 dark:text-slate-200 hidden sm:inline">
              Tanu Chaudhary — Business Analyst
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="/downloads/Tanu_Chaudhary_Resume.pdf"
              download="Tanu_Chaudhary_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-sans text-xs font-bold transition-all shadow-xs"
              title="Download original PDF resume"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-sans text-xs font-bold transition-all shadow-xs"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-white" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-sans transition-all ml-0.5"
              aria-label="Close Resume Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Content */}
        <div 
          ref={resumeRef} 
          className="overflow-y-auto p-4 sm:p-10 space-y-5 sm:space-y-6 bg-white dark:bg-[#0A0F17] text-slate-900 dark:text-white print:p-8 print:bg-white print:text-black font-sans"
        >
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-5 print:border-gray-400">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <img 
                  src="/profile.jpg" 
                  alt="Tanu Chaudhary" 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-[center_15%] border-2 border-slate-300 shadow-md shrink-0 print:border-gray-400 print:hidden"
                />
                <div>
                  <h1 className="font-grotesk font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 dark:text-white print:text-black tracking-tight uppercase">
                    Tanu Chaudhary
                  </h1>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 print:text-gray-700 mt-0.5">
                    Aspiring Business Analyst • MBA in Business Analytics
                  </p>
                  <p className="font-sans text-xs text-slate-600 dark:text-slate-400 print:text-gray-700 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>+91 8931075330</span>
                    <span className="text-slate-300 dark:text-slate-700 print:text-gray-400">•</span>
                    <span>ctanu608@gmail.com</span>
                    <span className="text-slate-300 dark:text-slate-700 print:text-gray-400">•</span>
                    <span>Akbarpur, Uttar Pradesh</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-row sm:flex-col items-start sm:items-end flex-wrap gap-2 sm:gap-1 text-xs font-sans">
                <a 
                  href={bioData.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1 print:text-gray-800"
                >
                  <Linkedin className="w-3 h-3" />
                  <span>linkedin.com/in/tanu-chaudhary-380863276</span>
                </a>
                <a 
                  href={bioData.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1 print:text-gray-800"
                >
                  <Github className="w-3 h-3" />
                  <span>github.com/Tanu019</span>
                </a>
                <a 
                  href={bioData.portfolioUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1 print:text-gray-800"
                >
                  <Globe className="w-3 h-3" />
                  <span>tanu-chuadhary-portfolio</span>
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2 print:bg-gray-100 print:text-black">
              Professional Summary
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-900 leading-relaxed font-normal">
              {bioData.summary}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2 print:bg-gray-100 print:text-black">
              Education
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              {bioData.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-slate-200 dark:border-slate-800/80 pb-1.5 last:border-b-0 print:border-gray-200">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white print:text-black">{edu.degree}</span>
                    <span className="text-slate-600 dark:text-slate-300 print:text-gray-700 ml-1.5">— {edu.institution}</span>
                  </div>
                  {edu.period && (
                    <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 print:text-gray-800 shrink-0 mt-0.5 sm:mt-0">
                      {edu.period}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2.5 print:bg-gray-100 print:text-black">
              Experience
            </h3>
            <div className="space-y-4">
              {bioData.experience.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div>
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white print:text-black">{exp.company}</span>
                      <span className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 print:text-gray-800 ml-2">| {exp.role}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 print:text-gray-700">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800 space-y-1 pl-1 font-normal">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2.5 print:bg-gray-100 print:text-black">
              Projects
            </h3>
            <div className="space-y-4">
              {(bioData.resumeProjects || []).map((proj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white print:text-black">{proj.title}</span>
                      <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 print:text-gray-600">| {proj.category}</span>
                    </div>
                  </div>
                  <p className="font-sans text-xs text-emerald-600 dark:text-emerald-400 print:text-gray-700 font-medium">
                    <span className="font-bold">Tools:</span> {proj.tools}
                  </p>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800 space-y-1 pl-1 font-normal">
                    {proj.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2 print:bg-gray-100 print:text-black">
              Skills
            </h3>
            <div className="space-y-1.5 text-xs sm:text-sm font-sans">
              <p className="text-slate-700 dark:text-slate-300 print:text-gray-900">
                <span className="font-bold text-slate-900 dark:text-white print:text-black">Technical:</span>{' '}
                {bioData.skillsCategorized?.technical}
              </p>
              <p className="text-slate-700 dark:text-slate-300 print:text-gray-900">
                <span className="font-bold text-slate-900 dark:text-white print:text-black">Business & Analytics:</span>{' '}
                {bioData.skillsCategorized?.businessAnalytics}
              </p>
              <p className="text-slate-700 dark:text-slate-300 print:text-gray-900">
                <span className="font-bold text-slate-900 dark:text-white print:text-black">Soft Skills:</span>{' '}
                {bioData.skillsCategorized?.softSkills}
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2 print:bg-gray-100 print:text-black">
              Certifications
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-900 leading-relaxed font-sans">
              {bioData.certifications.map((c) => `${c.name} – ${c.issuer}`).join(' | ')}
            </p>
          </div>

          {/* Leadership & Activities */}
          <div>
            <h3 className="font-grotesk font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white bg-slate-100 dark:bg-[#111827] px-3 py-1.5 border-l-4 border-emerald-600 dark:border-emerald-400 mb-2 print:bg-gray-100 print:text-black">
              Leadership & Activities
            </h3>
            <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-gray-800 space-y-1 pl-1 font-normal">
              {(bioData.leadership || []).map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
