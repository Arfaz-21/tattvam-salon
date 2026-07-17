'use client';

import React from 'react';
import Link from 'next/link';
import { Tag, Calendar, Percent } from 'lucide-react';

interface PromoPackage {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  services: string[];
  description: string;
  bookingUrl: string;
}

const promoPackages: PromoPackage[] = [
  {
    id: 'p-1',
    title: 'Monsoon Rejuvenation',
    subtitle: 'Nourishment & Cellular Spa Pack',
    price: 4999,
    originalPrice: 7500,
    services: ['Deep Nourishing Hair Spa', 'Golden Glow Luxury Facial', 'Charcoal Detox Spa Pedicure'],
    description: 'Banish the damp monsoon stress. Restore your skin vitality and repair hair bonds in a single therapeutic session.',
    bookingUrl: '/booking?services=hair-spa-nourish,facial-gold,pedicure-detox',
  },
  {
    id: 'p-2',
    title: 'Royal Grooming Ritual',
    subtitle: 'Elite Styling & Rejuvenation Pack',
    price: 1500,
    originalPrice: 2000,
    services: ['Classic Men\'s Haircut & Styling', 'Beard Grooming & Royal Shave', 'O3+ De-Tan & Brightening'],
    description: 'The ultimate grooming cycle for modern men. Complete styling, hot towel detailing, and immediate skin clarification.',
    bookingUrl: '/booking?services=hair-cut-men,beard-grooming,detan-brightening',
  },
  {
    id: 'p-3',
    title: 'Silk Gloss Hair Restoration',
    subtitle: 'Advanced Fiber Alignment',
    price: 5999,
    originalPrice: 7799,
    services: ['Botox Hair Treatment', 'Deep Nourishing Hair Spa'],
    description: 'Get deep protein lock and sleek volume. Includes our signature hair Botox plus a complimentary nourishing spa session on your next visit.',
    bookingUrl: '/booking?services=treatment-botox,hair-spa-nourish',
  },
  {
    id: 'p-4',
    title: 'Bridal Elegance Deluxe',
    subtitle: 'Pre-Wedding Royal Ritual',
    price: 16500,
    originalPrice: 19500,
    services: ['Bridal Makeup HD', 'Golden Glow Luxury Facial', 'Luxury Spa Manicure'],
    description: 'Crafted for our brides-to-be. Look stunning on your special day with our HD makeup and pre-bridal skin therapy.',
    bookingUrl: '/booking?services=bridal-makeup-hd,facial-gold,manicure-spa',
  },
];

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Exclusive Privileges</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Special Offers & Luxury Packages</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Promo Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promoPackages.map((pack) => {
            const savings = pack.originalPrice - pack.price;
            return (
              <div
                key={pack.id}
                className="border border-luxury-border/60 bg-luxury-charcoal/20 backdrop-blur-sm p-8 flex flex-col justify-between space-y-6 hover:border-gold/30 transition-all duration-500 rounded-none relative overflow-hidden group"
              >
                {/* Savings Badge */}
                <div className="absolute top-0 right-0 bg-gold text-luxury-black font-sans text-[9px] tracking-widest uppercase font-bold px-4 py-2 flex items-center space-x-1.5">
                  <Percent className="w-3 h-3 stroke-[2.5]" />
                  <span>Save ₹{savings}</span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <span className="font-sans text-[9px] tracking-widest text-gold uppercase">
                      {pack.subtitle}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white tracking-wide group-hover:text-gold transition-colors duration-300">
                      {pack.title}
                    </h3>
                  </div>

                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    {pack.description}
                  </p>

                  {/* Included Services Bullet list */}
                  <div className="space-y-2 pt-2 border-t border-luxury-border/20">
                    <span className="font-sans text-[10px] tracking-widest text-white uppercase block">
                      Bundled Services:
                    </span>
                    <ul className="space-y-1.5 text-xs text-gray-400 pl-4 list-disc marker:text-gold">
                      {pack.services.map((serv, idx) => (
                        <li key={idx} className="font-sans">
                          {serv}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing & Booking CTA */}
                <div className="pt-6 border-t border-luxury-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-baseline space-x-3 text-left">
                    <span className="font-serif text-2xl text-white">₹{pack.price}</span>
                    <span className="font-serif text-sm text-gray-500 line-through">₹{pack.originalPrice}</span>
                  </div>
                  
                  <Link
                    href={pack.bookingUrl}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold px-6 py-3.5 rounded-none transition-colors shrink-0"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Package</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="max-w-xl mx-auto text-center pt-8 border-t border-luxury-border/40">
          <div className="inline-flex items-center space-x-2 text-gold mb-2">
            <Tag className="w-4 h-4" />
            <span className="font-sans text-[10px] tracking-widest uppercase">Terms & Details</span>
          </div>
          <p className="font-sans text-xs text-gray-500 leading-relaxed">
            Packages are highly customizable; you can replace services with equivalent ones during check-in. Offers are valid for a limited period. Cannot be combined with other ongoing vouchers.
          </p>
        </div>

      </div>
    </main>
  );
}
