import React from 'react';
import contentData from '../data/contentData.json';

const Slide1 = React.forwardRef<HTMLDivElement>((props, ref) => {
  const { slide1 } = contentData;

  return (
    <section ref={ref} id="slide1" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax setup in GSAP later or CSS */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center slide-bg z-0"
        style={{ backgroundImage: `url('${slide1.background}')` }}
      ></div>
      
      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f172a]/30 to-[#0f172a]/80 z-10"></div>
      
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-hero text-6xl md:text-8xl tracking-widest text-white drop-shadow-2xl mb-4 uppercase">
          {slide1.primaryTitle}
        </h1>
        <h2 className="font-serif italic text-2xl md:text-4xl text-accent drop-shadow-md mb-12">
          {slide1.subtitle}
        </h2>
        
        <div className="mt-8 flex flex-col items-center gap-6 opacity-90">
          <p className="font-chinese text-2xl md:text-3xl font-medium tracking-wide text-gray-200">
            {slide1.chineseText}
          </p>
          <p className="font-serif text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            {slide1.vietnameseText}
          </p>
        </div>
      </div>
    </section>
  );
});

Slide1.displayName = 'Slide1';
export default Slide1;
