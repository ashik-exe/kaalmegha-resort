import React from 'react';
import { MessageSquare } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppConcierge: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-30 pointer-events-auto">
      <a
        href={`https://wa.me/${RESORT_CONTACT.whatsappNumber}?text=Hello%20Kaalmegha%20Resort,%20I%20would%20like%20to%20inquire%20about%20villa%20availability.`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#14221A] hover:bg-[#0c1711] text-[#FAF8F5] shadow-lg border border-[#D4AF37]/35 transition-all duration-300 hover:border-[#D4AF37] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        aria-label="Contact Kaalmegha Concierge on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
        <span className="text-[11px] sm:text-xs font-medium tracking-wide">
          {t('কনসিয়ার্জ', 'Concierge')}
        </span>
      </a>
    </div>
  );
};
