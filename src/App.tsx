import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  ArrowUp, 
  Calendar, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  History, 
  X, 
  CheckCircle, 
  MapPin, 
  DollarSign, 
  Eye 
} from 'lucide-react';

import { Property, Inquiry } from './types';
import { properties, businessDetails } from './data';

import Header from './components/Header';
import PropertyCard from './components/PropertyCard';
import PropertyDetailModal from './components/PropertyDetailModal';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HousesAvailable from './components/HousesAvailable';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'houses'>('home');
  const [isOwnerMode, setIsOwnerMode] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isInquiryDrawerOpen, setIsInquiryDrawerOpen] = useState(false);

  // Load inquiries from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('larry_inquiries');
      if (stored) {
        setInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load inquiries', e);
    }

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Save new inquiry handler
  const handleAddInquiry = (newInquiry: Inquiry) => {
    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    try {
      localStorage.setItem('larry_inquiries', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save inquiry', e);
    }
  };

  const handleBookInspection = (property: Property) => {
    setSelectedProperty(property);
    // Smooth scroll down to the scheduler section inside the upcoming modal
    setTimeout(() => {
      const el = document.getElementById('property-modal-overlay');
      if (el) {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 450);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 85,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-neutral-950 text-neutral-100 font-sans min-h-screen selection:bg-gold-400 selection:text-neutral-950 antialiased overflow-x-hidden">
      
      {/* 1. Header Navigation */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isOwnerMode={isOwnerMode} 
        setIsOwnerMode={setIsOwnerMode} 
      />

      <AnimatePresence mode="wait">
        {currentTab === 'houses' ? (
          <motion.div
            key="houses-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {/* Separate Dynamic Houses Available Page */}
            <HousesAvailable isOwnerMode={isOwnerMode} onAddInquiry={handleAddInquiry} />
          </motion.div>
        ) : (
          <motion.div
            key="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* 2. Hero Section */}
            <section 
              id="home" 
              className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-950"
            >
              {/* Visual High-Res Luxury House Background Cover */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-102 filter brightness-80"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80')`,
                  referrerPolicy: 'no-referrer'
                } as React.CSSProperties}
              />

              {/* Precise dark luxury overlay for high readability contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/70 to-neutral-950/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/40" />

              {/* Tech abstract vector noise for fine detail grid */}
              <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />

              {/* Hero Copy Info */}
              <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-left flex flex-col items-start gap-6 pt-16 mt-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 backdrop-blur-md rounded-full"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span className="text-3xs md:text-2xs uppercase tracking-widest font-mono text-neutral-300 font-black">
                    Accra's Preeminent Luxury Estate Brokerage
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black text-white leading-[1.1] max-w-4xl tracking-tight"
                >
                  Find Your Dream Home With <span className="text-gold h-[2px]">Larry Real Estate</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.35 }}
                  className="text-sm sm:text-base md:text-lg text-neutral-300 font-sans max-w-2xl leading-relaxed font-light"
                >
                  Luxury, comfort, and affordable homes designed for modern living. Curated with exquisite design metrics and legally certified properties in prime gated communities.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-4"
                >
                  <button
                    onClick={() => setCurrentTab('houses')}
                    className="px-8 py-4 bg-gold hover:bg-gold-500 hover:scale-[1.02] active:scale-[0.98] text-neutral-950 font-sans text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-gold-500/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    View Available Houses
                    <ChevronRight className="w-4 h-4 bg-transparent stroke-[2.5]" />
                  </button>
                  
                  <a
                    href={`${businessDetails.whatsappUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-neutral-900/85 hover:bg-neutral-800/90 hover:scale-[1.02] active:scale-[0.98] text-white border border-neutral-800 hover:border-gold-400-hover rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2.5"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500 fill-emerald-500/10" />
                    Chat on WhatsApp
                  </a>
                </motion.div>

                {/* Inline miniature benefits highlights bottom */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ delay: 0.7, duration: 1 }}
                  className="grid grid-cols-3 gap-6 md:gap-12 mt-12 border-t border-white/5 pt-8 w-full max-w-3xl"
                >
                  <div>
                    <p className="text-lg md:text-xl font-mono font-bold text-white">100% Secure</p>
                    <p className="text-3xs uppercase tracking-wider text-neutral-400 mt-1 font-mono">No land disputes</p>
                  </div>
                  <div className="border-l border-white/5 pl-6 md:pl-12">
                    <p className="text-lg md:text-xl font-mono font-bold text-white">Gold Class</p>
                    <p className="text-3xs uppercase tracking-wider text-neutral-400 mt-1 font-mono">Premium finishing</p>
                  </div>
                  <div className="border-l border-white/5 pl-6 md:pl-12">
                    <p className="text-lg md:text-xl font-mono font-bold text-white">VIP Direct</p>
                    <p className="text-3xs uppercase tracking-wider text-neutral-400 mt-1 font-mono">Direct message Larry</p>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* 3. About Us & Verified Statistics */}
            <AboutUs />

            {/* 4. Features / Why Choose Us advantages */}
            <WhyChooseUs />

            {/* 5. Client Testimonials verified comments */}
            <Testimonials />

            {/* 6. General Inquiry & Maps Segment */}
            <ContactSection onAddInquiry={handleAddInquiry} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Corporate Footer */}
      <Footer />

      {/* ========================================================= */}
      {/* EXTRA LAYERS: Modals & Sliding Tray Widgets               */}
      {/* ========================================================= */}

      {/* A. Property Details Modal (Interactive Gallery + Booking) */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onAddInquiry={handleAddInquiry}
        />
      )}

      {/* B. Visual Inquiry Appointment Tracker Drawer (Injected VIP benefit) */}
      <AnimatePresence>
        {isInquiryDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsInquiryDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-900 border-l border-neutral-800 w-full max-w-sm h-full flex flex-col justify-between p-6 overflow-hidden relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-gold-400" />
                    <h3 className="text-base font-serif font-black text-white uppercase tracking-widest">
                      Your Schedulers
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsInquiryDrawerOpen(false)}
                    className="p-1.5 rounded-full border border-neutral-800 text-neutral-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {inquiries.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <History className="w-10 h-10 text-neutral-700 mx-auto stroke-[1.5]" />
                    <p className="text-xs text-neutral-400 font-sans max-w-[200px] mx-auto">
                      No active inspections scheduled yet. Use our property detail sheets to schedule a booking!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-210px)] pr-1">
                    <div className="flex justify-between items-center bg-neutral-950 p-2.5 rounded  border border-white/5 mb-2">
                      <span className="text-3xs font-mono uppercase text-emerald-500 font-bold tracking-widest">
                        Status tracker
                      </span>
                      <span className="text-3xs font-mono text-neutral-500">
                        {inquiries.length} Scheduled
                      </span>
                    </div>

                    {inquiries.map((inq, idx) => (
                      <div 
                        key={idx} 
                        className="p-4 bg-neutral-950/70 border border-neutral-800 rounded-xl space-y-3 relative group"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="px-2 py-0.5 bg-gold-400/15 border border-gold-400/20 text-gold-400 font-mono text-3xs rounded font-bold uppercase tracking-wider">
                              {inq.propertyTitle}
                            </span>
                            <h4 className="text-xs font-serif font-bold text-white mt-1.5">{inq.name}</h4>
                          </div>
                          <span className="text-3xs text-neutral-500 font-mono">{inq.date}</span>
                        </div>

                        <p className="text-3xs text-neutral-400 font-sans italic border-l-2 border-gold-400/30 pl-2 leading-relaxed line-clamp-2">
                          "{inq.message}"
                        </p>

                        <div className="flex items-center gap-1.5 pt-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-3xs font-mono uppercase tracking-widest text-emerald-500 font-bold">
                            WhatsApp Queue Active
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Drawer Call-to-actions */}
              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <a
                  href={`tel:${businessDetails.phone}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/5 border border-white/10 hover:bg-neutral-850 rounded-lg text-xs font-mono font-bold uppercase transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  Call Premium Support
                </a>
                <p className="text-[9px] text-neutral-500 font-mono text-center">
                  Larry Real Estate Co. • Airport Area Accra
                </p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* C. FIXED FLIGHT BUTTONS (Floating Interaction triggers) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        {/* Saved Scheduled tours panel floating cue */}
        {inquiries.length > 0 && (
          <motion.button
            initial={{ scale: 0, rotate: 15 }}
            animate={{ scale: 1, rotate: 0 }}
            onClick={() => setIsInquiryDrawerOpen(true)}
            className="p-3 bg-neutral-900 hover:bg-neutral-850 border border-gold-400/40 hover:border-gold animate-pulse text-gold-400 hover:text-white rounded-full shadow-2xl transition-all relative cursor-pointer"
            title="Schedules history panel"
          >
            <History className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-gold text-neutral-950 text-3xs font-mono font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-neutral-900">
              {inquiries.length}
            </span>
          </motion.button>
        )}

        {/* Back to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3 bg-neutral-900 border border-neutral-800 hover:border-gold text-gold-400 hover:text-white rounded-full shadow-2xl transition-colors cursor-pointer"
              aria-label="Scroll back layout up"
            >
              <ArrowUp className="w-5 h-5 pointer-events-none" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Call Now Instant Float dial */}
        <a
          href={`tel:${businessDetails.phone}`}
          className="p-3.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-gold-400 hover:text-white rounded-full shadow-2xl transition-all cursor-pointer flex items-center justify-center hover:scale-105"
          aria-label="Call Larry instantly"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* WhatsApp Chat instant green floating cue */}
        <a
          href={`${businessDetails.whatsappUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all flex items-center justify-center hover:scale-110 active:scale-95 duration-200"
          aria-label="Instant WhatsApp conversation"
        >
          <MessageSquare className="w-5.5 h-5.5 fill-white/10" />
        </a>
      </div>

    </div>
  );
}

