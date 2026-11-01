import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppConcierge } from './components/WhatsAppConcierge';
import { VillaDetailModal } from './components/VillaDetailModal';
import { HomePage } from './pages/HomePage';
import { VillasPage } from './pages/VillasPage';
import { BookingSimulatorPage } from './pages/BookingSimulatorPage';
import { Villa } from './data/resortData';
import { LanguageProvider } from './context/LanguageContext';

export const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'villas' | 'booking'>('home');
  const [selectedVillaIdForBooking, setSelectedVillaIdForBooking] = useState<string>('royal-villa-1');
  const [initialBookingData, setInitialBookingData] = useState<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  } | undefined>(undefined);
  
  // Villa detail modal state
  const [activeDetailVilla, setActiveDetailVilla] = useState<Villa | null>(null);

  const handleNavigate = (page: 'home' | 'villas' | 'booking', sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectVillaForBooking = (villaId: string, searchData?: any) => {
    setSelectedVillaIdForBooking(villaId);
    if (searchData) {
      setInitialBookingData(searchData);
    }
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-sand-100 text-charcoal-800 font-sans selection:bg-gold-500 selection:text-white">
      {/* Sticky Luxury Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* 3. Main Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectVillaForBooking={handleSelectVillaForBooking}
            onOpenVillaDetail={(villa) => setActiveDetailVilla(villa)}
          />
        )}

        {currentPage === 'villas' && (
          <VillasPage
            onSelectVillaForBooking={handleSelectVillaForBooking}
            onOpenVillaDetail={(villa) => setActiveDetailVilla(villa)}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentPage === 'booking' && (
          <BookingSimulatorPage
            initialVillaId={selectedVillaIdForBooking}
            initialData={initialBookingData}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateVillas={() => handleNavigate('villas')}
          />
        )}
      </main>

      {/* 4. Comprehensive Luxury Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 5. Floating WhatsApp Concierge Button */}
      <WhatsAppConcierge />

      {/* 6. Villa Details Modal / Drawer */}
      <VillaDetailModal
        villa={activeDetailVilla}
        onClose={() => setActiveDetailVilla(null)}
        onSelectVilla={(villaId) => handleSelectVillaForBooking(villaId)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
