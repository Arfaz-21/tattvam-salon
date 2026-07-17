'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">The Sanctuary</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Our Story & Philosophy</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] w-full border border-luxury-border/60">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800&h=600"
              alt="Tattvam Salon Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-luxury-black/90 border border-gold/30 px-4 py-2 font-serif text-xs text-gold tracking-widest uppercase">
              Est. 2018
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 text-gold">
              <Sparkles className="w-4 h-4" />
              <span className="font-sans text-xs tracking-widest uppercase">Wellness Redefined</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white leading-snug">
              Creating A Masterpiece Out Of Self-Care
            </h2>
            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              Located in the heart of Moodbidri, Karnataka, Tattvam Salon & Spa was founded on a simple principle: beauty is not just skin deep; it is an internal harmony (Tattvam). We provide an escape from the daily rush, offering a space where luxury meets organic care.
            </p>
            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              Our team consists of highly experienced hair architects, aesthetic experts, and therapy practitioners who train regularly on global beauty trends. Whether you are coming in for a simple classic haircut, a restorative Nanoplastia treatment, or an elaborate bridal makeup package, we treat every session as an art form.
            </p>
          </div>
        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20">
            <Award className="w-8 h-8 text-gold stroke-[1.5]" />
            <h3 className="font-serif text-lg text-white">Elite Quality Standards</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              We exclusively deploy premium international products (L&apos;Oreal Professional, Olaplex, Rica, O3+) to safeguard hair bonds and deliver long-lasting skin glow.
            </p>
          </div>
          <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20">
            <ShieldCheck className="w-8 h-8 text-gold stroke-[1.5]" />
            <h3 className="font-serif text-lg text-white">Hygiene & Safety First</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Our tools undergo thorough sterilization cycles, and we maintain immaculate workstations to offer you a completely clean, stress-free sanctuary.
            </p>
          </div>
          <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20">
            <Heart className="w-8 h-8 text-gold stroke-[1.5]" />
            <h3 className="font-serif text-lg text-white">Tailored Care</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              We do not believe in templated services. Every appointment begins with a brief, complimentary consultation to map treatments to your unique skin and hair needs.
            </p>
          </div>
        </div>

        {/* Visual Call To Action */}
        <div className="border border-gold/30 bg-luxury-charcoal/30 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 right-0 opacity-5 bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:16px_16px]" />
          <h2 className="font-serif text-2xl sm:text-3xl text-white relative z-10">Experience Tattvam Luxury Today</h2>
          <p className="font-sans text-xs text-gray-400 max-w-lg mx-auto leading-relaxed relative z-10">
            Let us revitalize your styling. Book a customized haircut session or indulge in one of our therapeutic hair Botox and facial packages.
          </p>
          <div className="pt-2 relative z-10">
            <Link
              href="/booking"
              className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold px-8 py-3.5 transition-colors"
            >
              <span>Secure Your Slot</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
