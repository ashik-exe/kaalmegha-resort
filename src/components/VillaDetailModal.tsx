import React, { useEffect } from 'react';
import { X, Check, Users, Maximize, Bed, Bath, Calendar, MapPin } from 'lucide-react';
import { Villa, RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface VillaDetailModalProps {
  villa: Villa | null;
  onClose: () => void;
  onSelectVilla: (villaId: string) => void;
}

export const VillaDetailModal: React.FC<VillaDetailModalProps> = ({ villa, onClose, onSelectVilla }) => {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (villa) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [villa, onClose]);

  if (!villa) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-villa-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-white rounded-lg shadow-2xl border border-sand-300 text-charcoal-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accessible Close Button (Min 44x44px target) */}
        <button
          onClick={onClose}
          aria-label="Close villa details"
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1 overscroll-contain">
          
          {/* Modal Header Media */}
          <div className="relative aspect-[16/9] sm:h-80 w-full overflow-hidden bg-sand-200">
            <img
              src={villa.image}
              alt={villa.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            
            <div className="absolute bottom-5 left-5 right-5 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-gold-300 block mb-1">
                  {villa.tier} {t('রেসিডেন্স', 'Residence')}
                </span>
                <h2 id="modal-villa-title" className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  {villa.name}
                </h2>
                <p className="text-[#cfc8bd] text-xs flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3 h-3 text-gold-400 shrink-0" />
                  <span>{t('তালেপাবাদ, কালমেঘা — গাজীপুর', 'Talepabad, Kalmegha — Gazipur')}</span>
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-[10px] text-[#cfc8bd] uppercase tracking-wider block">
                  {t('অনুমোদিত ভাড়া', 'Verified Nightly Rate')}
                </span>
                <span className="font-serif text-2xl font-bold text-white">
                  ৳{villa.pricePerNight.toLocaleString()}
                  <span className="text-xs font-sans text-[#cfc8bd] font-normal">
                    {t(' / দিন', ' / day')}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="p-5 sm:p-8 space-y-6 text-xs text-charcoal-800">
            
            {/* Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded bg-sand-100 border border-sand-200 text-center">
              <div>
                <Maximize className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                <span className="text-charcoal-500 block text-[10px]">{t('আয়তন', 'Floor Space')}</span>
                <strong className="text-forest-950 font-semibold">{villa.size}</strong>
              </div>
              <div>
                <Users className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                <span className="text-charcoal-500 block text-[10px]">{t('ধারণক্ষমতা', 'Capacity')}</span>
                <strong className="text-forest-950 font-semibold">{villa.capacity}</strong>
              </div>
              <div>
                <Bed className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                <span className="text-charcoal-500 block text-[10px]">{t('বেডরুম', 'Bedrooms')}</span>
                <strong className="text-forest-950 font-semibold">{villa.bedrooms} {t('বেডরুম', 'Bedrooms')}</strong>
              </div>
              <div>
                <Bath className="w-4 h-4 text-forest-800 mx-auto mb-1" />
                <span className="text-charcoal-500 block text-[10px]">{t('বাথরুম', 'Bathrooms')}</span>
                <strong className="text-forest-950 font-semibold">{villa.bathrooms} {t('এনস্যুট', 'Ensuite')}</strong>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-serif text-lg font-normal text-forest-950 mb-1.5">
                {t('স্থাপত্যশৈলী ও সুযোগ-সুবিধা', 'Architectural Highlights & Ambience')}
              </h3>
              <p className="text-charcoal-600 leading-relaxed font-light">
                {villa.description}
              </p>
            </div>

            {/* Gallery Preview */}
            {villa.gallery.length > 1 && (
              <div>
                <h3 className="font-serif text-base font-normal text-forest-950 mb-2">
                  {t('অন্দরমহল ও বহিরঙ্গনের ছবি', 'Interior & Exterior Views')}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {villa.gallery.map((img, i) => (
                    <div key={i} className="aspect-[4/3] rounded overflow-hidden border border-sand-300">
                      <img src={img} alt={`${villa.name} photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <div>
              <h3 className="font-serif text-base font-normal text-forest-950 mb-2">
                {t('অন্তর্ভুক্ত সুবিধাসমূহ', 'Inclusions & Privileges')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {villa.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-charcoal-700">
                    <Check className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Policy */}
            <div className="p-3.5 bg-sand-100 rounded text-[11px] text-charcoal-600 border border-sand-200">
              <p>
                <strong className="text-forest-950">{t('রিসোর্ট নীতিমালা:', 'Published Policy:')}</strong>{' '}
                {t(
                  'সকল রেট ভ্যাট ও সার্ভিস চার্জ সাপেক্ষ। চেক-ইন দুপুর ১২:০০ এবং চেক-আউট সকাল ১১:০০।',
                  `${RESORT_CONTACT.terms.ratesPolicy} ${RESORT_CONTACT.terms.occupancyRules}`
                )}
              </p>
            </div>

          </div>
        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="p-4 sm:px-8 border-t border-sand-200 bg-sand-50 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2.5 border border-sand-400 rounded text-xs text-charcoal-700 hover:bg-sand-200 transition"
          >
            {t('বন্ধ করুন', 'Close')}
          </button>
          <button
            onClick={() => {
              onSelectVilla(villa.id);
              onClose();
            }}
            className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 font-semibold uppercase tracking-wider text-xs rounded transition flex items-center gap-1.5 shadow"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t('এই ভিলা বুকিং করুন', 'Reserve This Villa')}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

