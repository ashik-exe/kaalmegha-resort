import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: 'home' | 'villas' | 'booking', sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#111914] text-[#cfc8bd] border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Banner */}
        <div className="pb-12 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('home')}
              className="block text-left focus:outline-none"
              aria-label="Kaalmegha Home"
            >
              <img
                src={RESORT_CONTACT.logo}
                alt="Kaalmegha Country Club & Resort"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </button>
            <p className="font-serif italic text-sm text-[#e4ded5] pt-1">
              {t('প্রকৃতির কোলে অনন্য আভিজাত্য', RESORT_CONTACT.subTagline)}
            </p>
          </div>

          <div className="text-left md:text-right text-xs text-[#a8a196] space-y-1">
            <p>{t('তালেপাবাদ, কালমেঘা — গাজীপুর, বাংলাদেশ', 'Talepabad, Kalmegha — Gazipur, Bangladesh')}</p>
            <p>{t('কর্পোরেট অফিস: গুলশান-২, ঢাকা', 'Corporate Office: Gulshan-2, Dhaka')}</p>
          </div>
        </div>

        {/* 4 Clean Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-white/10">
          
          {/* Column 1: Resort Office */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wide uppercase text-xs">
              {t('রিসোর্ট অবস্থান', 'Resort Location')}
            </h4>
            <div className="space-y-2 text-xs leading-relaxed text-[#b5ada1]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>{RESORT_CONTACT.resortOffice.address}</span>
              </p>
              <p className="flex items-center gap-2 pt-1 text-[#938b7e]">
                <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>
                  {t(
                    `চেক-ইন: ${RESORT_CONTACT.terms.checkInTime} • চেক-আউট: ${RESORT_CONTACT.terms.checkOutTime}`,
                    `Check-in: ${RESORT_CONTACT.terms.checkInTime} • Check-out: ${RESORT_CONTACT.terms.checkOutTime}`
                  )}
                </span>
              </p>
              <div className="pt-2">
                <a
                  href={RESORT_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition text-xs"
                >
                  <span>{t('গুগল ম্যাপে দেখুন', 'Open in Google Maps')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Dhaka Head Office */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wide uppercase text-xs">
              {t('ঢাকা হেড অফিস', 'Dhaka Head Office')}
            </h4>
            <div className="space-y-2 text-xs leading-relaxed text-[#b5ada1]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>{RESORT_CONTACT.headOffice.address}</span>
              </p>
              <p className="text-[#938b7e]">
                {t(
                  'কর্পোরেট বুকিং, সম্পূর্ণ ভিলা বায়আউট ও ইভেন্ট সংক্রান্ত পরামর্শ।',
                  'Corporate reservations, private buyout inquiries, and event planning consultations.'
                )}
              </p>
            </div>
          </div>

          {/* Column 3: Verified Hotlines */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wide uppercase text-xs">
              {t('রিজার্ভেশন হটলাইন', 'Reservation Hotlines')}
            </h4>
            <div className="space-y-1.5 text-xs text-[#b5ada1]">
              {RESORT_CONTACT.hotlines.map((phone, idx) => (
                <a
                  key={idx}
                  href={`tel:${phone}`}
                  className="flex items-center gap-2 hover:text-white transition font-mono"
                >
                  <Phone className="w-3 h-3 text-gold-400/80" />
                  <span>{phone}</span>
                  {idx === 0 && (
                    <span className="text-[10px] text-gold-400 uppercase font-sans tracking-wider ml-1">
                      {t('(প্রধান)', '(Primary)')}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Preserved Original Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-white tracking-wide uppercase text-xs">
              {t('ওয়েবসাইট নেভিগেশন', 'Website Navigation')}
            </h4>
            <nav className="grid grid-cols-2 gap-y-1.5 gap-x-3 text-xs text-[#b5ada1]">
              <button
                onClick={() => onNavigate('home')}
                className="text-left hover:text-white transition"
              >
                {t('হোম', 'Home')}
              </button>
              <button
                onClick={() => onNavigate('villas')}
                className="text-left hover:text-gold-300 font-medium text-white transition"
              >
                {t('আমাদের ভিলা', 'Our Villas')}
              </button>
              <button
                onClick={() => onNavigate('home', 'amenities')}
                className="text-left hover:text-white transition"
              >
                {t('সুবিধাসমূহ', 'Amenities')}
              </button>
              <button
                onClick={() => onNavigate('home', 'food')}
                className="text-left hover:text-white transition"
              >
                {t('খাবার ও ডাইনিং', 'Food')}
              </button>
              <button
                onClick={() => onNavigate('home', 'events')}
                className="text-left hover:text-white transition"
              >
                {t('ইভেন্টস', 'Events')}
              </button>
              <button
                onClick={() => onNavigate('home', 'lifestyles')}
                className="text-left hover:text-white transition"
              >
                {t('লাইফস্টাইল', 'Life Styles')}
              </button>
              <button
                onClick={() => onNavigate('home', 'gallery')}
                className="text-left hover:text-white transition"
              >
                {t('গ্যালারি', 'Gallery')}
              </button>
              <button
                onClick={() => onNavigate('home', 'location')}
                className="text-left hover:text-white transition"
              >
                {t('লোকেশন', 'Location')}
              </button>
              <button
                onClick={() => onNavigate('booking')}
                className="text-left text-gold-400 hover:text-gold-300 font-medium transition col-span-2 pt-1"
              >
                {t('→ বুকিং করুন (সিমুলেটর)', '→ Book Now (Simulator)')}
              </button>
            </nav>
          </div>

        </div>

        {/* Bottom Terms & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-[#8f887c] gap-4">
          <p className="max-w-2xl text-[11px] leading-relaxed">
            {t(
              'সকল রেট ভ্যাট ও সার্ভিস চার্জ সাপেক্ষ। চেক-ইন দুপুর ১২:০০ এবং চেক-আউট সকাল ১১:০০।',
              `${RESORT_CONTACT.terms.ratesPolicy} ${RESORT_CONTACT.terms.occupancyRules}`
            )}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[11px] shrink-0">
            <span>&copy; {new Date().getFullYear()} Kaalmegha Country Club &amp; Resort</span>
            <span>&bull;</span>
            <a
              href={RESORT_CONTACT.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cfc8bd] hover:text-white transition"
            >
              kaalmegha.com
            </a>
            <span>&bull;</span>
            <a
              href={RESORT_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cfc8bd] hover:text-white transition"
            >
              {t('অফিসিয়াল ফেসবুক', 'Official Facebook')}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
