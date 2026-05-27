import { motion } from 'motion/react';
import { ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { stats } from '../data';

export default function AboutUs() {
  const values = [
    {
      icon: <Award className="w-5 h-5 text-gold-400" />,
      title: 'Uncompromised Quality',
      desc: 'Every home we list undergoes a stringent structural integrity audit and finishing review.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold-400" />,
      title: 'Absolute Trust & Legality',
      desc: 'All land titles and building permits are thoroughly vetted and clean, eliminating litigation.'
    },
    {
      icon: <Heart className="w-5 h-5 text-gold-400" />,
      title: 'Customer Satisfaction',
      desc: 'Our brokers guide you patiently, offering support from initial viewings to structural handover.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-neutral-950">
      
      {/* Decorative architectural grid background overlay */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] rounded-full bg-gold-400/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision & Beautiful overlay illustration */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 bg-gold-400/5 border border-gold-400/10 px-3 py-1 rounded">
              MEET THE BROKERAGE
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
              Honoring Trust, Delivering <span className="text-gold-400 italic">Prestige</span>
            </h2>
            <p className="text-neutral-300 font-sans text-sm md:text-base leading-relaxed">
              Larry Real Estate is committed to helping clients find quality, affordable, and luxurious homes. We provide trusted real estate services with honesty, professionalism, and customer satisfaction.
            </p>
            <p className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed">
              Leveraged by a reputation for pristine real estate brokerage in Accra's premium zones—including East Legon, Cantonments, and Airport Hills—our commitment is delivering spectacular structures that elevate you.
            </p>

            {/* Core Values Bullets */}
            <div className="pt-4 space-y-4">
              {values.map((v, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="mt-1 flex-shrink-0 p-2 bg-neutral-900 border border-neutral-800 rounded-lg">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-sans font-bold text-white uppercase tracking-wider">{v.title}</h3>
                    <p className="text-neutral-400 text-xs mt-0.5 max-w-md leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Bento of Statistics & Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              
              {/* Luxurious Abstrac Geometric Frame (No stock images) */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl relative bg-linear-to-br from-neutral-900 via-neutral-950 to-neutral-900 flex items-center justify-center p-8">
                {/* Gold glowing accent circles */}
                <div className="absolute top-4 left-4 w-4 bg-gold-400/20 h-4 rounded-full filter blur-xs" />
                <div className="absolute bottom-4 right-4 w-8 bg-gold-400/10 h-8 rounded-full filter blur-md" />
                <div className="absolute inset-4 border border-gold-400/10 rounded-xl pointer-events-none flex items-center justify-center">
                  <span className="text-[120px] font-serif text-gold-400/5 select-none absolute">LRE</span>
                </div>
                
                {/* Embedded absolute signature card */}
                <div className="absolute bottom-6 left-6 right-6 bg-neutral-950/95 border border-white/10 p-5 rounded-xl shadow-xl">
                  <p className="text-serif text-sm italic text-neutral-200">
                    "Real estate is not about volume—it is about absolute transparency and transferring a legacy."
                  </p>
                  <p className="text-xs font-mono font-bold text-gold-400 mt-2 text-right">
                    — Larry Sagah, Principal Director
                  </p>
                </div>
              </div>

              {/* Float badge indicator */}
              <div className="absolute -top-6 -right-5 md:-right-6 bg-gold text-neutral-950 p-4 md:p-5 rounded-2xl border border-gold shadow-2xl scale-95 md:scale-100">
                <p className="text-2xl md:text-3xl font-mono font-black text-center">10+</p>
                <p className="text-[10px] uppercase font-mono tracking-widest text-center font-bold">Years of Trust</p>
              </div>
            </div>

            {/* Stats Counter Blocks below */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((s, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="p-4 bg-neutral-905/40 hover:bg-neutral-900 border border-neutral-800 rounded-xl"
                >
                  <p className="text-2xl md:text-3xl font-mono font-black text-gold-400 mb-1">{s.value}</p>
                  <p className="text-[10px] md:text-xs font-mono tracking-wider text-neutral-400 uppercase leading-snug">{s.label}</p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
