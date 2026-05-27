import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Lock, Unlock, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { businessDetails } from '../data';

interface HeaderProps {
  currentTab: 'home' | 'houses';
  setCurrentTab: (tab: 'home' | 'houses') => void;
  isOwnerMode: boolean;
  setIsOwnerMode: (active: boolean) => void;
}

export default function Header({ currentTab, setCurrentTab, isOwnerMode, setIsOwnerMode }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showPassModal, setShowPassModal] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'houses', label: 'Houses Available' },
    { id: 'about', label: 'About Us' },
    { id: 'why-choose-us', label: 'Why Choose Us' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (currentTab === 'home') {
        const scrollPosition = window.scrollY + 100;
        for (const item of navItems) {
          if (item.id === 'houses') continue;
          const el = document.getElementById(item.id);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(item.id);
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentTab]);

  useEffect(() => {
    if (currentTab === 'houses') {
      setActiveSection('houses');
    } else {
      setActiveSection('home');
    }
  }, [currentTab]);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (id === 'houses') {
      setCurrentTab('houses');
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } else {
      setCurrentTab('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 85,
            behavior: 'smooth',
          });
          setActiveSection(id);
        }
      }, 80);
    }
  };

  const verifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput === 'bigLarry') {
      setIsOwnerMode(true);
      setShowPassModal(false);
      setPassInput('');
      setPassError(false);
    } else {
      setPassError(true);
    }
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || currentTab === 'houses'
            ? 'bg-neutral-950/95 backdrop-blur-md py-4 shadow-xl border-b border-white/[0.06]'
            : 'bg-gradient-to-b from-black/80 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <span className="text-xl md:text-2xl font-serif font-black tracking-widest text-white transition-all group-hover:text-gold-400">
              LARRY <span className="text-gold-400 group-hover:text-white">REAL ESTATE</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm tracking-wider font-sans font-medium hover:text-gold-400 transition-colors duration-200 relative py-1 focus:outline-none ${
                  activeSection === item.id
                    ? 'text-gold-400 font-bold font-mono'
                    : 'text-neutral-300'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Contact & Owner Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Owner Toggle */}
            <button
              onClick={() => {
                if (isOwnerMode) {
                  setIsOwnerMode(false);
                } else {
                  setShowPassModal(true);
                }
              }}
              className={`flex items-center gap-2 text-3xs font-mono tracking-widest px-3 py-1.5 rounded-md transition-all border ${
                isOwnerMode
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
              }`}
              title="Owner Desk Action Center"
            >
              {isOwnerMode ? (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>OWNER MODE ACTIVE</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>OWNER PORTAL</span>
                </>
              )}
            </button>

            <a
              href={`tel:${businessDetails.phone}`}
              className="flex items-center gap-2 text-xs font-mono tracking-widest px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all border border-white/10"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              {businessDetails.formattedPhone}
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center lg:hidden gap-3">
            {/* Owner Toggle Mobile */}
            <button
              onClick={() => isOwnerMode ? setIsOwnerMode(false) : setShowPassModal(true)}
              className={`p-2 rounded-full border ${
                isOwnerMode
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400'
              }`}
              title="Owner Toggle"
            >
              {isOwnerMode ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </button>

            <a
              href={`tel:${businessDetails.phone}`}
              className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-gold-400 hover:text-white transition-colors animate-pulse"
              aria-label="Call Now"
            >
              <Phone className="w-4.5 h-4.5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-white hover:text-gold-400 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex flex-col justify-center items-center lg:hidden"
          >
            <div className="absolute top-6 right-6">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full border border-neutral-800 text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col items-center gap-6 mb-8 text-center">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-lg font-serif tracking-widest transition-all ${
                    activeSection === item.id
                      ? 'text-gold-400 font-semibold text-2xl font-mono'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col gap-3 w-4/5 max-w-xs text-center"
            >
              <a
                href={`tel:${businessDetails.phone}`}
                className="flex items-center justify-center gap-2 py-3 bg-neutral-900 border border-neutral-800 text-white hover:border-gold-400 rounded-lg font-sans tracking-wider text-sm text-center font-semibold transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-gold-400" />
                Call Agent
              </a>
              <a
                href={`${businessDetails.whatsappUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-sans tracking-wider text-sm text-center font-semibold transition-all shadow-lg"
              >
                <MessageSquare className="w-4.5 h-4.5 text-white" />
                WhatsApp Message
              </a>
              <p className="text-xs font-mono text-neutral-500 mt-4">
                Larry Real Estate • Ghana
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Owner Passcode Portal Overlay Modal */}
      <AnimatePresence>
        {showPassModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl w-full max-w-sm relative"
            >
              <button
                onClick={() => {
                  setShowPassModal(false);
                  setPassInput('');
                  setPassError(false);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-full border border-neutral-800 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                  <Key className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif font-black text-white uppercase tracking-widest">
                  Owner Desk Authorization
                </h3>
                <p className="text-xs text-neutral-400 max-w-xs leading-relaxed font-sans">
                  Enter your administrative passcode to enable file/video upload and deletions directly on the "Houses Available" tab.
                </p>
              </div>

              <form onSubmit={verifyPasscode} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="Enter Owner Passcode"
                    value={passInput}
                    onChange={(e) => {
                      setPassInput(e.target.value);
                      if (passError) setPassError(false);
                    }}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-lg py-3 px-4 text-sm text-white text-center font-mono placeholder-neutral-600 focus:outline-none transition-colors"
                    autoFocus
                  />
                  {passError && (
                    <p className="text-rose-500 font-mono text-[10px] uppercase tracking-widest text-center mt-2 animate-pulse">
                      Authorized Owners Only. Incorrect Code.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-500 text-neutral-950 rounded-lg text-xs font-mono font-bold uppercase tracking-widest transition-all shadow-lg"
                >
                  Verify Access
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
