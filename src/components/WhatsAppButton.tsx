/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageSquare, Sparkles } from 'lucide-react';

export default function WhatsAppButton() {
  const wsNumber = '+919386565123';
  const customMessage = encodeURIComponent('Hi Green Laziz! I would like to inquire about a table reservation or private catering service.');
  const whatsappUrl = `https://wa.me/${wsNumber}?text=${customMessage}`;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: 'spring' }}
      className="fixed bottom-6 right-6 z-40"
    >
      {/* Decorative pulse glow rings around the button */}
      <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" style={{ animationDuration: '3s' }} />
      
      <a
        id="floating-whatsapp-trigger"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white shadow-xl shadow-emerald-800/30 hover:shadow-emerald-500/50 hover:scale-110 active:scale-95 transition-all duration-300"
        title="Chat on WhatsApp"
        referrerPolicy="no-referrer"
      >
        <MessageSquare className="w-6 h-6 stroke-[2.5]" />
        
        {/* Spark flare tag */}
        <div className="absolute top-[-4px] right-[-4px] bg-amber-400 text-stone-900 absolute rounded-full p-0.5 border border-white dark:border-stone-950 animate-bounce">
          <Sparkles className="w-2.5 h-2.5 text-[#1b2b22] fill-[#1b2b22]" />
        </div>
      </a>
    </motion.div>
  );
}
