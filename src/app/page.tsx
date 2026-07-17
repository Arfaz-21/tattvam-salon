'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Scissors,
  Flower2,
  Gem,
  Smile,
  ArrowRight,
  Star,
  Calendar,
  Phone,
  Clock,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import HairQuiz from '@/components/sections/HairQuiz';
import PriceEstimator from '@/components/sections/PriceEstimator';
import TransformationSlider from '@/components/sections/TransformationSlider';

// Testimonials Data
const testimonials = [
  {
    id: 1,
    name: 'Megha Shetty',
    role: 'Local Guide',
    rating: 5,
    text: 'Tattvam is easily the best salon in Moodbidri! I got the Nanoplastia treatment done by Priya, and the results are absolutely amazing. My hair feels incredibly soft, straight, and completely frizz-free.',
  },
  {
    id: 2,
    name: 'Anirudh Rao',
    role: 'Regular Client',
    rating: 5,
    text: 'Very professional staff and clean environment. The hot towel shave and haircut by Ramesh was a royal experience. Highly recommend their men\'s grooming packages.',
  },
  {
    id: 3,
    name: 'Deeksha Alva',
    role: 'Bride',
    rating: 5,
    text: 'Shruthi did my bridal makeup, and I couldn\'t have asked for a better look! She understood exactly what I wanted. The HD makeup stayed flawless throughout the wedding rituals.',
  },
];

// FAQs Data
const faqs = [
  {
    question: 'Where is Tattvam Salon & Spa located?',
    answer: 'We are centrally located in Moodbidri, Karnataka. You can find us in the Crystal Court Building on the 1st Floor, directly above Domino\'s Pizza and opposite the Swaraj Maidan. Dedicated parking is available.',
  },
  {
    question: 'What is the difference between Hair Botox and Nanoplastia?',
    answer: 'Nanoplastia is an organic hair realignment treatment that straightens curls and waves while infusing nutrients, best for a sleek, straight look. Hair Botox is a deep reconstruction treatment that fills broken bonds and restores body, volume, and bounce to damaged hair without straightening it completely.',
  },
  {
    question: 'How do I confirm my appointment booking?',
    answer: 'Once you submit your booking request on our website, we register your slot. To finalize it, click the "Confirm via WhatsApp" shortcut. Our coordinator will verify details and confirm the slot immediately.',
  },
  {
    question: 'Do you offer custom packages for weddings?',
    answer: 'Yes! We offer customizable pre-bridal and bridal makeup packages. These can include facials, Rica waxing, hair spa, spa manicures/pedicures, and HD bridal makeups. Contact us directly for a free consultation.',
  },
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Auto-slide testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="overflow-hidden bg-luxury-black text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0 bg-luxury-charcoal">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600&h=1000"
            alt="Luxury Salon Ambience"
            className="w-full h-full object-cover brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/85" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 text-gold"
          >
            <Sparkles className="w-4.5 h-4.5" />
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.4em] uppercase font-semibold">
              The Sanctuary of Wellness
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.0 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white tracking-wide leading-tight"
          >
            Uncompromising <br className="hidden sm:inline" />
            <span className="gold-gradient">Styling & Artistry</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.0 }}
            className="font-sans text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed"
          >
            Moodbidri&apos;s premier luxury destination for precision cuts, advanced hair Botox, organic Nanoplastia, and signature bridal glow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/booking"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold px-8 py-4 rounded-none transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Session</span>
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 border border-white hover:border-gold hover:text-gold text-white font-sans text-xs tracking-widest uppercase px-8 py-4 rounded-none transition-colors"
            >
              <span>Explore Rituals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Elegant Bottom Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-500 z-10">
          <span className="font-sans text-[8px] tracking-[0.3em] uppercase">Scroll to Discover</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* 2. ABOUT TEASER SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase block">The Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white tracking-wide leading-snug">
              Quiet Luxury. <br />
              Tailored Care.
            </h2>
            <div className="w-12 h-[1px] bg-gold" />
            <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Tattvam Salon & Spa brings high-end aesthetics to Moodbidri. We curate personalized grooming and skin therapies that restore your natural brilliance. We prioritize certified organic ingredients and advanced hair biology.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-xs tracking-widest uppercase text-white hover:text-gold transition-colors font-sans"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] border border-luxury-border/60 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400&h=600"
                alt="Hair Styling Session"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] border border-luxury-border/60 overflow-hidden mt-8">
              <img
                src="https://images.unsplash.com/photo-1600948836101-f9ffdb5965e5?auto=format&fit=crop&q=80&w=400&h=600"
                alt="Premium Treatment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 3. CORE SERVICES TEASER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-luxury-charcoal/10 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">The Rituals</span>
            <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Bespoke Treatment Areas</h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Service Item: Hair */}
            <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20 hover:border-gold/30 transition-all duration-300 group">
              <div className="w-10 h-10 border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black">
                <Scissors className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-lg text-white">Hair Realignment</h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                Organic Nanoplastia, Botox repair treatments, and precision styling customized to your head profile.
              </p>
            </div>

            {/* Service Item: Skin */}
            <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20 hover:border-gold/30 transition-all duration-300 group">
              <div className="w-10 h-10 border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black">
                <Flower2 className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-lg text-white">Skin Aesthetics</h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                Premium O3+ de-tanning, luxury golden facials, and advanced Hydrafacial treatments.
              </p>
            </div>

            {/* Service Item: Bridal */}
            <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20 hover:border-gold/30 transition-all duration-300 group">
              <div className="w-10 h-10 border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black">
                <Gem className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-lg text-white">Bridal Artistry</h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                Flawless HD makeups, expert saree draping, and customized pre-wedding beauty cycles.
              </p>
            </div>

            {/* Service Item: Grooming */}
            <div className="border border-luxury-border/40 p-8 space-y-4 bg-luxury-charcoal/20 hover:border-gold/30 transition-all duration-300 group">
              <div className="w-10 h-10 border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black">
                <Smile className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-lg text-white">Men&apos;s Shaves</h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                Hot towel razor shaves, expert beard grooming, and textured classic haircuts.
              </p>
            </div>

          </div>

          <div className="text-center pt-4">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold px-8 py-3.5 transition-colors"
            >
              <span>Explore All Rituals</span>
            </Link>
          </div>

        </div>
      </section>

      {/* 4. BEFORE & AFTER GALLERY SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Restoration Proof</span>
            <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Visual Transformations</h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>
          <TransformationSlider />
        </div>
      </section>

      {/* 5. AI HAIR CONSULTATION QUIZ SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-luxury-charcoal/10 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto">
          <HairQuiz />
        </div>
      </section>

      {/* 6. PRICE ESTIMATOR SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Transparency</span>
            <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Interactive Price Estimator</h2>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Select multiple treatments to compute your total estimated package before booking.
            </p>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>
          <PriceEstimator />
        </div>
      </section>

      {/* 7. CURRENT OFFERS TEASER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-luxury-charcoal/10 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto flex flex-col items-center">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Exclusive Offers</span>
            <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Seasonal Packages</h2>
            <div className="w-12 h-[1px] bg-gold mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Offer 1: Monsoon Rejuvenation */}
            <div className="border border-luxury-border/60 bg-luxury-charcoal/20 p-8 flex flex-col justify-between space-y-6 hover:border-gold/30 transition-all duration-300">
              <div className="space-y-3">
                <span className="font-sans text-[9px] tracking-widest text-gold uppercase">Monsoon Special Pack</span>
                <h3 className="font-serif text-xl text-white">Monsoon Rejuvenation</h3>
                <p className="font-sans text-xs text-gray-400 leading-relaxed">
                  Banish damp weather stress. Rehydrate your hair with a deep nourishing spa and reveal clean skin with our gold facial and pedicure bundle.
                </p>
              </div>
              <div className="pt-4 border-t border-luxury-border/20 flex items-center justify-between">
                <span className="font-serif text-lg text-white">₹4,999 <span className="text-xs text-gray-500 line-through">₹7,500</span></span>
                <Link href="/offers" className="text-xs font-sans tracking-widest uppercase text-gold hover:text-white transition-colors">
                  View Bundle
                </Link>
              </div>
            </div>

            {/* Offer 2: Royal Grooming */}
            <div className="border border-luxury-border/60 bg-luxury-charcoal/20 p-8 flex flex-col justify-between space-y-6 hover:border-gold/30 transition-all duration-300">
              <div className="space-y-3">
                <span className="font-sans text-[9px] tracking-widest text-gold uppercase">Grooming Master Pack</span>
                <h3 className="font-serif text-xl text-white">Royal Grooming Ritual</h3>
                <p className="font-sans text-xs text-gray-400 leading-relaxed">
                  The ultimate grooming loop. Premium textured haircut, royal hot towel shave, and instant O3+ brightening treatment.
                </p>
              </div>
              <div className="pt-4 border-t border-luxury-border/20 flex items-center justify-between">
                <span className="font-serif text-lg text-white">₹1,500 <span className="text-xs text-gray-500 line-through">₹2,000</span></span>
                <Link href="/offers" className="text-xs font-sans tracking-widest uppercase text-gold hover:text-white transition-colors">
                  View Bundle
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. GOOGLE REVIEWS INTEGRATION PLACEHOLDER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-luxury-border/40">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase block">Guest Experiences</span>
          
          {/* Testimonial Slider Wrapper */}
          <div className="min-h-[160px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex justify-center text-gold">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-serif text-lg sm:text-xl text-white italic leading-relaxed max-w-2xl mx-auto">
                  &ldquo;{testimonials[activeTestimonial].text}&rdquo;
                </p>
                <div>
                  <h4 className="font-sans text-xs tracking-widest text-white uppercase font-bold">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <span className="font-sans text-[10px] text-gray-500 uppercase">
                    {testimonials[activeTestimonial].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === idx ? 'w-4 bg-gold' : 'bg-luxury-border'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-luxury-charcoal/10 border-t border-luxury-border/40">
        <div className="max-w-3xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Inquiries</span>
            <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Frequently Asked Questions</h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          {/* Accordion container */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-luxury-border/60 bg-luxury-black/30 rounded-none overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center text-white hover:text-gold transition-colors font-sans text-xs tracking-wider uppercase font-semibold focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-5 pt-0 border-t border-luxury-border/20 text-sm text-gray-400 leading-relaxed font-sans">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 10. QUICK CONTACT & GOOGLE MAPS SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-luxury-border/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details & Hours */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-center">
            <div>
              <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase block">Find Us</span>
              <h2 className="font-serif text-3xl text-white tracking-wide mt-2">Location & Schedule</h2>
              <div className="w-12 h-[1px] bg-gold mt-4" />
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-gray-300 leading-relaxed">
                  <p className="font-semibold text-white">Tattvam Salon & Spa</p>
                  <p>Crystal Court Building, Above Domino&apos;s Pizza,</p>
                  <p>Opposite Swaraj Maidan,</p>
                  <p>Moodbidri, Karnataka 574236</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0" />
                <a href="tel:+919148544507" className="font-sans text-sm text-gray-300 hover:text-gold transition-colors">
                  +91 91485 44507
                </a>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div className="font-sans text-sm text-gray-300">
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p>Monday - Sunday: 09:00 AM - 09:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/booking"
                className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold px-8 py-3.5 transition-colors"
              >
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>

          {/* Styled Map Container */}
          <div className="lg:col-span-7 border border-luxury-border/60 min-h-[350px] relative overflow-hidden">
            <iframe
              title="Tattvam Salon Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.7323565576785!2d74.9912!3d13.0722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a0f58597395%3A0xc317822a1f29235e!2sMoodbidri%2C%20Karnataka%20574236!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale invert contrast-125 opacity-80"
            />
          </div>

        </div>
      </section>

    </main>
  );
}
