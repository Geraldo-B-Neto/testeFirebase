import React, { useState, useEffect, useRef } from 'react';
import { Kit } from '../types';
import { ProductCard } from './ProductCard';

// --- Icons for sliders ---
const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

interface SliderProps {
  kits: Kit[];
  onOpenGallery: (images: string[]) => void;
}

// --- Mobile Slider ---
export const MobileProductSlider: React.FC<SliderProps> = ({ kits, onOpenGallery }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index if kits change (e.g. search filter)
  useEffect(() => {
    setCurrentIndex(0);
  }, [kits]);

  if (kits.length === 0) return null;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % kits.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + kits.length) % kits.length);
  };

  const currentKit = kits[currentIndex];

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex items-center justify-center w-full gap-3 px-2">
        {/* Left Button */}
        <button 
          onClick={prev}
          className="bg-[#9caeb3] hover:bg-[#8a9ca1] text-white rounded-lg w-12 h-12 flex items-center justify-center shadow-lg transition-all active:scale-95"
        >
          <ChevronLeft />
        </button>

        {/* Card Container */}
        <div className="flex-grow max-w-[300px] sm:max-w-sm">
           <ProductCard kit={currentKit} onOpenGallery={onOpenGallery} />
        </div>

        {/* Right Button */}
        <button 
          onClick={next}
          className="bg-[#9caeb3] hover:bg-[#8a9ca1] text-white rounded-lg w-12 h-12 flex items-center justify-center shadow-lg transition-all active:scale-95"
        >
          <ChevronRight />
        </button>
      </div>
      
      {/* Counter Badge */}
      <div className="bg-[#4a6360] text-white font-bold py-1.5 px-6 rounded-lg shadow-md text-sm font-sans tracking-wider">
        {currentIndex + 1} de {kits.length}
      </div>
    </div>
  );
};

// --- Desktop Carousel ---
export const DesktopProductCarousel: React.FC<SliderProps> = ({ kits, onOpenGallery }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const showButtons = kits.length >= 4; // Show buttons if we have enough items to scroll

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350; 
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group hidden md:block">
      {showButtons && (
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-20 bg-white/80 hover:bg-white text-[#557670] p-3 rounded-full shadow-lg backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
          aria-label="Anterior"
        >
          <ChevronLeft />
        </button>
      )}

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 pt-2 px-2 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {kits.map(kit => (
          <div key={kit.id} className="min-w-[20rem] snap-center">
            <ProductCard kit={kit} onOpenGallery={onOpenGallery} />
          </div>
        ))}
      </div>

      {showButtons && (
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-20 bg-white/80 hover:bg-white text-[#557670] p-3 rounded-full shadow-lg backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
          aria-label="Próximo"
        >
          <ChevronRight />
        </button>
      )}
    </div>
  );
};
