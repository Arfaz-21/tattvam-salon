'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, BookOpen } from 'lucide-react';
import { servicesData } from '@/data/servicesData';
import PriceEstimator from '@/components/sections/PriceEstimator';

export default function ServicesPage() {
  const categories = ['hair', 'skin', 'bridal', 'grooming', 'wellness'];

  const categoryLabels: Record<string, string> = {
    hair: 'Hair Rituals & Restoration',
    skin: 'Aesthetic Skin Care',
    bridal: 'Bridal & Celebration Makeup',
    grooming: 'Men\'s Grooming & Shaves',
    wellness: 'Nails & Therapeutic Wellness',
  };

  const getServicesByCategory = (cat: string) => {
    return servicesData.filter((s) => s.category === cat);
  };

  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">The Rituals Menu</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Bespoke Salon & Spa Services</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Embedded Interactive Price Estimator Section */}
        <section className="space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[9px] tracking-widest text-gold uppercase">Interactive Tool</span>
            <h2 className="font-serif text-xl sm:text-2xl text-white mt-1">Estimate Your Salon Package</h2>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Select multiple services below to build a custom wellness package and see the running total in real-time.
            </p>
          </div>
          <PriceEstimator />
        </section>

        {/* Full Services Breakdown Menu */}
        <section className="space-y-12 pt-8">
          <div className="text-center max-w-xl mx-auto">
            <div className="inline-flex items-center space-x-2 text-gold">
              <BookOpen className="w-4 h-4" />
              <span className="font-sans text-[10px] tracking-widest uppercase">The Full Catalog</span>
            </div>
            <h2 className="font-serif text-2xl text-white mt-1">Explore Services</h2>
          </div>

          <div className="space-y-16">
            {categories.map((category) => {
              const services = getServicesByCategory(category);
              if (services.length === 0) return null;

              return (
                <div key={category} className="space-y-6">
                  {/* Category Title */}
                  <div className="border-b border-luxury-border/60 pb-3 flex items-center justify-between">
                    <h3 className="font-serif text-xl text-white tracking-wide">
                      {categoryLabels[category]}
                    </h3>
                    <span className="font-sans text-[10px] text-gray-500 uppercase tracking-widest">
                      {services.length} items
                    </span>
                  </div>

                  {/* Services Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className="border border-luxury-border/40 p-6 bg-luxury-charcoal/20 backdrop-blur-sm flex flex-col justify-between space-y-4 hover:border-gold/30 transition-all duration-300 rounded-none group"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <h4 className="font-sans text-xs tracking-wider uppercase font-semibold text-white group-hover:text-gold transition-colors">
                              {service.name}
                            </h4>
                            <span className="font-serif text-sm text-gold shrink-0 ml-4">
                              ₹{service.price}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-gray-400 leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-luxury-border/20 text-[10px] font-sans tracking-widest text-gray-500 uppercase">
                          <div className="flex items-center space-x-2">
                            <span className="text-gold">{service.duration}</span>
                            <span>•</span>
                            <span>For {service.audience.join(', ')}</span>
                          </div>
                          
                          <Link
                            href={`/booking?service=${service.id}`}
                            className="inline-flex items-center space-x-1.5 text-white hover:text-gold transition-colors"
                          >
                            <Calendar className="w-3.5 h-3.5 text-gold" />
                            <span>Quick Book</span>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}
