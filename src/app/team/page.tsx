'use client';

import React from 'react';
import Link from 'next/link';
import { UserCheck, Calendar, Sparkles } from 'lucide-react';
import { teamData } from '@/data/teamData';

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">The Specialists</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Meet Our Masters & Artisans</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData.map((member) => (
            <div
              key={member.id}
              className="border border-luxury-border/60 bg-luxury-charcoal/20 backdrop-blur-sm flex flex-col justify-between hover:border-gold/30 transition-all duration-500 rounded-none group"
            >
              {/* Portrait Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-luxury-border/60">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                <div className="absolute top-4 right-4 bg-luxury-black/90 border border-gold/30 px-3 py-1 font-sans text-[9px] tracking-widest text-gold uppercase">
                  {member.experience} Exp
                </div>
              </div>

              {/* Bio & Specialties Details */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <div>
                    <h3 className="font-serif text-lg text-white group-hover:text-gold transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="font-sans text-xs text-gold uppercase tracking-widest font-medium">
                      {member.role}
                    </p>
                  </div>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-luxury-border/20">
                  <div className="flex items-center space-x-1.5 text-white font-sans text-[10px] tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-gold" />
                    <span>Specialties</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="bg-luxury-black/40 text-gray-400 border border-luxury-border/40 px-2.5 py-1 text-[9px] font-sans tracking-wide uppercase"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Booking link with pre-selection */}
                <div className="pt-4">
                  <Link
                    href={`/booking?stylist=${member.id}`}
                    className="w-full text-center inline-flex items-center justify-center space-x-2 bg-transparent border border-luxury-border/80 text-white hover:border-gold hover:text-gold transition-colors font-sans text-xs tracking-widest uppercase py-3 rounded-none"
                  >
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    <span>Book with {member.name.split(' ')[0]}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Footnote */}
        <div className="max-w-xl mx-auto text-center border-t border-luxury-border/40 pt-10">
          <div className="mx-auto w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-3">
            <UserCheck className="w-5 h-5" />
          </div>
          <p className="font-sans text-xs text-gray-500 leading-relaxed">
            All artists at Tattvam Salon & Spa hold advanced credentials in modern cosmetology and massage therapies. We engage in continuous professional development to maintain our premier service standard.
          </p>
        </div>

      </div>
    </main>
  );
}
