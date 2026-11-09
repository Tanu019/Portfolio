import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink,
  FileText,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { bioData } from '../data/projectsData';

export default function ContactSection({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(bioData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(bioData.phone.replace(/\s+/g, ''));
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details on your inquiry or opportunity';
    } else if (formData.message.trim().length < 5) {
      newErrors.message = 'Message must be at least 5 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildEmailDraft = () => {
    const subject = `Inquiry for Tanu Chaudhary from ${formData.name.trim()}`;
    const body = `Hi Tanu,\n\n${formData.message.trim()}\n\n---\nSender Details:\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(bioData.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${bioData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return { gmailUrl, mailtoUrl };
  };

  const handleQuickSend = (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    const { gmailUrl } = buildEmailDraft();
    const newWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = gmailUrl;
    }

    setSubmitted(true);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#FAF8F5] dark:bg-[#080B11] text-slate-900 dark:text-white relative border-t border-slate-200 dark:border-[#1E293B] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold-dark dark:text-gold text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Section 9 // Recruiter & Professional Connect</span>
          </div>
          <h2 className="font-grotesk font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight">
            Let's Connect
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
            Open to full-time Business Analyst roles, Financial Analyst engagements, and quantitative data strategy opportunities.
          </p>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6 bg-white dark:bg-[#101726] rounded-2xl border border-slate-200 dark:border-[#202E46] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-grotesk font-extrabold text-2xl text-slate-900 dark:text-white mb-2">
                Fastest way to reach out
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                Whether you're hiring for an analytics team, evaluating quantitative case studies, or looking for an analyst who can bridge finance and code.
              </p>

              {/* Clickable Direct Email Box */}
              <div className="p-4 bg-slate-50 dark:bg-[#151F33] hover:border-gold/50 rounded-xl border border-slate-200 dark:border-[#263753] flex items-center justify-between gap-3 mb-4 transition-colors">
                <a 
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(bioData.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 overflow-hidden group flex-1"
                  title="Click to compose email in Gmail"
                >
                  <div className="p-2.5 bg-navy text-gold rounded-xl shrink-0 border border-gold/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="font-sans text-[11px] text-slate-500 dark:text-slate-400 block group-hover:text-gold transition-colors">
                      Direct Email (Click to Open in Gmail)
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate block group-hover:text-gold transition-colors">
                      {bioData.email}
                    </span>
                  </div>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-navy hover:bg-navy-700 text-gold font-sans text-xs font-bold rounded-lg transition-all shrink-0 border border-gold/30"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clickable Direct Phone Box */}
              <div className="p-4 bg-slate-50 dark:bg-[#151F33] hover:border-gold/50 rounded-xl border border-slate-200 dark:border-[#263753] flex items-center justify-between gap-3 mb-6 transition-colors">
                <a 
                  href={`tel:${bioData.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 overflow-hidden group flex-1"
                  title="Click to call Tanu Chaudhary"
                >
                  <div className="p-2.5 bg-navy text-gold rounded-xl shrink-0 border border-gold/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="font-sans text-[11px] text-slate-500 dark:text-slate-400 block group-hover:text-gold transition-colors">
                      Phone Number (Click to Call)
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate block group-hover:text-gold transition-colors">
                      {bioData.phone}
                    </span>
                  </div>
                </a>

                <button
                  onClick={handleCopyPhone}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-[#1C273C] text-slate-800 dark:text-white font-sans text-xs font-bold rounded-lg transition-all shrink-0"
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <a
                  href={bioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#151F33] hover:border-gold/60 rounded-xl border border-slate-200 dark:border-[#263753] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-gold" />
                    <div>
                      <span className="font-grotesk font-bold text-xs text-slate-900 dark:text-white block group-hover:text-gold transition-colors">LinkedIn</span>
                      <span className="font-sans text-[11px] text-slate-500">Connect</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-gold transition-colors" />
                </a>

                <a
                  href={bioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#151F33] hover:border-gold/60 rounded-xl border border-slate-200 dark:border-[#263753] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-slate-700 dark:text-slate-300 group-hover:text-gold transition-colors" />
                    <div>
                      <span className="font-grotesk font-bold text-xs text-slate-900 dark:text-white block group-hover:text-gold transition-colors">GitHub</span>
                      <span className="font-sans text-[11px] text-slate-500">Repositories</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-gold transition-colors" />
                </a>
              </div>
            </div>

            {onOpenResume && (
              <div className="pt-4 border-t border-slate-200 dark:border-[#1E293B]">
                <button
                  onClick={onOpenResume}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-dark text-slate-950 font-bold text-sm shadow-md transition-all"
                >
                  <FileText className="w-4 h-4 text-slate-950" />
                  <span>Download / Print Official Resume</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-6 bg-white dark:bg-[#101726] rounded-2xl border border-slate-200 dark:border-[#202E46] p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-grotesk font-extrabold text-2xl text-slate-900 dark:text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                Prefills a formatted draft directly in your preferred email client with one click.
              </p>

              <form onSubmit={handleQuickSend} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-gold"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. rahul@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-gold"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    Opportunity / Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Tanu, we are looking for a Business Analyst to work with our analytics team..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151F33] border border-slate-200 dark:border-[#263753] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-gold resize-none"
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-navy hover:bg-navy-700 text-white font-bold text-sm rounded-xl shadow-md transition-all border border-gold/40"
                >
                  <Send className="w-4 h-4 text-gold" />
                  <span>Send Message via Gmail</span>
                </button>
              </form>

              {submitted && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Draft generated! Your email client has opened with your message ready to send.</span>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
