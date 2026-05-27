import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-neutral-950">
      
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] rounded-full bg-gold-400/[0.02] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] rounded-full bg-gold-400/[0.02] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 bg-gold-400/5 border border-gold-400/10 px-3 py-1 rounded">
            TRUST AND VERDICTS
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-white">
            What Our Elite Clients Say
          </h2>
          <div className="h-[2px] w-20 bg-gold-400 mx-auto" />
          <p className="text-neutral-400 text-sm font-sans">
            Read authentic reviews from families and corporate investors who secured their legacy estates through Larry Real Estate.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-neutral-900/50 hover:bg-neutral-900 border border-neutral-800/80 hover:border-gold-500/20 p-8 rounded-2xl relative shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Floating Quote Icon decorative element */}
              <div className="absolute top-6 right-6 text-neutral-800/40 pointer-events-none">
                <Quote className="w-10 h-10 stroke-[1.5]" />
              </div>

              {/* Verified Badge / Stars */}
              <div className="space-y-4">
                <div className="flex gap-1.2 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, stIdx) => (
                    <Star key={stIdx} className="w-4 h-4 fill-amber-400 stroke-none" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-neutral-300 font-sans text-sm md:text-base italic leading-relaxed font-light">
                  “{t.review}”
                </p>
              </div>

              {/* Author Details - Elegant letter initial badge (No stock images) */}
              <div className="flex gap-3.5 items-center mt-8 pt-6 border-t border-neutral-800/60">
                <div className="w-11 h-11 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold text-xs font-mono font-bold flex items-center justify-center shadow-inner select-none uppercase">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-white tracking-wide">
                    {t.name}
                  </h4>
                  <p className="text-3xs font-mono text-neutral-500 uppercase tracking-widest mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
