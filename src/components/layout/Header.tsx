'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Team', href: '/team' },
  { name: 'Offers', href: '/offers' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || isOpen ? 'glass-header py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex flex-col group">
              <span className="font-serif text-2xl tracking-widest text-white group-hover:text-gold transition-colors duration-300">
                TATTVAM
              </span>
              <span className="font-sans text-[8px] tracking-[0.4em] text-gold text-right uppercase">
                Salon & Spa
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 relative py-1 ${
                      isActive ? 'text-gold' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:+919148544507"
                className="flex items-center space-x-2 text-xs tracking-widest uppercase text-gray-300 hover:text-gold transition-all duration-300"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Us</span>
              </a>
              <Link
                href="/booking"
                className="inline-flex items-center space-x-2 bg-transparent border border-gold hover:bg-gold hover:text-luxury-black transition-all duration-500 text-gold font-sans text-xs tracking-widest uppercase px-5 py-2.5 rounded-none"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white hover:text-gold transition-colors duration-300 focus:outline-none"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-luxury-black/95 border-b border-luxury-border/60 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-8 space-y-4 flex flex-col items-center">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-sans text-sm tracking-widest uppercase py-2 transition-colors ${
                        isActive ? 'text-gold' : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                <div className="pt-4 w-full flex flex-col items-center space-y-4 border-t border-luxury-border/60">
                  <a
                    href="tel:+919148544507"
                    className="flex items-center space-x-2 text-xs tracking-widest uppercase text-gold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+91 91485 44507</span>
                  </a>
                  <Link
                    href="/booking"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center bg-gold text-luxury-black font-sans text-xs tracking-widest uppercase py-3.5 hover:bg-gold-hover transition-colors font-medium"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
