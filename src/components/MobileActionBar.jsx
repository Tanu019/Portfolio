import React, { useState, useEffect } from 'react';
import { FileText, MessageSquare, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MobileActionBar({ onOpenResume }) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="md:hidden fixed bottom-4 inset-x-0 z-40 flex items-center justify-center pointer-events-none px-4">
      <div className="pointer-events-auto flex items-center gap-2 bg-white/92 dark:bg-[#0B0F19]/92 backdrop-blur-md border border-slate-200 dark:border-[#1E2536] p-1.5 rounded-full shadow-2xl shadow-slate-950/15 dark:shadow-black/50">
        
        {/* Quick Resume Button */}
        {onOpenResume && (
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full font-sans text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 bg-slate-100 hover:bg-slate-200/80 dark:bg-[#141A29] dark:hover:bg-[#192236] transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Resume</span>
          </button>
        )}

        {/* Quick Contact Button */}
        <a
          href="#contact"
          className="flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all shadow-md shadow-emerald-600/30"
        >
          <MessageSquare className="w-3.5 h-3.5 text-white" />
          <span>Let's talk</span>
        </a>

        {/* Scroll To Top Button (Appears when scrolled down) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="p-2 rounded-full bg-slate-100 dark:bg-[#141A29] text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
