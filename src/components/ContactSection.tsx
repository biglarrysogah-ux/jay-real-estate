import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MessageSquare, Clock, MapPin, Check, Send } from 'lucide-react';
import { businessDetails } from '../data';
import { Inquiry } from '../types';

interface ContactSectionProps {
  onAddInquiry: (inquiry: Inquiry) => void;
}

export default function ContactSection({ onAddInquiry }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const newInquiry: Inquiry = {
      name,
      phone,
      email: email || 'N/A',
      message: message || 'No message contents provided.',
      propertyTitle: interest,
      date: new Date().toLocaleDateString()
    };

    onAddInquiry(newInquiry);
    setIsSubmitted(true);

    // Direct WhatsApp message formatting for General Enquiries
    const msgTemplate = `Hello Larry Real Estate,

I have a *${interest}* regarding your luxury properties.

Inquirer Profile:
• Name: ${name}
• Phone: ${phone}
• Email: ${email || 'N/A'}

Message:
"${message || 'I would like to request more details and schedule a call.'}"

Please get back to me. Thank you!`;

    const encoded = encodeURIComponent(msgTemplate);
    const waUrl = `${businessDetails.whatsappUrl}?text=${encoded}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-neutral-900">
      
      {/* Decorative gradient blur in corner */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gold-400/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Side: Contact Information Cards & Mock Google Maps (5 Spans) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 bg-gold-400/5 border border-gold-400/10 px-3 py-1 rounded-sm">
                CONTACT CENTER
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black text-white leading-tight">
                Secure Your VIP Consultation
              </h2>
              <p className="text-neutral-400 text-sm font-sans max-w-sm">
                Connect instantly with Larry Sagah's brokerage team to coordinate private viewing schedules and check legal credentials.
              </p>

              {/* Direct Touch Triggers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`tel:${businessDetails.phone}`}
                  className="flex items-center gap-3 p-4 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-gold-400/30 group transition-all"
                >
                  <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-2xs text-neutral-500 font-mono uppercase tracking-wider">Instant Call</span>
                    <span className="text-xs font-bold text-white font-mono">{businessDetails.formattedPhone}</span>
                  </div>
                </a>
                
                <a
                  href={`${businessDetails.whatsappUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-emerald-950/20 border border-emerald-800/10 rounded-xl hover:border-emerald-500/30 group transition-all"
                >
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-2xs text-emerald-500/60 font-mono uppercase tracking-wider">WhatsApp</span>
                    <span className="text-xs font-bold text-white font-mono">0546995134</span>
                  </div>
                </a>
              </div>

              {/* Static Metadata Cards (Hours, Address) */}
              <div className="space-y-3.5 pt-2">
                <div className="flex gap-3.5 items-start">
                  <MapPin className="w-4.5 h-4.5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-xs text-neutral-300 font-bold">Office Address</span>
                    <span className="text-xs text-neutral-400 font-sans mt-0.5 block">{businessDetails.address}</span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Clock className="w-4.5 h-4.5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-xs text-neutral-300 font-bold">Business Hours</span>
                    <span className="text-xs text-neutral-400 font-sans mt-0.5 block">{businessDetails.hours}</span>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Mail className="w-4.5 h-4.5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-xs text-neutral-300 font-bold">Official Email</span>
                    <span className="text-xs text-neutral-400 font-mono mt-0.5 block">{businessDetails.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Visual CSS Grid Placeholder (Zero stock images) */}
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 h-[180px] group bg-neutral-950">
              <div 
                className="absolute inset-0 opacity-40 transition-all duration-700 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:16px_16px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              
              {/* Overlay floating pin */}
              <div className="absolute inset-0 flex flex-col justify-center items-center p-4">
                <div className="p-3 bg-neutral-950/80 border border-gold-400 rounded-full text-gold-400 shadow-xl mb-1.5 animate-bounce">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xs font-black uppercase text-white font-mono tracking-widest text-center">Airport Area, Accra</h3>
                <p className="text-[10px] text-neutral-400 text-center font-sans">No. 12 Liberation Road</p>
              </div>

              {/* Floating Google Link */}
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(businessDetails.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2.5 right-2.5 px-3 py-1 bg-neutral-900 border border-neutral-850 hover:border-gold-400/50 text-[10px] uppercase font-mono tracking-widest text-neutral-300 hover:text-white rounded"
              >
                Open Google Maps
              </a>
            </div>
          </div>

          {/* Right Side: Message Form (7 Spans) */}
          <div className="lg:col-span-7 bg-neutral-950/40 border border-neutral-800/80 rounded-2xl p-6 md:p-8 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white tracking-wide">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Fill out our client intake sheet. Submitting automatically bundles your notes and prepares a direct WhatsApp prompt.
                    </p>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-3xs uppercase font-mono tracking-widest text-neutral-400 block font-bold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-neutral-950/80 border border-neutral-800 rounded-lg text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-3xs uppercase font-mono tracking-widest text-neutral-400 block font-bold">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0546995134"
                        className="w-full px-4 py-3 bg-neutral-950/80 border border-neutral-800 rounded-lg text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-3xs uppercase font-mono tracking-widest text-neutral-400 block font-bold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-neutral-950/80 border border-neutral-800 rounded-lg text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-3xs uppercase font-mono tracking-widest text-neutral-400 block font-bold">
                        Inquiry Subject
                      </label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-4 py-3 bg-neutral-950/80 border border-neutral-800 rounded-lg text-sm text-neutral-300 focus:outline-none focus:border-gold-400 transition-colors cursor-pointer"
                      >
                        <option value="General Property inquiry">General Property Enquiry</option>
                        <option value="Booking Property 1 (House 1)">House 1 ($500,000)</option>
                        <option value="Booking Property 2 (House 2)">House 2 ($600,000)</option>
                        <option value="Booking Property 3 (House 3)">House 3 ($700,000)</option>
                        <option value="Offer / Price Negotiation">Offer / Price Negotiation</option>
                        <option value="Schedule Agency Call">Schedule VIP Agency Call</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-3xs uppercase font-mono tracking-widest text-neutral-400 block font-bold">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify neighborhood preferences, required bedrooms, or scheduling questions..."
                      className="w-full px-4 py-3 bg-neutral-950/80 border border-neutral-800 rounded-lg text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-gold-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gold hover:bg-gold-500 hover:scale-[1.01] active:scale-[0.99] text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-neutral-905" />
                    Submit & Send to WhatsApp
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col justify-center items-center text-center py-16"
                >
                  <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mb-5 border border-gold-400/30">
                    <Check className="w-6 h-6 text-gold-400" />
                  </div>
                  <h3 className="text-2xl font-serif font-black text-white tracking-wide mb-2">
                    Submission Received!
                  </h3>
                  <p className="text-sm text-neutral-400 max-w-sm leading-relaxed mb-6 font-sans">
                    Thank you! Your private catalog request has been saved to your local inquiry drawer. A secured WhatsApp messenger is loading in a new tab to submit straight to Larry Sagah.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-4 py-2 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white text-2xs uppercase tracking-widest font-mono rounded-lg transition-colors"
                    >
                      Fill Another Form
                    </button>
                    <a
                      href={`${businessDetails.whatsappUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-2xs uppercase tracking-widest font-mono rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Open WhatsApp Manually
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
