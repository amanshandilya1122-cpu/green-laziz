/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gift, Tag, Copy, Check, Star } from 'lucide-react';

interface SpecialOffersProps {
  isDark: boolean;
}

export default function SpecialOffers({ isDark }: SpecialOffersProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const offers = [
    {
      id: "of-01",
      code: "LAZIZGOLD",
      title: "Royal Weekday Feast Deal",
      discount: "15% FLAT OFF",
      desc: "Valid on gourmet starters, paneer specialties and tandoor collections for orders above ₹1,499.",
      term: "Applicable Monday to Thursday | Dine-in Only",
      badge: "Most Popular"
    },
    {
      id: "of-02",
      code: "SAFFRONFEAST",
      title: "Family Sunday Celebration",
      discount: "FREE DESSERT & RAM",
      desc: "Celebrate with your family! Get a complimentary Kesari Shahi Tukda platter for bookings of 4+ members.",
      term: "Valid on all Sunday reservations | Table bookings only",
      badge: "Weekend Special"
    },
    {
      id: "of-03",
      code: "CATERGOLD",
      title: "Buffet Launch Bonus",
      discount: "FREE EVENT DECOR",
      desc: "Enjoy elegant rose-gold setups, balloon loops, and customized flower backdrops on any Buffet package booking.",
      term: "Minimum guest count: 45 | Limited to first 10 bookings",
      badge: "Exclusive Launch"
    }
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <section
      id="offers"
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
              Exclusive Vouchers
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}>
            Special Offers & Deals
          </h2>

          <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Exquisite deals tailored specifically for our beautiful patron community in Begusarai. Lock your code and claim premium hospitality rewards!
          </p>
        </div>

        {/* OFFERS CONTAINER CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6.5 rounded-3xl border transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                isDark
                  ? 'bg-neutral-950 border-emerald-950/60 hover:border-amber-400/40 shadow-xl'
                  : 'bg-white border-stone-200/80 shadow-md'
              }`}
            >
              {/* Corner badge accent */}
              <div className={`absolute top-0 right-0 py-1 px-4 text-[8px] tracking-widest font-extrabold uppercase font-mono rounded-bl-xl ${
                isDark ? 'bg-emerald-950/50 text-amber-300 border-l border-b border-emerald-900/30' : 'bg-emerald-50 text-emerald-800 border-l border-b border-emerald-200'
              }`}>
                {offer.badge}
              </div>

              <div>
                {/* Tag and icon info */}
                <div className="flex items-center gap-2 mb-4 text-emerald-500">
                  <Tag className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                  <span className={`text-xs font-black uppercase tracking-widest ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {offer.title}
                  </span>
                </div>

                {/* Big Discount Phrase */}
                <div className="mb-4">
                  <h3 className={`font-serif text-2xl font-black ${isDark ? 'text-amber-400' : 'text-emerald-700'}`}>
                    {offer.discount}
                  </h3>
                  <p className={`text-xs mt-2 leading-relaxed font-normal ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                    {offer.desc}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-stone-300/10 dark:border-stone-800/60">
                {/* Coupon Code Block */}
                <div className={`px-4 py-3 rounded-xl flex items-center justify-between border ${
                  isDark ? 'bg-[#0a0f0b] border-emerald-950' : 'bg-stone-50 border-stone-200'
                }`}>
                  <div>
                    <span className="text-[9px] text-stone-500 font-mono uppercase block">Coupon Code</span>
                    <span className={`font-mono text-xs font-bold leading-none ${isDark ? 'text-stone-200' : 'text-stone-800'}`}>
                      {offer.code}
                    </span>
                  </div>
                  
                  {/* Copy Button */}
                  <button
                    id={`copy-btn-${offer.id}`}
                    onClick={() => handleCopyCode(offer.code)}
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      copiedCode === offer.code
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : isDark ? 'text-stone-400 hover:text-white hover:bg-white/5' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                    }`}
                    title="Copy Coupon Code"
                  >
                    {copiedCode === offer.code ? (
                      <Check className="w-4 h-4 animate-scale-up" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Terms text */}
                <p className="text-[9px] text-stone-400/80 font-mono italic leading-tight text-center">
                  * {offer.term}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
