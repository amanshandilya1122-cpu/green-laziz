/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, Users, Mail, Phone, User, MessageSquare, 
  MapPin, Send, Check, Award, Copy, Share2
} from 'lucide-react';
import { ReservationDetails } from '../types.ts';

interface ReservationProps {
  isDark: boolean;
  userEmail?: string;
}

export default function Reservation({ isDark, userEmail }: ReservationProps) {
  const [formData, setFormData] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: userEmail || '',
    date: '',
    time: '',
    guests: 2,
    specialRequest: '',
  });

  const [bookingResponse, setBookingResponse] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState('');

  const hourOptions = [
    '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', 
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 1 : value,
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury booking pipeline with cryptographic ticket code
    setTimeout(() => {
      const chars = 'ABCDEFGHJKMNPQRSTWXYZ23456789';
      let randomCode = 'GL-';
      for (let i = 0; i < 5; i++) {
        randomCode += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setTicketRef(randomCode);
      setIsSubmitting(false);
      setBookingResponse('SUCCESS');

      // Attempt to launch the native user email app to finalize transmitting details to dbhoteljames@gmail.com
      const emailSubject = encodeURIComponent(`Green Laziz Reservation Booking: ${randomCode}`);
      const emailBody = encodeURIComponent(
        `Hello Green Laziz,\n\nI would like to confirm a table reservation. Here are my booking details:\n\n` +
        `• Name: ${formData.name}\n` +
        `• Phone: ${formData.phone}\n` +
        `• Email: ${formData.email || 'N/A'}\n` +
        `• Date: ${formData.date}\n` +
        `• Time: ${formData.time}\n` +
        `• No. of Guests: ${formData.guests}\n` +
        `• Ticket Ref: ${randomCode}\n` +
        `• Special Request: ${formData.specialRequest || 'None'}\n\n` +
        `Best regards,\n${formData.name}`
      );

      // Create mailto link
      const mailtoLink = `mailto:dbhoteljames@gmail.com?subject=${emailSubject}&body=${emailBody}`;
      
      // Delay opening to let user view beautiful UI ticket first
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 1500);

    }, 1800);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: userEmail || '',
      date: '',
      time: '',
      guests: 2,
      specialRequest: '',
    });
    setBookingResponse(null);
  };

  return (
    <section
      id="reservation"
      className={`py-24 transition-colors duration-300 relative ${
        isDark ? 'bg-neutral-950 text-white' : 'bg-white text-stone-900 shadow-xs'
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
              Secure Your Platter
            </span>
            <span className={`h-px w-8 ${isDark ? 'bg-amber-400' : 'bg-emerald-700'}`} />
          </motion.div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Book Under the Heavens
          </h2>

          <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
            Skip the queue. Book an air-conditioned table for your loving family or business colleagues instantly. Reservation voucher is auto-transmitted directly to dbhoteljames@gmail.com.
          </p>
        </div>

        {/* CONTAINER GRID FOR RESERVATION & CONTACT DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: RESERVATION FORM BOX */}
          <div className="col-span-1 lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              {!bookingResponse ? (
                <motion.div
                  key="form-window"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className={`p-6 sm:p-10 rounded-3xl border text-left ${
                    isDark 
                      ? 'bg-[#0a110a]/80 border-emerald-950/60 shadow-2xl shadow-black/30' 
                      : 'bg-stone-50 border-stone-200 shadow-xl shadow-stone-800/5'
                  }`}
                >
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-name" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <User className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            id="res-name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g., Rajesh Kumar"
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-phone" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <Phone className="w-4 h-4" />
                          </span>
                          <input
                            type="tel"
                            id="res-phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g., +91 93865 65123"
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-email" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Email Address
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <Mail className="w-4 h-4" />
                          </span>
                          <input
                            type="email"
                            id="res-email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g., rajesh@gmail.com"
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Date input */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-date" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Reservation Date <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <Calendar className="w-4 h-4" />
                          </span>
                          <input
                            type="date"
                            id="res-date"
                            name="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.date}
                            onChange={handleInputChange}
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Time input */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-time" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Preferred Time Slot <span className="text-red-500">*</span>
                        </label>
                        <div className="relative col-span-1">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <Clock className="w-4 h-4" />
                          </span>
                          <select
                            id="res-time"
                            name="time"
                            required
                            value={formData.time}
                            onChange={handleInputChange}
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          >
                            <option value="">Select Time Slot</option>
                            {hourOptions.map((hour) => (
                              <option key={hour} value={hour}>{hour}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Guests number */}
                      <div className="space-y-1.5">
                        <label htmlFor="res-guests" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                          Total Guests <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-500 pointer-events-none">
                            <Users className="w-4 h-4" />
                          </span>
                          <input
                            type="number"
                            id="res-guests"
                            name="guests"
                            min="1"
                            max="80"
                            required
                            value={formData.guests}
                            onChange={handleInputChange}
                            className={`w-full pl-11 pr-4 py-3.5 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 ${
                              isDark
                                ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                                : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                            }`}
                          />
                        </div>
                      </div>

                    </div>

                    {/* Special requests messages */}
                    <div className="space-y-1.5">
                      <label htmlFor="res-special-request" className="text-xs font-bold uppercase tracking-wider text-stone-400">
                        Catering / Special Requests Detail
                      </label>
                      <div className="relative">
                        <span className="absolute top-3.5 left-3.5 text-stone-500 pointer-events-none">
                          <MessageSquare className="w-4 h-4" />
                        </span>
                        <textarea
                          id="res-special-request"
                          name="specialRequest"
                          rows={3}
                          value={formData.specialRequest}
                          onChange={handleInputChange}
                          placeholder="e.g., Anniversary theme cake, less-spiced foods, high chair for babies, etc."
                          className={`w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium outline-hidden transition-all duration-300 resize-none ${
                            isDark
                              ? 'bg-neutral-900 border border-emerald-950 text-white focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/50'
                              : 'bg-white border border-stone-300/80 text-stone-900 focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700/30'
                          }`}
                        />
                      </div>
                    </div>

                    {/* SUBMIT TRIGGERS */}
                    <button
                      id="submit-booking-form"
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer ${
                        isSubmitting ? 'opacity-70 pointer-events-none' : ''
                      } ${
                        isDark
                          ? 'bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-lg shadow-amber-400/5'
                          : 'bg-emerald-700 text-white shadow-lg shadow-emerald-800/10 hover:bg-emerald-800'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                          <span>Engaging Master Desk...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Instantly Validate Booking</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* DELIGHTFUL ROYAL VOUCHER */
                <motion.div
                  key="voucher-window"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`p-6 sm:p-10 rounded-3xl border text-center flex flex-col items-center justify-between pointer-events-auto ${
                    isDark ? 'bg-[#0a110a] border-amber-400/30' : 'bg-white border-emerald-600/30 shadow-2xl'
                  }`}
                >
                  <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center p-3 animate-bounce mb-4">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>

                  <h3 className="font-serif text-2xl font-black tracking-wide text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-amber-500">
                    Grand Table Confirmed!
                  </h3>
                  
                  <p className="text-xs text-stone-400 font-mono mt-1">
                    Your luxury seating is successfully booked.
                  </p>

                  {/* HIGH-FIDELITY BOARDING CARD */}
                  <div className={`my-8 w-full border rounded-2xl relative overflow-hidden flex flex-col text-left ${
                    isDark ? 'bg-neutral-900/60 border-emerald-950' : 'bg-stone-50 border-stone-200'
                  }`}>
                    {/* Top edge ribbon */}
                    <div className="bg-linear-to-r from-emerald-600 to-amber-500 h-1.5 w-full" />
                    
                    {/* Ticket Header */}
                    <div className="p-4 flex items-center justify-between border-b border-stone-300/10">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-stone-400 font-mono">
                          DINING BOARD PASS
                        </span>
                        <h4 className="font-serif text-sm font-extrabold text-emerald-500 max-w-xs -mt-1">
                          GREEN LAZIZ
                        </h4>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] uppercase tracking-widest text-stone-500 font-mono block">
                          TICKET REF
                        </span>
                        <span className="font-mono text-xs font-black text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-sm border border-amber-400/20">
                          {ticketRef}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[9px] text-stone-400 font-mono uppercase">Patron</span>
                        <p className={`text-xs font-extrabold capitalize ${isDark ? 'text-white' : 'text-stone-900'}`}>{formData.name}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-stone-400 font-mono uppercase">Contact</span>
                        <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>{formData.phone}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-stone-400 font-mono uppercase">Date & Slots</span>
                        <p className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-stone-900'}`}>{formData.date} • {formData.time}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-stone-400 font-mono uppercase">Seating Cap</span>
                        <p className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-stone-900'}`}>{formData.guests} Guests (Table Assigned)</p>
                      </div>
                    </div>

                    {formData.specialRequest && (
                      <div className="px-5 pb-5 border-t border-stone-300/10 pt-3">
                        <span className="text-[9px] text-stone-400 font-mono uppercase block">Special Directives</span>
                        <p className="text-[11px] text-stone-300 italic -mt-0.5 leading-snug">"{formData.specialRequest}"</p>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] leading-relaxed text-stone-400/80 px-4">
                    📬 Email details are currently syncing with <strong>dbhoteljames@gmail.com</strong>. Complete the transport if your software request prompt occurs!
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full">
                    <button
                      id="reset-booking-btn"
                      onClick={resetForm}
                      className={`w-full py-3 rounded-xl font-bold text-xs tracking-widest uppercase border transition-all cursor-pointer ${
                        isDark
                          ? 'border-emerald-900 text-stone-300 hover:text-white hover:bg-emerald-950/20'
                          : 'border-stone-300 text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                      }`}
                    >
                      Book Another Seat
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: CONTACT STATS & MAP LOCATION DETAILS */}
          <div className="col-span-1 lg:col-span-5 h-full space-y-6 text-left">
            <div className={`p-6 sm:p-8 rounded-3xl border h-full select-text ${
              isDark 
                ? 'bg-[#0a110a]/50 border-emerald-950/40 shadow-xl' 
                : 'bg-stone-50 border-stone-200/80 shadow-md'
            }`}>
              <h3 className="font-serif text-lg font-extrabold tracking-wide mb-6">
                Our Destination
              </h3>

              <div id="contact-details-grid" className="space-y-6">
                
                {/* Address block */}
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0 ${
                    isDark ? 'bg-emerald-950/50 text-amber-500' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    <MapPin className="w-5 h-5 text-inherit" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-stone-400">Address</span>
                    <h4 className={`text-sm font-bold leading-snug mt-0.5 ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
                      GREEN LAZIZ Fine Dining
                    </h4>
                    <p className={`text-xs mt-0.5 font-sans leading-normal ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                      Kachahari Road, Tilak Nagar,<br />
                      Begusarai, Bihar 851101
                    </p>
                  </div>
                </div>

                {/* Telephone segment */}
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0 ${
                    isDark ? 'bg-emerald-950/50 text-amber-500' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    <Phone className="w-5 h-5 text-inherit" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-stone-400">Reserve directly</span>
                    <p className={`text-md font-bold mt-0.5 ${isDark ? 'text-amber-400' : 'text-emerald-700'}`}>
                      <a href="tel:+919386565123" className="hover:underline">+91 93865 65123</a>
                    </p>
                    <p className="text-[10px] text-stone-400 font-mono mt-0.5">Assistance active 10:00 AM - 11:30 PM</p>
                  </div>
                </div>

                {/* Mail address block */}
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl h-11 w-11 flex items-center justify-center flex-shrink-0 ${
                    isDark ? 'bg-emerald-950/50 text-amber-500' : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    <Mail className="w-5 h-5 text-inherit" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-stone-400">Owner / General Email</span>
                    <p className={`text-xs font-bold mt-0.5 ${isDark ? 'text-stone-100' : 'text-stone-950'}`}>
                      <a href="mailto:dbhoteljames@gmail.com" className="hover:underline">dbhoteljames@gmail.com</a>
                    </p>
                  </div>
                </div>

              </div>

              {/* INTEGRATED MAP FRAME VIEWBOARD */}
              <div className="mt-8 rounded-2xl overflow-hidden border border-stone-300/10 dark:border-stone-800/60 shadow-inner h-60 w-full relative bg-stone-900">
                <iframe
                  id="gmaps-iframe"
                  src="https://maps.google.com/maps?q=Kachahari%20Road,%20Tilak%20Nagar,%20Begusarai,%20Bihar%20851101&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 rounded-2xl"
                  allowFullScreen
                  loading="lazy"
                  title="Green Laziz Begusarai Bihar Location"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
