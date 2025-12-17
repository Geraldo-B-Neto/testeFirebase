import React, { useEffect } from 'react';

interface ImageGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  startIndex?: number;
}

export const ImageGalleryModal: React.FC<ImageGalleryModalProps> = ({ 
  isOpen, 
  onClose, 
  images, 
  startIndex = 0 
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(startIndex);

  // Sync internal state if startIndex changes when opening
  useEffect(() => {
    if (isOpen) setCurrentIndex(startIndex);
  }, [isOpen, startIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          prevImage(e);
          break;
        case 'ArrowRight':
          nextImage(e);
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]); // eslint-disable-line

  const nextImage = (e?: any) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: any) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <button 
        className="absolute top-5 right-8 text-white text-5xl cursor-pointer hover:text-gray-300 z-50 select-none"
        onClick={onClose}
      >
        &times;
      </button>

      {images.length > 1 && (
        <button 
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-5xl hover:scale-110 transition-transform p-4 select-none z-50"
          onClick={prevImage}
        >
          &#10094;
        </button>
      )}

      <img 
        src={images[currentIndex]} 
        alt={`Galeria ${currentIndex + 1}`} 
        className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl select-none"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <button 
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-5xl hover:scale-110 transition-transform p-4 select-none z-50"
          onClick={nextImage}
        >
          &#10095;
        </button>
      )}

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/60 text-white px-4 py-1 rounded-full text-lg select-none">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};