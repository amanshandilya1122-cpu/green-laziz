/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Smile, Leaf, Utensils, ShieldCheck, Sparkles, Heart } from 'lucide-react';
import { STATS } from '../data.ts';

interface WhyChooseUsProps {
  isDark: boolean;
}

const getStatIcon = (iconName: string, classes: string) => {
  switch (iconName) {
    case 'Smile': return <Smile className={classes} />;
    case 'Leaf': return <Leaf className={classes} />;
    case 'Utensils': return <Utensils className={classes} />;
    case 'ShieldCheck': return <ShieldCheck className={classes} />;
    case 'Sparkles': return <Sparkles className={classes} />;
    case 'Heart': return <Heart className={classes} />;
    default: return <Sparkles className={classes} />;
  }
};

export default function WhyChooseUs({ isDark }: WhyChooseUsProps) {
  return (
    <section
      id="offers"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-neutral-950 text-white' : 'bg-white text-stone-900 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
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
              Our Promise
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
          >
            Why Customers Chose Us
          </motion.h2>

          <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Exposed daily to rigorous kitchen validations, warm local Bihar traditional values, and premium standards making us the elite choice for high-class family hosting.
          </p>
        </div>

        {/* STATS BENTO GRID */}
        <div 
          id="stats-bento-grid"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`p-6 rounded-3xl border flex flex-col items-center justify-center text-center transition-all duration-300 relative group overflow-hidden ${
                isDark
                  ? 'bg-[#0a110a]/50 border-emerald-950/40 hover:border-amber-400/40 hover:bg-[#0c140c]'
                  : 'bg-stone-50 border-stone-200/60 shadow-xs hover:border-emerald-600/30 hover:bg-white'
              }`}
              id={`stat-card-${stat.id}`}
            >
              {/* Card top edge accent gloss */}
              <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-emerald-500/0 via-amber-400/0 hover:via-amber-400/30 to-emerald-500/0 transition-all duration-300" />

              {/* Icon Container */}
              <div className={`p-4 rounded-2xl transition-transform duration-300 group-hover:scale-110 mb-4 ${
                isDark ? 'bg-emerald-950/20 text-amber-400' : 'bg-emerald-50 text-emerald-700'
              }`}>
                {getStatIcon(stat.icon, 'w-6 h-6 text-inherit')}
              </div>

              {/* Numeric value with custom letter tracking */}
              <span className={`font-serif text-2xl sm:text-3xl font-black ${
                isDark ? 'text-white group-hover:text-amber-400' : 'text-stone-900 group-hover:text-emerald-700'
              }`}>
                {stat.value}
              </span>

              {/* Labels */}
              <h3 className={`text-[10px] tracking-wider uppercase font-bold mt-1.5 ${
                isDark ? 'text-stone-300' : 'text-stone-800'
              }`}>
                {stat.label}
              </h3>
              
              <span className="text-[9px] text-stone-400/80 font-mono mt-0.5 leading-none">
                ({stat.suffix})
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
