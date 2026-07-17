'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.phone) {
      setSubmitted(true);
      setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
    }
  };

  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Get In Touch</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Connect With Us</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="border border-luxury-border/40 p-6 bg-luxury-charcoal/20 flex flex-col items-center text-center space-y-3 rounded-none">
            <div className="w-10 h-10 rounded-full border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black/40">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-serif text-sm text-white uppercase tracking-wider">Address</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Crystal Court Building, Above Domino&apos;s Pizza, Opposite Swaraj Maidan, Moodbidri, Karnataka 574236
            </p>
          </div>

          <div className="border border-luxury-border/40 p-6 bg-luxury-charcoal/20 flex flex-col items-center text-center space-y-3 rounded-none">
            <div className="w-10 h-10 rounded-full border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black/40">
              <Phone className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-serif text-sm text-white uppercase tracking-wider">Phone</h3>
            <a href="tel:+919148544507" className="font-sans text-xs text-gray-400 hover:text-gold transition-colors">
              +91 91485 44507
            </a>
          </div>

          <div className="border border-luxury-border/40 p-6 bg-luxury-charcoal/20 flex flex-col items-center text-center space-y-3 rounded-none">
            <div className="w-10 h-10 rounded-full border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black/40">
              <Mail className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-serif text-sm text-white uppercase tracking-wider">Email</h3>
            <a href="mailto:info@tattvamsalon.com" className="font-sans text-xs text-gray-400 hover:text-gold transition-colors">
              info@tattvamsalon.com
            </a>
          </div>

          <div className="border border-luxury-border/40 p-6 bg-luxury-charcoal/20 flex flex-col items-center text-center space-y-3 rounded-none">
            <div className="w-10 h-10 rounded-full border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-black/40">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-serif text-sm text-white uppercase tracking-wider">Hours</h3>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Mon - Sun: 09:00 AM - 09:00 PM
            </p>
          </div>
        </div>

        {/* Contact Form & Google Maps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-6 border border-luxury-border/60 bg-luxury-charcoal/30 p-6 sm:p-8 flex flex-col justify-center rounded-none">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-2">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl text-white">Message Dispatched</h3>
                <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. A guest relationship manager from Tattvam Salon will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 border border-luxury-border/60 text-gray-400 hover:text-white px-5 py-2.5 text-xs font-sans tracking-widest uppercase rounded-none transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-serif text-xl text-white">Send Us A Message</h3>
                  <p className="font-sans text-xs text-gray-500 mt-1">Have a custom bridal makeup inquiry or general question? Let us know.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priyan"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-xs text-white focus:outline-none focus:border-gold rounded-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-xs text-white focus:outline-none focus:border-gold rounded-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. priyan@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-xs text-white focus:outline-none focus:border-gold rounded-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Custom Bridal Package Inquiries"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-xs text-white focus:outline-none focus:border-gold rounded-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write details of your query..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-xs text-white focus:outline-none focus:border-gold rounded-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 flex items-center justify-center space-x-2 rounded-none transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Google Maps Embed */}
          <div className="lg:col-span-6 border border-luxury-border/60 overflow-hidden relative min-h-[350px]">
            <iframe
              title="Tattvam Salon & Spa location map in Moodbidri"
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

      </div>
    </main>
  );
}
