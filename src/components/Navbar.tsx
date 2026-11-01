import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Calendar, User, UserPlus, Info } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';

interface NavbarProps {
  currentPage: 'home' | 'villas' | 'booking';
  onNavigate: (page: 'home' | 'villas' | 'booking', sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalType, setAuthModalType] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: 'home' | 'villas' | 'booking', sectionId?: string) => {
    onNavigate(page, sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 transition-colors duration-200">
      {/* 1. Header Top Bar */}
      <div className="bg-[#101712] text-[#b8b0a2] border-b border-white/5 text-[11px] py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>Resort: Talepabad, Kalmegha — Gazipur</span>
            </div>
            <div className="hidden xl:flex items-center space-x-1.5 text-[#91897c]">
              <span>&bull;</span>
              <span>Head Office: House 10/C, Rd 95, Gulshan-2, Dhaka</span>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <a
              href={`tel:${RESORT_CONTACT.primaryPhone}`}
              className="flex items-center space-x-1.5 text-sand-100 hover:text-gold-400 transition"
            >
              <Phone className="w-3 h-3 text-gold-400" />
              <span className="font-mono tracking-wider">{RESORT_CONTACT.primaryPhone}</span>
            </a>

            <span className="text-white/10">|</span>

            {/* Preserved Original Navigation: Login & Register */}
            <div className="flex items-center space-x-3 text-[11px]">
              <button
                onClick={() => setAuthModalType('login')}
                className="flex items-center space-x-1 hover:text-white transition"
              >
                <User className="w-3 h-3 text-gold-400/80" />
                <span>Login</span>
              </button>
              <span className="text-white/20">/</span>
              <button
                onClick={() => setAuthModalType('register')}
                className="flex items-center space-x-1 hover:text-white transition"
              >
                <UserPlus className="w-3 h-3 text-gold-400/80" />
                <span>Register</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#14221a]/95 backdrop-blur-md shadow-md py-3 border-b border-white/10'
            : 'bg-[#14221a] py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Exact Official Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 text-left focus:outline-none"
            aria-label="Kaalmegha Home"
          >
            <img
              src={RESORT_CONTACT.logo}
              alt="Kaalmegha Country Club & Resort"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </button>

          {/* Preserved Navigation Items */}
          <div className="hidden lg:flex items-center space-x-7 text-xs font-medium tracking-wider text-[#d8d2c7]">
            <button
              onClick={() => handleNavClick('home')}
              className={`transition-colors py-1 ${
                currentPage === 'home'
                  ? 'text-white border-b border-gold-400 font-semibold'
                  : 'hover:text-white'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('villas')}
              className={`transition-colors py-1 ${
                currentPage === 'villas'
                  ? 'text-white border-b border-gold-400 font-semibold'
                  : 'hover:text-white'
              }`}
            >
              Our Villas
            </button>

            <button
              onClick={() => handleNavClick('home', 'amenities')}
              className="hover:text-white transition-colors py-1"
            >
              Amenities
            </button>

            <button
              onClick={() => handleNavClick('home', 'food')}
              className="hover:text-white transition-colors py-1"
            >
              Food
            </button>

            <button
              onClick={() => handleNavClick('home', 'events')}
              className="hover:text-white transition-colors py-1"
            >
              Events
            </button>

            <button
              onClick={() => handleNavClick('home', 'lifestyles')}
              className="hover:text-white transition-colors py-1"
            >
              Life Styles
            </button>

            <button
              onClick={() => handleNavClick('home', 'gallery')}
              className="hover:text-white transition-colors py-1"
            >
              Gallery
            </button>

            <button
              onClick={() => handleNavClick('home', 'location')}
              className="hover:text-white transition-colors py-1"
            >
              Location
            </button>
          </div>

          {/* Book Now Button & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleNavClick('booking')}
              className={`inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors ${
                currentPage === 'booking'
                  ? 'bg-white text-forest-950 font-bold'
                  : 'bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              <span>Book Now</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-sand-200 hover:text-white transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#cfc8bd]" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#101712] border-t border-white/10 px-5 pt-4 pb-6 space-y-2 text-xs">
            <button
              onClick={() => handleNavClick('home')}
              className={`block w-full text-left py-2 px-3 rounded uppercase tracking-wider ${
                currentPage === 'home' ? 'bg-white/10 text-white font-semibold' : 'text-[#cfc8bd]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('villas')}
              className={`block w-full text-left py-2 px-3 rounded uppercase tracking-wider ${
                currentPage === 'villas' ? 'bg-white/10 text-white font-semibold' : 'text-[#cfc8bd]'
              }`}
            >
              Our Villas
            </button>
            <button
              onClick={() => handleNavClick('home', 'amenities')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Amenities
            </button>
            <button
              onClick={() => handleNavClick('home', 'food')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Food
            </button>
            <button
              onClick={() => handleNavClick('home', 'events')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Events
            </button>
            <button
              onClick={() => handleNavClick('home', 'lifestyles')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Life Styles
            </button>
            <button
              onClick={() => handleNavClick('home', 'gallery')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Gallery
            </button>
            <button
              onClick={() => handleNavClick('home', 'location')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              Location & Contact
            </button>

            <div className="pt-3 border-t border-white/10 text-[11px] text-[#9a9284] space-y-2">
              <div className="flex gap-4 px-3 py-1">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalType('login');
                  }}
                  className="text-sand-100 hover:text-white"
                >
                  Login
                </button>
                <span>&bull;</span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalType('register');
                  }}
                  className="text-sand-100 hover:text-white"
                >
                  Register
                </button>
              </div>
              <div className="px-3">
                <p className="text-white font-mono">{RESORT_CONTACT.primaryPhone}</p>
                <p>Talepabad, Kalmegha — Gazipur</p>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Demo Feedback Modal */}
      {authModalType && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setAuthModalType(null)}
        >
          <div
            className="bg-white rounded p-6 sm:p-8 max-w-md w-full shadow-xl border border-sand-300 text-charcoal-800 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setAuthModalType(null)}
              className="absolute top-4 right-4 text-charcoal-400 hover:text-charcoal-800"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-forest-900 mb-2">
              <Info className="w-5 h-5 text-gold-600" />
              <h3 className="font-serif text-lg font-bold">
                {authModalType === 'login' ? 'Member Login' : 'Guest Registration'}
              </h3>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
              This is a presentation demo. Guest login and corporate member accounts connect directly to Kaalmegha's PMS database in production.
            </p>
            <p className="text-xs text-charcoal-600 mb-6 bg-sand-100 p-3 rounded border border-sand-200">
              To test the redesigned reservation experience, please proceed to <strong>Book Now</strong>.
            </p>
            <div className="flex justify-end gap-2 text-xs">
              <button
                onClick={() => setAuthModalType(null)}
                className="px-4 py-2 border border-sand-300 rounded text-charcoal-700 hover:bg-sand-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setAuthModalType(null);
                  handleNavClick('booking');
                }}
                className="px-4 py-2 bg-forest-900 text-white rounded font-medium hover:bg-forest-950"
              >
                Go to Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
