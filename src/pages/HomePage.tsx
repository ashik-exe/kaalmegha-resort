import React, { useState } from 'react';
import { 
  Calendar, Users, ArrowRight, Compass, 
  Check, Phone, 
  ExternalLink, Utensils, Sparkles, ChefHat, Clock, Award
} from 'lucide-react';
import { 
  VILLAS_DATA, 
  VERIFIED_DINING_PACKAGES, 
  CUISINE_EXPERIENCES, 
  DINING_ATMOSPHERE,
  AUTHENTIC_GALLERY, 
  RESORT_CONTACT, 
  Villa, 
  GalleryPhoto,
  VerifiedDiningPackage 
} from '../data/resortData';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onNavigate: (page: 'home' | 'villas' | 'booking', sectionId?: string) => void;
  onSelectVillaForBooking: (villaId: string, initialBookingData?: any) => void;
  onOpenVillaDetail: (villa: Villa) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onNavigate, 
  onSelectVillaForBooking,
  onOpenVillaDetail 
}) => {
  const { language, t } = useLanguage();

  // Quick Search Bar State
  const [checkIn, setCheckIn] = useState('2026-11-06');
  const [checkOut, setCheckOut] = useState('2026-11-08');
  const [guests, setGuests] = useState('8 Guests');
  const [selectedVillaTier, setSelectedVillaTier] = useState('royal-villa-1');

  // Food & Dining State
  const [activeDiningTier, setActiveDiningTier] = useState<'silver' | 'gold' | 'platinum'>('gold');
  const [selectedCuisineTab, setSelectedCuisineTab] = useState<number>(0); // 0: Bangla, 1: Mughol, 2: Continental
  const [selectedCourseTab, setSelectedCourseTab] = useState<'BREAKFAST' | 'LUNCH' | 'DINNER'>('LUNCH');

  // Gallery Filter & Lightbox State
  const [galleryCategory, setGalleryCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Filtered Gallery
  const filteredGallery: GalleryPhoto[] = galleryCategory === 'All'
    ? AUTHENTIC_GALLERY
    : AUTHENTIC_GALLERY.filter((p) => p.category === galleryCategory);

  // Featured Villas
  const featuredVillas = VILLAS_DATA.filter((v) => 
    ['royal-villa-1', 'presidential-1', 'super-luxury-1'].includes(v.id)
  );

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectVillaForBooking(selectedVillaTier, {
      checkIn,
      checkOut,
      guests
    });
  };

  const currentPackage: VerifiedDiningPackage = 
    VERIFIED_DINING_PACKAGES.find((p) => p.id === activeDiningTier) || VERIFIED_DINING_PACKAGES[1];

  const currentCuisine = currentPackage.cuisines[selectedCuisineTab] || currentPackage.cuisines[0];
  const currentCourse = currentCuisine.courses.find((c) => c.courseName === selectedCourseTab) || currentCuisine.courses[1];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#292a26]">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-[#101712]">
        {/* Authentic Background Photograph */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/about/hero-forest.jpg"
            alt="Kaalmegha Country Club & Resort Forest Canopy"
            className="w-full h-full object-cover opacity-45 transform scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101712] via-[#101712]/60 to-black/35" />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-24 pb-36">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[11px] text-[#e8d594] mb-6">
            <span className="font-bn-body">{t('প্রকৃতির কোলে অনন্য আভিজাত্য', 'Luxury Redefined')}</span>
            <span className="text-white/40">&bull;</span>
            <span className="tracking-widest uppercase font-medium">{t('তালেপাবাদ, গাজীপুর', 'Talepabad, Gazipur')}</span>
          </div>

          {language === 'bn' ? (
            <h1 className="hero-fluid-title font-bn-heading font-normal text-[#fbfaf8] mb-6 leading-tight">
              শালবনের স্নিগ্ধতায় <br className="hidden sm:inline" />
              <span className="italic font-light text-[#ded4c5]">অনন্য আভিজাত্য।</span>
            </h1>
          ) : (
            <h1 className="hero-fluid-title font-serif font-normal text-[#fbfaf8] mb-6">
              Luxury Redefined in the lap of <br className="hidden sm:inline" />
              <span className="italic font-light text-[#ded4c5]">Unspoiled Wilderness.</span>
            </h1>
          )}

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#d8d2c7] font-light leading-relaxed mb-10">
            {t(
              'ঢাকার কাছে গাজীপুরের প্রাকৃতিক শালবনের মাঝে ৫,০০০ বর্গফুটের সুবিশাল লাক্সারি ভিলা, ৩১টি বেডরুম ও স্যুট, এবং ২৪ ঘণ্টা উন্মুক্ত হট জাকুজি।',
              '31 bedrooms and guest suites across 5,000 sq. ft. private luxury villas, 24-hour open-air thermal jacuzzis, and peaceful Sal forest trails just outside Dhaka.'
            )}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onNavigate('booking')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 font-semibold uppercase tracking-wider text-xs rounded transition shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t('আপনার প্রাইভেট ভিলা বুকিং করুন', 'Book Your Private Villa')}
            </button>
            <button
              onClick={() => onNavigate('villas')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/15 border border-white/25 text-[#f4efe6] font-medium tracking-wide text-xs rounded transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t('১১টি ভিলা ও ভাড়ার তালিকা দেখুন', 'View 11 Villas & Rates')}
            </button>
          </div>
        </div>

        {/* Refined Quick Availability Bar */}
        <div className="absolute bottom-6 left-4 right-4 z-20 max-w-5xl mx-auto">
          <form
            onSubmit={handleQuickSearch}
            className="bg-[#14221A] border border-white/15 rounded-md p-4 sm:p-5 text-white shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#d5c7a6] font-medium mb-1.5">
                  {t('আগমনের তারিখ', 'Arrival')}
                </label>
                <div className="flex items-center bg-[#0c1711] border border-white/15 rounded px-3 py-2.5 text-xs focus-within:border-gold-400 transition">
                  <Calendar className="w-3.5 h-3.5 text-gold-400 mr-2 shrink-0" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="bg-transparent text-white focus:outline-none w-full"
                    aria-label="Check-in Date"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#d5c7a6] font-medium mb-1.5">
                  {t('প্রস্থানের তারিখ', 'Departure')}
                </label>
                <div className="flex items-center bg-[#0c1711] border border-white/15 rounded px-3 py-2.5 text-xs focus-within:border-gold-400 transition">
                  <Calendar className="w-3.5 h-3.5 text-gold-400 mr-2 shrink-0" />
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="bg-transparent text-white focus:outline-none w-full"
                    aria-label="Check-out Date"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#d5c7a6] font-medium mb-1.5">
                  {t('অতিথি সংখ্যা', 'Guests')}
                </label>
                <div className="flex items-center bg-[#0c1711] border border-white/15 rounded px-3 py-2.5 text-xs focus-within:border-gold-400 transition">
                  <Users className="w-3.5 h-3.5 text-gold-400 mr-2 shrink-0" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="bg-transparent text-white focus:outline-none w-full cursor-pointer"
                    aria-label="Number of Guests"
                  >
                    <option value="Couple (2 Guests)" className="bg-[#101712]">{t('দম্পতি (২ জন)', 'Couple (2 Guests)')}</option>
                    <option value="Family (4-6 Guests)" className="bg-[#101712]">{t('পরিবার (৪-৬ জন)', 'Family (4-6 Guests)')}</option>
                    <option value="8 Guests" className="bg-[#101712]">{t('৮ জন অতিথি', '8 Guests')}</option>
                    <option value="Large Group (10-12 Guests)" className="bg-[#101712]">{t('বড় গ্রুপ (১০-১২ জন)', 'Large Group (Up to 12 Guests)')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#d5c7a6] font-medium mb-1.5">
                  {t('ভিলা নির্বাচন', 'Residence')}
                </label>
                <div className="flex items-center bg-[#0c1711] border border-white/15 rounded px-3 py-2.5 text-xs focus-within:border-gold-400 transition">
                  <Compass className="w-3.5 h-3.5 text-gold-400 mr-2 shrink-0" />
                  <select
                    value={selectedVillaTier}
                    onChange={(e) => setSelectedVillaTier(e.target.value)}
                    className="bg-transparent text-white focus:outline-none w-full cursor-pointer"
                    aria-label="Select Villa"
                  >
                    <option value="royal-villa-1" className="bg-[#101712]">ROYAL VILLA-1 (৳38,450)</option>
                    <option value="royal-villa-2" className="bg-[#101712]">ROYAL VILLA-2 (৳38,450)</option>
                    <option value="presidential-1" className="bg-[#101712]">PRESIDENTIAL - 1 (৳34,400)</option>
                    <option value="super-luxury-1" className="bg-[#101712]">SUPER LUXURY- 1 (৳30,900)</option>
                    <option value="luxury-3" className="bg-[#101712]">LUXURY - 3 Serenity (৳28,200)</option>
                    <option value="deluxe-1" className="bg-[#101712]">DELUXE - 1 (৳24,650)</option>
                    <option value="deluxe-2" className="bg-[#101712]">DELUXE - 2 (৳22,450)</option>
                  </select>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 font-semibold uppercase tracking-wider text-xs rounded transition flex items-center justify-center gap-1.5 shadow"
                >
                  <span>{t('উপলব্ধতা যাচাই করুন', 'Check Availability')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. EDITORIAL NARRATIVE: "Luxury in the Forest" */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-widest text-gold-700 font-semibold block">
              {t('স্থাপত্যশৈলী ও কারুকার্য', 'Architectural Design & Craftsmanship')}
            </span>

            <h2 className="section-fluid-title font-serif font-normal text-forest-950 leading-tight">
              {t('শালবনের মাঝে আভিজাত্য', 'Luxury in the Forest')}
            </h2>

            <p className="text-charcoal-700 leading-relaxed text-sm sm:text-base font-light">
              {t(
                'আমাদের ভিলা ও স্যুটসমূহ প্রকৃতির সৌন্দর্যকে অক্ষুণ্ণ রেখে সর্বোচ্চ আভিজাত্য ও প্রশান্তির সমন্বয়ে সাজানো হয়েছে। প্রতিটি ভিলার শৈল্পিক বিন্যাস আপনার অবকাশ যাপনে যোগ করে অনন্য মাত্রা।',
                'Our villas and suites have been thoughtfully designed to provide the ultimate luxury while integrating the property’s natural beauty. Unique designs and layouts of the 31 bedrooms and guest suites add personality to your visit.'
              )}
            </p>

            <p className="text-charcoal-700 leading-relaxed text-sm font-light">
              {t(
                'মার্বেল পাথরের খোদাই করা সিঁড়ি, সেগুন কাঠের কারুকাজ করা দরজা, আধুনিক সকল সুযোগ-সুবিধা এবং প্রকৃতির সাথে মিশে থাকা স্থাপত্যশৈলী—পারিবারিক অবকাশ কিংবা রোমান্টিক ছুটির জন্য এক অনন্য ঠিকানা।',
                'You’ll find sculpted marble staircases, Teak wood doors with etched glass details, modern amenities paired harmoniously with extravagant textures, customized grass-crate, and beautifully wrought iron railing in our villas whether you’re planning a romantic escape or a family retreat.'
              )}
            </p>

            {/* 24-Hour Hot Jacuzzi */}
            <div className="pt-4 border-t border-sand-300 space-y-1.5">
              <h3 className="font-serif text-lg font-bold text-forest-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>{t('ওপেন এয়ার জাকুজি (২৪ ঘণ্টা উন্মুক্ত)', 'Open Air Jacuzzi (24 Hours Open)')}</span>
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                {t(
                  'পেশাদার নকশায় তৈরি উন্মুক্ত হট জাকুজি আপনার ও আপনার পরিবারের জন্য এনে দেয় পূর্ণ প্রশান্তি ও বিনোদন। শীত বা গ্রীষ্ম—বছরের প্রতিটি দিন ২৪ ঘণ্টাই এটি আপনার সেবায় উন্মুক্ত।',
                  'Professionally designed open-air hot Jacuzzi means total relaxation and fun for you and your family. Whether it\'s winter or summer, your private Jacuzzi is open 24 hours round the year.'
                )}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3">
              <div className="aspect-[4/5] rounded overflow-hidden shadow-sm border border-sand-300">
                <img
                  src="/assets/about/luxury-forest.jpg"
                  alt="Kaalmegha Luxury in the Forest"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <p className="text-[11px] text-charcoal-500 italic">
                {t('মার্বেল সিঁড়ি ও সেগুন কাঠের কারুকাজ।', 'Sculpted marble staircases & teak detailing.')}
              </p>
            </div>

            <div className="space-y-3 pt-6 sm:pt-10">
              <div className="aspect-[4/5] rounded overflow-hidden shadow-sm border border-sand-300">
                <img
                  src="/assets/about/open-air-jacuzzi.jpg"
                  alt="24-Hour Open Air Hot Jacuzzi at Kaalmegha"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <p className="text-[11px] text-charcoal-500 italic">
                {t('২৪ ঘণ্টা উন্মুক্ত থার্মাল জাকুজি।', '24-Hour thermal open-air jacuzzi.')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SIGNATURE VILLA COLLECTION */}
      <section className="py-24 bg-[#14221A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#d5c7a6] font-medium block mb-1">
                {t('আবাসন ও ভাড়ার বিবরণী', 'Accommodations & Rates')}
              </span>
              <h2 className="section-fluid-title font-serif font-normal text-white">
                {t('সিগনেচার ভিলা কালেকশন', 'Signature Villa Collection')}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('villas')}
              className="inline-flex items-center gap-2 text-[#e8d594] hover:text-white text-xs font-semibold uppercase tracking-wider transition"
            >
              <span>{t('সকল ১১টি ভিলা ও বিবরণ দেখুন →', 'Explore All 11 Residences →')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredVillas.map((villa) => (
              <div
                key={villa.id}
                className="bg-[#0c1711] rounded border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-gold-500/40 transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={villa.image}
                      alt={villa.name}
                      className="w-full h-full object-cover image-zoom-subtle"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/70 backdrop-blur-sm text-gold-300 text-[10px] uppercase tracking-wider font-semibold rounded">
                      {villa.tier}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-xs text-[#a8a196] mb-1.5">
                      <span>{villa.size}</span>
                      <span>{villa.capacity}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-normal text-white mb-2">
                      {villa.name}
                    </h3>

                    <p className="text-[#b5ada1] text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                      {villa.description}
                    </p>

                    <div className="space-y-1.5 text-xs text-[#cfc8bd]">
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{villa.bedrooms} {t('টি কিং এনস্যুট বেডরুম', 'King Ensuite Bedrooms')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                        <span>{t('২৪ ঘণ্টা হট জাকুজি সুবিধা', '24-Hour Hot Jacuzzi Access')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#8f887c] block">
                        {t('প্রতি রাতের ভাড়া', 'Nightly Rate')}
                      </span>
                      <span className="font-serif text-xl font-bold text-white">
                        ৳{villa.pricePerNight.toLocaleString()}
                        <span className="text-xs text-[#8f887c] font-sans font-normal">
                          {t(' / দিন', ' / day')}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenVillaDetail(villa)}
                        className="px-3.5 py-2 text-xs text-[#cfc8bd] hover:text-white border border-white/20 rounded transition"
                      >
                        {t('বিস্তারিত', 'Details')}
                      </button>
                      <button
                        onClick={() => onSelectVillaForBooking(villa.id)}
                        className="px-4 py-2 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 font-semibold text-xs uppercase tracking-wider rounded transition"
                      >
                        {t('বুকিং', 'Book')}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. ASYMMETRIC RESORT AMENITIES SECTION */}
      <section id="amenities" className="py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-widest text-gold-700 font-semibold block mb-1">
            {t('বিনোদন ও কার্যক্রম', 'Recreation & Activities')}
          </span>
          <h2 className="section-fluid-title font-serif font-normal text-forest-950 mb-2">
            {t('রিসোর্টের বিশেষ সুবিধাসমূহ', 'Signature Amenities')}
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed">
            {t(
              'শালবনের মেঠোপথে ঘোড়ায় চড়া থেকে শুরু করে উন্মুক্ত হট জাকুজির উষ্ণ স্পর্শ—কালমেঘা প্রশান্তি এবং আউটডোর অ্যাডভেঞ্চারের এক অপূর্ব মেলবন্ধন।',
              'From riding thoroughbred horses through pine-scented woodland paths to soaking in open-air hot jacuzzis, Kaalmegha balances peaceful retreat with outdoor pursuits.'
            )}
          </p>
        </div>

        {/* Asymmetric 2 Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded border border-sand-300 overflow-hidden flex flex-col justify-between shadow-sm">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/assets/amenities/horse-riding.jpg"
                alt="Woodland Horse Riding at Kaalmegha"
                className="w-full h-full object-cover image-zoom-subtle"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] uppercase tracking-wider text-gold-700 font-semibold block mb-1">
                {t('খেলাধুলা ও রোমাঞ্চ', 'Sports & Adventure')}
              </span>
              <h3 className="font-serif text-2xl font-normal text-forest-950 mb-2">
                {t('শালবনে ঘোড়সওয়ারী', 'Woodland Horse Riding')}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                {t(
                  'কালমেঘা কান্ট্রি ক্লাব ও রিসোর্টের মনোরম প্রাকৃতিক পরিবেশে ঘোড়ায় চড়ার আনন্দ উপভোগ করুন। প্রশিক্ষিত ঘোড়া এবং অভিজ্ঞ গাইডের তত্ত্বাবধানে এটি সম্পূর্ণ নিরাপদ ও রোমাঞ্চকর।',
                  'Experience the thrill of horse riding at Kaalmegha Country Club and Resort, where guests of all skill levels can enjoy a scenic ride through our lush landscapes. Well-trained horses and expert guides ensure a safe adventure.'
                )}
              </p>
            </div>
          </div>

          <div className="bg-white rounded border border-sand-300 overflow-hidden flex flex-col justify-between shadow-sm">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src="/assets/about/open-air-jacuzzi.jpg"
                alt="24-Hour Open Air Jacuzzi at Kaalmegha"
                className="w-full h-full object-cover image-zoom-subtle"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] uppercase tracking-wider text-gold-700 font-semibold block mb-1">
                {t('থার্মাল ওয়েলনেস', 'Thermal Wellness')}
              </span>
              <h3 className="font-serif text-2xl font-normal text-forest-950 mb-2">
                {t('ওপেন-এয়ার হট জাকুজি (২৪ ঘণ্টা খোলা)', 'Open-Air Hot Jacuzzi (24 Hours Open)')}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                {t(
                  'পেশাদার নকশায় নির্মিত খোলামেলা হট জাকুজি আপনার ও আপনার পরিবারের জন্য নিশ্চিত করে পরম রিলাক্সেশন। শীতের সকাল কিংবা তারার নিচে গ্রীষ্মের রাত—বছরের ৩৬৫ দিন ২৪ ঘণ্টাই উপভোগ্য।',
                  'Professionally designed open-air hot Jacuzzi means total relaxation and fun for you and your family. Open 24 hours round the year, whether winter chill or starry summer evening.'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Additional 4 Amenities */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { 
              title: t('বনপথে সাইক্লিং', 'Forest Cycling'), 
              img: '/assets/amenities/cycling.jpg', 
              desc: t('শালবনের পথে ভ্রমণের জন্য কমপ্লিমেন্টারি মাউন্টেন বাইক।', 'Complimentary mountain bikes for forest paths.') 
            },
            { 
              title: t('লেকে নৌকা ভ্রমণ', 'Lake Boating'), 
              img: '/assets/amenities/boating.jpg', 
              desc: t('শান্ত লেকের জলে কাঠের নৌকা ও কায়াকিংয়ের রোমাঞ্চ।', 'Wooden rowboats and kayaks on our calm lake.') 
            },
            { 
              title: t('মাছ ধরা (ক্যাচ অ্যান্ড রিলিজ)', 'Catch-and-Release Fishing'), 
              img: '/assets/amenities/fishing.jpg', 
              desc: t('জলাশয়ের পাড়ে বসে মাছ ধরার শান্ত ও নির্ভেজাল আনন্দ।', 'Peaceful angling by the natural waterside.') 
            },
            { 
              title: t('খেলাধুলা ও স্পোর্টস', 'Sports & Tennis'), 
              img: '/assets/amenities/football.jpg', 
              desc: t('ফুটবল মাঠ, টেনিস কোর্ট এবং আউটডোর খেলাধুলার সুব্যবস্থা।', 'Football field, tennis court, and outdoor games.') 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded border border-sand-300 overflow-hidden shadow-xs hover:border-sand-400 transition">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover image-zoom-subtle" />
              </div>
              <div className="p-3.5">
                <h4 className="font-serif text-base font-semibold text-forest-950 mb-1">{item.title}</h4>
                <p className="text-[11px] text-charcoal-500 leading-snug font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          5. FOOD & DINING: COMPLETE ARCHITECTURAL REDESIGN (`#food`)
          ========================================================================= */}
      <section id="food" className="py-28 bg-[#f7f4ee] border-y border-sand-300 scroll-mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Part 1: Editorial Hero */}
          <div className="mb-20">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-700 font-semibold mb-2">
                <ChefHat className="w-4 h-4 text-gold-600" />
                <span>{t('কালমেঘার রন্ধন ঐতিহ্য', 'Culinary Heritage')}</span>
                <span className="text-gold-600">&bull;</span>
                <span className="font-bn-body normal-case text-forest-800">
                  {t('অনন্য স্বাদ ও ঐতিহ্য', 'Authentic Flavors')}
                </span>
              </div>
              <h2 className="section-fluid-title font-serif font-normal text-forest-950 mb-3">
                {t('কালমেঘার স্বাদ ও আপ্যায়ন', 'A Taste of Kaalmegha')}
              </h2>
              <p className="text-sm sm:text-base text-charcoal-700 font-light leading-relaxed max-w-2xl mx-auto">
                {t(
                  'ঐতিহ্যবাহী বাংলাদেশি খাবার, সুস্বাদু মোঘলাই ও সমসাময়িক কন্টিনেন্টাল খাবারের সুসমন্বয়ে প্রস্তুত বিশেষ ডাইনিং মেনু—গাজীপুরের শান্ত শালবনের ছায়ায় প্রতিদিন তৈরি হয় টাটকা উপাদান দিয়ে।',
                  'Thoughtfully crafted dining sets honoring authentic Bangladeshi tradition, Awadhi Mughal heritage, and contemporary Continental cuisine — prepared daily amidst the quiet beauty of our Gazipur Sal forest.'
                )}
              </p>
            </div>

            {/* Large Authentic Hero Photo */}
            <div className="relative rounded-lg overflow-hidden border border-sand-300 shadow-md">
              <div className="aspect-[21/9] sm:aspect-[24/10] overflow-hidden">
                <img
                  src="/assets/dining/dining-hero.jpg"
                  alt="The Grand Dining Pavilion at Kaalmegha"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                <span className="text-[10px] sm:text-xs text-gold-300 uppercase tracking-widest font-medium">
                  {t('দ্য গ্র্যান্ড ডাইনিং প্যাভিলিয়ন ও ফরেস্ট বারান্দা', 'The Grand Dining Pavilion & Forest Veranda')}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mt-1">
                  {t('শালবনের মনোরম দৃশ্যের সাথে রাজকীয় ভোজন', 'Artisanal dining with floor-to-ceiling forest vistas')}
                </h3>
                <p className="text-xs sm:text-sm text-[#ded4c5] font-light max-w-xl mt-1 hidden sm:block">
                  {t(
                    'আমাদের সুউচ্চ নান্দনিক প্যাভিলিয়নে উপভোগ করুন সমৃদ্ধ মাল্টি-কোর্স ব্রেকফাস্ট, খাঁটি মধ্যাহ্নভোজ ও তারার নিচে নৈশভোজ।',
                    'Enjoy generous multi-course breakfasts, authentic lunch spreads, and starlit evening dinners in our high-vaulted architectural pavilion.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Part 2: Dining Experience (3 Cuisines) */}
          <div className="mb-20">
            <div className="border-b border-sand-300 pb-4 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-gold-700 font-semibold block">
                  {t('খাবারের বৈচিত্র্য', 'Cuisine Traditions')}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-forest-950">
                  {t('তিনটি সমৃদ্ধ রন্ধনশৈলী', 'Three Authentic Cuisines')}
                </h3>
              </div>
              <p className="text-xs text-charcoal-500 font-light max-w-md">
                {t(
                  'প্রতিটি ডাইনিং প্যাকেজেই রয়েছে বাংলা, মোঘলাই এবং কন্টিনেন্টাল মেনুর বৈচিত্র্যময় সম্ভার।',
                  'Every dining tier offers dedicated Bengali, Mughlai, and Continental menus with verified breakfast, lunch, and dinner courses.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CUISINE_EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-white rounded border border-sand-300 overflow-hidden flex flex-col justify-between shadow-xs hover:border-gold-500/40 transition"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover image-zoom-subtle"
                      />
                      <div className="absolute bottom-2.5 left-2.5 bg-forest-950/80 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] text-gold-300 font-bn-body">
                        {exp.titleBn}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div>
                        <h4 className="font-serif text-xl font-normal text-forest-950">
                          {language === 'bn' ? exp.titleBn : exp.title}
                        </h4>
                        <p className="text-xs text-gold-700 italic font-serif mt-0.5">{exp.subtitle}</p>
                      </div>

                      <p className="text-xs text-charcoal-600 font-light leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="pt-2">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-charcoal-500 block mb-2">
                          {t('প্রধান বৈশিষ্ট্যসমূহ:', 'Verified Highlights:')}
                        </span>
                        <ul className="space-y-1.5 text-xs text-forest-900">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 pt-0">
                    <button
                      onClick={() => {
                        const target = document.getElementById('dining-packages');
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full py-2 bg-sand-100 hover:bg-forest-950 hover:text-white text-forest-950 text-xs font-medium rounded transition text-center"
                    >
                      {t('প্যাকেজে মেনু দেখুন ↓', 'View in Packages ↓')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part 3: Verified Dining Packages */}
          <div id="dining-packages" className="mb-20 scroll-mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[11px] uppercase tracking-widest text-gold-700 font-semibold block mb-1">
                {t('নির্ধারিত ডাইনিং প্যাকেজ', 'Verified Curated Tiers')}
              </span>
              <h3 className="section-fluid-title font-serif font-normal text-forest-950 mb-2">
                {t('ডাইনিং প্যাকেজসমূহ', 'Dining Packages')}
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 font-light">
                {t(
                  'সিলভার, গোল্ড ও প্ল্যাটিনাম সেটে উপলব্ধ। সঠিক মূল্য ও শর্তাবলি জানতে রিসোর্ট ফ্রন্ট ডেস্কে যোগাযোগ করুন।',
                  'Available in Silver, Gold, and Platinum sets. Package pricing conditions should be confirmed directly with the resort reservation desk.'
                )}
              </p>

              {/* Package Tier Switcher for detailed course preview */}
              <div className="inline-flex rounded border border-sand-300 bg-white p-1 mt-6 shadow-xs">
                {VERIFIED_DINING_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => {
                      setActiveDiningTier(pkg.id);
                      setSelectedCuisineTab(0);
                    }}
                    className={`px-5 py-2 text-xs font-semibold rounded transition flex items-center gap-1.5 ${
                      activeDiningTier === pkg.id
                        ? 'bg-forest-950 text-white shadow'
                        : 'text-charcoal-700 hover:text-forest-950'
                    }`}
                  >
                    <span>{language === 'bn' ? pkg.tierNameBn : pkg.tierName}</span>
                    <span className="font-mono text-[11px] opacity-80">({pkg.formattedPrice})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3 Package Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              {VERIFIED_DINING_PACKAGES.map((pkg) => {
                const isSelected = activeDiningTier === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setActiveDiningTier(pkg.id)}
                    className={`rounded-lg p-6 sm:p-7 border cursor-pointer transition-all flex flex-col justify-between relative ${
                      isSelected
                        ? 'bg-white border-forest-950 shadow-md ring-1 ring-forest-950'
                        : 'bg-white/80 border-sand-300 hover:border-sand-400'
                    }`}
                  >
                    {pkg.badge && (
                      <span className="absolute -top-3 right-6 bg-[#D4AF37] text-forest-950 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-sm">
                        {pkg.badge}
                      </span>
                    )}

                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold">
                            {pkg.tierName} {t('প্যাকেজ', 'TIER')}
                          </span>
                          <span className="font-bn-body text-xs text-forest-800 font-medium">
                            {pkg.tierNameBn}
                          </span>
                        </div>

                        {/* Price Display */}
                        <div className="mt-2 mb-1">
                          <div className="flex items-baseline gap-1">
                            <span className="font-serif text-3xl sm:text-4xl font-normal text-forest-950">
                              {pkg.formattedPrice}
                            </span>
                          </div>
                          <p className="text-[10px] text-charcoal-500 italic mt-0.5">
                            {t('* মূল্য ও পরিবেশনের শর্তাবলি রিসোর্ট ডেস্কে নিশ্চিত করুন', '* Pricing conditions to be confirmed with resort desk')}
                          </p>
                        </div>

                        <p className="text-xs text-charcoal-600 font-light leading-relaxed mt-2">
                          {pkg.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-sand-200 space-y-2">
                        <span className="text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold block">
                          {t('অন্তর্ভুক্ত মেনু ও বিশেষত্ব:', 'Included Cuisines & Highlights:')}
                        </span>
                        <div className="space-y-1.5 text-xs text-charcoal-700">
                          <div className="flex items-center gap-2">
                            <Utensils className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                            <span><strong>{t('বাংলা:', 'Bangla:')}</strong> {t('দেশি মুরগি, নদীর তাজা মাছ ও হরেক পদের ভর্তা', 'Free-range chicken, river fish & bhortas')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                            <span><strong>{t('মোঘলাই:', 'Mughol:')}</strong> {t('দমে রান্না নেহারি/পায়া, কাচ্চি ও সুস্বাদু কাবাব', 'Slow-simmered paya, tehari & kebabs')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                            <span><strong>{t('কন্টিনেন্টাল:', 'Continental:')}</strong> {t('ব্রেকফাস্ট স্টেক, পাস্তা ও সিগনেচার সালাদ', 'Breakfast steaks, pastas & artisan salads')}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-sand-200 flex flex-col gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate('booking');
                        }}
                        className={`w-full py-2.5 text-xs font-semibold uppercase tracking-wider rounded transition text-center ${
                          isSelected
                            ? 'bg-forest-950 text-white hover:bg-forest-900 shadow'
                            : 'bg-sand-100 text-forest-950 hover:bg-sand-200'
                        }`}
                      >
                        {t('বুকিংয়ের সাথে যুক্ত করুন', 'Select with Booking')}
                      </button>
                      <button
                        onClick={() => setActiveDiningTier(pkg.id)}
                        className="text-[11px] text-charcoal-500 hover:text-forest-950 text-center font-medium py-1"
                      >
                        {isSelected ? t('সম্পূর্ণ মেনু নিচে দেখুন', 'Viewing Full Menu Below') : t('সম্পূর্ণ মেনু প্রিভিউ করুন', 'Preview Full Menu')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Detailed Menu Inspector */}
            <div className="bg-white rounded-lg border border-sand-300 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-sand-200 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-forest-950 text-white text-[10px] uppercase font-bold tracking-wider rounded">
                      {currentPackage.tierName}
                    </span>
                    <h4 className="font-serif text-2xl font-normal text-forest-950">
                      {t('বিস্তারিত মেনু কোর্স বিবরণী', 'Detailed Menu Course Breakdown')}
                    </h4>
                  </div>
                  <p className="text-xs text-charcoal-500 font-light mt-1">
                    {t(
                      `${currentPackage.tierName} প্যাকেজের অন্তর্ভুক্ত খাবারের কোর্সসমূহ (${currentPackage.formattedPrice})`,
                      `Verified course items for ${currentPackage.tierName} Package (${currentPackage.formattedPrice})`
                    )}
                  </p>
                </div>

                {/* Cuisine Tab Switcher */}
                <div className="flex flex-wrap gap-1.5 bg-sand-100 p-1 rounded border border-sand-300">
                  {currentPackage.cuisines.map((c, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedCuisineTab(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition ${
                        selectedCuisineTab === idx
                          ? 'bg-forest-950 text-white font-semibold'
                          : 'text-charcoal-700 hover:text-black'
                      }`}
                    >
                      <span>{c.cuisine.replace(' Menu', '')}</span>
                      <span className="text-[10px] font-bn-body opacity-80 ml-1">({c.cuisineBn.split(' ')[0]})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Course Tabs (Breakfast / Lunch / Dinner) */}
              <div className="pt-6">
                <div className="flex items-center justify-center gap-2 mb-6">
                  {(['BREAKFAST', 'LUNCH', 'DINNER'] as const).map((course) => {
                    const label = course === 'BREAKFAST' 
                      ? t('সকালের নাশতা', 'BREAKFAST')
                      : course === 'LUNCH'
                      ? t('দুপুরের খাবার', 'LUNCH')
                      : t('নৈশভোজ', 'DINNER');
                    return (
                      <button
                        key={course}
                        onClick={() => setSelectedCourseTab(course)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition ${
                          selectedCourseTab === course
                            ? 'bg-[#D4AF37] text-forest-950'
                            : 'bg-sand-100 text-charcoal-600 hover:bg-sand-200'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Course Items Grid */}
                <div className="bg-sand-50 rounded p-5 border border-sand-200 max-w-3xl mx-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-sand-200 mb-4">
                    <span className="font-serif text-lg font-normal text-forest-950 flex items-center gap-2">
                      <Utensils className="w-4 h-4 text-gold-600" />
                      <span>{currentCuisine.cuisine} &bull; {currentCourse.courseName}</span>
                    </span>
                    <span className="text-xs font-bn-body text-gold-700 font-medium">
                      {currentCourse.courseNameBn}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-charcoal-800">
                    {currentCourse.items.map((dish, i) => (
                      <div key={i} className="flex items-start gap-2 bg-white p-2.5 rounded border border-sand-200">
                        <Check className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                        <span className="font-light">{dish}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-sand-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-charcoal-500 gap-2">
                    <span className="italic">
                      {t('* প্রতিদিনের তাজা উপাদানের সহজলভ্যতার ওপর নির্ভর করে মেনুতে সাময়িক পরিবর্তন হতে পারে।', '* Menu items subject to fresh daily market availability at Kaalmegha.')}
                    </span>
                    <span className="font-mono text-forest-900 font-semibold">
                      {t('নির্ধারিত রেট:', 'Verified rate:')} {currentPackage.formattedPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Part 4: Dining Atmosphere (4 Authentic Photos) */}
          <div className="mb-20">
            <div className="border-b border-sand-300 pb-4 mb-8">
              <span className="text-[11px] uppercase tracking-widest text-gold-700 font-semibold block">
                {t('পরিবেশ ও আবেশ', 'Atmosphere & Ambience')}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-forest-950">
                {t('রিসোর্ট ডাইনিং পরিবেশ', 'Resort Dining Atmosphere')}
              </h3>
              <p className="text-xs text-charcoal-500 font-light mt-1">
                {t(
                  'কালমেঘা রিসোর্টের ডাইনিং এরিয়া, বুফে আয়োজন এবং উন্মুক্ত বারান্দার প্রকৃত আলোকচিত্র।',
                  'Authentic photographs of dining areas, buffet arrangements, and open-air verandas across Kaalmegha resort grounds.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DINING_ATMOSPHERE.map((spot) => (
                <div
                  key={spot.id}
                  className="bg-white rounded border border-sand-300 overflow-hidden shadow-xs hover:border-sand-400 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={spot.image}
                        alt={spot.title}
                        className="w-full h-full object-cover image-zoom-subtle"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-serif text-base font-semibold text-forest-950 mb-1">
                        {spot.title}
                      </h4>
                      <p className="text-[11px] text-charcoal-600 font-light leading-snug">
                        {spot.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <p className="text-[10px] text-charcoal-400 italic border-t border-sand-200 pt-2">
                      {spot.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part 5: CTA */}
          <div className="bg-[#14221A] text-white rounded-lg p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block">
                {t('আপনার ডাইনিং অভিজ্ঞতা নিশ্চিত করুন', 'Reserve Your Culinary Experience')}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                {t('শালবনের বুকে বিশেষ ভোজনের অভিজ্ঞতা নিতে প্রস্তুত?', 'Ready to Experience Dining in the Forest?')}
              </h3>
              <p className="text-xs sm:text-sm text-[#cfc8bd] font-light max-w-xl">
                {t(
                  'পছন্দের ভিলা নির্বাচন করুন এবং আমাদের বুকিং সিমুলেটরে সিলভার, গোল্ড বা প্ল্যাটিনাম ডাইনিং প্যাকেজ যুক্ত করুন।',
                  'Select your preferred villa and combine with Silver, Gold, or Platinum dining packages in our interactive booking simulator.'
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => {
                  const el = document.getElementById('dining-packages');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-6 py-3 bg-transparent hover:bg-white/10 border border-white/25 text-[#f4efe6] text-xs font-semibold uppercase tracking-wider rounded transition"
              >
                {t('ডাইনিং প্যাকেজসমূহ দেখুন', 'Explore Dining Packages')}
              </button>
              <button
                onClick={() => onNavigate('booking')}
                className="w-full sm:w-auto px-7 py-3 bg-[#D4AF37] hover:bg-[#c59d5f] text-forest-950 text-xs font-bold uppercase tracking-wider rounded transition shadow"
              >
                {t('ছুটি পরিকল্পনা করুন →', 'Plan Your Stay →')}
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. CELEBRATIONS & CULTURAL LIFE STYLES */}
      <section id="events" className="py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-700 font-semibold block">
              {t('বিবাহ ও করপোরেট আয়োজন', 'Weddings & Corporate Offsites')}
            </span>
            <h2 className="section-fluid-title font-serif font-normal text-forest-950">
              {t('কালমেঘায় বিশেষ আয়োজন', 'Events at Kaalmegha')}
            </h2>
            <p className="text-charcoal-700 text-sm leading-relaxed font-light">
              {t(
                'খোলামেলা সবুজের বুকে রাজকীয় ডেস্টিনেশন ওয়েডিং থেকে শুরু করে উচ্চপর্যায়ের করপোরেট সম্মেলন—কালমেঘায় রয়েছে মনোরম প্রাকৃতিক পরিবেশ ও পূর্ণাঙ্গ ক্যাটারিং ব্যবস্থা।',
                'From fairytale open-lawn weddings to focused corporate board symposiums, Kaalmegha provides a scenic wilderness setting with full banquet catering and private villa buyouts.'
              )}
            </p>
            <div className="pt-2">
              <a
                href={`tel:${RESORT_CONTACT.primaryPhone}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-forest-900 hover:text-gold-700 transition"
              >
                <Phone className="w-3.5 h-3.5 text-gold-600" />
                <span>{t('ইভেন্টস ডেস্ক হটলাইন:', 'Contact Events Desk:')} {RESORT_CONTACT.primaryPhone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded overflow-hidden border border-sand-300 shadow-xs">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/assets/events/destination-wedding.jpg"
                  alt="Destination Weddings at Kaalmegha"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <div className="p-3.5 bg-white">
                <h4 className="font-serif text-sm font-bold text-forest-950">
                  {t('ডেস্টিনেশন ওয়েডিং', 'Destination Wedding')}
                </h4>
                <p className="text-[11px] text-charcoal-500 font-light">
                  {t('বিশাল সবুজ লনে বর্ণাঢ্য আয়োজন।', 'Sprawling open lawn arrangements.')}
                </p>
              </div>
            </div>

            <div className="rounded overflow-hidden border border-sand-300 shadow-xs">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/assets/events/corporate.jpg"
                  alt="Corporate Retreats at Kaalmegha"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <div className="p-3.5 bg-white">
                <h4 className="font-serif text-sm font-bold text-forest-950">
                  {t('কর্পোরেট ইভেন্টস', 'Corporate Events')}
                </h4>
                <p className="text-[11px] text-charcoal-500 font-light">
                  {t('কনফারেন্স ও টিম রিট্রিটের সুব্যবস্থা।', 'Conferences & team retreats.')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Life Styles Callout with Bengla Headline */}
        <div id="lifestyles" className="bg-[#14221A] text-white rounded-lg p-8 sm:p-10 shadow-lg">
          <div className="max-w-xl mb-6">
            <span className="text-xs uppercase tracking-widest text-[#d5c7a6] font-medium block mb-1">
              {t('লাইফস্টাইল', 'Life Styles')}
            </span>
            <h3 className="font-bn-heading text-2xl sm:text-3xl font-normal text-white leading-relaxed">
              {t('এই বৈশাখে মাটির টানে প্রকৃতির কাছাকাছি!', 'Celebrate Life in the Lap of Wilderness!')}
            </h3>
            <p className="text-xs sm:text-sm text-[#cfc8bd] font-light leading-relaxed mt-2 font-bn-body">
              {t(
                'পহেলা বৈশাখ উদযাপন, শালবনের শান্ত স্নিগ্ধতায় ক্যান্ডেললাইট ডিনার এবং একান্ত পারিবারিক মুহূর্ত কাটাতে কালমেঘার দ্বার সদা উন্মুক্ত।',
                'Celebrate timeless moments, peaceful candlelit dinners amidst the Sal forest, and heartwarming family memories at Kaalmegha.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#d6d0c7] border-t border-white/10 pt-6">
            <div>
              <strong className="block text-white font-medium mb-1 font-bn-body text-sm">
                {t('পারিবারিক প্রশান্তি', 'Family Serenity')}
              </strong>
              <p className="text-[11px] font-light text-[#a8a196] leading-relaxed">
                {t(
                  'খোলামেলা প্রাকৃতিক মাঠ, বাচ্চাদের খেলার জায়গা এবং পরিবারের প্রতিটি সদস্যের জন্য ২৪ ঘণ্টার হট জাকুজি।',
                  'Expansive green lawns, children play zones, and 24-hour hot jacuzzi for all family members.'
                )}
              </p>
            </div>
            <div>
              <strong className="block text-white font-medium mb-1 font-bn-body text-sm">
                {t('ক্যান্ডেললাইট ডিনার', 'Candlelit Dinners')}
              </strong>
              <p className="text-[11px] font-light text-[#a8a196] leading-relaxed">
                {t(
                  'শালবনের শীতল বাতাসে খোলামেলা আকাশের নিচে মনোরম আলোয় বিশেষ টেবিল আয়োজন।',
                  'Bespoke romantic table arrangements beneath starlit forest skies.'
                )}
              </p>
            </div>
            <div>
              <strong className="block text-white font-medium mb-1 font-bn-body text-sm">
                {t('প্রার্থনাকক্ষ সুবিধা', 'Prayer Facility')}
              </strong>
              <p className="text-[11px] font-light text-[#a8a196] leading-relaxed">
                {t(
                  'রিসোর্ট প্রাঙ্গণে দৈনন্দিন ইবাদত ও প্রার্থনার জন্য নির্ধারিত শান্ত পরিবেশের সুব্যবস্থা।',
                  'Dedicated peaceful prayer facilities within the resort premises.'
                )}
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* 7. VERIFIED GALLERY SHOWCASE (`#gallery`) */}
      <section id="gallery" className="py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-sand-300">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-700 font-semibold block mb-1">
              {t('ফটোগ্রাফি', 'Photography')}
            </span>
            <h2 className="section-fluid-title font-serif font-normal text-forest-950">
              {t('রিসোর্ট গ্যালারি', 'Resort Gallery')}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              { id: 'All', label: t('সকল ছবি', 'All') },
              { id: 'Aerial & Grounds', label: t('এরিয়াল ও চত্বর', 'Aerial & Grounds') },
              { id: 'Villas & Interiors', label: t('ভিলা ও অন্দরমহল', 'Villas & Interiors') },
              { id: 'Thermal & Pool', label: t('থার্মাল ও সুইমিং পুল', 'Thermal & Pool') },
              { id: 'Forest & Trails', label: t('শালবন ও মেঠোপথ', 'Forest & Trails') }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setGalleryCategory(cat.id)}
                className={`px-3 py-1.5 rounded transition text-xs ${
                  galleryCategory === cat.id
                    ? 'bg-forest-950 text-white font-medium shadow-xs'
                    : 'bg-white text-charcoal-700 border border-sand-300 hover:bg-sand-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative aspect-[4/3] rounded overflow-hidden border border-sand-300 cursor-pointer bg-sand-200"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white text-xs">
                <span className="text-[10px] text-gold-300 uppercase tracking-wider">{photo.category}</span>
                <p className="font-serif text-xs font-semibold truncate">{photo.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. VERIFIED LOCATION CALLOUT (`#location`) */}
      <section id="location" className="py-20 bg-[#f4efe6] border-t border-sand-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-700 font-semibold block mb-1">
                {t('দিকনির্দেশনা ও অনুসন্ধান', 'Directions & Consultations')}
              </span>
              <h2 className="section-fluid-title font-serif font-normal text-forest-950 mb-3">
                {t('অবস্থান ও যোগাযোগ', 'Locations & Inquiries')}
              </h2>
              <div className="space-y-3 text-xs text-charcoal-700">
                <p>
                  <strong className="text-forest-950">{t('রিসোর্ট অফিস:', 'Resort Office:')}</strong> {RESORT_CONTACT.resortOffice.address}
                </p>
                <p>
                  <strong className="text-forest-950">{t('ঢাকা হেড অফিস:', 'Dhaka Head Office:')}</strong> {RESORT_CONTACT.headOffice.address}
                </p>
                <p>
                  <strong className="text-forest-950">{t('হটলাইনসমূহ:', 'Hotlines:')}</strong> {RESORT_CONTACT.hotlines.join(', ')}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
              <a
                href={RESORT_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-white border border-sand-400 text-charcoal-800 rounded text-xs font-medium hover:bg-sand-100 transition inline-flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span>{t('গুগল ম্যাপে দিকনির্দেশনা', 'Google Maps Directions')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => onNavigate('booking')}
                className="px-6 py-3 bg-forest-950 text-white rounded text-xs font-semibold uppercase tracking-wider hover:bg-forest-900 transition shadow"
              >
                {t('আপনার থাকার বুকিং করুন', 'Book Your Stay')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <GalleryLightbox
        photos={filteredGallery}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNavigateIndex={(index) => setActiveLightboxIndex(index)}
      />

    </div>
  );
};
export default HomePage;
