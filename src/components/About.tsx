/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, Leaf, Flame, Shield, Glasses, UserCheck, Heart } from 'lucide-react';

interface AboutProps {
  isDark: boolean;
}

export default function About({ isDark }: AboutProps) {
  const values = [
    {
      icon: Leaf,
      title: 'Premium Ingredients',
      desc: 'We source farm-fresh vegetables and original organic spices directly daily to ensure rich flavor.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10'
    },
    {
      icon: Award,
      title: 'Master Chefs',
      desc: 'Led by seasoned culinary professionals delivering authentic recipes with a luxury fine-dining presentation.',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10'
    },
    {
      icon: Shield,
      title: 'Hygienic Kitchen',
      desc: 'Our kitchens adhere to absolute high-standard hygiene protocols with regular medical checks of hands-on staff.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Heart,
      title: 'Warm Hospitality',
      desc: 'A family-centric culture of hosting that treats every customer as royalty, inspired by Bihar\'s rich guest-honoring legacy.',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10'
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        isDark ? 'bg-[#060D09]' : 'bg-stone-50'
      }`}
    >
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 dark:bg-emerald-500/2 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 dark:bg-amber-500/2 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: AMBIENT TEXTS */}
          <div className="col-span-1 lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
              <span className={`text-xs font-bold font-mono tracking-[0.25em] uppercase ${
                isDark ? 'text-amber-400' : 'text-emerald-700'
              }`}>
                The Grand Legacy
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              Welcome to the Pinnacle of <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-amber-500">
                Gourmet Family Dining
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`leading-relaxed text-sm sm:text-base font-normal ${
                isDark ? 'text-stone-300' : 'text-stone-700'
              }`}
            >
              Established on Kachahari Road in Begusarai, <strong>GREEN LAZIZ</strong> has earned its prestige as the region\'s absolute premier dining designation. Guided by the visionary ownership of <strong>Ajay Jha</strong>, we have committed to delivering an outstanding food experience prioritizing raw taste, absolute hygiene, and royal-standard hospitality in a majestic air-conditioned space.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`leading-relaxed text-sm ${
                isDark ? 'text-stone-400' : 'text-stone-600'
              }`}
            >
              Whether you are savoring our traditional slow-cooked Dum Biryanis, enjoying spicy Paneer delights, or ordering rich desserts, every plate narrates our commitment to raw, premium craftsmanship. We serve with love, making us the perfect space for birthday milestones, family reunions, and high-profile corporate celebrations.
            </motion.p>

            {/* Founder Message signature board */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className={`p-6 rounded-2xl border flex items-start gap-4 ${
                isDark 
                  ? 'bg-emerald-950/10 border-emerald-900/30' 
                  : 'bg-white border-stone-200 shadow-xs'
              }`}
            >
              <div className="flex-shrink-0 p-2.5 rounded-xl bg-amber-400/10 text-amber-500">
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className={`text-xs font-serif italic ${isDark ? 'text-stone-300' : 'text-stone-700'}`}>
                  "At Green Laziz, we dont just serve food; we craft experiences. Keeping our kitchen perfectly hygienic and sourcing the finest premium ingredients is our oath to Begusarai."
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    Ajay Jha
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">— Founder & Owner</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: REASSURANCE METRICS & CARDS */}
          <div className="col-span-1 lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className={`p-5 rounded-2xl border transition-all duration-300 flex gap-4 text-left ${
                      isDark
                        ? 'bg-[#0a110a]/60 border-emerald-950/40 hover:border-emerald-600/40 hover:bg-[#0c140c]'
                        : 'bg-white border-stone-200/80 shadow-md shadow-stone-200/20 hover:shadow-lg'
                    }`}
                  >
                    <div className={`flex-shrink-0 p-3 h-12 w-12 rounded-xl ${v.bgColor} ${v.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className={`text-sm font-extrabold uppercase tracking-widest ${
                        isDark ? 'text-stone-100' : 'text-stone-900'
                      }`}>
                        {v.title}
                      </h4>
                      <p className={`text-xs leading-normal ${
                        isDark ? 'text-stone-400' : 'text-stone-600'
                      }`}>
                        {v.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
