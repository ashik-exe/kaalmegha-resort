import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, Calendar, User, UserPlus, Info } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentPage: 'home' | 'villas' | 'booking';
  onNavigate: (page: 'home' | 'villas' | 'booking', sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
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
              <span>{t('রিসোর্ট: তালেপাবাদ, কালমেঘা — গাজীপুর', 'Resort: Talepabad, Kalmegha — Gazipur')}</span>
            </div>
            <div className="hidden xl:flex items-center space-x-1.5 text-[#91897c]">
              <span>&bull;</span>
              <span>{t('হেড অফিস: বাড়ি ১০/সি, রোড ৯৫, গুলশান-২, ঢাকা', 'Head Office: House 10/C, Rd 95, Gulshan-2, Dhaka')}</span>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            {/* Top Bar Language Switcher */}
            <div className="flex items-center space-x-1.5 text-xs bg-white/5 px-2 py-0.5 rounded border border-white/10">
              <button
                onClick={() => setLanguage('bn')}
                className={`px-1.5 py-0.5 rounded transition ${
                  language === 'bn' ? 'text-gold-400 font-bold' : 'text-[#91897c] hover:text-white'
                }`}
                aria-label="বাংলা ভাষায় দেখুন"
              >
                বাংলা
              </button>
              <span className="text-white/20">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded transition ${
                  language === 'en' ? 'text-gold-400 font-bold' : 'text-[#91897c] hover:text-white'
                }`}
                aria-label="View in English"
              >
                EN
              </button>
            </div>

            <span className="text-white/10">|</span>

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
                <span>{t('লগইন', 'Login')}</span>
              </button>
              <span className="text-white/20">/</span>
              <button
                onClick={() => setAuthModalType('register')}
                className="flex items-center space-x-1 hover:text-white transition"
              >
                <UserPlus className="w-3 h-3 text-gold-400/80" />
                <span>{t('রেজিস্টার', 'Register')}</span>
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
              {t('হোম', 'Home')}
            </button>

            <button
              onClick={() => handleNavClick('villas')}
              className={`transition-colors py-1 ${
                currentPage === 'villas'
                  ? 'text-white border-b border-gold-400 font-semibold'
                  : 'hover:text-white'
              }`}
            >
              {t('আমাদের ভিলা', 'Our Villas')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'amenities')}
              className="hover:text-white transition-colors py-1"
            >
              {t('সুবিধাসমূহ', 'Amenities')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'food')}
              className="hover:text-white transition-colors py-1"
            >
              {t('খাবার ও ডাইনিং', 'Food')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'events')}
              className="hover:text-white transition-colors py-1"
            >
              {t('ইভেন্টস', 'Events')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'lifestyles')}
              className="hover:text-white transition-colors py-1"
            >
              {t('লাইফস্টাইল', 'Life Styles')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'gallery')}
              className="hover:text-white transition-colors py-1"
            >
              {t('গ্যালারি', 'Gallery')}
            </button>

            <button
              onClick={() => handleNavClick('home', 'location')}
              className="hover:text-white transition-colors py-1"
            >
              {t('লোকেশন', 'Location')}
            </button>
          </div>

          {/* Book Now Button, Language Switcher & Mobile Toggle */}
          <div className="flex items-center space-x-2.5">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 text-xs font-medium rounded border border-white/20 text-[#e4ded5] hover:text-white hover:border-gold-400 transition flex items-center gap-1"
              aria-label={language === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            >
              <span className="text-[11px] font-semibold text-gold-400">
                {language === 'bn' ? 'English' : 'বাংলা'}
              </span>
            </button>

            <button
              onClick={() => handleNavClick('booking')}
              className={`inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors ${
                currentPage === 'booking'
                  ? 'bg-white text-forest-950 font-bold'
                  : 'bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              <span>{t('বুকিং করুন', 'Book Now')}</span>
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
            {/* Mobile Language Switcher */}
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
              <span className="text-[11px] uppercase tracking-wider text-[#9a9284]">
                {t('ভাষা নির্বাচন:', 'Language:')}
              </span>
              <div className="flex items-center space-x-1.5 text-xs bg-white/5 px-2 py-1 rounded border border-white/10">
                <button
                  onClick={() => setLanguage('bn')}
                  className={`px-2 py-0.5 rounded transition ${
                    language === 'bn' ? 'bg-[#D4AF37] text-forest-950 font-bold' : 'text-[#cfc8bd]'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-0.5 rounded transition ${
                    language === 'en' ? 'bg-[#D4AF37] text-forest-950 font-bold' : 'text-[#cfc8bd]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <button
              onClick={() => handleNavClick('home')}
              className={`block w-full text-left py-2 px-3 rounded uppercase tracking-wider ${
                currentPage === 'home' ? 'bg-white/10 text-white font-semibold' : 'text-[#cfc8bd]'
              }`}
            >
              {t('হোম', 'Home')}
            </button>
            <button
              onClick={() => handleNavClick('villas')}
              className={`block w-full text-left py-2 px-3 rounded uppercase tracking-wider ${
                currentPage === 'villas' ? 'bg-white/10 text-white font-semibold' : 'text-[#cfc8bd]'
              }`}
            >
              {t('আমাদের ভিলা', 'Our Villas')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'amenities')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('সুবিধাসমূহ', 'Amenities')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'food')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('খাবার ও ডাইনিং', 'Food')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'events')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('ইভেন্টস', 'Events')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'lifestyles')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('লাইফস্টাইল', 'Life Styles')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'gallery')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('গ্যালারি', 'Gallery')}
            </button>
            <button
              onClick={() => handleNavClick('home', 'location')}
              className="block w-full text-left py-2 px-3 rounded uppercase tracking-wider text-[#cfc8bd] hover:text-white"
            >
              {t('অবস্থান ও যোগাযোগ', 'Location & Contact')}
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
                  {t('লগইন', 'Login')}
                </button>
                <span>&bull;</span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalType('register');
                  }}
                  className="text-sand-100 hover:text-white"
                >
                  {t('রেজিস্টার', 'Register')}
                </button>
              </div>
              <div className="px-3">
                <p className="text-white font-mono">{RESORT_CONTACT.primaryPhone}</p>
                <p>{t('তালেপাবাদ, কালমেঘা — গাজীপুর', 'Talepabad, Kalmegha — Gazipur')}</p>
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
                {authModalType === 'login' ? t('মেম্বার লগইন', 'Member Login') : t('গেস্ট রেজিস্ট্রেশন', 'Guest Registration')}
              </h3>
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
              {t(
                'এটি একটি প্রেজেন্টেশন ডেমো। প্রোডাকশনে গেস্ট লগইন এবং কর্পোরেট মেম্বার অ্যাকাউন্ট সরাসরি কালমেঘার পিএমএস ডেটাবেজের সাথে যুক্ত থাকে।',
                'This is a presentation demo. Guest login and corporate member accounts connect directly to Kaalmegha\'s PMS database in production.'
              )}
            </p>
            <p className="text-xs text-charcoal-600 mb-6 bg-sand-100 p-3 rounded border border-sand-200">
              {t(
                'নতুন রিজার্ভেশন অভিজ্ঞতা পরীক্ষা করতে অনুগ্রহ করে বুকিং করুন-এ যান।',
                'To test the redesigned reservation experience, please proceed to Book Now.'
              )}
            </p>
            <div className="flex justify-end gap-2 text-xs">
              <button
                onClick={() => setAuthModalType(null)}
                className="px-4 py-2 border border-sand-300 rounded text-charcoal-700 hover:bg-sand-100"
              >
                {t('বন্ধ করুন', 'Close')}
              </button>
              <button
                onClick={() => {
                  setAuthModalType(null);
                  handleNavClick('booking');
                }}
                className="px-4 py-2 bg-forest-900 text-white rounded font-medium hover:bg-forest-950"
              >
                {t('বুকিং-এ যান', 'Go to Book Now')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
