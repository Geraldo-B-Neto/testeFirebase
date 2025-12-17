import React, { useState, useEffect } from 'react';
import { Slide } from '../types';

interface HeroSliderProps {
  slides: Slide[];
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3500); // 3.5s autoplay

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (slides.length === 0) return null;

  return (
    <div className="relative w-full max-w-lg h-64 bg-[#bfcbd1] rounded-3xl shadow-lg overflow-hidden group">
      {/* Slides */}
      <div 
        className="w-full h-full flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative">
            <img 
              src={slide.main_image} 
              alt={slide.title} 
              className="w-full h-full object-cover opacity-90"
            />
            {slide.title && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                 <p className="text-white text-3xl font-serif text-center drop-shadow-md px-4">
                   {slide.title}
                 </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Buttons (Swiper style) */}
      <button 
        onClick={goToPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
      >
        &#10094;
      </button>
      <button 
        onClick={goToNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
      >
        &#10095;
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              idx === currentIndex ? 'bg-[#557670]' : 'bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};