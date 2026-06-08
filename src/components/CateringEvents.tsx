/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Gift, Sparkles, Check, Users, Shield, Utensils, Award } from 'lucide-react';
import { BUFFET_PACKAGES } from '../data.ts';

interface CateringEventsProps {
  isDark: boolean;
}

export default function CateringEvents({ isDark }: CateringEventsProps) {
  
  const handleScrollToInquiry = (packageName: string) => {
    // Jump to reservation form and fill in special request nicely
    const reservationSection = document.getElementById('reservation');
    const requestInput = document.getElementById('res-special-request') as HTMLTextAreaElement;
    const guestsInput = document.getElementById('res-guests') as HTMLInputElement;

    if (reservationSection) {
      window.scrollTo({
        top: reservationSection.offsetTop - 85,
        behavior: 'smooth',
      });
      
      // Auto populate fields
      if (requestInput) {
        requestInput.value = `Hi we would like to inquire about the luxury buffet package: ${packageName}. Please give us custom pricing options.`;
      }
      if (guestsInput) {
        guestsInput.value = '50'; // standard benchmark for events
      }
    }
  };

  const genericServices = [
    {
      title: 'Majestic Backdrop Setup',
      desc: 'Personalized flower-themes, helium cloud balloons, royal carpet walks, and customized audio-visual aids for milestones.',
      icon: Gift,
    },
    {
      title: 'Bespoke Menu Curation',
      desc: 'Our master chefs coordinate with families to map custom spices, specialized dietary plates, or customized beverages bars.',
      icon: Utensils,
    },
    {
      title: 'Dedicated White Glove Service',
      desc: 'Trained premium service staff dressed in clean uniforms offering timed hosting routines for weddings or forums.',
      icon: Award,
    },
  ];

  return (
    <section
      id="catering-events"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-[#060D09]' : 'bg-stone-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-14 items-center mb-16">
          <div className="text-left space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
              <span className={`text-xs font-bold font-mono tracking-[0.25em] uppercase ${
                isDark ? 'text-amber-400' : 'text-emerald-700'
              }`}>
                Hosting & Gatherings
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              Catering & Private <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 via-amber-400 to-amber-600">
                Celebration Services
              </span>
            </motion.h2>
          </div>

          <div className="text-left mt-4 lg:mt-0">
            <p className={`text-sm leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
              Turn your occasions into unforgettable royal epochs! Green Laziz specializes in indoor and outdoor premium high-volume catering, birthdays, kitty events, corporate dining, and custom pre-wedding hospitality sessions with custom-designed visual themes.
            </p>
          </div>
        </div>

        {/* CATERING BUFFET PACKAGES CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {BUFFET_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              id={`pkg-card-${pkg.id}`}
              className={`p-8 rounded-3xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between text-left ${
                isDark
                  ? 'bg-[#0a110a]/80 border-emerald-950 hover:border-amber-400/40 hover:bg-[#0c140c]'
                  : 'bg-white border-stone-200/80 shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Gold header tag for Emerald and Silver packages */}
              <div className={`absolute top-0 right-0 py-1.5 px-6 text-[9px] tracking-widest font-extrabold uppercase font-mono rounded-bl-2xl ${
                pkg.id === 'bf-01' 
                  ? 'bg-stone-200 text-stone-900 border-l border-b border-stone-300/10'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 border-l border-b border-amber-400/30'
              }`}>
                {pkg.id === 'bf-01' ? 'Silver Banquet' : 'Emerald Gold Favorite'}
              </div>

              <div>
                <h3 className={`font-serif text-xl sm:text-2xl font-black ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  {pkg.name}
                </h3>
                
                <p className={`text-xs mt-1 leading-normal ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                  {pkg.description}
                </p>

                {/* Big Plate Price Display Block */}
                <div className="my-6 py-4 border-y border-stone-300/10 dark:border-stone-800/40 flex items-baseline gap-2">
                  <span className={`text-3xl sm:text-4xl font-serif font-black ${isDark ? 'text-amber-400' : 'text-emerald-700'}`}>
                    ₹{pkg.pricePerPlate}
                  </span>
                  <span className={`text-xs uppercase tracking-wider font-semibold ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                    per plate
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono ml-auto flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    Min guests: {pkg.minGuests}
                  </span>
                </div>

                {/* Features checklists */}
                <ul className="space-y-3">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs">
                      <div className="flex-shrink-0 p-0.5 rounded-full bg-emerald-500/10 text-emerald-500 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={isDark ? 'text-stone-300' : 'text-stone-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ACTION TRIGGER BUTTON */}
              <div className="mt-8 pt-4">
                <button
                  id={`pkg-inquiry-btn-${pkg.id}`}
                  onClick={() => handleScrollToInquiry(pkg.name)}
                  className={`w-full py-3.5 rounded-2xl font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                    isDark
                      ? 'bg-emerald-950/40 text-amber-400 border border-emerald-800/50 hover:bg-amber-400 hover:text-stone-950'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-700 hover:text-white'
                  }`}
                >
                  Book Package Inquiry
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* GENERIC SERVICES LIST */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {genericServices.map((g, idx) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl border text-left flex gap-4 ${
                  isDark
                    ? 'bg-[#0f1911]/20 border-emerald-950/30'
                    : 'bg-stone-100/30 border-stone-200/50'
                }`}
              >
                <div className={`p-3 rounded-xl h-12 w-12 flex items-center justify-center flex-shrink-0 ${
                  isDark ? 'bg-emerald-950/40 text-amber-400' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {g.title}
                  </h4>
                  <p className={`text-[11px] leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                    {g.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
