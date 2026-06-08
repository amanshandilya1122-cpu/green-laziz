/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Eye, Camera, Utensils, Heart, Gift } from 'lucide-react';
import { GALLERY_ITEMS } from '../data.ts';

interface GalleryProps {
  isDark: boolean;
}

export default function Gallery({ isDark }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'dishes' | 'dining' | 'events'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'All Photos', icon: Camera },
    { id: 'interior', label: 'Interiors', icon: Camera },
    { id: 'dishes', label: 'Signature Dishes', icon: Utensils },
    { id: 'dining', label: 'Family Dining', icon: Heart },
    { id: 'events', label: 'Celebrations', icon: Gift },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const handleOpenLightbox = (indexInCurrentFilter: number) => {
    // Find the original item in entire GALLERY_ITEMS array to locate it correctly
    const selectedItem = filteredItems[indexInCurrentFilter];
    const originalIndex = GALLERY_ITEMS.findIndex(item => item.id === selectedItem.id);
    setLightboxIndex(originalIndex);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0));
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1));
    }
  };

  return (
    <section
      id="gallery"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-[#060D09]' : 'bg-stone-50'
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
              Aesthetical Atmosphere
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-emerald-500 via-amber-500 to-emerald-600 leading-normal"
          >
            Our Gallery
          </motion.h2>

          <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Explore actual snaps of our royal emerald-themed lounges, family smiles, meticulously layered chefs specials, and candle-lit anniversary layouts.
          </p>
        </div>

        {/* MASONRY FILTER PILLS */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            const Icon = f.icon;
            return (
              <button
                key={f.id}
                id={`gal-tab-${f.id}`}
                onClick={() => setActiveFilter(f.id as any)}
                className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-amber-400 text-stone-950 shadow-md shadow-amber-400/10'
                      : 'bg-emerald-700 text-white shadow-md'
                    : isDark
                      ? 'bg-emerald-950/20 text-stone-300 border border-emerald-900/40 hover:bg-emerald-900/40'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* NATIVE MASONRY GRID USING CSS COLUMNS */}
        <div className="relative min-h-[400px]">
          <motion.div
            layout
            id="gal-masonry-wrapper"
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4 }}
                className={`break-inside-avoid rounded-2xl overflow-hidden border group cursor-pointer relative ${
                  isDark ? 'bg-emerald-950/25 border-emerald-950/40' : 'bg-white border-stone-200 shadow-xs'
                }`}
                onClick={() => handleOpenLightbox(idx)}
                id={`gal-item-${item.id}`}
              >
                {/* Image block inside column item */}
                <div className="relative overflow-hidden w-full bg-stone-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop Hover Cover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                    <div className="p-3 bg-amber-400 text-stone-950 rounded-full scale-75 group-hover:scale-100 transition-transform duration-300 mb-2">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] tracking-[0.25em] font-extrabold text-amber-400 uppercase font-mono">
                      View Ambiance
                    </span>
                  </div>
                </div>

                {/* Legend Details */}
                <div className="p-4 text-left">
                  <h3 className={`font-serif text-sm font-bold tracking-wide ${isDark ? 'text-amber-400' : 'text-emerald-800'}`}>
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-stone-400 uppercase font-mono tracking-wider mt-0.5">
                    {item.category === 'interior' ? 'Lounge Interior' : item.category === 'dining' ? 'Dining Area' : item.category === 'dishes' ? 'Signature Gourmet' : 'Celebrations / Events'}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* LIGHTBOX POPUP MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            id="lightbox-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none"
          >
            {/* Close action */}
            <button
              id="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-stone-900/80 hover:bg-stone-800 border border-white/10 text-white hover:text-amber-400 hover:scale-105 transition-all text-xs cursor-pointer z-55"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Slider window box */}
            <div className="relative max-w-5xl max-h-[75vh] flex items-center justify-center">
              
              {/* Prev control */}
              <button
                id="lightbox-prev"
                onClick={handlePrev}
                className="absolute left-[-16px] sm:left-[-40px] p-2.5 sm:p-4 rounded-full bg-stone-900/60 hover:bg-stone-800 text-white hover:text-amber-400 hover:scale-110 transition-all cursor-pointer z-55"
                title="Previous Image"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Central Active image */}
              <motion.img
                key={lightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={GALLERY_ITEMS[lightboxIndex].image}
                alt={GALLERY_ITEMS[lightboxIndex].title}
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/5 pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Next control */}
              <button
                id="lightbox-next"
                onClick={handleNext}
                className="absolute right-[-16px] sm:right-[-40px] p-2.5 sm:p-4 rounded-full bg-stone-900/60 hover:bg-stone-800 text-white hover:text-amber-400 hover:scale-110 transition-all cursor-pointer z-55"
                title="Next Image"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

            </div>

            {/* Description card beneath lightbox */}
            <motion.div
              id="lightbox-details"
              key={`desc-${lightboxIndex}`}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mt-6 max-w-xl text-center space-y-1.5"
            >
              <h3 className="font-serif text-lg font-bold text-amber-400 tracking-wide">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans px-4">
                {GALLERY_ITEMS[lightboxIndex].description}
              </p>
              <div className="inline-flex gap-2 text-[10px] font-mono uppercase text-stone-500">
                <span>Category: {GALLERY_ITEMS[lightboxIndex].category}</span>
                <span>•</span>
                <span>{lightboxIndex + 1} of {GALLERY_ITEMS.length}</span>
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
