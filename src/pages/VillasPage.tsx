import React, { useState, useMemo } from 'react';
import { 
  Users, Maximize, Bed, Bath, Check, 
  Eye, SlidersHorizontal
} from 'lucide-react';
import { VILLAS_DATA, Villa, RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface VillasPageProps {
  onSelectVillaForBooking: (villaId: string) => void;
  onOpenVillaDetail: (villa: Villa) => void;
  onNavigateHome: () => void;
}

export const VillasPage: React.FC<VillasPageProps> = ({ 
  onSelectVillaForBooking, 
  onOpenVillaDetail,
  onNavigateHome
}) => {
  const { t } = useLanguage();
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [selectedCapacity, setSelectedCapacity] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'size-desc'>('recommended');

  // Filter & Sort Logic
  const filteredVillas = useMemo(() => {
    return VILLAS_DATA.filter((v) => {
      if (selectedTier !== 'All') {
        if (selectedTier === 'Royal' && v.tier !== 'Royal') return false;
        if (selectedTier === 'Presidential' && v.tier !== 'Presidential') return false;
        if (selectedTier === 'Super Luxury' && v.tier !== 'Super Luxury') return false;
        if (selectedTier === 'Luxury' && v.tier !== 'Luxury') return false;
        if (selectedTier === 'Deluxe' && v.tier !== 'Deluxe') return false;
      }

      if (selectedCapacity === 'Family') {
        if (!v.capacity.includes('6') && !v.capacity.includes('8')) return false;
      } else if (selectedCapacity === 'Large Group') {
        if (!v.capacity.includes('10') && !v.capacity.includes('12')) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
      if (sortBy === 'size-desc') {
        const sizeA = parseInt(a.size.replace(/[^0-9]/g, '')) || 0;
        const sizeB = parseInt(b.size.replace(/[^0-9]/g, '')) || 0;
        return sizeB - sizeA;
      }
      return 0;
    });
  }, [selectedTier, selectedCapacity, sortBy]);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1f2421] pb-24">
      
      {/* 1. Page Header */}
      <section className="bg-[#101712] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-[#d5c7a6]">
            <button onClick={onNavigateHome} className="hover:text-white transition">
              {t('হোম', 'Home')}
            </button>
            <span>/</span>
            <span className="text-white">{t('আমাদের ভিলা', 'Our Villas')}</span>
          </nav>

          <h1 className="hero-fluid-title font-serif font-normal text-white">
            {t('আমাদের ভিলা ও ভাড়ার তালিকা', 'Our Villas & Rates')}
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-[#cfc8bd] font-light leading-relaxed">
            {t(
              'গাজীপুরের প্রাকৃতিক শালবনের মাঝে ১১টি অনন্য প্রাইভেট লাক্সারি ভিলা। প্রতিটি ভিলায় রয়েছে কিং এনস্যুট বেডরুম, মার্বেল সিঁড়ি এবং ২৪ ঘণ্টা উন্মুক্ত হট জাকুজি সুবিধা।',
              '11 private luxury residences set within the natural Sal forest of Gazipur. Each villa features king ensuite bedrooms, sculpted marble staircases, and 24-hour open-air thermal jacuzzi access.'
            )}
          </p>

          <p className="text-[11px] text-[#8f887c]">
            {RESORT_CONTACT.terms.ratesPolicy}
          </p>
        </div>
      </section>

      {/* 2. Clean Filters Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-md border border-sand-300 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Filter by Tier */}
            <div className="w-full lg:w-auto flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-charcoal-500 font-semibold mr-1 flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" /> {t('ক্যাটাগরি:', 'Tier:')}
              </span>
              {['All', 'Royal', 'Presidential', 'Super Luxury', 'Luxury', 'Deluxe'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3.5 py-1.5 rounded transition text-xs ${
                    selectedTier === tier
                      ? 'bg-[#14221A] text-white font-medium shadow-xs'
                      : 'bg-sand-100 text-charcoal-700 hover:bg-sand-200'
                  }`}
                >
                  {tier === 'All' ? t('সকল', 'All') : tier === 'Royal' ? 'Royal (5,000 sq ft)' : tier}
                </button>
              ))}
            </div>

            {/* Filter by Capacity & Sort */}
            <div className="w-full lg:w-auto flex flex-wrap items-center justify-between lg:justify-end gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-charcoal-500 font-medium">{t('অতিথি সংখ্যা:', 'Party:')}</span>
                <select
                  value={selectedCapacity}
                  onChange={(e) => setSelectedCapacity(e.target.value)}
                  className="bg-sand-100 border border-sand-300 rounded px-3 py-1.5 text-charcoal-800 focus:outline-none cursor-pointer"
                >
                  <option value="All">{t('সকল অতিথি সীমা', 'All Capacities')}</option>
                  <option value="Family">{t('পরিবার (৬–৮ জন)', 'Family (Up to 6–8)')}</option>
                  <option value="Large Group">{t('বড় গ্রুপ (১০–১২ জন)', 'Large Group (Up to 10–12)')}</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-charcoal-500 font-medium">{t('সর্ট:', 'Sort:')}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-sand-100 border border-sand-300 rounded px-3 py-1.5 text-charcoal-800 focus:outline-none cursor-pointer"
                >
                  <option value="recommended">{t('নির্বাচিত ক্রম', 'Featured Order')}</option>
                  <option value="price-asc">{t('ভাড়া: কম থেকে বেশি', 'Price: Low to High')}</option>
                  <option value="price-desc">{t('ভাড়া: বেশি থেকে কম', 'Price: High to Low')}</option>
                  <option value="size-desc">{t('সর্ববৃহৎ আয়তন', 'Largest Space')}</option>
                </select>
              </div>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-sand-200 flex items-center justify-between text-xs text-charcoal-500">
            <span>
              {t('প্রদর্শিত হচ্ছে', 'Showing')} <strong className="text-forest-950 font-semibold">{filteredVillas.length}</strong> {t('টি অনুমোদিত ভিলা', 'verified residences')}
            </span>
            {(selectedTier !== 'All' || selectedCapacity !== 'All' || sortBy !== 'recommended') && (
              <button
                onClick={() => {
                  setSelectedTier('All');
                  setSelectedCapacity('All');
                  setSortBy('recommended');
                }}
                className="text-forest-900 underline text-xs font-medium hover:text-gold-700"
              >
                {t('ফিল্টার রিসেট করুন', 'Reset Filters')}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. Villa Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVillas.map((villa) => (
            <div
              key={villa.id}
              className="bg-white rounded-md border border-sand-300 overflow-hidden shadow-xs hover:border-gold-500/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-sand-200">
                  <img
                    src={villa.image}
                    alt={villa.name}
                    className="w-full h-full object-cover image-zoom-subtle"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 backdrop-blur-xs text-gold-300 text-[10px] uppercase font-semibold rounded">
                    {villa.tier}
                  </div>
                  {villa.tag && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#D4AF37] text-forest-950 text-[10px] uppercase font-bold tracking-wider rounded">
                      {villa.tag}
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between text-xs text-charcoal-500 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5 text-forest-800" />
                      {villa.size}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-forest-800" />
                      {villa.capacity}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-normal text-forest-950 mb-2">
                    {villa.name}
                  </h2>

                  <p className="text-charcoal-600 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                    {villa.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs text-charcoal-700 bg-sand-100 p-2.5 rounded mb-4">
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-gold-600" />
                      <span>{villa.bedrooms} {t('বেডরুম', 'Bedrooms')}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-gold-600" />
                      <span>{villa.bathrooms} {t('এনস্যুট বাথ', 'Ensuite Baths')}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-charcoal-700">
                    {villa.features.slice(0, 2).map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0">
                <div className="pt-4 border-t border-sand-200 flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-charcoal-500 block">
                      {t('প্রতি রাতের ভাড়া', 'Nightly Rate')}
                    </span>
                    <span className="font-serif text-2xl font-normal text-forest-950">
                      ৳{villa.pricePerNight.toLocaleString()}
                    </span>
                    <span className="text-xs text-charcoal-500 font-sans font-normal">
                      {t(' / দিন', ' / day')}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-800 font-medium">
                    {t('উপলব্ধ', 'Available')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onOpenVillaDetail(villa)}
                    className="py-2.5 px-3 border border-sand-400 text-charcoal-800 hover:bg-sand-100 text-xs font-medium rounded transition flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t('বিস্তারিত', 'Details')}</span>
                  </button>

                  <button
                    onClick={() => onSelectVillaForBooking(villa.id)}
                    className="py-2.5 px-3 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 text-xs font-semibold uppercase tracking-wider rounded transition shadow-xs text-center"
                  >
                    {t('বুকিং করুন', 'Book Now')}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
