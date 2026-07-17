'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Star, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-luxury-black border-t border-luxury-border/60 text-gray-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col w-max">
              <span className="font-serif text-3xl tracking-widest text-white">TATTVAM</span>
              <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase text-right">
                Salon & Spa
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              An oasis of relaxation and style in Moodbidri. We combine expert craft with organic care to deliver world-class hair, skin, and wellness experiences.
            </p>
            {/* Google Reviews Trust Badge */}
            <div className="flex items-center space-x-3 p-3 bg-luxury-charcoal/80 border border-luxury-border/40 rounded-none w-max">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <div>
                <p className="text-xs text-white font-medium">4.8 / 5 on Google</p>
                <p className="text-[10px] text-gray-500">Based on 450+ client reviews</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h3 className="font-serif text-lg tracking-widest text-white uppercase">Hours</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-luxury-border/40 pb-2">
                <span>Monday - Sunday</span>
                <span className="text-white">09:00 AM - 09:00 PM</span>
              </div>
              <p className="text-xs text-gold">
                * Appointments outside working hours can be arranged on special request for bridal packages.
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="font-serif text-lg tracking-widest text-white uppercase">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>
                  Crystal Court Building, Above Domino&apos;s Pizza,<br />
                  Opposite Swaraj Maidan,<br />
                  Moodbidri, Karnataka 574236
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+919148544507" className="hover:text-gold transition-colors">
                  +91 91485 44507
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:info@tattvamsalon.com" className="hover:text-gold transition-colors">
                  info@tattvamsalon.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-6">
            <h3 className="font-serif text-lg tracking-widest text-white uppercase">Newsletter</h3>
            <p className="text-sm">Subscribe to receive updates on styling trends and exclusive luxury salon packages.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-luxury-charcoal border border-luxury-border/60 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold rounded-none transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-gold hover:text-white transition-colors"
                  aria-label="Submit newsletter subscription"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-gold animate-fade-in">
                  Welcome to the world of Tattvam. You are now subscribed.
                </p>
              )}
            </form>
            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-luxury-border/60 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-luxury-border/60 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-all"
                aria-label="Facebook profile"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Attribution */}
        <div className="mt-16 pt-8 border-t border-luxury-border/40 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Tattvam Salon & Spa. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/booking" className="hover:text-white transition-colors">Booking</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
