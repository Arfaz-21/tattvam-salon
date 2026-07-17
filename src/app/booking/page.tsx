'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, CheckCircle, ArrowRight, MessageSquare, ChevronRight } from 'lucide-react';
import { servicesData } from '@/data/servicesData';
import { teamData } from '@/data/teamData';

interface Booking {
  id: string;
  services: string[];
  stylist: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  total: number;
}

function BookingFormContent() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientDetails, setClientDetails] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<Booking | null>(null);

  // Pre-fill services and stylist from URL search parameters
  useEffect(() => {
    const singleService = searchParams.get('service');
    const multiServices = searchParams.get('services');
    const stylistParam = searchParams.get('stylist');

    if (singleService) {
      setSelectedServices([singleService]);
    } else if (multiServices) {
      setSelectedServices(multiServices.split(',').filter(Boolean));
    }

    if (stylistParam && teamData.some((t) => t.id === stylistParam)) {
      setSelectedStylist(stylistParam);
    }
  }, [searchParams]);

  // Generate next 7 dates
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      isoString: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
    '06:00 PM', '07:00 PM', '08:00 PM',
  ];

  const handleToggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleServiceNext = () => {
    if (selectedServices.length > 0) setStep(2);
  };

  const handleStylistNext = () => {
    setStep(3);
  };

  const handleDateTimeNext = () => {
    if (selectedDate && selectedTime) setStep(4);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientDetails.name || !clientDetails.phone) return;

    const selectedServiceDetails = servicesData.filter((s) => selectedServices.includes(s.id));
    const stylistDetail = teamData.find((t) => t.id === selectedStylist)?.name || 'Any Available Stylist';
    const totalAmount = selectedServiceDetails.reduce((sum, s) => sum + s.price, 0);

    const booking = {
      id: 'TB-' + Math.floor(Math.random() * 900000 + 100000),
      services: selectedServiceDetails.map((s) => s.name),
      stylist: stylistDetail,
      date: selectedDate,
      time: selectedTime,
      clientName: clientDetails.name,
      clientPhone: clientDetails.phone,
      total: totalAmount,
    };

    // Save to local storage for persistence
    const currentBookings = JSON.parse(localStorage.getItem('tattvam_bookings') || '[]');
    localStorage.setItem('tattvam_bookings', JSON.stringify([...currentBookings, booking]));

    setBookingDetails(booking);
    setBookingConfirmed(true);
  };

  const currentServiceDetails = servicesData.filter((s) => selectedServices.includes(s.id));
  const currentTotal = currentServiceDetails.reduce((sum, s) => sum + s.price, 0);

  // Generate WhatsApp confirmation message link
  const getWhatsAppLink = () => {
    if (!bookingDetails) return '';
    const text = `Hi Tattvam Salon & Spa, I'd like to confirm my luxury booking (ID: ${bookingDetails.id}):
- Services: ${bookingDetails.services.join(', ')}
- Stylist: ${bookingDetails.stylist}
- Date: ${bookingDetails.date}
- Time: ${bookingDetails.time}
- Name: ${bookingDetails.clientName}
Thank you!`;
    return `https://wa.me/919148544507?text=${encodeURIComponent(text)}`;
  };

  if (bookingConfirmed && bookingDetails) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto border border-gold/40 bg-luxury-charcoal/40 p-8 sm:p-12 text-center rounded-none relative overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        <div className="mx-auto w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        
        <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Booking Registered</span>
        <h2 className="font-serif text-3xl text-white mt-2">Appointment Scheduled</h2>
        <p className="font-sans text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Your reservation is locally registered. Please confirm your session with our coordinator via WhatsApp to finalize your slot.
        </p>

        {/* Invoice Summary */}
        <div className="my-8 p-6 bg-luxury-black/60 border border-luxury-border/60 text-left space-y-4 rounded-none font-sans text-sm">
          <div className="flex justify-between border-b border-luxury-border/40 pb-3 text-xs tracking-wider uppercase text-gray-400">
            <span>Booking Reference</span>
            <span className="text-white font-mono font-bold">{bookingDetails.id}</span>
          </div>
          <div className="space-y-2">
            <p className="text-gray-400"><strong className="text-white">Services:</strong> {bookingDetails.services.join(', ')}</p>
            <p className="text-gray-400"><strong className="text-white">Artisan:</strong> {bookingDetails.stylist}</p>
            <p className="text-gray-400"><strong className="text-white">Schedule:</strong> {bookingDetails.date} at {bookingDetails.time}</p>
            <p className="text-gray-400"><strong className="text-white">Client:</strong> {bookingDetails.clientName} ({bookingDetails.clientPhone})</p>
          </div>
          <div className="flex justify-between border-t border-luxury-border/40 pt-3 font-serif text-md text-gold">
            <span>Total Value</span>
            <span className="text-white">₹{bookingDetails.total}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 bg-[#25d366] hover:bg-[#20ba5a] text-white font-sans text-xs tracking-widest uppercase font-semibold px-8 py-4 rounded-none transition-colors"
          >
            <MessageSquare className="w-4 h-4 fill-white text-[#25d366]" />
            <span>Confirm via WhatsApp</span>
          </a>
          <button
            onClick={() => {
              setStep(1);
              setSelectedServices([]);
              setSelectedStylist('any');
              setSelectedDate('');
              setSelectedTime('');
              setClientDetails({ name: '', phone: '', email: '', notes: '' });
              setBookingConfirmed(false);
              setBookingDetails(null);
            }}
            className="inline-flex items-center justify-center space-x-2 border border-luxury-border/60 text-gray-400 hover:text-white hover:border-gold transition-all font-sans text-xs tracking-widest uppercase px-6 py-4 rounded-none"
          >
            <span>Book Another Session</span>
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Booking Form steps (Left 8 columns) */}
      <div className="lg:col-span-8 border border-luxury-border/60 bg-luxury-charcoal/30 backdrop-blur-md p-6 sm:p-8 rounded-none">
        
        {/* Step Indicator Header */}
        <div className="flex justify-between items-center mb-8 border-b border-luxury-border/40 pb-4 text-[10px] tracking-widest uppercase text-gray-500 font-sans">
          <span className={step === 1 ? 'text-gold font-bold' : ''}>1. Rituals</span>
          <ChevronRight className="w-3 h-3" />
          <span className={step === 2 ? 'text-gold font-bold' : ''}>2. Artisan</span>
          <ChevronRight className="w-3 h-3" />
          <span className={step === 3 ? 'text-gold font-bold' : ''}>3. Schedule</span>
          <ChevronRight className="w-3 h-3" />
          <span className={step === 4 ? 'text-gold font-bold' : ''}>4. Details</span>
        </div>

        {/* Step 1: Services selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-white">Select Your Services</h2>
              <p className="font-sans text-xs text-gray-400 mt-1">Choose one or more premium treatments for your reservation.</p>
            </div>
            
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {servicesData.map((service) => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <div
                    key={service.id}
                    onClick={() => handleToggleService(service.id)}
                    className={`p-4 border cursor-pointer transition-all duration-300 flex items-center justify-between rounded-none ${
                      isSelected ? 'border-gold bg-gold/5' : 'border-luxury-border/40 hover:border-luxury-border/80 bg-luxury-black/20'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-4 h-4 border flex items-center justify-center shrink-0 mt-0.5 rounded-none ${
                        isSelected ? 'border-gold bg-gold text-luxury-black' : 'border-luxury-border/80'
                      }`}>
                        {isSelected && <CheckCircle className="w-3.5 h-3.5 text-luxury-black stroke-[3]" />}
                      </div>
                      <div>
                        <h4 className="font-sans text-xs tracking-wider uppercase font-semibold text-white">{service.name}</h4>
                        <span className="font-sans text-[10px] text-gold tracking-wider uppercase mt-1 block">{service.duration}</span>
                      </div>
                    </div>
                    <span className="font-serif text-sm text-white shrink-0">₹{service.price}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t border-luxury-border/40">
              <button
                disabled={selectedServices.length === 0}
                onClick={handleServiceNext}
                className="bg-gold disabled:bg-luxury-border/40 disabled:text-gray-500 hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 px-8 flex items-center space-x-2 rounded-none transition-all"
              >
                <span>Select Stylist</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Stylist selection */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-white">Choose Your Specialist</h2>
              <p className="font-sans text-xs text-gray-400 mt-1">Select an expert stylist or select any open availability.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Option: Any Stylist */}
              <div
                onClick={() => setSelectedStylist('any')}
                className={`p-5 border cursor-pointer transition-all duration-300 flex flex-col justify-between h-36 rounded-none ${
                  selectedStylist === 'any' ? 'border-gold bg-gold/5' : 'border-luxury-border/40 hover:border-luxury-border/80 bg-luxury-black/20'
                }`}
              >
                <div className="w-8 h-8 rounded-full border border-luxury-border/60 flex items-center justify-center text-gold bg-luxury-charcoal">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs tracking-wider uppercase font-semibold text-white">Any Available Stylist</h4>
                  <p className="font-sans text-[10px] text-gray-500 mt-1">Maximize slot availability for faster booking.</p>
                </div>
              </div>

              {/* Real team options */}
              {teamData.map((stylist) => (
                <div
                  key={stylist.id}
                  onClick={() => setSelectedStylist(stylist.id)}
                  className={`p-5 border cursor-pointer transition-all duration-300 flex items-start space-x-4 rounded-none ${
                    selectedStylist === stylist.id ? 'border-gold bg-gold/5' : 'border-luxury-border/40 hover:border-luxury-border/80 bg-luxury-black/20'
                  }`}
                >
                  <img
                    src={stylist.imageUrl}
                    alt={stylist.name}
                    className="w-12 h-12 object-cover border border-luxury-border/60 shrink-0"
                  />
                  <div>
                    <h4 className="font-sans text-xs tracking-wider uppercase font-semibold text-white">{stylist.name}</h4>
                    <p className="font-sans text-[10px] text-gold uppercase mt-0.5">{stylist.role}</p>
                    <p className="font-sans text-[9px] text-gray-500 mt-1 line-clamp-2">{stylist.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-4 border-t border-luxury-border/40">
              <button
                onClick={() => setStep(1)}
                className="border border-luxury-border/60 text-gray-400 hover:text-white font-sans text-xs tracking-widest uppercase py-3.5 px-6 rounded-none"
              >
                Back
              </button>
              <button
                onClick={handleStylistNext}
                className="bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 px-8 flex items-center space-x-2 rounded-none"
              >
                <span>Choose Schedule</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time Selection */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-white">Select Date & Time</h2>
              <p className="font-sans text-xs text-gray-400 mt-1">Select your preferred salon treatment schedule.</p>
            </div>

            {/* Date Swiper */}
            <div className="space-y-3">
              <label className="font-sans text-[10px] tracking-widest uppercase text-gold block">Available Dates</label>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {availableDates.map((date) => {
                  const isSelected = selectedDate === date.isoString;
                  return (
                    <div
                      key={date.isoString}
                      onClick={() => setSelectedDate(date.isoString)}
                      className={`p-3 text-center cursor-pointer border transition-all duration-300 rounded-none flex flex-col justify-center ${
                        isSelected ? 'border-gold bg-gold/5 text-gold' : 'border-luxury-border/40 hover:border-luxury-border/80 text-gray-400 bg-luxury-black/20'
                      }`}
                    >
                      <span className="text-[10px] font-sans uppercase tracking-wider">{date.dayName}</span>
                      <span className="text-lg font-serif font-bold text-white mt-1">{date.dayNum}</span>
                      <span className="text-[9px] font-sans uppercase tracking-widest text-gray-500 mt-0.5">{date.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Grid */}
            {selectedDate && (
              <div className="space-y-3 animate-fade-in">
                <label className="font-sans text-[10px] tracking-widest uppercase text-gold block">Available Time Slots</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {availableTimes.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <div
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 text-center cursor-pointer border text-xs font-sans uppercase tracking-wider transition-all duration-300 rounded-none ${
                          isSelected ? 'border-gold bg-gold text-luxury-black font-semibold' : 'border-luxury-border/40 hover:border-luxury-border/80 text-gray-400 bg-luxury-black/20'
                        }`}
                      >
                        {time}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4 border-t border-luxury-border/40">
              <button
                onClick={() => setStep(2)}
                className="border border-luxury-border/60 text-gray-400 hover:text-white font-sans text-xs tracking-widest uppercase py-3.5 px-6 rounded-none"
              >
                Back
              </button>
              <button
                disabled={!selectedDate || !selectedTime}
                onClick={handleDateTimeNext}
                className="bg-gold disabled:bg-luxury-border/40 disabled:text-gray-500 hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 px-8 flex items-center space-x-2 rounded-none transition-colors"
              >
                <span>Enter Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Client details */}
        {step === 4 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-white">Client Details</h2>
              <p className="font-sans text-xs text-gray-400 mt-1">Please fill in your details to finalize your appointment reservation.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aysha Azmia"
                  value={clientDetails.name}
                  onChange={(e) => setClientDetails({ ...clientDetails, name: e.target.value })}
                  className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold rounded-none"
                />
              </div>

              <div className="space-y-2">
                <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={clientDetails.phone}
                  onChange={(e) => setClientDetails({ ...clientDetails, phone: e.target.value })}
                  className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold rounded-none"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. client@example.com"
                  value={clientDetails.email}
                  onChange={(e) => setClientDetails({ ...clientDetails, email: e.target.value })}
                  className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold rounded-none"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="font-sans text-[10px] tracking-widest uppercase text-gray-400">Special Notes / Requests</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Preferred hair styling options, specific product requests, etc."
                  value={clientDetails.notes}
                  onChange={(e) => setClientDetails({ ...clientDetails, notes: e.target.value })}
                  className="w-full bg-luxury-black/40 border border-luxury-border/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold rounded-none resize-none"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-luxury-border/40">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="border border-luxury-border/60 text-gray-400 hover:text-white font-sans text-xs tracking-widest uppercase py-3.5 px-6 rounded-none"
              >
                Back
              </button>
              <button
                type="submit"
                className="bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 px-8 flex items-center space-x-2 rounded-none transition-colors"
              >
                <span>Request Appointment</span>
                <CheckCircle className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

      </div>

      {/* Booking Summary Sidebar (Right 4 columns) */}
      <div className="lg:col-span-4 border border-luxury-border/60 bg-luxury-black/40 p-6 space-y-6 sticky top-28 rounded-none">
        <h3 className="font-serif text-md tracking-wider text-white uppercase pb-3 border-b border-luxury-border/40">Reservation Summary</h3>
        
        {/* Selected Services list */}
        <div className="space-y-4">
          <label className="font-sans text-[10px] tracking-widest uppercase text-gold">Selected Services</label>
          {selectedServices.length === 0 ? (
            <p className="font-sans text-xs text-gray-500 italic">No services chosen.</p>
          ) : (
            <div className="space-y-2">
              {currentServiceDetails.map((service) => (
                <div key={service.id} className="flex justify-between text-xs py-1 border-b border-luxury-border/20 last:border-0">
                  <span className="text-gray-300 font-sans">{service.name}</span>
                  <span className="text-white font-serif shrink-0 ml-4">₹{service.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Stylist */}
        <div className="space-y-2 pt-2 border-t border-luxury-border/20">
          <label className="font-sans text-[10px] tracking-widest uppercase text-gold block">Artisan Stylist</label>
          <div className="flex items-center space-x-2 text-xs">
            <User className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-gray-300 font-sans">
              {selectedStylist === 'any'
                ? 'Any Available Stylist'
                : teamData.find((t) => t.id === selectedStylist)?.name}
            </span>
          </div>
        </div>

        {/* Date and Time */}
        <div className="space-y-2 pt-2 border-t border-luxury-border/20">
          <label className="font-sans text-[10px] tracking-widest uppercase text-gold block">Date & Time</label>
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2 text-xs text-gray-300">
              <Calendar className="w-3.5 h-3.5 text-gray-500" />
              <span className="font-sans">{selectedDate || 'Not selected'}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-300">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              <span className="font-sans">{selectedTime || 'Not selected'}</span>
            </div>
          </div>
        </div>

        {/* Total Cost */}
        <div className="pt-4 border-t border-luxury-border/40 flex justify-between items-end font-serif">
          <span className="text-xs uppercase tracking-wider text-gold">Subtotal</span>
          <span className="text-xl text-white">₹{currentTotal}</span>
        </div>
      </div>

    </div>
  );
}

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Tailored Experiences</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Book Your Appointment</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        <Suspense fallback={
          <div className="text-center py-20 text-gray-400 font-sans text-sm tracking-widest uppercase">
            Loading booking options...
          </div>
        }>
          <BookingFormContent />
        </Suspense>
      </div>
    </main>
  );
}
