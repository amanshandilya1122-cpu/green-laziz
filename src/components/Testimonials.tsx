/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data.ts';

interface TestimonialsProps {
  isDark: boolean;
}

export default function Testimonials({ isDark }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < REVIEWS.length - 1 ? prev + 1 : 0));
    }, 6000); // Transitions every 6s for natural readability
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev < REVIEWS.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : REVIEWS.length - 1));
  };

  return (
    <section
      id="testimonials"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDark ? 'bg-[#060D09]' : 'bg-stone-50'
      }`}
    >
      {/* Abstract light rays */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* HEADER */}
        <div className="max-w-2xl mx-auto mb-14 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
            <span className={`text-xs font-bold font-mono tracking-[0.25em] uppercase ${
              isDark ? 'text-amber-400' : 'text-emerald-700'
            }`}>
              Patron Testimonials
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}>
            Royal Experiences
          </h2>
        </div>

        {/* CAROUSEL SCREEN WRAPPER */}
        <div className="relative min-h-[300px] flex items-center justify-center py-6 px-4">
          
          {/* NAVIGATION LEFT ARROW */}
          <button
            id="testi-prev-btn"
            onClick={handlePrev}
            className={`absolute left-0 p-3 rounded-full border transition-all duration-300 hover:scale-105 active:scale-95 z-20 cursor-pointer hidden sm:block ${
              isDark
                ? 'border-emerald-950 bg-emerald-950/20 text-stone-300 hover:text-amber-400 hover:bg-emerald-900/40'
                : 'border-stone-200 bg-white text-stone-600 hover:text-emerald-700 hover:bg-stone-50'
            }`}
            title="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* CENTRAL CARD BOX */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.4 }}
              className={`w-full max-w-3xl p-8 sm:p-12 rounded-3xl border relative text-left sm:text-center flex flex-col items-center ${
                isDark
                  ? 'bg-[#0a110a]/80 border-emerald-950/50 shadow-2xl shadow-black/60'
                  : 'bg-white border-stone-200 shadow-xl shadow-stone-800/5'
              }`}
            >
              {/* Grand golden quote decoration icon */}
              <div className="absolute top-10 left-10 text-amber-500/10 pointer-events-none hidden sm:block">
                <Quote className="w-20 h-20 rotate-180" />
              </div>

              {/* Star grading system */}
              <div className="flex items-center justify-center gap-1.5 mb-6">
                {[...Array(REVIEWS[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Review Statement with large readable display font */}
              <blockquote className={`font-serif text-md sm:text-lg md:text-xl font-medium italic leading-relaxed mb-8 max-w-2xl ${
                isDark ? 'text-stone-100' : 'text-stone-800'
              }`}>
                "{REVIEWS[activeIndex].comment}"
              </blockquote>

              {/* Customer ID panel (Avatar & Description) */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full border-2 border-emerald-500 overflow-hidden shadow-md">
                    <img
                      src={REVIEWS[activeIndex].avatar}
                      alt={REVIEWS[activeIndex].name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="text-left">
                  <h4 className={`font-bold uppercase tracking-wider text-sm ${
                    isDark ? 'text-amber-400' : 'text-emerald-800'
                  }`}>
                    {REVIEWS[activeIndex].name}
                  </h4>
                  <p className="text-[10px] text-stone-400 font-mono tracking-widest font-medium uppercase mt-0.5">
                    {REVIEWS[activeIndex].designation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* NAVIGATION RIGHT ARROW */}
          <button
            id="testi-next-btn"
            onClick={handleNext}
            className={`absolute right-0 p-3 rounded-full border transition-all duration-300 hover:scale-105 active:scale-95 z-20 cursor-pointer hidden sm:block ${
              isDark
                ? 'border-emerald-950 bg-emerald-950/20 text-stone-300 hover:text-amber-400 hover:bg-emerald-900/40'
                : 'border-stone-200 bg-white text-stone-600 hover:text-emerald-700 hover:bg-stone-50'
            }`}
            title="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* DOTS TRACK INDICATORS */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              id={`testi-dot-${idx}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? isDark
                    ? 'w-6 bg-amber-400'
                    : 'w-6 bg-emerald-700'
                  : 'w-2 bg-stone-300/40 dark:bg-stone-700/60'
              }`}
              aria-label={`Go to testimonial slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
