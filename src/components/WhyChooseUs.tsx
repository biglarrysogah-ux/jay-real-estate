import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Gem, KeyRound, MessageSquare, Users, MapPin } from 'lucide-react';
import { whyChooseUs } from '../data';

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-gold" />,
  Gem: <Gem className="w-6 h-6 text-gold" />,
  KeyRound: <KeyRound className="w-6 h-6 text-gold" />,
  MessageSquare: <MessageSquare className="w-6 h-6 text-gold" />,
  Users: <Users className="w-6 h-6 text-gold" />,
  MapPin: <MapPin className="w-6 h-6 text-gold" />,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 relative bg-neutral-900 overflow-hidden">
      {/* Decorative dark vector blur lines */}
      <div className="absolute top-0 right-10 w-[400px] h-[400px] rounded-full bg-gold-400/[0.03] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-gold-400/[0.03] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 bg-gold-400/5 border border-gold-400/10 px-3 py-1 rounded">
            THE LARRY ADVANTAGE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-white">
            Why Discerning Buyers Choose Us
          </h2>
          <div className="h-[2px] w-20 bg-gold-400 mx-auto" />
          <p className="text-neutral-400 text-sm font-sans">
            Guiding your real estate journey with absolute precision, trusted neighborhood intelligence, and responsive communication protocols.
          </p>
        </div>

        {/* Six Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, borderColor: 'rgba(201, 147, 63, 0.4)' }}
              className="p-8 bg-neutral-950/60 border border-neutral-800/80 rounded-2xl shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Subtle top horizontal highlight bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent transition-transform -translate-x-full group-hover:translate-x-0 duration-500" />

              {/* Floating Backing Glow */}
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gold-400/5 rounded-full blur-xl group-hover:bg-gold-400/10 transition-colors" />

              {/* Icon Holder */}
              <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold-400/30 transition-all duration-300">
                {iconMap[item.iconName] || <ShieldCheck className="w-6 h-6 text-gold" />}
              </div>

              {/* Text Information */}
              <h3 className="text-lg md:text-xl font-serif font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-neutral-400 text-xs md:text-sm font-sans leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Simple visual stat footnote */}
        <div className="mt-16 text-center border-t border-neutral-800/80 pt-8">
          <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
            Licensed & Vetted Real Estate Brokerage • Licensed under GSRE-449-P
          </p>
        </div>

      </div>
    </section>
  );
}
