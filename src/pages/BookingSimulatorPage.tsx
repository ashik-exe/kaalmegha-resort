import React, { useState, useMemo } from 'react';
import { 
  Utensils, CreditCard, Sparkles, 
  CheckCircle2, ArrowRight, ArrowLeft, Clock, ShieldCheck, 
  Phone, MapPin, Printer, Download
} from 'lucide-react';
import { 
  VILLAS_DATA, AUTHENTIC_FOOD_MENUS, RESORT_CONTACT, 
  Villa, DiningMenuItem 
} from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface BookingSimulatorProps {
  initialVillaId?: string;
  initialData?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  };
  onNavigateHome: () => void;
  onNavigateVillas: () => void;
}

interface AddOnOption {
  id: string;
  title: string;
  price: number;
  description: string;
  complimentary?: boolean;
}

const AUTHENTIC_ADD_ONS: AddOnOption[] = [
  {
    id: 'jacuzzi-candlelight',
    title: 'Private 24-Hr Open-Air Jacuzzi Setup',
    price: 3500,
    description: 'Bespoke thermal jacuzzi preparation with fragrance and evening ambient arrangement.'
  },
  {
    id: 'bbq-firepit',
    title: 'Lakeside Barbecue & Grill Arrangement',
    price: 4500,
    description: 'Outdoor barbecue setup with charcoal grill and dedicated resort service staff.'
  },
  {
    id: 'horseback-trail',
    title: 'Woodland Horse Riding Trail Session',
    price: 0,
    complimentary: true,
    description: 'Complimentary guided equestrian ride through Kaalmegha\'s natural forest paths.'
  },
  {
    id: 'lake-boating',
    title: 'Private Lake Boating & Fishing Rods',
    price: 0,
    complimentary: true,
    description: 'Complimentary rowboat access and catch-and-release fishing on the resort lake.'
  }
];

export const BookingSimulatorPage: React.FC<BookingSimulatorProps> = ({
  initialVillaId = 'royal-villa-1',
  initialData,
  onNavigateHome,
  onNavigateVillas
}) => {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Form Selections
  const [selectedVillaId, setSelectedVillaId] = useState<string>(initialVillaId);
  const [checkInDate, setCheckInDate] = useState<string>(initialData?.checkIn || '2026-11-06');
  const [checkOutDate, setCheckOutDate] = useState<string>(initialData?.checkOut || '2026-11-08');
  const [guestCount, setGuestCount] = useState<number>(8);
  
  // Dining Menu Selection
  const [selectedMenuIndex, setSelectedMenuIndex] = useState<number>(0);
  
  // Add-ons
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['horseback-trail', 'lake-boating']);

  // Guest Details
  const [guestName, setGuestName] = useState('Faheem Chowdhury');
  const [guestPhone, setGuestPhone] = useState('01711234567');
  const [guestEmail, setGuestEmail] = useState('faheem.chowdhury@example.com');
  const [specialRequests, setSpecialRequests] = useState('Family weekend getaway. Please prepare the 24-hr open-air hot jacuzzi for evening relaxation.');
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Card'>('bKash');

  // Confirmation State
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  // Selected Villa Object
  const selectedVilla: Villa = useMemo(() => {
    return VILLAS_DATA.find((v) => v.id === selectedVillaId) || VILLAS_DATA[0];
  }, [selectedVillaId]);

  // Selected Food Menu
  const selectedMenu: DiningMenuItem = AUTHENTIC_FOOD_MENUS[selectedMenuIndex] || AUTHENTIC_FOOD_MENUS[0];

  // Calculate Nights
  const calculatedNights = useMemo(() => {
    try {
      const start = new Date(checkInDate).getTime();
      const end = new Date(checkOutDate).getTime();
      const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 1;
    } catch {
      return 1;
    }
  }, [checkInDate, checkOutDate]);

  // Official Pricing Calculation
  const villaRentTotal = selectedVilla.pricePerNight * calculatedNights;
  // Note: Food package pricing basis is unverified (per-person vs per-room vs per-day). 
  // In this demo simulator, we reflect the verified package rate directly without labeling as per-person or per-meal.
  const foodPackageRate = selectedMenu.approxRate;
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const item = AUTHENTIC_ADD_ONS.find((a) => a.id === id);
    return sum + (item ? item.price : 0);
  }, 0);

  const subTotal = villaRentTotal + foodPackageRate + addOnsTotal;
  const serviceCharge = Math.round(villaRentTotal * 0.10); // 10% Service Charge on Rent
  const vatOnRent = Math.round(villaRentTotal * 0.15); // 15% VAT on Rent
  const grandTotal = subTotal + serviceCharge + vatOnRent;
  const advanceDepositDue = Math.round(grandTotal * 0.50); // 50% advance booking deposit

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((x) => x !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `KM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingReference(ref);
    setIsConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1f2421] pb-24">
      
      {/* 1. Page Header */}
      <section className="bg-[#101712] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-2">
          
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs text-[#a8a196]">
            <button onClick={onNavigateHome} className="hover:text-white transition">
              {t('হোম', 'Home')}
            </button>
            <span>/</span>
            <span className="text-white">{t('বুকিং সিমুলেটর', 'Book Now (Simulator)')}</span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white">
            {t('কালমেঘায় আপনার থাকার বুকিং করুন', 'Book Your Stay at Kaalmegha')}
          </h1>

          <p className="max-w-xl mx-auto text-xs text-[#cfc8bd] font-light leading-relaxed">
            {t(
              'তারিখ নির্বাচন করুন, পছন্দের ভিলা বেছে নিন এবং ১০% সার্ভিস চার্জ ও ১৫% ভ্যাটসহ সঠিক মূল্য দেখুন।',
              'Select dates, choose your villa, and review verified pricing with Kaalmegha\'s official 10% Service & 15% VAT terms.'
            )}
          </p>

          {/* Clean Stepper */}
          {!isConfirmed && (
            <div className="flex items-center justify-center gap-3 sm:gap-6 pt-5 text-xs">
              {[
                { step: 1, label: t('১. তারিখ ও ভিলা', '1. Dates & Villa') },
                { step: 2, label: t('২. খাবার ও সুবিধাসমূহ', '2. Food & Amenities') },
                { step: 3, label: t('৩. রিজার্ভেশন ভাউচার', '3. Reservation Voucher') }
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                      currentStep === item.step
                        ? 'bg-[#c5a880] text-forest-950'
                        : currentStep > item.step
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`hidden sm:inline ${
                      currentStep === item.step ? 'text-white font-medium' : 'text-[#8f887c]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Main Form & Invoice */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* CONFIRMED STATE: DIGITAL VOUCHER */}
        {isConfirmed ? (
          <div className="bg-white rounded border border-sand-300 shadow-md overflow-hidden">
            <div className="bg-[#14221a] text-white p-6 sm:p-8 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-gold-400 uppercase tracking-widest block font-medium">
                  Official Reservation Voucher
                </span>
                <h2 className="font-serif text-2xl font-normal text-white">
                  Reference: <span className="font-mono">{bookingReference}</span>
                </h2>
                <p className="text-xs text-[#cfc8bd] mt-0.5">
                  Issued for {guestName} &bull; Recorded at Gazipur Front Desk
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 border border-white/20 text-[#cfc8bd] hover:text-white rounded transition flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Voucher</span>
                </button>
                <button
                  onClick={() => alert(`Official Demo Voucher ${bookingReference} download simulated.`)}
                  className="px-3.5 py-2 bg-[#c5a880] text-forest-950 font-semibold rounded transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save PDF</span>
                </button>
              </div>
            </div>

            {/* Prominent Demo Disclaimer Banner */}
            <div className="bg-amber-50 border-b border-amber-200 p-3.5 px-6 sm:px-8 text-amber-900 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <strong className="font-semibold uppercase tracking-wider text-[11px]">Interactive Demo Voucher</strong> &bull; <span className="text-amber-800">Simulated reservation for client presentation.</span>
                </div>
                <span className="text-[10px] text-amber-700">Official Front Desk: {RESORT_CONTACT.primaryPhone}</span>
              </div>
              <p className="text-[11px] text-amber-700 mt-0.5">No real payment was processed. Official bookings and final food package conditions should be confirmed directly with Kaalmegha front desk.</p>
            </div>

            <div className="p-6 sm:p-8 space-y-6 text-xs text-charcoal-800">
              {/* Summary Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded bg-sand-100 border border-sand-200">
                <div>
                  <span className="text-charcoal-500 block text-[10px] uppercase">Villa</span>
                  <strong className="text-forest-950 font-serif text-sm block">{selectedVilla.name}</strong>
                  <span className="text-charcoal-500">{selectedVilla.size}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px] uppercase">Dates</span>
                  <strong className="text-forest-950 text-xs block">{checkInDate} to {checkOutDate}</strong>
                  <span className="text-charcoal-500">{calculatedNights} Nights</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px] uppercase">Party</span>
                  <strong className="text-forest-950 text-xs block">{guestCount} Guests</strong>
                  <span className="text-charcoal-500">{guestPhone}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block text-[10px] uppercase">Status</span>
                  <strong className="text-emerald-800 text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 50% Advance Simulated
                  </strong>
                  <span className="text-charcoal-500">{paymentMethod}</span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="space-y-2">
                  <h3 className="font-serif text-sm font-bold text-forest-950 border-b border-sand-200 pb-1.5">
                    Itemized Billing
                  </h3>
                  <div className="space-y-1.5 text-xs text-charcoal-700">
                    <div className="flex justify-between py-1 border-b border-sand-200">
                      <span>Villa Rent ({calculatedNights} nights × ৳{selectedVilla.pricePerNight.toLocaleString()}):</span>
                      <strong className="font-mono">৳{villaRentTotal.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-sand-200">
                      <div>
                        <span>Dining Package ({selectedMenu.tierName} [{selectedMenu.cuisine}]):</span>
                        <span className="block text-[10px] text-charcoal-500 italic">* Pricing conditions to be confirmed with resort</span>
                      </div>
                      <strong className="font-mono">৳{foodPackageRate.toLocaleString()}</strong>
                    </div>
                    {selectedAddOns.length > 0 && (
                      <div className="py-1 border-b border-sand-200 space-y-0.5">
                        <span className="font-semibold block">Confirmed Activities:</span>
                        {selectedAddOns.map((id) => {
                          const item = AUTHENTIC_ADD_ONS.find((a) => a.id === id);
                          if (!item) return null;
                          return (
                            <div key={id} className="flex justify-between text-charcoal-600 pl-2">
                              <span>&bull; {item.title}</span>
                              <span className="font-mono">{item.price === 0 ? 'Complimentary' : `৳${item.price.toLocaleString()}`}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <div className="flex justify-between py-1 text-charcoal-600">
                      <span>10% Service Charge on Rent:</span>
                      <span className="font-mono">৳{serviceCharge.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between py-1 text-charcoal-600">
                      <span>15% VAT on Rent:</span>
                      <span className="font-mono">৳{vatOnRent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between py-2 border-t-2 border-forest-950 font-serif text-sm font-bold text-forest-950">
                      <span>Total Invoice:</span>
                      <span className="font-mono text-base">৳{grandTotal.toLocaleString()} BDT</span>
                    </div>
                    <div className="flex justify-between py-1 bg-emerald-50 px-2 rounded text-emerald-900 font-semibold">
                      <span>Simulated 50% Advance Received:</span>
                      <span className="font-mono">৳{advanceDepositDue.toLocaleString()} BDT</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-sm font-bold text-forest-950 border-b border-sand-200 pb-1.5">
                    Resort Arrival &amp; Check-In
                  </h3>
                  <div className="space-y-2 text-xs text-charcoal-700 leading-relaxed">
                    <p className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>Check-in: <strong>{RESORT_CONTACT.terms.checkInTime}</strong> &bull; Check-out: <strong>{RESORT_CONTACT.terms.checkOutTime}</strong></span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>{RESORT_CONTACT.resortOffice.address}</span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>Front Desk: <strong>{RESORT_CONTACT.primaryPhone}</strong></span>
                    </p>
                    <div className="p-2.5 bg-sand-100 rounded text-[11px] text-charcoal-600">
                      <strong>Special Request:</strong> "{specialRequests}"
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-sand-200 flex items-center justify-between">
                <button
                  onClick={() => {
                    setIsConfirmed(false);
                    setCurrentStep(1);
                  }}
                  className="px-4 py-2 border border-sand-400 text-charcoal-700 hover:bg-sand-100 rounded text-xs"
                >
                  Configure Another
                </button>
                <div className="flex gap-2">
                  <button onClick={onNavigateVillas} className="px-3 py-2 text-xs text-forest-950 hover:underline">
                    View Villas
                  </button>
                  <button onClick={onNavigateHome} className="px-4 py-2 bg-forest-950 text-white rounded text-xs font-semibold">
                    Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* STEPPER FORM */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Steps */}
            <div className="lg:col-span-8 bg-white rounded border border-sand-300 p-6 sm:p-8 space-y-6">
              
              {/* STEP 1: DATES & VILLA */}
              {currentStep === 1 && (
                <div className="space-y-5">
                  <div className="border-b border-sand-200 pb-3">
                    <span className="text-[10px] uppercase tracking-wider text-charcoal-500 block">Step 1 of 3</span>
                    <h2 className="font-serif text-2xl font-normal text-forest-950">Choose Date &amp; Villa</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded bg-sand-100 border border-sand-200 text-xs">
                    <div>
                      <label className="block text-charcoal-600 mb-1 font-medium">Arrival Date</label>
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal-600 mb-1 font-medium">Departure Date</label>
                      <input
                        type="date"
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal-600 mb-1 font-medium">Total Guests</label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      >
                        {[2, 4, 6, 8, 10, 12].map((num) => (
                          <option key={num} value={num}>{num} Guests</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-forest-950 uppercase tracking-wider">
                      Select Villa:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
                      {VILLAS_DATA.map((villa) => {
                        const isSelected = selectedVillaId === villa.id;
                        return (
                          <div
                            key={villa.id}
                            onClick={() => setSelectedVillaId(villa.id)}
                            className={`cursor-pointer rounded p-2.5 border transition flex items-center gap-3 ${
                              isSelected
                                ? 'border-forest-950 bg-sand-100 ring-1 ring-forest-950'
                                : 'border-sand-300 hover:border-sand-400 bg-white'
                            }`}
                          >
                            <img src={villa.image} alt={villa.name} className="w-16 h-16 rounded object-cover shrink-0" />
                            <div className="flex-1 min-w-0 text-xs">
                              <h4 className="font-serif font-bold text-forest-950 truncate">{villa.name}</h4>
                              <p className="text-charcoal-500 text-[11px]">{villa.size} &bull; {villa.capacity}</p>
                              <p className="text-forest-900 font-semibold font-mono mt-0.5">
                                ৳{villa.pricePerNight.toLocaleString()} / day
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 flex justify-end">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="px-5 py-2.5 bg-[#c5a880] hover:bg-[#b89a6f] text-forest-950 font-semibold text-xs uppercase tracking-wider rounded transition flex items-center gap-1.5"
                    >
                      <span>Proceed to Food &amp; Amenities</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: FOOD & AMENITIES */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="border-b border-sand-200 pb-3">
                    <span className="text-[10px] uppercase tracking-wider text-charcoal-500 block">Step 2 of 3</span>
                    <h2 className="font-serif text-2xl font-normal text-forest-950">Choose Food &amp; Amenities</h2>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <label className="block text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-gold-600" />
                        Select Verified Food Package:
                      </label>
                      <span className="text-[10px] text-charcoal-500 italic">
                        * Pricing conditions to be confirmed with resort reservation desk
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {AUTHENTIC_FOOD_MENUS.map((menu, idx) => {
                        const isSelected = selectedMenuIndex === idx;
                        return (
                          <div
                            key={idx}
                            onClick={() => setSelectedMenuIndex(idx)}
                            className={`cursor-pointer rounded p-3 border transition text-xs ${
                              isSelected
                                ? 'border-forest-950 bg-sand-100 ring-1 ring-forest-950'
                                : 'border-sand-300 hover:border-sand-400 bg-white'
                            }`}
                          >
                            <span className="text-[10px] uppercase font-bold text-forest-900 block">{menu.tierName} TIER</span>
                            <h4 className="font-serif font-bold text-forest-950 text-sm">{menu.cuisine}</h4>
                            <p className="font-mono text-forest-900 font-semibold mt-1">BDT {menu.approxRate.toLocaleString()}</p>
                            <p className="text-[10px] text-charcoal-400 italic">Verified Package Rate</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                      Optional Setups:
                    </label>
                    <div className="space-y-2">
                      {AUTHENTIC_ADD_ONS.map((item) => {
                        const isChecked = selectedAddOns.includes(item.id);
                        return (
                          <label
                            key={item.id}
                            className={`flex items-start gap-3 p-3 rounded border cursor-pointer transition text-xs ${
                              isChecked ? 'border-forest-950 bg-sand-100' : 'border-sand-300 hover:border-sand-400 bg-white'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleAddOn(item.id)}
                              className="mt-0.5 text-forest-900 rounded"
                            />
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <span className="font-semibold text-forest-950">{item.title}</span>
                                <span className="font-mono text-charcoal-600">{item.price === 0 ? 'Complimentary' : `৳${item.price.toLocaleString()}`}</span>
                              </div>
                              <p className="text-[11px] text-charcoal-500 font-light mt-0.5">{item.description}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="px-4 py-2 border border-sand-400 rounded text-xs text-charcoal-700 hover:bg-sand-100 flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="px-5 py-2.5 bg-[#c5a880] hover:bg-[#b89a6f] text-forest-950 font-semibold text-xs uppercase tracking-wider rounded transition flex items-center gap-1.5"
                    >
                      <span>Proceed to Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: RESERVATION & CHECKOUT */}
              {currentStep === 3 && (
                <form onSubmit={handleConfirmBooking} className="space-y-5">
                  <div className="border-b border-sand-200 pb-3">
                    <span className="text-[10px] uppercase tracking-wider text-charcoal-500 block">Step 3 of 3</span>
                    <h2 className="font-serif text-2xl font-normal text-forest-950">Make a Reservation</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-charcoal-600 mb-1 font-medium">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal-600 mb-1 font-medium">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-charcoal-600 mb-1 font-medium">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-charcoal-600 mb-1 font-medium">Special Request</label>
                      <textarea
                        rows={2}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="w-full bg-white border border-sand-300 rounded px-2.5 py-1.5 focus:outline-none text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 text-xs">
                    <label className="block font-semibold text-forest-950 uppercase tracking-wider flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-gold-600" />
                      Simulated 50% Advance Payment:
                    </label>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {(['bKash', 'Nagad', 'Card'] as const).map((method) => (
                        <div
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`cursor-pointer rounded p-2 border transition ${
                            paymentMethod === method
                              ? 'border-forest-950 bg-sand-100 font-bold'
                              : 'border-sand-300 hover:border-sand-400 bg-white'
                          }`}
                        >
                          <span>{method}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-charcoal-500 italic">
                      * Demo Simulation: In production, connects to bKash / SSLCommerz payment gateway.
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-4 py-2 border border-sand-400 rounded text-xs text-charcoal-700 hover:bg-sand-100 flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#c5a880] hover:bg-[#b89a6f] text-forest-950 font-semibold text-xs uppercase tracking-wider rounded transition flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Confirm &amp; Generate Voucher</span>
                    </button>
                  </div>
                </form>
              )}

            </div>

            {/* Live Ledger Summary */}
            <div className="lg:col-span-4 bg-[#14221a] text-[#cfc8bd] rounded p-5 border border-white/10 space-y-4 text-xs sticky top-24">
              <div>
                <span className="text-[10px] uppercase text-[#a8a196] block">
                  {t('রিজার্ভেশন সারাংশ', 'Reservation Summary')}
                </span>
                <h3 className="font-serif text-lg font-normal text-white mt-0.5">{selectedVilla.name}</h3>
                <p className="text-[11px] text-[#8f887c]">{selectedVilla.size} &bull; {selectedVilla.capacity}</p>
              </div>

              <div className="p-2.5 rounded bg-[#101712] border border-white/5 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-[#8f887c]">{t('তারিখ:', 'Dates:')}</span>
                  <span className="text-white">{checkInDate} to {checkOutDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8f887c]">{t('সময়সীমা:', 'Nights:')}</span>
                  <span className="text-gold-400">
                    {calculatedNights} {t('রাত', calculatedNights === 1 ? 'Night' : 'Nights')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8f887c]">{t('অতিথি:', 'Guests:')}</span>
                  <span className="text-white">{guestCount} {t('জন', 'Guests')}</span>
                </div>
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3 text-[11px]">
                <div className="flex justify-between">
                  <span>{t('ভিলা ভাড়া:', 'Villa Rent:')}</span>
                  <span className="font-mono text-white">৳{villaRentTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('খাবার প্যাকেজ:', 'Food Package:')} ({selectedMenu.tierName}):</span>
                  <span className="font-mono text-white">৳{foodPackageRate.toLocaleString()}</span>
                </div>
                {addOnsTotal > 0 && (
                  <div className="flex justify-between">
                    <span>{t('অ্যাক্টিভিটিজ:', 'Activities:')}</span>
                    <span className="font-mono text-white">৳{addOnsTotal.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#8f887c]">
                  <span>{t('১০% সার্ভিস চার্জ:', '10% Service on Rent:')}</span>
                  <span className="font-mono">৳{serviceCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#8f887c]">
                  <span>{t('১৫% ভ্যাট:', '15% VAT on Rent:')}</span>
                  <span className="font-mono">৳{vatOnRent.toLocaleString()}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between font-serif text-sm font-bold text-white">
                  <span>{t('সর্বমোট পরিমাণ:', 'Total Amount:')}</span>
                  <span className="font-mono text-gold-400">৳{grandTotal.toLocaleString()}</span>
                </div>
                <div className="p-2 bg-white/5 rounded flex justify-between text-[11px] text-gold-300 mt-2">
                  <span>{t('৫০% অগ্রিম বুকিং ডিপোজিট:', '50% Advance Deposit:')}</span>
                  <span className="font-mono font-bold">৳{advanceDepositDue.toLocaleString()} BDT</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 text-[10px] text-[#8f887c]">
                <p>{t('হটলাইন:', 'Hotline:')} {RESORT_CONTACT.primaryPhone}</p>
                <p>{t('সকল রেট ভ্যাট ও সার্ভিস চার্জ সাপেক্ষ।', RESORT_CONTACT.terms.ratesPolicy)}</p>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
