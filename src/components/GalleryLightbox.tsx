import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GalleryPhoto } from '../data/resortData';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigateIndex: (index: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigateIndex
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigateIndex((currentIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigateIndex((currentIndex + 1) % photos.length);
      }
    };

    if (currentIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onNavigateIndex]);

  if (currentIndex === null) return null;

  const currentPhoto = photos[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/95 backdrop-blur-md p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        aria-label="Close photo preview"
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-forest-900/80 hover:bg-forest-900 text-gold-400 hover:text-white border border-gold-500/30 transition shadow-xl"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigateIndex((currentIndex - 1 + photos.length) % photos.length);
        }}
        aria-label="Previous photo"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-forest-900/80 hover:bg-forest-900 text-gold-400 hover:text-white border border-gold-500/30 transition shadow-xl"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigateIndex((currentIndex + 1) % photos.length);
        }}
        aria-label="Next photo"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-forest-900/80 hover:bg-forest-900 text-gold-400 hover:text-white border border-gold-500/30 transition shadow-xl"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Photo Frame Container */}
      <div
        className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative rounded-lg overflow-hidden border border-gold-500/40 shadow-2xl bg-forest-950">
          <img
            src={currentPhoto.image}
            alt={currentPhoto.title}
            className="max-h-[75vh] w-auto object-contain mx-auto"
          />
        </div>

        {/* Caption Bar */}
        <div className="mt-4 text-center text-white px-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1 border border-gold-500/30">
            <ImageIcon className="w-3 h-3" />
            <span>{currentPhoto.category}</span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-sand-100">
            {currentPhoto.title}
          </h3>
          <p className="text-xs text-sand-400 mt-0.5">
            Verified Kaalmegha Resort Photograph • Image {currentIndex + 1} of {photos.length}
          </p>
        </div>
      </div>
    </div>
  );
};
