/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Soup, Leaf, Flame, Layers, Compass, Utensils, IceCream, Coffee, 
  Flame as Chili, Star, Check, Award
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data.ts';

interface MenuProps {
  isDark: boolean;
}

// Icon resolver for menu categories
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Sparkles': return <Sparkles className="w-4 h-4" />;
    case 'Soup': return <Soup className="w-4 h-4" />;
    case 'Leaf': return <Leaf className="w-4 h-4" />;
    case 'Feather': return <Award className="w-4 h-4" />;
    case 'Flame': return <Flame className="w-4 h-4" />;
    case 'Layers': return <Layers className="w-4 h-4" />;
    case 'Compass': return <Compass className="w-4 h-4" />;
    case 'Utensils': return <Utensils className="w-4 h-4" />;
    case 'IceCream': return <IceCream className="w-4 h-4" />;
    case 'Coffee': return <Coffee className="w-4 h-4" />;
    default: return <Utensils className="w-4 h-4" />;
  }
};

export default function Menu({ isDark }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState('starters');

  const filteredItems = MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section
      id="menu"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-neutral-950 text-white' : 'bg-white text-stone-900 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER TITLE */}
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
              Culinary Masterpieces
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
          >
            Explore Our Luxury Menu
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`text-xs sm:text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-600'}`}
          >
            Indulge in an exquisite collection of authentic royal and contemporary treats. Carefully engineered by master chefs using pure ghee, fresh local farm herbs and premium hand-ground condiments.
          </motion.p>
        </div>

        {/* HORIZONTAL SWIPING CATEGORIES TRACK */}
        <div className="mb-14 overflow-hidden">
          <div 
            id="categories-track"
            className="flex items-center gap-2.5 pb-4 overflow-x-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-amber-400/10 snap-x"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`snap-center flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 flex-shrink-0 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-amber-400 text-stone-950 shadow-md shadow-amber-400/10 scale-105'
                        : 'bg-emerald-700 text-white shadow-md shadow-emerald-800/15 scale-105'
                      : isDark
                        ? 'bg-emerald-950/25 text-stone-300 border border-emerald-900/40 hover:bg-emerald-900/40 hover:text-white'
                        : 'bg-stone-100 text-stone-600 border border-stone-200 hover:bg-stone-200 hover:text-stone-900'
                  }`}
                >
                  <span className={`${isActive ? 'text-inherit animate-pulse' : 'text-emerald-500/80 dark:text-amber-400/70'}`}>
                    {getCategoryIcon(cat.icon)}
                  </span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[10px] text-center text-stone-400/60 font-mono mt-1 block sm:hidden">
            ← Swipe to view more categories →
          </div>
        </div>

        {/* PRODUCT CARDS LIST GRID */}
        <div className="relative min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              id="menu-items-grid"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className={`group rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                    isDark
                      ? 'bg-[#0a110a]/60 border-emerald-950/40 hover:border-amber-400/40 hover:bg-[#0c140c] hover:shadow-2xl hover:shadow-black/70'
                      : 'bg-stone-50 border-stone-200/65 shadow-md shadow-stone-200/15 hover:border-emerald-600/30 hover:bg-white hover:shadow-xl hover:shadow-stone-200/40'
                  }`}
                  id={`item-${item.id}`}
                >
                  {/* FOOD CARD COVER IMAGE */}
                  <div className="relative h-56 sm:h-60 overflow-hidden w-full bg-stone-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />

                    {/* Pure vegetarian green dot indicator icon */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-emerald-500 shadow-sm">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 flex items-center justify-center p-0.5">
                        <div className="w-full h-full bg-white rounded-full" />
                      </div>
                      <span className="text-[9px] font-bold text-emerald-800 uppercase font-mono">
                        Pure Veg
                      </span>
                    </div>

                    {/* Chef Special Badge or Star mark */}
                    {item.isChefSpecial && (
                      <div className="absolute top-4 right-4 z-10 flex items-center gap-1 py-1 px-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 border border-amber-300 shadow-md">
                        <Star className="w-3 h-3 fill-stone-950 text-stone-950" />
                        <span className="text-[9px] tracking-wider font-extrabold uppercase font-mono">
                          Chef Special
                        </span>
                      </div>
                    )}

                    {/* Gradient Overlay bottom of image */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/80 to-transparent pointer-events-none" />
                    
                    {/* Floating Price label block inside image card */}
                    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-0.5 px-3 py-1.5 rounded-xl bg-emerald-950/90 text-amber-400 font-serif font-extrabold text-sm border border-amber-400/20 backdrop-blur-md">
                      <span>₹</span>
                      <span>{item.price}</span>
                    </div>
                  </div>

                  {/* FOOD CARD TEXT DESCRIPTION */}
                  <div className="p-6 flex-1 flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-serif text-lg font-extrabold tracking-wide md:text-xl transition-colors duration-200 ${
                          isDark ? 'group-hover:text-amber-400 text-white' : 'group-hover:text-emerald-700 text-stone-950'
                        }`}>
                          {item.name}
                        </h3>
                      </div>

                      <p className={`text-xs leading-relaxed font-normal ${
                        isDark ? 'text-stone-400' : 'text-stone-600'
                      }`}>
                        {item.description}
                      </p>
                    </div>

                    {/* FOOTER OF DETAIL CARD WITH UTILS */}
                    <div className="mt-5 pt-4 border-t border-stone-200/10 dark:border-stone-800/60 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className={`text-xs font-bold font-mono ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                          {item.rating || '4.8'}
                        </span>
                        <span className="text-[10px] text-stone-400/70 font-mono">(120+ reviews)</span>
                      </div>

                      {/* Taste / Spice index tag */}
                      <div className="flex items-center gap-0.5" title="Moderate Spice">
                        <Chili className="w-3 h-3 text-red-500 fill-red-500" />
                        <Chili className="w-3 h-3 text-red-500 fill-red-500" />
                        <span className="text-[10px] text-stone-400 uppercase font-mono font-medium ml-1">Spice</span>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
