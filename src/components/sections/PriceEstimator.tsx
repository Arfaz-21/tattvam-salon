'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Calculator, Check, ShoppingBag, Trash2 } from 'lucide-react';
import { servicesData } from '@/data/servicesData';

export default function PriceEstimator() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const list = new Set(servicesData.map((s) => s.category));
    return ['all', ...Array.from(list)];
  }, []);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return servicesData;
    return servicesData.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const handleToggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClear = () => {
    setSelectedServices([]);
  };

  const selectedItemsDetails = useMemo(() => {
    return servicesData.filter((s) => selectedServices.includes(s.id));
  }, [selectedServices]);

  const totalEstimate = useMemo(() => {
    return selectedItemsDetails.reduce((sum, item) => sum + item.price, 0);
  }, [selectedItemsDetails]);

  const categoryLabels: Record<string, string> = {
    all: 'All Services',
    hair: 'Hair Rituals',
    skin: 'Skin Care',
    bridal: 'Bridal & Makeup',
    wellness: 'Nails & Wellness',
    grooming: 'Men\'s Grooming',
  };

  const queryParams = selectedServices.join(',');

  return (
    <div className="w-full border border-luxury-border/60 bg-luxury-charcoal/30 backdrop-blur-md rounded-none relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-luxury-border/60">
        
        {/* Left Side: Services List & Categories */}
        <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3 text-gold">
            <Calculator className="w-5 h-5" />
            <h3 className="font-serif text-xl text-white uppercase tracking-wider">Custom Treatment Estimator</h3>
          </div>
          <p className="font-sans text-xs text-gray-400">
            Build your personalized package. Select from our treatments below to view an instant luxury experience estimate.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-b border-luxury-border/40 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[10px] tracking-widest uppercase border transition-all duration-300 rounded-none ${
                  activeCategory === cat
                    ? 'border-gold bg-gold text-luxury-black font-semibold'
                    : 'border-luxury-border/60 bg-luxury-black/40 text-gray-400 hover:border-gold hover:text-white'
                }`}
              >
                {categoryLabels[cat] || cat}
              </button>
            ))}
          </div>

          {/* Services Checklist */}
          <div className="max-h-[380px] overflow-y-auto space-y-3 pr-2">
            {filteredServices.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <div
                  key={service.id}
                  onClick={() => handleToggleService(service.id)}
                  className={`p-4 border transition-all duration-300 cursor-pointer flex items-center justify-between group rounded-none ${
                    isSelected
                      ? 'border-gold bg-gold/5'
                      : 'border-luxury-border/40 bg-luxury-black/30 hover:border-luxury-border/80'
                  }`}
                >
                  <div className="flex items-start space-x-3 pr-4">
                    <div
                      className={`w-4 h-4 border flex items-center justify-center shrink-0 mt-0.5 transition-colors rounded-none ${
                        isSelected ? 'border-gold bg-gold text-luxury-black' : 'border-luxury-border/80 group-hover:border-gold'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <div>
                      <h4 className="font-sans text-xs tracking-wider uppercase font-semibold text-white group-hover:text-gold transition-colors">
                        {service.name}
                      </h4>
                      <p className="font-sans text-[11px] text-gray-500 mt-1 line-clamp-1">
                        {service.description}
                      </p>
                      <div className="flex items-center space-x-3 mt-1.5">
                        <span className="font-sans text-[10px] text-gold tracking-widest uppercase">{service.duration}</span>
                        <span className="font-sans text-[10px] text-gray-600">•</span>
                        <span className="font-sans text-[10px] text-gray-500 tracking-wider capitalize">For {service.audience.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-sm text-white">₹{service.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Estimated Summary Card */}
        <div className="lg:col-span-4 p-6 sm:p-8 bg-luxury-black/40 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-luxury-border/60">
              <span className="font-serif text-md tracking-wider text-white uppercase">Your Package</span>
              {selectedServices.length > 0 && (
                <button
                  onClick={handleClear}
                  className="text-gray-500 hover:text-gold transition-colors flex items-center space-x-1 text-[10px] tracking-widest uppercase"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Selected Items List */}
            {selectedItemsDetails.length === 0 ? (
              <div className="py-12 text-center text-gray-500 flex flex-col items-center justify-center space-y-2">
                <ShoppingBag className="w-8 h-8 opacity-20" />
                <p className="font-sans text-xs">No services selected yet.</p>
              </div>
            ) : (
              <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1">
                {selectedItemsDetails.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs py-1 border-b border-luxury-border/20 last:border-0">
                    <span className="text-gray-300 truncate max-w-[180px]">{item.name}</span>
                    <span className="text-white font-serif shrink-0">₹{item.price}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pricing Totals & CTA */}
          <div className="space-y-4 pt-4 border-t border-luxury-border/60">
            <div className="flex justify-between items-center text-xs tracking-wider text-gray-400">
              <span>Selected Rituals:</span>
              <span className="text-white">{selectedServices.length} items</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="font-serif text-sm tracking-wider text-gold uppercase">Estimated Total</span>
              <span className="font-serif text-2xl text-white">₹{totalEstimate}</span>
            </div>
            
            {selectedServices.length > 0 ? (
              <Link
                href={`/booking?services=${queryParams}`}
                className="w-full text-center block bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-4 rounded-none transition-colors"
              >
                Book Selected Package
              </Link>
            ) : (
              <button
                disabled
                className="w-full bg-luxury-border/40 text-gray-500 cursor-not-allowed font-sans text-xs tracking-widest uppercase py-4 rounded-none text-center"
              >
                Select Services to Book
              </button>
            )}
            <p className="text-[10px] text-gray-500 text-center font-sans">
              * Final prices may vary slightly based on hair length and consultant advice.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
