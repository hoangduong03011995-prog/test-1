import React from 'react';

interface ScrollNavProps {
  currentSlide: number;
  totalSlides: number;
  onNavigate: (index: number) => void;
}

const ScrollNav: React.FC<ScrollNavProps> = ({ currentSlide, totalSlides, onNavigate }) => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => onNavigate(index)}
          className="relative flex items-center justify-center w-8 h-8 group"
          aria-label={`Go to slide ${index + 1}`}
        >
          {/* Active indicator */}
          <div 
            className={`absolute w-2 h-2 rounded-full transition-all duration-300 ${
              currentSlide === index 
                ? 'bg-accent shadow-[0_0_10px_#4c74d4] scale-150' 
                : 'bg-white/30 group-hover:bg-white/60'
            }`}
          ></div>
        </button>
      ))}
    </div>
  );
};

export default ScrollNav;
