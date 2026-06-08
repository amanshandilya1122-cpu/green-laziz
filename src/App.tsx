/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Menu from './components/Menu.tsx';
import Gallery from './components/Gallery.tsx';
import SpecialOffers from './components/SpecialOffers.tsx';
import WhyChooseUs from './components/WhyChooseUs.tsx';
import Testimonials from './components/Testimonials.tsx';
import CateringEvents from './components/CateringEvents.tsx';
import Reservation from './components/Reservation.tsx';
import Footer from './components/Footer.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';

export default function App() {
  // Use signature luxury dark mode as default matching black/emerald/gold request
  const [isDark, setIsDark] = useState(true);

  // Toggle theme action
  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  // Synchronise body styles on mount and state change
  useEffect(() => {
    const rootElement = document.documentElement;
    if (isDark) {
      rootElement.classList.add('dark');
      document.body.style.backgroundColor = '#050C08'; // Premium Obsidian Green-Black
      document.body.style.color = '#E4EBE7';
    } else {
      rootElement.classList.remove('dark');
      document.body.style.backgroundColor = '#FAF9F5'; // Fine warm Alabaster / Ivory
      document.body.style.color = '#1B2B22';
    }
  }, [isDark]);

  // Inject structural JSON-LD Schema markup for local SEO of restaurant
  useEffect(() => {
    const schemaObj = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "GREEN LAZIZ",
      "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      "url": window.location.origin,
      "telephone": "+919386565123",
      "priceRange": "₹₹",
      "servesCuisine": ["North Indian", "Tandoori Special", "Chinese", "Biryani Collection"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kachahari Road, Tilak Nagar",
        "addressLocality": "Begusarai",
        "addressRegion": "Bihar",
        "postalCode": "851101",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "25.418241",
        "longitude": "86.126435"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "11:00",
          "closes": "23:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday", "Sunday"],
          "opens": "10:30",
          "closes": "23:30"
        }
      ],
      "menu": `${window.location.origin}/#menu`,
      "acceptsReservations": "true"
    };

    // Locate or create schema element
    const existingScript = document.getElementById('g-laziz-seo-schema');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(schemaObj);
    } else {
      const script = document.createElement('script');
      script.id = 'g-laziz-seo-schema';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div 
      id="app-root-container" 
      className={`min-h-screen relative font-sans transition-colors duration-300 ${
        isDark ? 'bg-[#050C08] text-[#E4EBE7]' : 'bg-[#FAF9F5] text-[#1B2B22]'
      }`}
    >
      {/* Dynamic luxury top promo strip */}
      <div 
        id="top-promo-ribbon"
        className={`text-center py-2 px-4 text-[10px] tracking-[0.2em] font-extrabold uppercase select-none ${
          isDark 
            ? 'bg-emerald-950 text-amber-400 border-b border-emerald-900/50' 
            : 'bg-emerald-800 text-white shadow-xs'
        }`}
      >
        🌟 Royal Kitty Parties, Celebrations & Catering Booking is open for June • call to reserve!
      </div>

      {/* Primary header navbar block */}
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      {/* Main viewport panels */}
      <main id="main-content">
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Menu isDark={isDark} />
        <Gallery isDark={isDark} />
        <SpecialOffers isDark={isDark} />
        <WhyChooseUs isDark={isDark} />
        <Testimonials isDark={isDark} />
        <CateringEvents isDark={isDark} />
        <Reservation isDark={isDark} userEmail="dbhoteljames@gmail.com" />
      </main>

      {/* Complete descriptive footer */}
      <Footer isDark={isDark} />

      {/* Floating utility channels */}
      <WhatsAppButton />
    </div>
  );
}
