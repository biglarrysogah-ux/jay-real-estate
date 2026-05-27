import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, BedDouble, Bath, Maximize2, MapPin, Calendar, Heart, Check, Building, MessageSquare, Phone } from 'lucide-react';
import { Property, Inquiry } from '../types';
import { businessDetails } from '../data';

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
  onAddInquiry: (inquiry: Inquiry) => void;
}

export default function PropertyDetailModal({ property, onClose, onAddInquiry }: PropertyDetailModalProps) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inspDate, setInspDate] = useState('');
  const [note, setNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Gallery slider control
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? property.gallery.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === property.gallery.length - 1 ? 0 : prev + 1));
  };

  // Submit Inquiry handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const newInquiry: Inquiry = {
      name,
      phone,
      email: email || 'N/A',
      message: `Inspection request for ${property.title} on ${inspDate || 'TBD'}. Notes: ${note || 'No notes'}`,
      propertyTitle: property.title,
      date: new Date().toLocaleDateString()
    };

    onAddInquiry(newInquiry);
    setIsSuccess(true);

    // Create custom prefilled message for Whatsapp
    const dateText = inspDate ? `on *${inspDate}*` : 'at your earliest convenience';
    const message = `Hello Larry Real Estate,

I am interested in Booking an Inspection for *${property.title}* valued at *${property.price.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}*.

My Details:
• Name: ${name}
• Phone: ${phone}
• Selected Inspection Date: ${inspDate || 'TBD'}
• Comments: ${note || 'None'}

Please confirm availability. Thanks!`;

    // Encode URL
    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/233546995134?text=${encodedMsg}`;

    // Gracefully wait short delay, then trigger WhatsApp
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div 
        id="property-modal-overlay"
        className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-5xl overflow-hidden shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button top right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-gold-300 border border-white/10 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Image Gallery (7 spans) */}
            <div className="lg:col-span-7 relative h-[280px] sm:h-[350px] md:h-[450px] lg:h-[550px] bg-black">
              <img
                src={property.gallery[currentImgIndex]}
                alt={`${property.title} detailed view`}
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Prev/Next Navigation Controls */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/85 text-white hover:text-gold-300 border border-white/10 transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/85 text-white hover:text-gold-300 border border-white/10 transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Tag indicator */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-gold hover:bg-gold-500 text-neutral-950 text-xs font-bold font-mono uppercase tracking-widest rounded-full">
                  {property.type}
                </span>
                <span className="px-3 py-1 bg-black/60 border border-white/10 text-white text-xs font-bold font-mono uppercase tracking-widest rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available Now
                </span>
              </div>

              {/* Thumbnails indicator bottom */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/40 backdrop-blur-xs p-2 rounded-lg border border-white/10">
                <div className="flex gap-1.5 overflow-x-auto">
                  {property.gallery.map((thumbnail, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImgIndex(idx)}
                      className={`w-12 h-10 rounded overflow-hidden border-2 transition-all ${
                        idx === currentImgIndex ? 'border-gold-400 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={thumbnail} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-mono text-neutral-300 px-2 py-1 bg-neutral-900/60 rounded border border-white/5">
                  {currentImgIndex + 1} / {property.gallery.length}
                </span>
              </div>
            </div>

            {/* Right: Info & Inquiry Submission (5 spans) */}
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between max-h-[550px] lg:max-h-[550px] overflow-y-auto">
              
              <div>
                {/* Header Information */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide">
                      {property.title}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-1 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-gold-400" />
                      {property.location}
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsLiked(!isLiked)}
                    className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700/60 transition-colors border border-neutral-700"
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'text-red-500 fill-red-500' : 'text-neutral-400'}`} />
                  </button>
                </div>

                {/* Price */}
                <div className="mb-5 py-2.5 px-4 bg-neutral-950/60 border border-neutral-800 rounded-xl flex items-center justify-between">
                  <span className="text-xs text-neutral-500 uppercase font-mono tracking-widest">Pricing</span>
                  <span className="text-2xl md:text-3xl font-mono font-bold text-gold-400">
                    {property.price.toLocaleString('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0
                    })}
                  </span>
                </div>

                {/* Core Specs */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3 bg-neutral-950/40 border border-neutral-800 rounded-lg text-center">
                    <BedDouble className="w-4.5 h-4.5 text-gold-400 mx-auto mb-1" />
                    <span className="block text-xs text-neutral-500 uppercase font-mono tracking-widest">Beds</span>
                    <span className="text-sm font-semibold text-white font-mono">{property.beds} Bedrooms</span>
                  </div>
                  <div className="p-3 bg-neutral-950/40 border border-neutral-800 rounded-lg text-center">
                    <Bath className="w-4.5 h-4.5 text-gold-400 mx-auto mb-1" />
                    <span className="block text-xs text-neutral-500 uppercase font-mono tracking-widest">Baths</span>
                    <span className="text-sm font-semibold text-white font-mono">{property.baths} Baths</span>
                  </div>
                  <div className="p-3 bg-neutral-950/40 border border-neutral-800 rounded-lg text-center">
                    <Maximize2 className="w-4.5 h-4.5 text-gold-400 mx-auto mb-1" />
                    <span className="block text-xs text-neutral-500 uppercase font-mono tracking-widest">Size</span>
                    <span className="text-sm font-semibold text-white font-mono">{property.sqft.toLocaleString()} sqft</span>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-xs text-neutral-400 font-mono uppercase tracking-widest mb-2 border-b border-neutral-800 pb-1">
                    Property Overview
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                    {property.description}
                  </p>
                </div>

                {/* Amenities / Features Checklist */}
                <div className="mb-8">
                  <h3 className="text-xs text-neutral-400 font-mono uppercase tracking-widest mb-2 border-b border-neutral-800 pb-1">
                    Premium Amenities
                  </h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {property.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors">
                        <span className="flex-shrink-0 w-4 h-4 rounded-full bg-gold-400/10 flex items-center justify-center border border-gold-400/20">
                          <Check className="w-2.5 h-2.5 text-gold-400" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Booking Module */}
              <div className="pt-4 border-t border-neutral-800">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-serif font-bold text-white tracking-widest uppercase flex items-center gap-1.5">
                          <Calendar className="w-4.5 h-4.5 text-gold-400 animate-bounce" />
                          Book Private Inspection
                        </h4>
                        <span className="text-2xs font-mono text-neutral-500">Fast Respond on WA</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input
                            type="text"
                            required
                            placeholder="Your Name *"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors font-sans"
                          />
                        </div>
                        <div>
                          <input
                            type="tel"
                            required
                            placeholder="Cell Number *"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors font-sans"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input
                            type="email"
                            placeholder="Email (Optional)"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors font-sans"
                          />
                        </div>
                        <div>
                          <input
                            type="date"
                            value={inspDate}
                            onChange={(e) => setInspDate(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-300 focus:outline-none focus:border-gold-400 transition-colors font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <textarea
                          placeholder="Your questions or special inspection instructions..."
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors font-sans resize-none"
                        />
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-gold hover:bg-gold-500 hover:scale-[1.01] active:scale-[0.99] text-neutral-950 text-xs font-bold font-sans uppercase tracking-widest rounded-lg transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Confirm & Book on WhatsApp
                        </button>
                        
                        <a
                          href={`tel:${businessDetails.phone}`}
                          className="p-2.5 bg-neutral-800 hover:bg-neutral-700 hover:scale-[1.01] active:scale-[0.99] text-gold-400 border border-neutral-700 rounded-lg transition-all flex items-center justify-center"
                          title="Call Now"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6 bg-neutral-950/60 border border-gold-400/20 rounded-xl px-4"
                    >
                      <div className="w-12 h-12 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-3 border border-gold-400/30">
                        <Check className="w-5 h-5 text-gold-400" />
                      </div>
                      <h4 className="text-sm font-serif font-black text-white tracking-wider mb-1">
                        Inspection Scheduled!
                      </h4>
                      <p className="text-2xs text-neutral-400 max-w-xs mx-auto mb-4 font-sans leading-relaxed">
                        Your inquiry has been stored locally. WhatsApp is opening automatically to securely coordinate dates with Larry Real Estate.
                      </p>
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => setIsSuccess(false)}
                          className="px-3 py-1.5 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white text-3xs font-semibold uppercase tracking-widest rounded font-mono transition-colors"
                        >
                          Book Another
                        </button>
                        <a
                          href={`${businessDetails.whatsappUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-3xs font-semibold uppercase tracking-widest rounded font-mono transition-colors flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" />
                          Open WhatsApp Manually
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
