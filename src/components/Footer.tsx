/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Mail, Phone, MapPin, Facebook, Instagram, Twitter, 
  Sparkles, ShieldCheck, Heart, Copyright, Clock 
} from 'lucide-react';
import { OPENING_HOURS } from '../data.ts';

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    setSuccessMsg(true);
    setTimeout(() => {
      setNewsEmail('');
      setSuccessMsg(false);
    }, 4000);
  };

  const menuLinks = [
    { label: 'Royal Home', href: '#home' },
    { label: 'Gourmet About', href: '#about' },
    { label: 'Luxury Menu', href: '#menu' },
    { label: 'Visual Gallery', href: '#gallery' },
    { label: 'Catering Packages', href: '#catering-events' },
    { label: 'Secure Seating', href: '#reservation' },
  ];

  return (
    <footer
      id="main-footer"
      className={`border-t select-text pt-20 pb-8 transition-colors duration-300 ${
        isDark
          ? 'bg-neutral-950 border-emerald-950/40 text-stone-300'
          : 'bg-stone-100 border-stone-200 text-stone-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* UPPER GRID COLUMN PACKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-stone-300/10 dark:border-stone-800/60">
          
          {/* COL 1: BRANDS IN BRIEF (SPAN 4) */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-linear-to-tr from-emerald-600 to-amber-500 p-0.5 overflow-hidden">
                <span className="absolute inset-0.5 bg-neutral-900 rounded-full flex items-center justify-center font-serif text-amber-400 font-bold text-xs tracking-widest">
                  GL
                </span>
              </div>
              <span className="font-serif text-lg tracking-wider font-extrabold flex items-center gap-1">
                <span className="text-emerald-500">GREEN</span>
                <span className={isDark ? 'text-amber-400' : 'text-amber-600'}>LAZIZ</span>
              </span>
            </a>

            <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              The standard of luxury family hosting in Begusarai, Bihar. We present authentic Indian dishes, rich Paneer recipes, and traditional Saffron Dum Biryanis, in an exquisitely decorated, hygienic space.
            </p>

            {/* Social handles layout cards */}
            <div className="flex items-center gap-3">
              <a
                id="social-fb"
                href="#"
                className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-emerald-950 bg-emerald-950/20 text-stone-300 hover:text-amber-400'
                    : 'border-stone-200 bg-white text-stone-600 hover:text-emerald-700'
                }`}
                title="Green Laziz Facebook Profile"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                id="social-ig"
                href="#"
                className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-emerald-950 bg-emerald-950/20 text-stone-300 hover:text-amber-400'
                    : 'border-stone-200 bg-white text-stone-600 hover:text-emerald-700'
                }`}
                title="Green Laziz Instagram Page"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                id="social-tw"
                href="#"
                className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-emerald-950 bg-emerald-950/20 text-stone-300 hover:text-amber-400'
                    : 'border-stone-200 bg-white text-stone-600 hover:text-emerald-700'
                }`}
                title="Green Laziz Twitter Profile"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* COL 2: HOURLY LOGS (SPAN 3) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3 className={`text-xs font-black uppercase tracking-[0.25em] ${isDark ? 'text-white' : 'text-stone-900'}`}>
              Opening Hours
            </h3>
            <div className="space-y-3.5 pt-1">
              {OPENING_HOURS.map((oh, idx) => (
                <div key={idx} className="flex gap-2 text-xs">
                  <Clock className={`w-4 h-4 text-emerald-500/80 mt-0.5 flex-shrink-0`} />
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-stone-200' : 'text-stone-800'}`}>{oh.days}</p>
                    <p className={`text-[11px] mt-0.5 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{oh.hours}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COL 3: NAVIGATION CHEAT SHEET (SPAN 2) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h3 className={`text-xs font-black uppercase tracking-[0.25em] ${isDark ? 'text-white' : 'text-stone-900'}`}>
              Quick Exploration
            </h3>
            <ul className="space-y-2.5 pt-1 text-xs">
              {menuLinks.map((ml) => (
                <li key={ml.href}>
                  <a
                    href={ml.href}
                    className={`hover:underline block leading-normal font-medium transition-colors ${
                      isDark ? 'text-stone-400 hover:text-amber-400' : 'text-stone-600 hover:text-emerald-700'
                    }`}
                  >
                    {ml.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: NEWSLETTER INCENTIVE (SPAN 3) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3 className={`text-xs font-black uppercase tracking-[0.25em] ${isDark ? 'text-white' : 'text-stone-900'}`}>
              The Royal Dispatch
            </h3>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Subscribe to unlock periodic event vouchers, secret weekend chef coupons, and festive catering invitations directly.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1">
              <div className="relative">
                <input
                  type="email"
                  id="newsletter-email-input"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Your luxury email box"
                  className={`w-full py-3 pl-3.5 pr-10 rounded-xl text-xs font-medium outline-hidden transition-all duration-300 ${
                    isDark
                      ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80'
                      : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700'
                  }`}
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="absolute inset-y-0 right-0 px-3.5 text-emerald-500 hover:text-amber-400 transition-colors cursor-pointer"
                  title="Subscribe to Newsletter"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <AnimatePresence>
                {successMsg && (
                  <motion.div
                    id="news-success-indicator"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="flex items-center gap-1.5 p-2 bg-emerald-500/10 text-emerald-500 rounded-lg text-[10px] font-bold uppercase tracking-wider"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Welcome to the Elite List!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* LOWER SECTION: COPYRIGHT METADATA */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-500 font-mono tracking-wider gap-4">
          <div className="flex items-center gap-1 select-none">
            <Copyright className="w-3.5 h-3.5" />
            <span>2026 GREEN LAZIZ Luxury Restaurant. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Designed in honor of Bihar\'s premier hospitality code</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}
