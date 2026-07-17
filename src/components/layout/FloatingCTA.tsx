'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingCTA() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky booking button after scrolling 400px
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919148544507?text=Hi%20Tattvam%20Salon%20%26%20Spa,%20I'd%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25d366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Chat on WhatsApp with Tattvam Salon & Spa"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25d366] group-hover:rotate-12 transition-transform duration-300" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-out font-sans text-xs tracking-wider uppercase font-semibold whitespace-nowrap">
          Chat With Us
        </span>
      </a>

      {/* Sticky Book Appointment CTA Bar (Mobile & Tablet only, shows on scroll) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-35 md:hidden bg-luxury-black/95 backdrop-blur-md border-t border-luxury-border/60 p-3 flex justify-between items-center"
          >
            <div className="flex flex-col pl-2">
              <span className="font-serif text-sm tracking-wider text-white">TATTVAM</span>
              <span className="font-sans text-[8px] tracking-[0.2em] text-gold uppercase">Salon & Spa</span>
            </div>
            <Link
              href="/booking"
              className="bg-gold text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3 px-6 hover:bg-gold-hover transition-colors flex items-center space-x-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
