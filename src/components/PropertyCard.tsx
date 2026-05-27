import React from 'react';
import { motion } from 'motion/react';
import { BedDouble, Bath, Maximize2, MapPin, MessageSquare, Calendar } from 'lucide-react';
import { Property } from '../types';
import { businessDetails } from '../data';

interface PropertyCardProps {
  key?: any;
  property: Property;
  onViewDetails: (property: any) => void;
  onBookInspection: (property: any) => void;
}

export default function PropertyCard({ property, onViewDetails, onBookInspection }: PropertyCardProps) {
  
  const handleContactAgent = (e: React.MouseEvent) => {
    e.stopPropagation();
    const textStr = `Hello Larry Real Estate, I am interested in *${property.title}* at *${property.location}* listed for *${property.price.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}*. Please let me know more details.`;
    const encoded = encodeURIComponent(textStr);
    window.open(`${businessDetails.whatsappUrl}?text=${encoded}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="group bg-neutral-900/40 hover:bg-neutral-900/80 border border-neutral-800/80 hover:border-gold-500/30 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-gold-500/2 transition-all duration-300 flex flex-col h-full cursor-pointer"
      onClick={() => onViewDetails(property)}
    >
      {/* Property Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-950">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          referrerPolicy="no-referrer"
        />

        {/* Gradient dark overlay under headers */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Price Tag Floating Overlay */}
        <div className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-lg">
          <span className="text-sm font-mono font-bold text-gold-400">
            {property.price.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0
            })}
          </span>
        </div>

        {/* Property Category Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="px-2.5 py-0.5 bg-gold text-neutral-950 text-2xs font-mono font-black uppercase tracking-widest rounded-md shadow-md">
            {property.type}
          </span>
        </div>

        {/* Highlight Spec Badge */}
        <div className="absolute bottom-4 right-4 bg-neutral-900/90 text-white/90 border border-white/5 text-3xs font-mono px-2 py-0.5 rounded uppercase tracking-wider">
          New Construction
        </div>
      </div>

      {/* Property Details Body */}
      <div className="p-5 md:p-6 flex-grow flex flex-col justify-between">
        <div>
          {/* Header Title */}
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-serif font-black text-white group-hover:text-gold-400 transition-colors duration-200">
              {property.title}
            </h3>
            <span className="text-2xs font-mono text-neutral-500 uppercase tracking-widest bg-neutral-950 px-2 py-1 rounded">
              Active
            </span>
          </div>

          {/* Location details */}
          <p className="flex items-center gap-1.5 text-xs text-neutral-400 font-sans mb-3.5">
            <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </p>

          {/* Short dynamic descriptions */}
          <p className="text-neutral-400 text-xs leading-relaxed font-sans mb-5 line-clamp-2">
            {property.description}
          </p>

          {/* Grid Spec Indicators */}
          <div className="grid grid-cols-3 gap-2.5 py-3.5 px-3 bg-neutral-950/50 border border-neutral-800/50 rounded-lg text-center mb-6">
            <div className="text-center">
              <span className="block text-3xs text-neutral-500 font-mono tracking-wider uppercase mb-0.5">Beds</span>
              <div className="flex items-center justify-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-gold" />
                <span className="text-xs font-semibold text-white font-mono">{property.beds}</span>
              </div>
            </div>
            <div className="text-center border-x border-neutral-800/60">
              <span className="block text-3xs text-neutral-500 font-mono tracking-wider uppercase mb-0.5">Baths</span>
              <div className="flex items-center justify-center gap-1">
                <Bath className="w-3.5 h-3.5 text-gold" />
                <span className="text-xs font-semibold text-white font-mono">{property.baths}</span>
              </div>
            </div>
            <div className="text-center">
              <span className="block text-3xs text-neutral-500 font-mono tracking-wider uppercase mb-0.5">Area</span>
              <div className="flex items-center justify-center gap-0.5">
                <Maximize2 className="w-3 h-3 text-gold" />
                <span className="text-xs font-semibold text-white font-mono">{property.sqft} sqft</span>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons Action Area */}
        <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-neutral-800/40">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookInspection(property);
            }}
            className="py-2 px-3 border border-neutral-800 hover:border-gold-400/50 hover:bg-gold-400/5 hover:text-gold-300 text-white text-3xs sm:text-2xs font-bold font-sans uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-gold-400" />
            Book Inspection
          </button>
          <button
            onClick={handleContactAgent}
            className="py-2 px-3 bg-gold hover:bg-gold-500 text-neutral-950 text-3xs sm:text-2xs font-bold font-sans uppercase tracking-widest rounded-lg transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Contact Agent
          </button>
        </div>
      </div>
    </motion.div>
  );
}
