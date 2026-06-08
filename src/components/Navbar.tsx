/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, Sun, Moon, Sparkles, Phone } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Special Offers', href: '#offers' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Reservation', href: '#reservation' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active link detection
      const sections = navLinks.map(link => document.getElementById(link.href.slice(1)));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].href.slice(1));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 85,
        behavior: 'smooth',
      });
      setIsOpen(false);
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#060D09]/95 border-b border-emerald-950/40 backdrop-blur-md shadow-lg shadow-black/10 py-3'
            : 'bg-white/95 border-b border-stone-200/40 backdrop-blur-md shadow-lg shadow-stone-800/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* LOGO */}
        <a
          id="nav-logo"
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2 group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-tr from-emerald-600 to-amber-500 p-0.5 overflow-hidden shadow-md shadow-emerald-900/15">
            <span className="absolute inset-0.5 bg-neutral-900 rounded-full flex items-center justify-center font-serif text-amber-400 font-bold text-sm tracking-widest">
              GL
            </span>
          </div>
          <div>
            <span className="font-serif text-lg tracking-wider font-extrabold flex items-center gap-1">
              <span className="text-emerald-500">GREEN</span>
              <span className={isDark ? 'text-amber-400' : 'text-amber-600'}>LAZIZ</span>
            </span>
            <div className="text-[9px] tracking-[0.25em] text-stone-400 uppercase font-mono font-medium -mt-1 flex items-center gap-1">
              <span>Fine Dining</span>
              <Sparkles className="w-2 h-2 text-amber-400 animate-pulse" />
            </div>
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    id={`nav-link-${link.href.slice(1)}`}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative text-xs uppercase tracking-widest font-semibold transition-colors duration-200 ${
                      isActive
                        ? isDark
                          ? 'text-amber-400'
                          : 'text-emerald-700'
                        : isDark
                          ? 'text-stone-300 hover:text-white'
                          : 'text-stone-600 hover:text-emerald-800'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className={`absolute -bottom-1 left-0 w-full h-0.5 rounded-full ${
                          isDark ? 'bg-amber-400' : 'bg-emerald-600'
                        }`}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="h-4 w-px bg-stone-300/20 dark:bg-stone-700/40" />

          {/* Theme Switcher & Call Button */}
          <div className="flex items-center gap-4">
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              className={`p-2 rounded-full border transition-all duration-300 ${
                isDark
                  ? 'border-emerald-950 bg-emerald-950/20 text-amber-400 hover:bg-emerald-900/40'
                  : 'border-stone-200 bg-stone-100 text-stone-800 hover:bg-stone-200'
              }`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              id="nav-call-btn"
              href="tel:+919386565123"
              className={`hidden xl:flex items-center gap-2 py-2 px-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 ${
                isDark
                  ? 'bg-linear-to-r from-emerald-600 to-emerald-700 text-white shadow-md shadow-emerald-950/40'
                  : 'bg-emerald-700 text-white shadow-md shadow-emerald-800/15 hover:bg-emerald-800'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 93865 65123</span>
            </a>
          </div>
        </nav>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            id="mobile-theme-toggle"
            onClick={onToggleTheme}
            className={`p-2 rounded-full border transition-all duration-200 ${
              isDark
                ? 'border-emerald-950 bg-emerald-950/20 text-amber-400'
                : 'border-stone-200 bg-stone-100 text-stone-800'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            id="mobile-nav-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-full border transition-all duration-200 ${
              isDark
                ? 'border-emerald-950 bg-emerald-950/20 text-emerald-400 hover:text-amber-400'
                : 'border-stone-200 bg-stone-100 text-emerald-800 hover:text-emerald-900'
            }`}
          >
            {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`lg:hidden w-full overflow-hidden border-t mt-3 ${
              isDark
                ? 'bg-[#060D09] border-emerald-950/50'
                : 'bg-white border-stone-200'
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <ul className="space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        id={`mob-link-${link.href.slice(1)}`}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`block py-3 px-4 rounded-lg text-sm font-semibold tracking-wider uppercase transition-colors ${
                          isActive
                            ? isDark
                              ? 'bg-emerald-950/30 text-amber-400 border-l-2 border-amber-400'
                              : 'bg-emerald-50 text-emerald-700 border-l-2 border-emerald-600'
                            : isDark
                              ? 'text-stone-300 hover:bg-emerald-950/10 hover:text-white'
                              : 'text-stone-600 hover:bg-stone-50 hover:text-emerald-800'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4 px-4 border-t border-stone-300/10 dark:border-stone-700/20">
                <a
                  id="mobile-nav-call"
                  href="tel:+919386565123"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                    isDark
                      ? 'bg-linear-to-r from-emerald-600 to-emerald-700 text-white'
                      : 'bg-emerald-700 text-white'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  <span>Call to Reserve: +91 9386565123</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
