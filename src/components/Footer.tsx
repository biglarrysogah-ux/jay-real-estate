import { Facebook, Instagram, Linkedin, Youtube, Twitter, Phone, MessageSquare, Mail, MapPin, ArrowUp } from 'lucide-react';
import { businessDetails } from '../data';

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook className="w-4 h-4" />, url: 'https://facebook.com', label: 'Facebook' },
    { icon: <Instagram className="w-4 h-4" />, url: 'https://instagram.com', label: 'Instagram' },
    { icon: <Linkedin className="w-4 h-4" />, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Twitter className="w-4 h-4" />, url: 'https://twitter.com', label: 'Twitter' },
  ];

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Luxury Properties' },
    { id: 'about', label: 'About Us' },
    { id: 'why-choose-us', label: 'Why Choose Us' },
    { id: 'testimonials', label: 'Verify Testimonials' },
    { id: 'contact', label: 'VIP Contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-850 text-neutral-400">
      
      {/* Top Footer Segment */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo & Vision Block */}
          <div className="space-y-4">
            <button
              onClick={scrollToTop}
              className="font-serif text-2xl font-black text-white tracking-widest text-left focus:outline-none"
            >
              LARRY <span className="text-gold-400">REAL ESTATE</span>
            </button>
            <p className="text-xs leading-relaxed text-neutral-400 font-sans">
              Accra’s premier real estate consultancy connecting domestic clients and diaspora families with vetted world-class modern architecture, absolute legal security, and luxurious comfort.
            </p>
            
            {/* Social media circle buttons */}
            <div className="flex gap-2.5 pt-2">
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-gold-400 hover:border-gold-400/30 transition-all shadow-md"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links short list */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-gold-400 transition-colors focus:outline-none text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Contacts Card */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
              Contact Desk
            </h3>
            <ul className="space-y-3 text-xs">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-sans text-neutral-400">{businessDetails.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${businessDetails.phone}`}
                  className="flex gap-2.5 items-center hover:text-gold-400 transition-colors group"
                >
                  <Phone className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
                  <span className="font-mono">{businessDetails.formattedPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`${businessDetails.whatsappUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 items-center hover:text-emerald-400 transition-colors group"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span className="font-mono">WhatsApp: 0546995134</span>
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-gold-400" />
                <span className="font-mono text-neutral-400">{businessDetails.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Verification declaration info */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
              Investor Vetting
            </h3>
            <div className="bg-neutral-900 border border-neutral-850 rounded-xl p-4 space-y-2.5">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1" />
                <p className="text-[10px] text-neutral-300 font-sans font-bold uppercase tracking-wider">
                  Verified Real Estate Listing
                </p>
              </div>
              <p className="text-[10px] text-neutral-400 leading-normal font-sans">
                Each property listed carries certified structural inspection certificates, completely verified titles, and clean legal ownership records.
              </p>
              <div className="pt-1.5">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-3xs uppercase font-mono tracking-widest text-gold-400 hover:text-white transition-colors flex items-center gap-1 font-bold"
                >
                  Book Private Tour →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Visual footer bottom line */}
      <div className="bg-neutral-980 border-t border-neutral-850/40 py-6 text-2xs font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500">
            © {new Date().getFullYear()} Larry Real Estate. All rights reserved. Designed with extreme luxury precision.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <span className="text-neutral-800">|</span>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Luxury Service</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
