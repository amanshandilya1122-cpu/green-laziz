/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Utensils, Star, Award, Heart } from 'lucide-react';
import { IMAGES } from '../data.ts';

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  const handleScrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 85,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-20"
    >
      {/* BACKGROUND IMAGE WITH LUXURY DARK GLOW OVERLAYS */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${IMAGES.heroBg}')`,
          }}
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blends background */}
        <div className="absolute inset-0 bg-linear-to-b from-neutral-950/70 via-neutral-950/80 to-neutral-950" />
        <div className="absolute inset-0 bg-radial-to-c from-transparent via-neutral-950/40 to-neutral-950" />
      </div>

      {/* AMBIENT FLOATING DUST/LIGHTS EFFECTS */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-400/20 blur-xs"
            style={{
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.1, 0.6, 0.1],
            }}
            transition={{
              duration: Math.random() * 5 + 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* ROYAL GOLDEN EMBLEM OVERLAY */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none hidden md:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] tracking-[0.3em] text-amber-400/60 uppercase font-mono">
            Scroll to discover
          </span>
          <div className="w-5 h-8 rounded-full border border-amber-400/30 flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
              className="w-1.5 h-1.5 rounded-full bg-amber-400"
            />
          </div>
        </motion.div>
      </div>

      {/* HERO MAIN CARD */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-25 flex flex-col items-center">
        {/* Chef Star Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 backdrop-blur-md mb-6"
        >
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-[10px] tracking-[0.25em] font-bold text-amber-300 uppercase font-mono">
            Premium Luxury Dining • Bihar
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl"
        >
          Experience the Taste of <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-amber-300 to-amber-500 leading-normal drop-shadow-md">
            Excellence
          </span>{' '}
          at <br className="hidden sm:block" />
          <span className="text-white relative">
            GREEN LAZIZ
            <span className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
          </span>
        </motion.h1>

        {/* Subheadline - Glass pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-2xl px-6 py-4 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-xs shadow-2xl"
        >
          <p className="text-stone-300 text-sm sm:text-base md:text-md tracking-[0.1em] font-medium leading-relaxed font-sans">
            <span className="text-emerald-400">Authentic Flavors</span>
            {'  '}•{'  '}
            <span className="text-amber-400">Premium Dining</span>
            {'  '}•{'  '}
            <span className="text-white">Unforgettable Experience</span>
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-book-btn"
            onClick={() => handleScrollToSection('reservation')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-4 px-9 rounded-full font-bold text-xs tracking-[0.2em] uppercase bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-lg shadow-amber-400/10 hover:shadow-amber-400/25 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-stone-950" />
            <span>Book a Table</span>
          </button>

          <button
            id="hero-menu-btn"
            onClick={() => handleScrollToSection('menu')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-4 px-9 rounded-full font-bold text-xs tracking-[0.2em] uppercase border border-emerald-500/30 text-white bg-emerald-950/20 hover:bg-emerald-900/40 backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Utensils className="w-4 h-4 text-emerald-400" />
            <span>View Menu</span>
          </button>
        </motion.div>

        {/* Micro Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-stone-400 text-xs"
        >
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Begusarai\'s Top Rated</span>
          </div>
          <div className="h-3 w-px bg-stone-800" />
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-emerald-500" />
            <span>Family & Kids Safe</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
